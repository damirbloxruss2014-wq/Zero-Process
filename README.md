# Zero Process 1.2

Portable memory optimizer and cleaner for Windows 10/11 (x64). One file, `ZeroProcess.exe`: no installation, ads, network access or telemetry. The interface is available in six languages: English, Russian, Spanish, German, French and Simplified Chinese.

> **Honest note about “RAM cleaning”.** Windows manages memory on its own: free RAM is not wasted, it is used as a cache. The optimize button trims process working sets and clears the standby list, which frees memory temporarily — applications reload data from disk the next time they need it. Use optimization when memory is genuinely short (a heavy game, rendering, video editing), not on a schedule. Cleaning temporary files and the Recycle Bin delivers real disk space savings.

## Screenshots

**Main window** (administrator mode, real RAM figures at capture time, English UI):

![Zero Process main window: RAM monitoring, memory optimization and file cleanup](docs/screenshots/main.png)

Localized builds of the same window: [Русский](docs/screenshots/main-ru.png) · [Español](docs/screenshots/main-es.png) · [Deutsch](docs/screenshots/main-de.png) · [Français](docs/screenshots/main-fr.png) · [中文（简体）](docs/screenshots/main-zh.png)

**Project catalog website:** <https://zeroprocess.zero-process.workers.dev/>

![Zero Process website](docs/screenshots/website.jpg)

## Interface languages

- Supported languages: English (`en`), Russian (`ru`), Spanish (`es`), German (`de`), French (`fr`), Simplified Chinese (`zh`).
- **In-app language switcher:** click the language button in the top-right corner of the window (it shows the current language, for example `English ▾`) and pick one of the six languages. The interface switches immediately, without restarting the app, and the choice is saved to `%APPDATA%\ZeroProcess\language.txt` for the next launch.
- On the very first launch the app uses the Windows display language. If there is no translation for that language, the interface is in English.
- To force a language without changing the saved choice, pass `--lang=xx` on the command line, for example `ZeroProcess.exe --lang=ru`, or set the `ZEROPROCESS_LANG` environment variable (`en`, `ru`, `es`, `de`, `fr`, `zh`). These take priority over the saved in-app choice.
- The website also has a language switcher with the same six languages. It follows the browser language when a translation exists and falls back to English.

## What it does

- **Memory monitoring.** Shows total RAM, used and available memory, load percentage and a visual bar. Data refreshes every 1.5 seconds.
- **Memory optimization.** Trims process working sets via `EmptyWorkingSet` and clears the standby list via `NtSetSystemInformation` (`SystemMemoryListInformation = 80`, `MemoryPurgeStandbyList = 4`). Processes are **not terminated**; the registry, services and page file are **not modified**. Shows how much memory was freed and the available memory before and after.
- **File cleanup (selectable):**
  - **Temporary files** — contents of `%TEMP%`, `%LOCALAPPDATA%\Temp` and `%SystemRoot%\Temp`. The folders themselves remain; files in use are skipped.
  - **Recycle Bin** — on all drives, permanently. Unchecked by default.
  - **Thumbnail cache** — `%LOCALAPPDATA%\Microsoft\Windows\Explorer\thumbcache_*.db`; Windows recreates it automatically.
  - **Windows Error Reporting** — contents of `%ProgramData%\Microsoft\Windows\WER\{ReportArchive,ReportQueue,Temp}` and `%LOCALAPPDATA%\Microsoft\Windows\WER\{ReportArchive,ReportQueue,Temp}`.
- **Size estimate** — “Can free: ≈ …” for the selected categories, a **Recalculate** button and a confirmation prompt before anything is deleted.
- **Activity log** with per-category results and the number of skipped files that were in use.
- **Six interface languages** with a language switcher right in the window (see above).

## What it does not do

- Does not delete personal files, documents, downloads, browser profiles or caches, installed programs, drivers or `Prefetch`.
- Does not “clean” the registry, disable services or change the page file.
- Does not kill processes or close applications.
- Does not run on a schedule and does not stay in the background.
- Does not send any data to the internet.

## Safety and limitations

