using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Reflection;
using System.Runtime.InteropServices;
using System.Windows.Forms;
using Microsoft.VisualBasic.FileIO;
using ZeroProcess;

internal static class ZeroProcessTests
{
    private static int _passed;
    private static int _failed;

    [STAThread]
    private static int Main(string[] args)
    {
        Console.WriteLine("Zero Process self-tests");
        Console.WriteLine("========================");

        Run("Native memory status", TestMemoryStatus);
        Run("Privilege helpers", TestPrivileges);
        Run("Trim current process", TestTrimCurrentProcess);
        Run("Recycle bin query", TestRecycleBinQuery);
        Run("Disk scan (read-only)", TestDiskScan);
        Run("Clean(None) is a no-op", TestCleanNone);
        Run("Measure directory tree (junction-safe)", TestMeasureTree);
        Run("Clean directory tree (junction-safe)", TestCleanTree);
        Run("Locked file is skipped", TestLockedFile);
        Run("Recycle bin empty-clean", TestEmptyRecycleBinIfEmpty);
        Run("Recycle bin round-trip (own file only)", TestRecycleBinRoundTrip);
        Run("Localization dictionaries", TestLocalization);
        Run("Language preference file", TestLanguagePreference);
        Run("UI layout smoke test", TestUiLayout);

        Console.WriteLine();
        Console.WriteLine(string.Format("Passed: {0}, failed: {1}", _passed, _failed));
        return _failed == 0 ? 0 : 1;
    }

    private static void Run(string name, Action test)
    {
        try
        {
            test();
            _passed++;
            Console.WriteLine("[PASS] " + name);
        }
        catch (Exception ex)
        {
            _failed++;
            Console.WriteLine("[FAIL] " + name + ": " + ex.Message);
        }
    }

    private static void Assert(bool condition, string message)
    {
        if (!condition)
        {
            throw new Exception(message);
        }
    }

    // ----- Память и привилегии -----

    private static void TestMemoryStatus()
    {
        NativeMethods.MEMORYSTATUSEX status = NativeMethods.GetMemoryStatus();
        Assert(status.ullTotalPhys > 0, "total physical memory is zero");
        Assert(status.ullAvailPhys > 0, "available physical memory is zero");
        Assert(status.ullAvailPhys <= status.ullTotalPhys, "available memory exceeds total");
    }

    private static void TestPrivileges()
    {
        bool admin = NativeMethods.IsAdministrator();
        Console.WriteLine("       administrator=" + admin);

        string message = NativeMethods.GetNtStatusMessage(unchecked((int)0xC0000061));
        Assert(!string.IsNullOrEmpty(message), "NTSTATUS message is empty");

        // SeShutdownPrivilege есть в обычном токене пользователя; проверяем корректность структуры
        // TOKEN_PRIVILEGES и AdjustTokenPrivileges, ничего не выключая.
        Assert(NativeMethods.EnablePrivilege("SeShutdownPrivilege"), "EnablePrivilege failed for SeShutdownPrivilege");
        Assert(!NativeMethods.EnablePrivilege("SeNoSuchPrivilegeForZeroProcessTest"), "unknown privilege should not be enabled");

        if (!admin)
        {
            int status;
            bool purged = MemoryOptimizer.TryPurgeStandbyList(out status);
            Assert(!purged, "standby purge unexpectedly succeeded without administrator rights");
            Assert(status < 0, "expected negative NTSTATUS, got " + status);
        }
        else
        {
            Console.WriteLine("       elevated run: standby purge call skipped to avoid side effects");
        }
    }

    private static void TestTrimCurrentProcess()
    {
        int pid = Process.GetCurrentProcess().Id;
        Assert(MemoryOptimizer.TrimProcess(pid), "EmptyWorkingSet failed for the test process");
        Assert(!MemoryOptimizer.TrimProcess(int.MaxValue), "invalid PID should fail gracefully");
    }

    private static void TestRecycleBinQuery()
    {
        long size;
        long items;
        bool ok = DiskCleaner.TryQueryRecycleBin(out size, out items);
        Console.WriteLine(string.Format("       ok={0}, size={1}, items={2}", ok, size, items));
        Assert(ok, "SHQueryRecycleBin failed");
        Assert(size >= 0 && items >= 0, "recycle bin returned negative values");
    }

