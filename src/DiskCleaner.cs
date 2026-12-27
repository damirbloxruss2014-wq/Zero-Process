using System;
using System.Collections.Generic;
using System.IO;
using System.Runtime.InteropServices;

namespace ZeroProcess
{
    [Flags]
    internal enum CleanupTargets
    {
        None = 0,
        TempFiles = 1,
        RecycleBin = 2,
        Thumbnails = 4,
        ErrorReports = 8,
        All = TempFiles | RecycleBin | Thumbnails | ErrorReports
    }

    internal sealed class CleanupEstimate
    {
        public long TempBytes { get; set; }
        public int TempFiles { get; set; }
        public long RecycleBytes { get; set; }
        public long RecycleItems { get; set; }
        public long ThumbBytes { get; set; }
        public int ThumbFiles { get; set; }
        public long WerBytes { get; set; }
        public int WerFiles { get; set; }

        public long TotalBytes
        {
            get { return TempBytes + RecycleBytes + ThumbBytes + WerBytes; }
        }

        public long BytesFor(CleanupTargets targets)
        {
            long total = 0;
            if ((targets & CleanupTargets.TempFiles) != 0) total += TempBytes;
            if ((targets & CleanupTargets.RecycleBin) != 0) total += RecycleBytes;
            if ((targets & CleanupTargets.Thumbnails) != 0) total += ThumbBytes;
            if ((targets & CleanupTargets.ErrorReports) != 0) total += WerBytes;
            return total;
        }
    }

    internal sealed class CleanupResult
    {
        public long TempBytesFreed { get; set; }
        public int TempFilesDeleted { get; set; }
        public int TempFilesSkipped { get; set; }

        public bool RecycleAttempted { get; set; }
        public bool RecycleSucceeded { get; set; }
        public long RecycleBytesFreed { get; set; }
        public long RecycleItems { get; set; }
        public string RecycleError { get; set; }

        public long ThumbBytesFreed { get; set; }
        public int ThumbFilesDeleted { get; set; }
        public int ThumbFilesSkipped { get; set; }

        public long WerBytesFreed { get; set; }
        public int WerFilesDeleted { get; set; }
        public int WerFilesSkipped { get; set; }

        public long TotalBytesFreed
        {
            get { return TempBytesFreed + RecycleBytesFreed + ThumbBytesFreed + WerBytesFreed; }
        }

        public int TotalFilesDeleted
        {
            get { return TempFilesDeleted + ThumbFilesDeleted + WerFilesDeleted; }
        }

        public int TotalSkipped
        {
            get { return TempFilesSkipped + ThumbFilesSkipped + WerFilesSkipped; }
        }
    }

    /// <summary>
    /// Безопасная очистка временных файлов, корзины, кэша эскизов и отчётов об ошибках.
    /// Символические ссылки и точки монтирования при обходе папок не используются.
    /// </summary>
    internal static class DiskCleaner
    {
        private sealed class Counter
        {
            public long Bytes;
            public int Files;
            public int Skipped;
        }

        public static CleanupEstimate Scan()
        {
            CleanupEstimate estimate = new CleanupEstimate();

            Counter temp = new Counter();
            foreach (string directory in GetTempDirectories())
            {
                MeasureDirectory(directory, temp);
            }
            estimate.TempBytes = temp.Bytes;
            estimate.TempFiles = temp.Files;

            long recycleBytes;
            long recycleItems;
            if (TryQueryRecycleBin(out recycleBytes, out recycleItems))
            {
                estimate.RecycleBytes = recycleBytes;
                estimate.RecycleItems = recycleItems;
            }

            Counter thumbs = new Counter();
            foreach (string file in GetThumbnailCacheFiles())
            {
                MeasureFile(file, thumbs);
            }
            estimate.ThumbBytes = thumbs.Bytes;
            estimate.ThumbFiles = thumbs.Files;

            Counter wer = new Counter();
            foreach (string directory in GetWerDirectories())
            {
                MeasureDirectory(directory, wer);
            }
            estimate.WerBytes = wer.Bytes;
            estimate.WerFiles = wer.Files;

            return estimate;
        }

