param(
    [Parameter(Mandatory = $true)][string]$Exe,
    [Parameter(Mandatory = $true)][string]$Out
)

# Dev helper: launches the app, takes a screenshot of its main window and closes it.
Add-Type -AssemblyName System.Drawing
Add-Type -AssemblyName System.Windows.Forms

Add-Type @"
using System;
using System.Runtime.InteropServices;

public static class WinApi
{
    [StructLayout(LayoutKind.Sequential)]
    public struct RECT { public int Left, Top, Right, Bottom; }

    [DllImport("user32.dll")]
    public static extern bool GetWindowRect(IntPtr hWnd, out RECT rect);

    [DllImport("user32.dll")]
    public static extern bool SetForegroundWindow(IntPtr hWnd);

    [DllImport("user32.dll")]
    public static extern bool ShowWindow(IntPtr hWnd, int cmd);

    [DllImport("user32.dll")]
    public static extern bool SetWindowPos(IntPtr hWnd, IntPtr hWndInsertAfter, int X, int Y, int cx, int cy, uint flags);
}
"@

$p = Start-Process -FilePath $Exe -PassThru
$deadline = (Get-Date).AddSeconds(15)
while ((Get-Date) -lt $deadline) {
    $p.Refresh()
    if ($p.MainWindowHandle -ne [IntPtr]::Zero) { break }
    Start-Sleep -Milliseconds 200
}
Start-Sleep -Milliseconds 2800
$p.Refresh()
$handle = $p.MainWindowHandle
if ($handle -eq [IntPtr]::Zero) {
    Write-Output 'No main window found.'
    if (-not $p.HasExited) { $p.Kill() }
    exit 1
}

[WinApi]::ShowWindow($handle, 9) | Out-Null
[WinApi]::SetWindowPos($handle, (New-Object IntPtr(-1)), 0, 0, 0, 0, 0x43) | Out-Null
[WinApi]::SetForegroundWindow($handle) | Out-Null
Start-Sleep -Milliseconds 900

$rect = New-Object 'WinApi+RECT'
[WinApi]::GetWindowRect($handle, [ref]$rect) | Out-Null
$width = $rect.Right - $rect.Left
$height = $rect.Bottom - $rect.Top
Write-Output "Window rect: $($rect.Left),$($rect.Top) ${width}x${height}"

$bmp = New-Object System.Drawing.Bitmap($width, $height)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.CopyFromScreen($rect.Left, $rect.Top, 0, 0, (New-Object System.Drawing.Size($width, $height)))
$bmp.Save($Out, [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose()
$bmp.Dispose()

if (-not $p.CloseMainWindow()) { $p.Kill() }
Start-Sleep -Milliseconds 600
if (-not $p.HasExited) { $p.Kill() }
Write-Output "Saved: $Out"