- Clearing the standby list, the `Windows\Temp` folder and system-wide WER reports requires administrator rights, so the app requests elevation (UAC) at startup.
- When walking folders, symbolic links, junction folders and mount points are **not followed** — nothing behind a link is deleted. The app also checks that cleanup is never run against a drive root, the Windows folder, System32 or an entire user profile.
- Files locked by other processes are skipped and counted in the report; deleting temporary files and emptying the Recycle Bin is irreversible.
- Some protected processes (antivirus, system processes) cannot be trimmed — that is normal, they are simply skipped.
- After memory optimization, apps may take slightly longer to load the next time you switch to them. This is expected: the freed RAM is mostly cache that speeds up access.
- If you are chronically short on memory: close extra programs, review startup apps (Task Manager → Startup apps), add another RAM module or increase the page file if needed. An optimizer is not a substitute for RAM.
- The executable is not signed with a certificate. If SmartScreen warns you after downloading it over the internet, that is expected for a self-built utility; the source code is available in the repository, so you can build it yourself.

## Running

1. Run `dist\ZeroProcess.exe` (you can copy the `dist` folder, or just the executable, to a USB drive).
2. Confirm the UAC prompt.
3. Requirements: Windows 10/11 x64, .NET Framework 4.8 (included in Windows 10/11; older builds may need it installed).

How to use:

- **Optimize memory** — click once; the result appears in the card and in the log after 1–2 seconds. No need to repeat it often.
- **Clean selected** — tick the categories, click **Recalculate** if you want a fresh estimate, then click **Clean selected** and confirm. Enable the Recycle Bin checkbox only if you are ready to empty it permanently.
- **Clear log** — removes entries from the bottom panel (does not affect how the app works).
- **Language** — click the language button in the top-right corner and choose one of the six languages; the choice is remembered. On the first launch the app follows the Windows display language; `--lang=xx` and `ZEROPROCESS_LANG` override the saved choice.

## Build from source

Requirements: Windows 10/11 x64, .NET Framework 4.x (`csc.exe` from `%WINDIR%\Microsoft.NET\Framework64\v4.0.30319`) and PowerShell. Visual Studio is not required. From the repository root:

```powershell
$csc = "$env:WINDIR\Microsoft.NET\Framework64\v4.0.30319\csc.exe"
$src = Get-ChildItem .\src -Filter *.cs | ForEach-Object { $_.FullName }
& $csc /nologo /target:winexe /platform:x64 /codepage:65001 /warn:4 `
  /out:dist\ZeroProcess.exe /win32manifest:app.manifest /win32icon:assets\app.ico `
  /reference:System.dll /reference:System.Core.dll /reference:System.Drawing.dll /reference:System.Windows.Forms.dll $src
```

The automated tests live in `tests\ZeroProcessTests.cs`. They compile as a console executable (`/target:exe`, `/main:ZeroProcessTests`) with references to `System`, `System.Core`, `System.Drawing`, `System.Windows.Forms` and `Microsoft.VisualBasic`, together with all `src\*.cs` files. The tests check the memory and privilege APIs, safe sandbox cleanup (read-only and hidden files, a locked file, a junction), the size estimate, the Recycle Bin cycle using only its own test file (when the Recycle Bin is empty), the localization dictionaries (all keys present, non-empty and with matching placeholders in all six languages), saving and loading the language preference, live in-app language switching (texts, fonts and saved choice), and the UI layout for every supported language.

Project structure:

```
src\
  Program.cs                   entry point, single-instance guard, language initialization
  MainForm.cs                  UI layout
  MainForm.Actions.cs          event handlers, log, formatting
  Controls.cs                  cards, buttons, memory meter
  ThemedControls.cs            checkboxes, progress indicator
  DarkMenuRenderer.cs          dark theme renderer for the language menu
  Theme.cs                     color palette
  NativeMethods.cs             P/Invoke, privileges, memory, Recycle Bin
  MemoryOptimizer.cs           RAM optimization
  DiskCleaner.cs               size estimate and file cleanup
  Localization.cs              localization core: language selection, keys, helpers
  Localization.En.cs           English strings
  Localization.Ru.cs           Russian strings
  Localization.Es.cs           Spanish strings
  Localization.De.cs           German strings
  Localization.Fr.cs           French strings
  Localization.Zh.cs           Simplified Chinese strings
  AssemblyInfo.cs              assembly information
app.manifest                   manifest (requireAdministrator, DPI, Windows 10/11)
assets\app.ico                 application icon
assets\logo.svg                site logo (inlined into site\index.html)
assets\favicon.svg             site favicon (inlined into site\index.html)
assets\zero-process.svg        project icon on the site (inlined into site\projects.js)
tests\ZeroProcessTests.cs      automated tests
tools\make-icon.ps1            icon generator
tools\asInvoker.manifest       test manifest without UAC (debugging only)
tools\screenshot-test.ps1      screenshot helper (debugging only)
README.md                      this file
LICENSE                        MIT license text
.gitignore                     git exclusions (build artifacts)
docs\screenshots\              README screenshots: main.png (English), main-<lang>.png, website.jpg
dist\ZeroProcess.exe           ready-to-run executable
dist\README.md                 readme shipped next to the executable
dist\SHA256SUMS.txt            release checksums
site\                          project catalog website (HTML/CSS/JS + archive + screenshots sprite)
site\README.md                 how to add a project and deploy the site to Cloudflare
```

## Website

The project catalog is published for free on Cloudflare Workers (static assets, no server-side code):

**https://zeroprocess.zero-process.workers.dev/**

The site sources are in the `site` folder — plain HTML/CSS/JS with no build step. The site is localized into the same six languages: English is the default, the language switcher is in the header, and a missing translation falls back to English. See `site\README.md` for adding a project, updating the site and connecting a custom domain.

## Feedback

- **Email:** [zeroprocessfaq@gmail.com](mailto:zeroprocessfaq@gmail.com) — bugs, comments and ideas for new projects.
- **GitHub Issues:** <https://github.com/damirbloxruss2014-wq/Zero-Process/issues>

## Source code and license

- GitHub repository: <https://github.com/damirbloxruss2014-wq/Zero-Process>
- Releases and checksums: <https://github.com/damirbloxruss2014-wq/Zero-Process/releases>
- License: [MIT](LICENSE) — you can freely use, modify and redistribute the code as long as the copyright notice is preserved.
- SHA-256 of `ZeroProcess.exe` (v1.2.0): `F5068C78972C745CE09E50ACB6371369D1B316739B62E0C66C2DAA2315605A4B`
- SHA-256 of `ZeroProcess-1.2.0-win64-portable.zip`: `CF80C773547EAADCC37C04A6F5BFA0F6C12F7FA1400C0FFC8043F9E275D44A17`

## Other tools worth using

| Tool | What it is | When it helps |
|---|---|---|
| **Built-in Windows tools** | Settings → System → Storage → Storage Sense / Cleanup recommendations; Disk Cleanup (`cleanmgr`); Task Manager → Startup apps | Basic, safest hygiene: temporary files, large files, startup apps. Start here. |
| **[Microsoft PC Manager](https://pcmanager.microsoft.com)** | Official free Microsoft utility (also in the Microsoft Store) | If you want a “one button” experience: Boost frees memory and cleans temporary files, plus startup app and Storage Sense controls. Note that Boost may close background apps — check what it terminates. |
| **[Sysinternals RAMMap](https://learn.microsoft.com/en-us/sysinternals/downloads/rammap)** | Official free Microsoft utility for detailed physical memory analysis | When you need to understand where RAM went and manually run `Empty → Empty Standby List` or `Empty Working Sets`. A diagnostic tool for advanced users, not an everyday “booster”. |
| **[BleachBit](https://www.bleachbit.org)** | Free open-source disk cleaner (GPLv3) without ads or paid limits | When you need deeper cleaning of browser and app caches, logs and history. Be careful with the checkboxes: some remove history, passwords and session data, and Shred is irreversible. |

What to avoid: “boosters” with pushy ads and subscriptions, “registry cleaners”, tweakers that disable services and the page file, and background “memory liberators” that trim your apps every minute — they usually only hurt system responsiveness. **Zero Process** is a simple portable alternative for two specific jobs (temporarily free RAM and safely remove basic junk), but it does not replace the tools listed above.