        public static CleanupResult Clean(CleanupTargets targets)
        {
            CleanupResult result = new CleanupResult();

            if ((targets & CleanupTargets.TempFiles) != 0)
            {
                Counter total = new Counter();
                foreach (string directory in GetTempDirectories())
                {
                    Counter part = new Counter();
                    CleanDirectoryContents(directory, part);
                    Accumulate(total, part);
                }
                result.TempBytesFreed = total.Bytes;
                result.TempFilesDeleted = total.Files;
                result.TempFilesSkipped = total.Skipped;
            }

            if ((targets & CleanupTargets.RecycleBin) != 0)
            {
                result.RecycleAttempted = true;
                long sizeBefore;
                long itemsBefore;
                bool knownEmpty = TryQueryRecycleBin(out sizeBefore, out itemsBefore) &&
                    sizeBefore == 0 && itemsBefore == 0;

                // SHERB_NOCONFIRMATION | SHERB_NOPROGRESSUI | SHERB_NOSOUND
                const uint flags = 0x1 | 0x2 | 0x4;
                int hr;
                try
                {
                    hr = NativeMethods.SHEmptyRecycleBin(IntPtr.Zero, null, flags);
                }
                catch (Exception ex)
                {
                    hr = Marshal.GetHRForException(ex);
                }

                // На Windows 11 вызов для уже пустой корзины может вернуть E_UNEXPECTED.
                // Если корзина перед вызовом была достоверно пуста, считаем операцию успешной.
                const int E_UNEXPECTED = unchecked((int)0x8000FFFF);
                if (hr >= 0 || (knownEmpty && hr == E_UNEXPECTED))
                {
                    result.RecycleSucceeded = true;
                    result.RecycleBytesFreed = sizeBefore;
                    result.RecycleItems = itemsBefore;
                }
                else
                {
                    result.RecycleSucceeded = false;
                    result.RecycleError = HResultMessage(hr);
                }
            }

            if ((targets & CleanupTargets.Thumbnails) != 0)
            {
                Counter thumbs = new Counter();
                foreach (string file in GetThumbnailCacheFiles())
                {
                    TryDeleteFile(file, thumbs);
                }
                result.ThumbBytesFreed = thumbs.Bytes;
                result.ThumbFilesDeleted = thumbs.Files;
                result.ThumbFilesSkipped = thumbs.Skipped;
            }

            if ((targets & CleanupTargets.ErrorReports) != 0)
            {
                Counter total = new Counter();
                foreach (string directory in GetWerDirectories())
                {
                    Counter part = new Counter();
                    CleanDirectoryContents(directory, part);
                    Accumulate(total, part);
                }
                result.WerBytesFreed = total.Bytes;
                result.WerFilesDeleted = total.Files;
                result.WerFilesSkipped = total.Skipped;
            }

            return result;
        }

        // ----- Вспомогательные методы, доступные также автотестам -----

        /// <summary>Удаляет содержимое указанной папки, не трогая саму папку и не следуя по ссылкам.</summary>
        internal static void CleanDirectoryTree(string root, out long bytesFreed, out int filesDeleted, out int filesSkipped)
        {
            Counter counter = new Counter();
            CleanDirectoryContents(root, counter);
            bytesFreed = counter.Bytes;
            filesDeleted = counter.Files;
            filesSkipped = counter.Skipped;
        }

        /// <summary>Считает суммарный размер файлов в папке без перехода по ссылкам.</summary>
        internal static void MeasureDirectoryTree(string root, out long bytes, out int files)
        {
            Counter counter = new Counter();
            MeasureDirectory(root, counter);
            bytes = counter.Bytes;
            files = counter.Files;
        }

