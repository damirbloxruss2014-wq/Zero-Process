using System;
using System.Collections.Generic;
using System.Drawing;
using System.Globalization;
using System.IO;
using System.Reflection;
using System.Text;

namespace ZeroProcess
{
    /// <summary>String keys for the user interface. Constants protect dictionaries from typos.</summary>
    internal static class K
    {
        public const string AppTitle = "AppTitle";
        public const string Subtitle = "Subtitle";
        public const string AdminMode = "AdminMode";
        public const string LimitedMode = "LimitedMode";
        public const string MemoryCaption = "MemoryCaption";
        public const string AutoRefresh = "AutoRefresh";
        public const string StatTotal = "StatTotal";
        public const string StatUsed = "StatUsed";
        public const string StatAvail = "StatAvail";
        public const string StatLoad = "StatLoad";
        public const string OptimizeTitle = "OptimizeTitle";
        public const string OptimizeDescription = "OptimizeDescription";
        public const string OptimizeHint = "OptimizeHint";
        public const string OptimizeButton = "OptimizeButton";
        public const string OptimizeResultPlaceholder = "OptimizeResultPlaceholder";
        public const string CleanupCaption = "CleanupCaption";
        public const string CleanupTitle = "CleanupTitle";
        public const string ChkTemp = "ChkTemp";
        public const string ChkRecycle = "ChkRecycle";
        public const string ChkThumbs = "ChkThumbs";
        public const string ChkWer = "ChkWer";
        public const string EstimateScanning = "EstimateScanning";
        public const string RefreshButton = "RefreshButton";
        public const string CleanButton = "CleanButton";
        public const string CleanResultPlaceholder = "CleanResultPlaceholder";
        public const string LogCaption = "LogCaption";
        public const string ClearLog = "ClearLog";
        public const string StatusReady = "StatusReady";
        public const string FooterHint = "FooterHint";
        public const string LogStarted = "LogStarted";
        public const string LogSystem = "LogSystem";
        public const string LogMemoryError = "LogMemoryError";
        public const string StatusOptimizing = "StatusOptimizing";
        public const string StatusCleaning = "StatusCleaning";
        public const string StatusError = "StatusError";
        public const string StatusDoneWarnings = "StatusDoneWarnings";
        public const string StatusDone = "StatusDone";
        public const string OptSuccessLabel = "OptSuccessLabel";
        public const string OptSuccessLog = "OptSuccessLog";
        public const string OptProcessesTrimmed = "OptProcessesTrimmed";
        public const string OptProcessesSkipped = "OptProcessesSkipped";
        public const string OptStandbyNoAdminLabel = "OptStandbyNoAdminLabel";
        public const string OptStandbyFailedLabel = "OptStandbyFailedLabel";
        public const string OptWarningLog = "OptWarningLog";
        public const string OptUnknownError = "OptUnknownError";
        public const string OptFailedLabel = "OptFailedLabel";
        public const string OptFailedLog = "OptFailedLog";
        public const string OptFailedDialog = "OptFailedDialog";
        public const string CleanNoTargets = "CleanNoTargets";
        public const string CleanConfirmTitle = "CleanConfirmTitle";
        public const string CleanConfirmQuestion = "CleanConfirmQuestion";
        public const string TargetTempLine = "TargetTempLine";
        public const string TargetRecycleLine = "TargetRecycleLine";
        public const string TargetThumbsLine = "TargetThumbsLine";
        public const string TargetWerLine = "TargetWerLine";
        public const string DetailTemp = "DetailTemp";
        public const string DetailRecycle = "DetailRecycle";
        public const string DetailRecycleError = "DetailRecycleError";
        public const string RecycleFailedFallback = "RecycleFailedFallback";
        public const string DetailThumbs = "DetailThumbs";
        public const string DetailWer = "DetailWer";
        public const string CleanNothingLabel = "CleanNothingLabel";
        public const string CleanNothingLog = "CleanNothingLog";
        public const string SummaryFreed = "SummaryFreed";
        public const string SummaryDeleted = "SummaryDeleted";
        public const string SummaryRecycleItems = "SummaryRecycleItems";
        public const string SummaryZeroFiles = "SummaryZeroFiles";
        public const string SummarySkippedSuffix = "SummarySkippedSuffix";
        public const string SummaryRecycleFailedSuffix = "SummaryRecycleFailedSuffix";
        public const string CleanDoneLog = "CleanDoneLog";
        public const string CleanFailedLabel = "CleanFailedLabel";
        public const string CleanFailedLog = "CleanFailedLog";
        public const string CleanFailedDialog = "CleanFailedDialog";
        public const string EstimateUpdated = "EstimateUpdated";
        public const string EstimateUpdatedFreed = "EstimateUpdatedFreed";
        public const string EstimateFailed = "EstimateFailed";
        public const string EstimateFailedLog = "EstimateFailedLog";
        public const string EstimateSelectPrompt = "EstimateSelectPrompt";
        public const string EstimateCanFree = "EstimateCanFree";
        public const string MsgAlreadyRunning = "MsgAlreadyRunning";
        public const string ErrStandbyNoAdmin = "ErrStandbyNoAdmin";
        public const string ErrNtStatus = "ErrNtStatus";
        public const string UnitGB = "UnitGB";
        public const string UnitMB = "UnitMB";
        public const string UnitKB = "UnitKB";
        public const string LanguageLabel = "LanguageLabel";
    }

