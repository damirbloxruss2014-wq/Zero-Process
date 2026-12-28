# Zero Process 1.2

Portable memory optimizer and cleaner for Windows 10/11 (x64). One file, `ZeroProcess.exe`: no installation, ads, network access or telemetry. The interface is available in six languages: English, Russian, Spanish, German, French and Simplified Chinese.

> **Honest note about “RAM cleaning”.** Windows manages memory on its own: free RAM is not wasted, it is used as a cache. The optimize button trims process working sets and clears the standby list, which frees memory temporarily — applications reload data from disk the next time they need it. Use optimization when memory is genuinely short (a heavy game, rendering, video editing), not on a schedule. Cleaning temporary files and the Recycle Bin delivers real disk space savings.

## Interface languages

- Supported languages: English (`en`), Russian (`ru`), Spanish (`es`), German (`de`), French (`fr`), Simplified Chinese (`zh`).
- To change the language, click the language button in the top-right corner of the window (it shows the current language, for example `English ▾`) and pick one of the six languages. The new language is applied immediately, without restarting the app, and is saved to `%APPDATA%\ZeroProcess\language.txt` for the next launch.
- On the very first launch the app uses the Windows display language. If there is no translation for that language, the interface is in English.
- To force a language without changing the saved choice, pass `--lang=xx` on the command line, for example `ZeroProcess.exe --lang=ru`, or set the `ZEROPROCESS_LANG` environment variable (`en`, `ru`, `es`, `de`, `fr`, `zh`). These take priority over the saved in-app choice.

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

1. Run `ZeroProcess.exe` (you can copy this folder to a USB drive).
2. Confirm the UAC prompt.
3. Requirements: Windows 10/11 x64, .NET Framework 4.8 (included in Windows 10/11; older builds may need it installed).

How to use:

- **Optimize memory** — click once; the result appears in the card and in the log after 1–2 seconds. No need to repeat it often.
- **Clean selected** — tick the categories, click **Recalculate** if you want a fresh estimate, then click **Clean selected** and confirm. Enable the Recycle Bin checkbox only if you are ready to empty it permanently.
- **Clear log** — removes entries from the bottom panel (does not affect how the app works).
- **Language** — click the language button in the top-right corner and choose one of the six languages; the choice is remembered.

## Build from source

Requirements: Windows 10/11 x64, .NET Framework 4.x (`csc.exe` from `%WINDIR%\Microsoft.NET\Framework64\v4.0.30319`) and PowerShell. Visual Studio is not required. From the repository root:

```powershell
$csc = "$env:WINDIR\Microsoft.NET\Framework64\v4.0.30319\csc.exe"
$src = Get-ChildItem .\src -Filter *.cs | ForEach-Object { $_.FullName }
& $csc /nologo /target:winexe /platform:x64 /codepage:65001 /warn:4 `
  /out:dist\ZeroProcess.exe /win32manifest:app.manifest /win32icon:assets\app.ico `
  /reference:System.dll /reference:System.Core.dll /reference:System.Drawing.dll /reference:System.Windows.Forms.dll $src
```

The repository is <https://github.com/damirbloxruss2014-wq/Zero-Process>.

## Other tools worth using

| Tool | What it is | When it helps |
|---|---|---|
| **Built-in Windows tools** | Settings → System → Storage → Storage Sense / Cleanup recommendations; Disk Cleanup (`cleanmgr`); Task Manager → Startup apps | Basic, safest hygiene: temporary files, large files, startup apps. Start here. |
| **[Microsoft PC Manager](https://pcmanager.microsoft.com)** | Official free Microsoft utility (also in the Microsoft Store) | If you want a “one button” experience: Boost frees memory and cleans temporary files, plus startup app and Storage Sense controls. Note that Boost may close background apps — check what it terminates. |
| **[Sysinternals RAMMap](https://learn.microsoft.com/en-us/sysinternals/downloads/rammap)** | Official free Microsoft utility for detailed physical memory analysis | When you need to understand where RAM went and manually run `Empty → Empty Standby List` or `Empty Working Sets`. A diagnostic tool for advanced users, not an everyday “booster”. |
| **[BleachBit](https://www.bleachbit.org)** | Free open-source disk cleaner (GPLv3) without ads or paid limits | When you need deeper cleaning of browser and app caches, logs and history. Be careful with the checkboxes: some remove history, passwords and session data, and Shred is irreversible. |

What to avoid: “boosters” with pushy ads and subscriptions, “registry cleaners”, tweakers that disable services and the page file, and background “memory liberators” that trim your apps every minute — they usually only hurt system responsiveness. **Zero Process** is a simple portable alternative for two specific jobs (temporarily free RAM and safely remove basic junk), but it does not replace the tools listed above.

## Feedback

- Email: <zeroprocessfaq@gmail.com> — report a bug, ask a question or suggest an idea.
- GitHub Issues: <https://github.com/damirbloxruss2014-wq/Zero-Process/issues>

## Source code and license

- Source code on GitHub: <https://github.com/damirbloxruss2014-wq/Zero-Process>
- License: MIT — you can freely use, modify and redistribute the program as long as the copyright notice is preserved.
- Verify the integrity of `ZeroProcess.exe` (v1.2.0) with SHA-256: `F5068C78972C745CE09E50ACB6371369D1B316739B62E0C66C2DAA2315605A4B`.