        internal static bool TryQueryRecycleBin(out long size, out long items)
        {
            size = 0;
            items = 0;
            try
            {
                NativeMethods.SHQUERYRBINFO info = new NativeMethods.SHQUERYRBINFO();
                info.cbSize = (uint)Marshal.SizeOf(typeof(NativeMethods.SHQUERYRBINFO));
                int hr = NativeMethods.SHQueryRecycleBin(null, ref info);
                if (hr >= 0)
                {
                    size = Math.Max(0L, info.i64Size);
                    items = Math.Max(0L, info.i64NumItems);
                    return true;
                }
            }
            catch
            {
                // Корзина недоступна — считаем её пустой.
            }
            return false;
        }

        // ----- Внутренняя реализация -----

        private static void Accumulate(Counter total, Counter part)
        {
            total.Bytes += part.Bytes;
            total.Files += part.Files;
            total.Skipped += part.Skipped;
        }

        private static List<string> GetTempDirectories()
        {
            List<string> result = new List<string>();
            HashSet<string> seen = new HashSet<string>(StringComparer.OrdinalIgnoreCase);

            AddTempDirectory(result, seen, Path.GetTempPath());
            AddTempDirectory(result, seen, Path.Combine(
                Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "Temp"));

            string windows = Environment.GetFolderPath(Environment.SpecialFolder.Windows);
            if (!string.IsNullOrEmpty(windows))
            {
                AddTempDirectory(result, seen, Path.Combine(windows, "Temp"));
            }

            return result;
        }

        private static void AddTempDirectory(List<string> result, HashSet<string> seen, string path)
        {
            if (string.IsNullOrEmpty(path))
            {
                return;
            }

            try
            {
                string full = Path.GetFullPath(path);
                string trimmed = full.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
                string root = Path.GetPathRoot(full);
                string trimmedRoot = root == null ? string.Empty
                    : root.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);

                // Защита от ошибочно заданных переменных окружения: никогда не чистим корень диска,
                // папку Windows, System32 или профиль пользователя целиком.
                if (trimmed.Length == 0 || string.Equals(trimmed, trimmedRoot, StringComparison.OrdinalIgnoreCase))
                {
                    return;
                }
                if (IsSamePath(trimmed, Environment.GetFolderPath(Environment.SpecialFolder.UserProfile)) ||
                    IsSamePath(trimmed, Environment.GetFolderPath(Environment.SpecialFolder.Windows)) ||
                    IsSamePath(trimmed, Environment.GetFolderPath(Environment.SpecialFolder.System)))
                {
                    return;
                }

                if (seen.Add(trimmed) && Directory.Exists(trimmed))
                {
                    result.Add(trimmed);
                }
            }
            catch
            {
                // Некорректный путь пропускаем.
            }
        }

        private static bool IsSamePath(string left, string right)
        {
            if (string.IsNullOrEmpty(left) || string.IsNullOrEmpty(right))
            {
                return false;
            }
            string a = left.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
            string b = right.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
            return string.Equals(a, b, StringComparison.OrdinalIgnoreCase);
        }