    /// <summary>
    /// Localization for the application interface. The language is chosen at startup:
    /// --lang=en|ru|es|de|fr|zh, then the ZEROPROCESS_LANG environment variable,
    /// then the language saved from the in-app switcher, then the Windows display language;
    /// English is used when there is no localization.
    /// </summary>
    internal static partial class Localization
    {
        public static readonly string[] Supported = new string[] { "en", "ru", "es", "de", "fr", "zh" };

        private static string _code = "en";
        private static CultureInfo _culture = CultureInfo.GetCultureInfo("en-US");
        private static Dictionary<string, string> _strings = Build("en");
        private static string _fontFamily;
        private static string _preferencePath;

        public static string Code { get { return _code; } }
        public static CultureInfo Culture { get { return _culture; } }

        /// <summary>
        /// Where the in-app language choice is stored: %APPDATA%\ZeroProcess\language.txt.
        /// The property is settable so tests can use a temporary file.
        /// </summary>
        internal static string PreferencePath
        {
            get
            {
                if (_preferencePath == null)
                {
                    string appData = Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData);
                    _preferencePath = Path.Combine(Path.Combine(appData, "ZeroProcess"), "language.txt");
                }
                return _preferencePath;
            }
            set { _preferencePath = value; }
        }

        /// <summary>Native name of a language as shown in the language switcher.</summary>
        public static string NativeName(string code)
        {
            switch (Normalize(code))
            {
                case "ru": return "Русский";
                case "es": return "Español";
                case "de": return "Deutsch";
                case "fr": return "Français";
                case "zh": return "中文（简体）";
                default: return "English";
            }
        }

        /// <summary>True when the code is exactly one of the supported language codes.</summary>
        public static bool IsSupported(string code)
        {
            if (string.IsNullOrEmpty(code))
            {
                return false;
            }
            return Array.IndexOf(Supported, code.Trim().ToLowerInvariant()) >= 0;
        }

        /// <summary>
        /// Font family for the interface. Chinese needs a font with CJK glyphs:
        /// Segoe UI falls back to a font with different vertical metrics, which clips auto-sized labels.
        /// </summary>
        public static string UiFontFamily
        {
            get
            {
                if (_fontFamily == null)
                {
                    _fontFamily = ResolveFontFamily(_code);
                }
                return _fontFamily;
            }
        }