    private static void TestDiskScan()
    {
        CleanupEstimate estimate = DiskCleaner.Scan();
        Assert(estimate.TempBytes >= 0, "negative temp size");
        Assert(estimate.RecycleBytes >= 0, "negative recycle size");
        Assert(estimate.ThumbBytes >= 0, "negative thumbnail size");
        Assert(estimate.WerBytes >= 0, "negative WER size");
        Assert(estimate.TotalBytes == estimate.TempBytes + estimate.RecycleBytes + estimate.ThumbBytes + estimate.WerBytes,
            "total does not equal the sum of categories");
        Assert(estimate.BytesFor(CleanupTargets.TempFiles | CleanupTargets.ErrorReports) ==
            estimate.TempBytes + estimate.WerBytes, "BytesFor returned a wrong sum");
        Assert(estimate.BytesFor(CleanupTargets.None) == 0, "BytesFor(None) must be zero");
        Console.WriteLine(string.Format("       temp={0}, recycle={1}, thumb={2}, wer={3}",
            estimate.TempBytes, estimate.RecycleBytes, estimate.ThumbBytes, estimate.WerBytes));
    }

    private static void TestCleanNone()
    {
        CleanupResult result = DiskCleaner.Clean(CleanupTargets.None);
        Assert(result.TotalBytesFreed == 0, "no-op clean freed bytes");
        Assert(result.TotalFilesDeleted == 0, "no-op clean deleted files");
        Assert(result.TotalSkipped == 0, "no-op clean skipped files");
        Assert(!result.RecycleAttempted, "no-op clean touched the recycle bin");
    }

    // ----- Файловая песочница -----

    private sealed class Sandbox : IDisposable
    {
        public string Root { get; private set; }
        public string Outside { get; private set; }

        public Sandbox()
        {
            string baseDir = Path.Combine(Path.GetTempPath(), "ZeroProcessTests-" + Guid.NewGuid().ToString("N"));
            Root = Path.Combine(baseDir, "root");
            Outside = Path.Combine(baseDir, "outside");
            Directory.CreateDirectory(Root);
            Directory.CreateDirectory(Outside);
            BaseDir = baseDir;
        }

        public string BaseDir { get; private set; }

        public void Dispose()
        {
            try
            {
                string junction = Path.Combine(Root, "junction");
                if (Directory.Exists(junction))
                {
                    Directory.Delete(junction, false);
                }
            }
            catch
            {
            }
            try
            {
                if (Directory.Exists(BaseDir))
                {
                    Directory.Delete(BaseDir, true);
                }
            }
            catch
            {
            }
        }
    }

    private static void WriteBytes(string path, int count, byte value)
    {
        byte[] data = new byte[count];
        for (int i = 0; i < data.Length; i++)
        {
            data[i] = value;
        }
        File.WriteAllBytes(path, data);
    }

    private static bool CreateJunction(string junction, string target, out string error)
    {
        ProcessStartInfo info = new ProcessStartInfo();
        info.FileName = "cmd.exe";
        info.Arguments = string.Format("/c mklink /J \"{0}\" \"{1}\"", junction, target);
        info.UseShellExecute = false;
        info.CreateNoWindow = true;
        info.RedirectStandardOutput = true;
        info.RedirectStandardError = true;
        using (Process process = Process.Start(info))
        {
            string stdout = process.StandardOutput.ReadToEnd();
            string stderr = process.StandardError.ReadToEnd();
            process.WaitForExit();
            error = (stdout + " " + stderr).Trim();
            return process.ExitCode == 0 && Directory.Exists(junction);
        }
    }