        private static List<string> GetWerDirectories()
        {
            List<string> result = new List<string>();
            HashSet<string> seen = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
            AddWerRoot(result, seen, Environment.GetFolderPath(Environment.SpecialFolder.CommonApplicationData));
            AddWerRoot(result, seen, Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData));
            return result;
        }

        private static void AddWerRoot(List<string> result, HashSet<string> seen, string appData)
        {
            if (string.IsNullOrEmpty(appData))
            {
                return;
            }

            string wer = Path.Combine(appData, "Microsoft", "Windows", "WER");
            string[] names = new string[] { "ReportArchive", "ReportQueue", "Temp" };
            foreach (string name in names)
            {
                string directory = Path.Combine(wer, name);
                if (seen.Add(directory) && Directory.Exists(directory))
                {
                    result.Add(directory);
                }
            }
        }

        private static List<string> GetThumbnailCacheFiles()
        {
            List<string> result = new List<string>();
            try
            {
                string explorer = Path.Combine(
                    Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
                    "Microsoft", "Windows", "Explorer");
                if (!Directory.Exists(explorer))
                {
                    return result;
                }

                result.AddRange(Directory.GetFiles(explorer, "thumbcache_*.db"));
                string legacy = Path.Combine(explorer, "thumbcache.db");
                if (File.Exists(legacy))
                {
                    result.Add(legacy);
                }
            }
            catch
            {
                // Кэш недоступен — пропускаем.
            }
            return result;
        }

        private static void MeasureFile(string file, Counter counter)
        {
            try
            {
                FileAttributes attributes = File.GetAttributes(file);
                if ((attributes & FileAttributes.ReparsePoint) != 0)
                {
                    return;
                }
                long length = new FileInfo(file).Length;
                counter.Bytes += length;
                counter.Files++;
            }
            catch
            {
                // Файл исчез или недоступен.
            }
        }

        private static void MeasureDirectory(string directory, Counter counter)
        {
            string[] files;
            try
            {
                files = Directory.GetFiles(directory);
            }
            catch
            {
                return;
            }

            foreach (string file in files)
            {
                MeasureFile(file, counter);
            }

            string[] subdirectories;
            try
            {
                subdirectories = Directory.GetDirectories(directory);
            }
            catch
            {
                return;
            }

            foreach (string subdirectory in subdirectories)
            {
                try
                {
                    FileAttributes attributes = File.GetAttributes(subdirectory);
                    if ((attributes & FileAttributes.ReparsePoint) != 0)
                    {
                        continue;
                    }
                    MeasureDirectory(subdirectory, counter);
                }
                catch
                {
                    // Папка недоступна.
                }
            }
        }

        private static void CleanDirectoryContents(string directory, Counter counter)
        {
            string[] files;
            try
            {
                files = Directory.GetFiles(directory);
            }
            catch
            {
                return;
            }

            foreach (string file in files)
            {
                TryDeleteFile(file, counter);
            }

            string[] subdirectories;
            try
            {
                subdirectories = Directory.GetDirectories(directory);
            }
            catch
            {
                return;
            }

            foreach (string subdirectory in subdirectories)
            {
                try
                {
                    FileAttributes attributes = File.GetAttributes(subdirectory);
                    if ((attributes & FileAttributes.ReparsePoint) != 0)
                    {
                        // Не заходим в символические ссылки, junction-папки и точки монтирования.
                        continue;
                    }

                    CleanDirectoryContents(subdirectory, counter);

                    if (Directory.GetFileSystemEntries(subdirectory).Length == 0)
                    {
                        Directory.Delete(subdirectory, false);
                    }
                }
                catch
                {
                    // Папка занята или нет прав — оставляем как есть.
                }
            }
        }

        private static void TryDeleteFile(string file, Counter counter)
        {
            FileAttributes original = 0;
            bool attributesChanged = false;
            try
            {
                original = File.GetAttributes(file);
                bool isReparsePoint = (original & FileAttributes.ReparsePoint) != 0;
                // У ссылки не меняем атрибуты: File.Delete удалит саму ссылку, не затрагивая цель.
                if (!isReparsePoint && (original & FileAttributes.ReadOnly) != 0)
                {
                    File.SetAttributes(file, original & ~FileAttributes.ReadOnly);
                    attributesChanged = true;
                }

                long length = 0;
                try
                {
                    length = new FileInfo(file).Length;
                }
                catch
                {
                    // Размер не критичен для удаления.
                }

                File.Delete(file);
                counter.Bytes += length;
                counter.Files++;
            }
            catch (FileNotFoundException)
            {
                // Файл уже удалён другим процессом.
            }
            catch (DirectoryNotFoundException)
            {
                // Папка уже удалена.
            }
            catch
            {
                if (attributesChanged)
                {
                    try
                    {
                        File.SetAttributes(file, original);
                    }
                    catch
                    {
                        // Файл мог исчезнуть.
                    }
                }
                counter.Skipped++;
            }
        }

        private static string HResultMessage(int hr)
        {
            try
            {
                Exception exception = Marshal.GetExceptionForHR(hr);
                if (exception != null && !string.IsNullOrEmpty(exception.Message))
                {
                    return exception.Message;
                }
            }
            catch
            {
                // Вернём HRESULT ниже.
            }
            return string.Format("HRESULT 0x{0:X8}", hr);
        }
    }
}