        private static string ResolveFontFamily(string code)
        {
            if (Normalize(code) != "zh")
            {
                return "Segoe UI";
            }

            string[] preferred = new string[] { "Microsoft YaHei UI", "Microsoft YaHei", "SimSun" };
            try
            {
                FontFamily[] installed = FontFamily.Families;
                for (int p = 0; p < preferred.Length; p++)
                {
                    for (int i = 0; i < installed.Length; i++)
                    {
                        if (string.Equals(installed[i].Name, preferred[p], StringComparison.OrdinalIgnoreCase))
                        {
                            return preferred[p];
                        }
                    }
                }
            }
            catch
            {
                // If the list of installed fonts is unavailable, keep the default font.
            }
            return "Segoe UI";
        }

        public static void Initialize(string[] args)
        {
            string requested = ParseArgs(args);
            if (string.IsNullOrEmpty(requested))
            {
                try
                {
                    requested = Environment.GetEnvironmentVariable("ZEROPROCESS_LANG");
                }
                catch
                {
                    requested = null;
                }
            }
            if (string.IsNullOrEmpty(requested))
            {
                requested = LoadPreference();
            }
            if (string.IsNullOrEmpty(requested))
            {
                requested = CultureInfo.CurrentUICulture.Name;
            }
            SetLanguage(requested);
        }

        /// <summary>Reads the saved in-app language choice; returns null when absent or invalid.</summary>
        public static string LoadPreference()
        {
            try
            {
                string path = PreferencePath;
                if (File.Exists(path))
                {
                    string saved = File.ReadAllText(path, Encoding.UTF8).Trim().ToLowerInvariant();
                    if (IsSupported(saved))
                    {
                        return saved;
                    }
                }
            }
            catch
            {
                // An unreadable settings file must not prevent the app from starting.
            }
            return null;
        }

        /// <summary>Saves the in-app language choice. Returns false when the file cannot be written.</summary>
        public static bool SavePreference(string code)
        {
            try
            {
                string path = PreferencePath;
                string directory = Path.GetDirectoryName(path);
                if (!string.IsNullOrEmpty(directory))
                {
                    Directory.CreateDirectory(directory);
                }
                File.WriteAllText(path, Normalize(code), new UTF8Encoding(false));
                return true;
            }
            catch
            {
                return false;
            }
        }

        public static void SetLanguage(string code)
        {
            string normalized = Normalize(code);
            _code = normalized;
            _culture = CultureInfo.GetCultureInfo(CultureName(normalized));
            _strings = Build(normalized);
            _fontFamily = null;
        }

        public static string Normalize(string code)
        {
            if (string.IsNullOrEmpty(code))
            {
                return "en";
            }
            string value = code.Trim().ToLowerInvariant().Replace('_', '-');
            int dash = value.IndexOf('-');
            if (dash > 0)
            {
                value = value.Substring(0, dash);
            }
            switch (value)
            {
                case "ru": return "ru";
                case "es": return "es";
                case "de": return "de";
                case "fr": return "fr";
                case "zh": return "zh";
                default: return "en";
            }
        }

        private static string CultureName(string code)
        {
            switch (code)
            {
                case "ru": return "ru-RU";
                case "es": return "es-ES";
                case "de": return "de-DE";
                case "fr": return "fr-FR";
                case "zh": return "zh-CN";
                default: return "en-US";
            }
        }

        private static string ParseArgs(string[] args)
        {
            if (args == null)
            {
                return null;
            }
            for (int i = 0; i < args.Length; i++)
            {
                string arg = args[i];
                if (arg == null)
                {
                    continue;
                }
                string lower = arg.Trim().TrimStart('-', '/').ToLowerInvariant();
                if (lower.StartsWith("lang=", StringComparison.Ordinal))
                {
                    return arg.Substring(arg.IndexOf('=') + 1);
                }
                if (lower == "lang" || lower == "l" || lower == "language")
                {
                    if (i + 1 < args.Length)
                    {
                        return args[i + 1];
                    }
                }
            }
            return null;
        }