    private static void TestMeasureTree()
    {
        using (Sandbox sandbox = new Sandbox())
        {
            Directory.CreateDirectory(Path.Combine(sandbox.Root, "sub", "deep"));
            Directory.CreateDirectory(Path.Combine(sandbox.Root, "empty"));
            WriteBytes(Path.Combine(sandbox.Root, "a.bin"), 1000, 1);
            WriteBytes(Path.Combine(sandbox.Root, "sub", "b.tmp"), 2000, 2);
            WriteBytes(Path.Combine(sandbox.Root, "sub", "deep", "c.log"), 500, 3);
            WriteBytes(Path.Combine(sandbox.Outside, "keep.txt"), 123, 4);

            string junction = Path.Combine(sandbox.Root, "junction");
            string error;
            if (!CreateJunction(junction, sandbox.Outside, out error))
            {
                Console.WriteLine("       junction creation unavailable, test skipped: " + error);
                return;
            }

            long bytes;
            int files;
            DiskCleaner.MeasureDirectoryTree(sandbox.Root, out bytes, out files);
            Assert(bytes == 3500, "measured bytes = " + bytes + ", expected 3500 (junction target must be ignored)");
            Assert(files == 3, "measured files = " + files + ", expected 3");
        }
    }

    private static void TestCleanTree()
    {
        using (Sandbox sandbox = new Sandbox())
        {
            Directory.CreateDirectory(Path.Combine(sandbox.Root, "sub", "deep"));
            Directory.CreateDirectory(Path.Combine(sandbox.Root, "empty"));
            string a = Path.Combine(sandbox.Root, "a.bin");
            string b = Path.Combine(sandbox.Root, "sub", "b.tmp");
            string c = Path.Combine(sandbox.Root, "sub", "deep", "c.log");
            WriteBytes(a, 1000, 1);
            WriteBytes(b, 2000, 2);
            WriteBytes(c, 500, 3);
            File.SetAttributes(b, FileAttributes.ReadOnly);
            File.SetAttributes(c, FileAttributes.Hidden);

            string outsideFile = Path.Combine(sandbox.Outside, "keep.txt");
            WriteBytes(outsideFile, 123, 4);

            string junction = Path.Combine(sandbox.Root, "junction");
            string error;
            if (!CreateJunction(junction, sandbox.Outside, out error))
            {
                Console.WriteLine("       junction creation unavailable, test skipped: " + error);
                return;
            }

            long freed;
            int deleted;
            int skipped;
            DiskCleaner.CleanDirectoryTree(sandbox.Root, out freed, out deleted, out skipped);

            Assert(freed == 3500, "freed bytes = " + freed + ", expected 3500");
            Assert(deleted == 3, "deleted files = " + deleted + ", expected 3 (read-only and hidden included)");
            Assert(skipped == 0, "skipped files = " + skipped + ", expected 0");
            Assert(!File.Exists(a) && !File.Exists(b) && !File.Exists(c), "a regular file was not deleted");
            Assert(!Directory.Exists(Path.Combine(sandbox.Root, "sub")), "emptied subdirectory was not removed");
            Assert(!Directory.Exists(Path.Combine(sandbox.Root, "empty")), "empty subdirectory was not removed");
            Assert(Directory.Exists(sandbox.Root), "sandbox root itself must stay");
            Assert(Directory.Exists(junction), "junction must not be removed");
            Assert(File.Exists(outsideFile), "file behind the junction was deleted!");
            Assert(new FileInfo(outsideFile).Length == 123, "file behind the junction was modified!");
            Assert((File.GetAttributes(junction) & FileAttributes.ReparsePoint) != 0, "junction attributes changed");
        }
    }

    private static void TestLockedFile()
    {
        using (Sandbox sandbox = new Sandbox())
        {
            string lockedPath = Path.Combine(sandbox.Root, "locked.bin");
            string freePath = Path.Combine(sandbox.Root, "free.bin");
            WriteBytes(lockedPath, 500, 5);
            WriteBytes(freePath, 700, 6);

            long freed;
            int deleted;
            int skipped;
            using (FileStream holder = new FileStream(lockedPath, FileMode.Open, FileAccess.ReadWrite, FileShare.None))
            {
                DiskCleaner.CleanDirectoryTree(sandbox.Root, out freed, out deleted, out skipped);
                Assert(freed == 700, "freed bytes = " + freed + ", expected 700");
                Assert(deleted == 1, "deleted files = " + deleted + ", expected 1");
                Assert(skipped == 1, "skipped files = " + skipped + ", expected 1");
                Assert(File.Exists(lockedPath), "locked file disappeared");
                Assert(!File.Exists(freePath), "free file was not deleted");
            }
        }
    }