        public static string T(string key)
        {
            string value;
            if (_strings.TryGetValue(key, out value))
            {
                return value;
            }
            Dictionary<string, string> english = Build("en");
            if (english.TryGetValue(key, out value))
            {
                return value;
            }
            return key;
        }

        public static string F(string key, params object[] args)
        {
            return string.Format(_culture, T(key), args);
        }

        internal static string[] AllKeys()
        {
            FieldInfo[] fields = typeof(K).GetFields(BindingFlags.Public | BindingFlags.Static);
            string[] keys = new string[fields.Length];
            for (int i = 0; i < fields.Length; i++)
            {
                keys[i] = (string)fields[i].GetValue(null);
            }
            return keys;
        }

        internal static Dictionary<string, string> DictionaryFor(string code)
        {
            return Build(Normalize(code));
        }

        private static Dictionary<string, string> Build(string code)
        {
            switch (Normalize(code))
            {
                case "ru": return BuildRu();
                case "es": return BuildEs();
                case "de": return BuildDe();
                case "fr": return BuildFr();
                case "zh": return BuildZh();
                default: return BuildEn();
            }
        }

        // ----- Language-specific words and formatting -----

        private static string FileWord(int count)
        {
            switch (_code)
            {
                case "ru": return Plural(count, "файл", "файла", "файлов");
                case "es": return count == 1 ? "archivo" : "archivos";
                case "de": return count == 1 ? "Datei" : "Dateien";
                case "fr": return count <= 1 ? "fichier" : "fichiers";
                case "zh": return "个文件";
                default: return count == 1 ? "file" : "files";
            }
        }

        private static string ItemWord(long count)
        {
            switch (_code)
            {
                case "ru": return Plural((int)(count % 100L), "элемент", "элемента", "элементов");
                case "es": return count == 1L ? "elemento" : "elementos";
                case "de": return count == 1L ? "Element" : "Elemente";
                case "fr": return count <= 1L ? "élément" : "éléments";
                case "zh": return "个项目";
                default: return count == 1L ? "item" : "items";
            }
        }

        private static string Plural(int count, string one, string few, string many)
        {
            int mod10 = count % 10;
            int mod100 = count % 100;
            if (mod10 == 1 && mod100 != 11)
            {
                return one;
            }
            if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14))
            {
                return few;
            }
            return many;
        }

        public static string FormatStat(ulong bytes, int decimals)
        {
            const double GiB = 1024.0 * 1024.0 * 1024.0;
            const double MiB = 1024.0 * 1024.0;
            if (bytes >= 1073741824UL)
            {
                return (bytes / GiB).ToString("N" + decimals, _culture) + " " + T(K.UnitGB);
            }
            return (bytes / MiB).ToString("N0", _culture) + " " + T(K.UnitMB);
        }

        public static string FormatFreed(long bytes)
        {
            const double GiB = 1024.0 * 1024.0 * 1024.0;
            const double MiB = 1024.0 * 1024.0;
            if (bytes <= 0L)
            {
                return "0 " + T(K.UnitMB);
            }
            if (bytes >= 1024L * 1024L * 1024L)
            {
                return (bytes / GiB).ToString("N2", _culture) + " " + T(K.UnitGB);
            }
            if (bytes >= 10L * 1024L * 1024L)
            {
                return Math.Round(bytes / MiB).ToString("N0", _culture) + " " + T(K.UnitMB);
            }
            if (bytes >= 1024L * 1024L)
            {
                return (bytes / MiB).ToString("N1", _culture) + " " + T(K.UnitMB);
            }
            long kilobytes = Math.Max(1L, (long)Math.Round(bytes / 1024.0));
            return kilobytes.ToString("N0", _culture) + " " + T(K.UnitKB);
        }

        public static string FilesPhrase(int count)
        {
            return count.ToString("N0", _culture) + " " + FileWord(count);
        }

        public static string ItemsPhrase(long count)
        {
            return count.ToString("N0", _culture) + " " + ItemWord(count);
        }
    }
}