    private static void TestEmptyRecycleBinIfEmpty()
    {
        long size;
        long items;
        bool ok = DiskCleaner.TryQueryRecycleBin(out size, out items);
        if (!ok)
        {
            Console.WriteLine("       skipped: recycle bin query failed");
            return;
        }
        if (size != 0 || items != 0)
        {
            Console.WriteLine(string.Format("       skipped: recycle bin is not empty ({0} bytes, {1} items)", size, items));
            return;
        }

        CleanupResult result = DiskCleaner.Clean(CleanupTargets.RecycleBin);
        Assert(result.RecycleAttempted, "RecycleAttempted flag is not set");
        Assert(result.RecycleSucceeded, "emptying an empty recycle bin failed: " + result.RecycleError);
        Assert(result.RecycleBytesFreed == 0 && result.RecycleItems == 0, "empty recycle bin reported non-zero values");
        Console.WriteLine("       empty recycle bin clean verified");
    }

    private static void TestRecycleBinRoundTrip()
    {
        long sizeBefore;
        long itemsBefore;
        if (!DiskCleaner.TryQueryRecycleBin(out sizeBefore, out itemsBefore))
        {
            Console.WriteLine("       skipped: recycle bin query failed");
            return;
        }
        if (sizeBefore != 0 || itemsBefore != 0)
        {
            Console.WriteLine("       skipped: recycle bin is not empty on this machine");
            return;
        }

        string directory = Path.Combine(Path.GetTempPath(), "ZeroProcessTests-" + Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(directory);
        string file = Path.Combine(directory, "recycle-me.txt");
        try
        {
            WriteBytes(file, 4321, 7);
            FileSystem.DeleteFile(file, UIOption.OnlyErrorDialogs, RecycleOption.SendToRecycleBin);

            long sizeAfter;
            long itemsAfter;
            Assert(DiskCleaner.TryQueryRecycleBin(out sizeAfter, out itemsAfter), "query failed after sending file to recycle bin");
            Console.WriteLine(string.Format("       recycle bin after adding own file: size={0}, items={1}", sizeAfter, itemsAfter));

            // Корзина была пуста, мы добавили ровно один свой файл. Если появилось что-то ещё,
            // не рискуем чужими данными и пропускаем очистку.
            if (itemsAfter != 1 || sizeAfter <= 0)
            {
                Console.WriteLine("       skipped cleanup: recycle bin contents are not exclusively our test file");
                return;
            }

            CleanupResult result = DiskCleaner.Clean(CleanupTargets.RecycleBin);
            Assert(result.RecycleSucceeded, "recycle bin clean failed: " + result.RecycleError);
            Assert(result.RecycleItems == 1, "expected 1 recycled item, got " + result.RecycleItems);
            Assert(result.RecycleBytesFreed == sizeAfter,
                string.Format("freed size {0} does not match queried size {1}", result.RecycleBytesFreed, sizeAfter));

            long sizeEnd;
            long itemsEnd;
            Assert(DiskCleaner.TryQueryRecycleBin(out sizeEnd, out itemsEnd), "query failed after clean");
            Assert(sizeEnd == 0 && itemsEnd == 0, "recycle bin is not empty after clean");
            Console.WriteLine(string.Format("       round-trip ok: cleaned {0} bytes, 1 item", result.RecycleBytesFreed));
        }
        finally
        {
            try
            {
                if (File.Exists(file))
                {
                    File.Delete(file);
                }
            }
            catch
            {
            }
            try
            {
                if (Directory.Exists(directory))
                {
                    Directory.Delete(directory, true);
                }
            }
            catch
            {
            }
        }
    }

    // ----- Интерфейс -----

    private static object GetField(object instance, string name)
    {
        FieldInfo field = instance.GetType().GetField(name, BindingFlags.NonPublic | BindingFlags.Instance);
        if (field == null)
        {
            throw new Exception("Field not found: " + name);
        }
        return field.GetValue(instance);
    }

    private static void Pump(int milliseconds)
    {
        DateTime end = DateTime.UtcNow.AddMilliseconds(milliseconds);
        while (DateTime.UtcNow < end)
        {
            Application.DoEvents();
            System.Threading.Thread.Sleep(15);
        }
    }

    private static void CheckLayout(MainForm form)
    {
        Label estimate = (Label)GetField(form, "_lblEstimate");
        Button refresh = (Button)GetField(form, "_btnRefreshEstimate");
        Label cleanResult = (Label)GetField(form, "_lblCleanResult");
        Label optimizeResult = (Label)GetField(form, "_lblOptimizeResult");
        Button cleanButton = (Button)GetField(form, "_btnClean");
        Button optimizeButton = (Button)GetField(form, "_btnOptimize");

        Button language = (Button)GetField(form, "_btnLanguage");
        Label admin = (Label)GetField(form, "_lblAdmin");
        Assert(language.Visible && language.Width > 0, "language button is not visible");
        Assert(language.Right + 4 <= admin.Left,
            string.Format("language button overlaps admin label: {0} > {1}", language.Right, admin.Left));
        Assert(admin.Right <= admin.Parent.ClientSize.Width, "admin label goes outside the header");
        Assert(estimate.Right + 2 <= refresh.Left,
            string.Format("estimate label overlaps refresh button: {0} > {1}", estimate.Right, refresh.Left));
        Assert(refresh.Right <= refresh.Parent.ClientSize.Width - cleanButton.Left,
            "refresh button goes outside the cleanup card");
        Assert(cleanResult.Right <= cleanResult.Parent.ClientSize.Width - cleanResult.Left,
            "cleanup result label goes outside the card");
        Assert(optimizeResult.Right <= optimizeResult.Parent.ClientSize.Width - optimizeResult.Left,
            "optimize result label goes outside the card");
        Assert(cleanButton.Right <= cleanButton.Parent.ClientSize.Width, "clean button goes outside the card");
        Assert(optimizeButton.Right <= optimizeButton.Parent.ClientSize.Width, "optimize button goes outside the card");
    }

    private static int CountPlaceholders(string text)
    {
        int count = 0;
        for (int i = 0; i < text.Length - 1; i++)
        {
            if (text[i] == '{' && text[i + 1] >= '0' && text[i + 1] <= '9')
            {
                count++;
            }
        }
        return count;
    }

    private static void TestLocalization()
    {
        string[] keys = Localization.AllKeys();
        Assert(keys.Length > 50, "unexpectedly few localization keys: " + keys.Length);

        System.Collections.Generic.Dictionary<string, string> english = Localization.DictionaryFor("en");
        foreach (string key in keys)
        {
            Assert(english.ContainsKey(key), "English dictionary is missing key " + key);
            string enText = english[key];
            Assert(!string.IsNullOrEmpty(enText), "English text is empty for " + key);
            int expectedPlaceholders = CountPlaceholders(enText);

            foreach (string code in Localization.Supported)
            {
                System.Collections.Generic.Dictionary<string, string> dictionary = Localization.DictionaryFor(code);
                Assert(dictionary.ContainsKey(key), code + " dictionary is missing key " + key);
                string text = dictionary[key];
                Assert(!string.IsNullOrEmpty(text), code + " text is empty for " + key);
                Assert(CountPlaceholders(text) == expectedPlaceholders,
                    code + " placeholder count differs for " + key + ": " + text);
            }
        }

        Assert(Localization.Normalize("ru-RU") == "ru", "ru-RU should map to ru");
        Assert(Localization.Normalize("de-AT") == "de", "de-AT should map to de");
        Assert(Localization.Normalize("pt-BR") == "en", "unsupported language should fall back to en");
        Assert(Localization.Normalize(null) == "en", "null language should fall back to en");
        Assert(Localization.IsSupported("zh") && !Localization.IsSupported("zh-CN") && !Localization.IsSupported("pt"),
            "IsSupported returned a wrong result");
        Assert(Localization.NativeName("de") == "Deutsch", "native name for de is wrong");
        Assert(Localization.NativeName("ru") == "Русский", "native name for ru is wrong");

        Localization.SetLanguage("de");
        Assert(Localization.T(K.FooterHint) == "Alle Vorgänge laufen lokal", "SetLanguage(de) did not switch strings");
        Assert(Localization.Culture.Name == "de-DE", "SetLanguage(de) did not switch culture");
        Localization.SetLanguage("en-US");
        Console.WriteLine("       languages checked: " + string.Join(", ", Localization.Supported));
    }

    private static void TestLanguagePreference()
    {
        string directory = Path.Combine(Path.GetTempPath(), "ZeroProcessTests-" + Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(directory);
        string previousPath = Localization.PreferencePath;
        try
        {
            Localization.PreferencePath = Path.Combine(directory, "language.txt");
            Assert(Localization.LoadPreference() == null, "missing preference file should return null");

            Assert(Localization.SavePreference("fr"), "SavePreference(fr) failed");
            Assert(Localization.LoadPreference() == "fr", "saved preference was not read back");
            Assert(File.ReadAllText(Localization.PreferencePath).Trim() == "fr", "preference file content is wrong");

            Assert(Localization.SavePreference("de-AT"), "SavePreference(de-AT) failed");
            Assert(Localization.LoadPreference() == "de", "preference should be normalized before saving");

            File.WriteAllText(Localization.PreferencePath, "klingon");
            Assert(Localization.LoadPreference() == null, "invalid preference value should be ignored");

            File.Delete(Localization.PreferencePath);
            Assert(Localization.SavePreference("zh"), "SavePreference(zh) failed");
            Assert(Localization.LoadPreference() == "zh", "saved zh preference was not read back");
            Console.WriteLine("       preference save/load ok: " + Localization.PreferencePath);
        }
        finally
        {
            Localization.PreferencePath = previousPath;
            try
            {
                if (Directory.Exists(directory))
                {
                    Directory.Delete(directory, true);
                }
            }
            catch
            {
            }
        }
    }

    private static void TestUiLayout()
    {
        Application.EnableVisualStyles();
        Application.SetCompatibleTextRenderingDefault(false);

        // В тесте переключатель языка не должен трогать настоящий файл настроек пользователя.
        string previousPreferencePath = Localization.PreferencePath;
        string preferenceDirectory = Path.Combine(Path.GetTempPath(), "ZeroProcessTests-" + Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(preferenceDirectory);
        string testPreferencePath = Path.Combine(preferenceDirectory, "language.txt");
        Localization.PreferencePath = testPreferencePath;

        string[] languages = Localization.Supported;
        for (int languageIndex = 0; languageIndex < languages.Length; languageIndex++)
        {
            string language = languages[languageIndex];
            Localization.SetLanguage(language);

            using (MainForm form = new MainForm())
            {
                form.Show();
                Pump(700);

                CheckLayout(form);

                Label total = (Label)GetField(form, "_lblTotalValue");
                Label load = (Label)GetField(form, "_lblLoadValue");
                Label estimate = (Label)GetField(form, "_lblEstimate");
                RichTextBox log = (RichTextBox)GetField(form, "_rtbLog");
                string unitGb = Localization.T(K.UnitGB);
                string unitMb = Localization.T(K.UnitMB);
                Assert(total.Text.Contains(unitGb) || total.Text.Contains(unitMb),
                    language + ": total memory label is not populated: " + total.Text);
                Assert(load.Text.EndsWith("%"), language + ": load percentage label is not populated: " + load.Text);
                Assert(log.TextLength > 0, language + ": log is empty after startup");
                Assert(log.Text.Contains("Zero Process"), language + ": startup message is missing in the log");

                // Ручной пересчёт оценки (только чтение файловой системы).
                if (languageIndex == 0)
                {
                    RoundedButton refresh = (RoundedButton)GetField(form, "_btnRefreshEstimate");
                    refresh.PerformClick();
                    Pump(1600);
                    string updated = Localization.T(K.EstimateUpdated);
                    string updatedFreed = Localization.T(K.EstimateUpdatedFreed);
                    int brace = updatedFreed.IndexOf('{');
                    if (brace > 0)
                    {
                        updatedFreed = updatedFreed.Substring(0, brace);
                    }
                    Assert(log.Text.Contains(updated) || log.Text.Contains(updatedFreed),
                        language + ": manual estimate refresh did not finish");
                }

                // Переключение флажка должно менять подпись оценки.
                ThemedCheckBox recycle = (ThemedCheckBox)GetField(form, "_chkRecycle");
                recycle.Checked = true;
                Pump(80);
                string prompt = Localization.T(K.EstimateCanFree);
                int promptBrace = prompt.IndexOf('{');
                if (promptBrace > 0)
                {
                    prompt = prompt.Substring(0, promptBrace);
                }
                Assert(estimate.Text.StartsWith(prompt, StringComparison.Ordinal),
                    language + ": estimate label did not react to the checkbox: " + estimate.Text);
                recycle.Checked = false;
                Pump(80);

                form.ClientSize = new Size(884, 621);
                Pump(200);
                CheckLayout(form);

                form.ClientSize = new Size(1100, 760);
                Pump(200);
                CheckLayout(form);

                // Переключение языка из интерфейса: тексты, шрифт и файл настроек.
                if (languageIndex == 0)
                {
                    MethodInfo switchLanguage = typeof(MainForm).GetMethod("SwitchLanguage", BindingFlags.NonPublic | BindingFlags.Instance);
                    Assert(switchLanguage != null, "SwitchLanguage method not found");
                    switchLanguage.Invoke(form, new object[] { "de" });
                    Pump(350);

                    Button optimize = (Button)GetField(form, "_btnOptimize");
                    Button clean = (Button)GetField(form, "_btnClean");
                    Label subtitle = (Label)GetField(form, "_lblSubtitle");
                    Label footerHint = (Label)GetField(form, "_lblFooterHint");
                    Button languageButton = (Button)GetField(form, "_btnLanguage");
                    CheckBox temp = (CheckBox)GetField(form, "_chkTemp");

                    Assert(Localization.Code == "de", "in-app switch did not change the language code");
                    Assert(form.Text == Localization.T(K.AppTitle), "in-app switch did not update the window title");
                    Assert(optimize.Text == Localization.T(K.OptimizeButton), "in-app switch did not update the optimize button");
                    Assert(clean.Text == Localization.T(K.CleanButton), "in-app switch did not update the clean button");
                    Assert(subtitle.Text == Localization.T(K.Subtitle), "in-app switch did not update the subtitle");
                    Assert(footerHint.Text == Localization.T(K.FooterHint), "in-app switch did not update the footer");
                    Assert(languageButton.Text == "Deutsch", "language button text is wrong: " + languageButton.Text);
                    Assert(optimize.Font.FontFamily.Name == Localization.UiFontFamily, "in-app switch did not update the font");
                    Assert(temp.Checked, "checked state of the cleanup checkbox was lost after switching");
                    Assert(File.Exists(testPreferencePath) && File.ReadAllText(testPreferencePath).Trim() == "de",
                        "in-app switch did not save the language preference");
                    CheckLayout(form);

                    switchLanguage.Invoke(form, new object[] { "zh" });
                    Pump(350);
                    CheckLayout(form);
                    Assert(languageButton.Text == "中文（简体）", "switch to zh failed: " + languageButton.Text);
                    Assert(optimize.Font.FontFamily.Name == Localization.UiFontFamily,
                        "switch to zh did not apply the CJK font: " + optimize.Font.FontFamily.Name);
                    Assert(subtitle.Text == Localization.T(K.Subtitle), "switch to zh did not update the subtitle");

                    switchLanguage.Invoke(form, new object[] { "ru" });
                    Pump(350);
                    CheckLayout(form);
                    Assert(languageButton.Text == "Русский", "second in-app switch failed: " + languageButton.Text);
                    Assert(File.ReadAllText(testPreferencePath).Trim() == "ru", "second in-app switch was not saved");

                    switchLanguage.Invoke(form, new object[] { "en" });
                    Pump(350);
                    CheckLayout(form);
                    Assert(Localization.Code == "en", "switch back to en failed");
                    Console.WriteLine("       in-app language switch verified: en -> de -> zh -> ru -> en");
                }

                form.Close();
                Pump(80);
            }
        }

        Localization.SetLanguage("en");
        Localization.PreferencePath = previousPreferencePath;
        try
        {
            if (Directory.Exists(preferenceDirectory))
            {
                Directory.Delete(preferenceDirectory, true);
            }
        }
        catch
        {
        }
    }
}
