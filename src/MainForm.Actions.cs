using System;
using System.Collections.Generic;
using System.Drawing;
using System.Globalization;
using System.Threading.Tasks;
using System.Windows.Forms;

namespace ZeroProcess
{
    internal sealed partial class MainForm
    {
        private static CultureInfo Cul
        {
            get { return Localization.Culture; }
        }

        private static string F(string key, params object[] args)
        {
            return Localization.F(key, args);
        }

        // ----- Жизненный цикл окна -----

        private void OnShown(object sender, EventArgs e)
        {
            RefreshMemory(true);
            _refreshTimer.Start();
            StartEstimateRefresh(false);
        }

        private void StartEstimateRefresh(bool manual)
        {
            // Фоновое сканирование не блокирует интерфейс; устаревшие результаты отбрасываются по версии.
#pragma warning disable 4014
            RefreshEstimateAsync(manual);
#pragma warning restore 4014
        }

        private void OnFormClosing(object sender, FormClosingEventArgs e)
        {
            _refreshTimer.Stop();
            _refreshTimer.Dispose();
            if (_languageMenu != null)
            {
                _languageMenu.Close();
            }
        }

        // ----- Оперативная память -----

        private void RefreshMemory(bool writeInitialLog)
        {
            try
            {
                NativeMethods.MEMORYSTATUSEX status = NativeMethods.GetMemoryStatus();
                ulong total = status.ullTotalPhys;
                ulong available = status.ullAvailPhys;
                ulong used = total > available ? total - available : 0UL;
                double load = total > 0UL ? (double)used / (double)total : 0.0;

                _lblTotalValue.Text = FormatStat(total, 1);
                _lblUsedValue.Text = FormatStat(used, 1);
                _lblAvailValue.Text = FormatStat(available, 1);
                _lblLoadValue.Text = string.Format(Cul, "{0:0}%", load * 100.0);
                _lblLoadValue.ForeColor = load >= 0.85 ? Theme.Danger : (load >= 0.70 ? Theme.Warning : Theme.Accent);
                _memoryBar.Value = load;

                if (writeInitialLog && !_memoryErrorLogged)
                {
                    AppendLog(F(K.LogSystem, FormatStat(total, 1), FormatStat(available, 1), load * 100.0), Theme.LogInfo);
                }
            }
            catch (Exception ex)
            {
                if (!_memoryErrorLogged)
                {
                    _memoryErrorLogged = true;
                    AppendLog(F(K.LogMemoryError, ex.Message), Theme.LogWarning);
                }
            }
        }

        private async void OnOptimizeClick(object sender, EventArgs e)
        {
            if (_busy)
            {
                return;
            }

            SetBusy(true, T(K.StatusOptimizing));
            _refreshTimer.Stop();

            bool failed = false;
            bool warning = false;

            try
            {
                MemoryOptimizeResult result = await Task.Run(() => MemoryOptimizer.Optimize());
                RefreshMemory(false);

                string freed = FormatFreed(result.FreedBytes);
                string beforeAfter = string.Format(Cul, "{0} → {1}",
                    FormatStat(result.AvailableBeforeBytes, 2), FormatStat(result.AvailableAfterBytes, 2));
                string processes = F(K.OptProcessesTrimmed, result.ProcessesTrimmed);
                if (result.ProcessesSkipped > 0)
                {
                    processes += F(K.OptProcessesSkipped, result.ProcessesSkipped);
                }

                if (result.StandbyListPurged)
                {
                    _lblOptimizeResult.ForeColor = Theme.LogSuccess;
                    _lblOptimizeResult.Text = F(K.OptSuccessLabel, freed, beforeAfter);
                    _hasOptimizeResult = true;
                    AppendLog(F(K.OptSuccessLog, freed, beforeAfter, processes), Theme.LogSuccess);
                }
                else
                {
                    warning = true;
                    string reason = string.IsNullOrEmpty(result.StandbyError) ? T(K.OptUnknownError) : result.StandbyError;

                    _lblOptimizeResult.ForeColor = Theme.Warning;
                    _lblOptimizeResult.Text = result.StandbyRequiresAdmin
                        ? T(K.OptStandbyNoAdminLabel)
                        : T(K.OptStandbyFailedLabel);
                    _hasOptimizeResult = true;

                    AppendLog(F(K.OptWarningLog, freed, beforeAfter, processes, reason), Theme.LogWarning);
                }
            }
            catch (Exception ex)
            {
                failed = true;
                _lblOptimizeResult.ForeColor = Theme.LogError;
                _lblOptimizeResult.Text = T(K.OptFailedLabel);
                _hasOptimizeResult = true;
                AppendLog(F(K.OptFailedLog, ex.Message), Theme.LogError);
                MessageBox.Show(this, F(K.OptFailedDialog, ex.Message),
                    "Zero Process", MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
            finally
            {
                SetBusy(false, failed ? T(K.StatusError) : (warning ? T(K.StatusDoneWarnings) : T(K.StatusDone)));
                _refreshTimer.Start();
            }
        }

        // ----- Очистка файлов -----

        private CleanupTargets GetSelectedTargets()
        {
            CleanupTargets targets = CleanupTargets.None;
            if (_chkTemp.Checked) targets |= CleanupTargets.TempFiles;
            if (_chkRecycle.Checked) targets |= CleanupTargets.RecycleBin;
            if (_chkThumbs.Checked) targets |= CleanupTargets.Thumbnails;
            if (_chkWer.Checked) targets |= CleanupTargets.ErrorReports;
            return targets;
        }

        private void OnCleanTargetChanged(object sender, EventArgs e)
        {
            UpdateEstimateLabel();
        }

        private static string BuildTargetsList(CleanupTargets targets)
        {
            List<string> lines = new List<string>();
            if ((targets & CleanupTargets.TempFiles) != 0)
            {
                lines.Add(T(K.TargetTempLine));
            }
            if ((targets & CleanupTargets.RecycleBin) != 0)
            {
                lines.Add(T(K.TargetRecycleLine));
            }
            if ((targets & CleanupTargets.Thumbnails) != 0)
            {
                lines.Add(T(K.TargetThumbsLine));
            }
            if ((targets & CleanupTargets.ErrorReports) != 0)
            {
                lines.Add(T(K.TargetWerLine));
            }
            return string.Join("\n", lines.ToArray());
        }

        private async void OnCleanClick(object sender, EventArgs e)
        {
            if (_busy)
            {
                return;
            }

            CleanupTargets targets = GetSelectedTargets();
            if (targets == CleanupTargets.None)
            {
                MessageBox.Show(this, T(K.CleanNoTargets), "Zero Process",
                    MessageBoxButtons.OK, MessageBoxIcon.Information);
                return;
            }

            string question = string.Format(Cul, T(K.CleanConfirmQuestion), BuildTargetsList(targets));
            DialogResult answer = MessageBox.Show(this, question, T(K.CleanConfirmTitle),
                MessageBoxButtons.YesNo, MessageBoxIcon.Warning, MessageBoxDefaultButton.Button2);
            if (answer != DialogResult.Yes)
            {
                return;
            }

            SetBusy(true, T(K.StatusCleaning));
            _refreshTimer.Stop();

            bool failed = false;
            bool warning = false;

            try
            {
                CleanupResult result = await Task.Run(() => DiskCleaner.Clean(targets));
                RefreshMemory(false);
                _estimate = null;

                bool recycleFailed = result.RecycleAttempted && !result.RecycleSucceeded;
                bool anySkipped = result.TotalSkipped > 0;
                warning = anySkipped || recycleFailed;

                List<string> details = new List<string>();
                if ((targets & CleanupTargets.TempFiles) != 0)
                {
                    details.Add(F(K.DetailTemp,
                        FormatFreed(result.TempBytesFreed), FilesPhrase(result.TempFilesDeleted)));
                }
                if ((targets & CleanupTargets.RecycleBin) != 0)
                {
                    if (result.RecycleSucceeded)
                    {
                        details.Add(F(K.DetailRecycle,
                            FormatFreed(result.RecycleBytesFreed), ItemsPhrase(result.RecycleItems)));
                    }
                    else
                    {
                        details.Add(F(K.DetailRecycleError, string.IsNullOrEmpty(result.RecycleError)
                            ? T(K.RecycleFailedFallback) : result.RecycleError));
                    }
                }
                if ((targets & CleanupTargets.Thumbnails) != 0)
                {
                    details.Add(F(K.DetailThumbs,
                        FormatFreed(result.ThumbBytesFreed), FilesPhrase(result.ThumbFilesDeleted)));
                }
                if ((targets & CleanupTargets.ErrorReports) != 0)
                {
                    details.Add(F(K.DetailWer,
                        FormatFreed(result.WerBytesFreed), FilesPhrase(result.WerFilesDeleted)));
                }

                string totalText = FormatFreed(result.TotalBytesFreed);
                int deletedFiles = result.TotalFilesDeleted;
                bool nothingDeleted = deletedFiles == 0 && result.RecycleBytesFreed == 0 && result.RecycleItems == 0;

                if (nothingDeleted && !warning)
                {
                    _lblCleanResult.ForeColor = Theme.TextMuted;
                    _lblCleanResult.Text = T(K.CleanNothingLabel);
                    _hasCleanResult = true;
                    AppendLog(T(K.CleanNothingLog), Theme.LogInfo);
                }
                else
                {
                    List<string> summaryParts = new List<string>();
                    summaryParts.Add(F(K.SummaryFreed, totalText));
                    if (deletedFiles > 0)
                    {
                        summaryParts.Add(F(K.SummaryDeleted, FilesPhrase(deletedFiles)));
                    }
                    if (result.RecycleSucceeded && result.RecycleItems > 0)
                    {
                        summaryParts.Add(F(K.SummaryRecycleItems, result.RecycleItems.ToString("N0", Cul)));
                    }
                    if (summaryParts.Count == 1)
                    {
                        summaryParts.Add(T(K.SummaryZeroFiles));
                    }

                    string summary = string.Join(", ", summaryParts.ToArray());
                    string labelText = char.ToUpper(summary[0], Cul) + summary.Substring(1) + ".";
                    if (anySkipped)
                    {
                        labelText += F(K.SummarySkippedSuffix, result.TotalSkipped);
                    }
                    if (recycleFailed)
                    {
                        labelText += T(K.SummaryRecycleFailedSuffix);
                    }
                    _lblCleanResult.Text = labelText;
                    _lblCleanResult.ForeColor = warning ? Theme.Warning : Theme.LogSuccess;
                    _hasCleanResult = true;

                    AppendLog(F(K.CleanDoneLog, summary),
                        warning ? Theme.LogWarning : Theme.LogSuccess);
                    if (details.Count > 0)
                    {
                        AppendLog("  " + string.Join("; ", details.ToArray()) + ".", Theme.LogInfo);
                    }
                }
            }
            catch (Exception ex)
            {
                failed = true;
                _lblCleanResult.ForeColor = Theme.LogError;
                _lblCleanResult.Text = T(K.CleanFailedLabel);
                _hasCleanResult = true;
                AppendLog(F(K.CleanFailedLog, ex.Message), Theme.LogError);
                MessageBox.Show(this, F(K.CleanFailedDialog, ex.Message),
                    "Zero Process", MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
            finally
            {
                SetBusy(false, failed ? T(K.StatusError) : (warning ? T(K.StatusDoneWarnings) : T(K.StatusDone)));
                _refreshTimer.Start();
                StartEstimateRefresh(false);
            }
        }

        private async void OnRefreshEstimateClick(object sender, EventArgs e)
        {
            if (_busy)
            {
                return;
            }

            _btnRefreshEstimate.Enabled = false;
            try
            {
                await RefreshEstimateAsync(true);
            }
            finally
            {
                if (!IsDisposed)
                {
                    _btnRefreshEstimate.Enabled = !_busy;
                }
            }
        }

        private async Task RefreshEstimateAsync(bool manual)
        {
            int version = ++_scanVersion;
            _estimate = null;
            UpdateEstimateLabel();

            try
            {
                CleanupEstimate estimate = await Task.Run(() => DiskCleaner.Scan());
                if (IsDisposed || version != _scanVersion)
                {
                    return;
                }

                _estimate = estimate;
                UpdateEstimateLabel();

                if (manual)
                {
                    CleanupTargets selected = GetSelectedTargets();
                    if (selected == CleanupTargets.None)
                    {
                        AppendLog(T(K.EstimateUpdated), Theme.LogInfo);
                    }
                    else
                    {
                        AppendLog(F(K.EstimateUpdatedFreed, FormatFreed(estimate.BytesFor(selected))), Theme.LogInfo);
                    }
                }
            }
            catch (Exception ex)
            {
                if (IsDisposed || version != _scanVersion)
                {
                    return;
                }

                _estimate = null;
                _lblEstimate.Text = T(K.EstimateFailed);
                _lblEstimate.ForeColor = Theme.Warning;
                if (manual)
                {
                    AppendLog(F(K.EstimateFailedLog, ex.Message), Theme.LogWarning);
                }
            }
        }

        private void UpdateEstimateLabel()
        {
            if (_lblEstimate == null)
            {
                return;
            }

            CleanupTargets selected = GetSelectedTargets();
            if (selected == CleanupTargets.None)
            {
                _lblEstimate.Text = T(K.EstimateSelectPrompt);
                _lblEstimate.ForeColor = Theme.TextMuted;
                return;
            }

            if (_estimate == null)
            {
                _lblEstimate.Text = T(K.EstimateScanning);
                _lblEstimate.ForeColor = Theme.TextMuted;
                return;
            }

            _lblEstimate.Text = F(K.EstimateCanFree, FormatFreed(_estimate.BytesFor(selected)));
            _lblEstimate.ForeColor = Theme.SuccessSoft;
        }

        // ----- Интерфейс и журнал -----

        private void SetBusy(bool busy, string status)
        {
            _busy = busy;

            _btnOptimize.Enabled = !busy;
            _btnClean.Enabled = !busy;
            _btnRefreshEstimate.Enabled = !busy;
            _chkTemp.Enabled = !busy;
            _chkRecycle.Enabled = !busy;
            _chkThumbs.Enabled = !busy;
            _chkWer.Enabled = !busy;
            if (_btnLanguage != null)
            {
                _btnLanguage.Enabled = !busy;
            }
            if (busy && _languageMenu != null)
            {
                _languageMenu.Close();
            }

            _lblStatus.Text = status ?? string.Empty;
            if (busy)
            {
                _busyIndicator.Visible = true;
                _busyIndicator.SetActive(true);
                _lblStatus.Location = new Point(_busyIndicator.Right + 10, 3);
            }
            else
            {
                _busyIndicator.SetActive(false);
                _lblStatus.Location = new Point(0, 3);
            }
        }

        private void OnClearLogClick(object sender, LinkLabelLinkClickedEventArgs e)
        {
            if (_rtbLog != null)
            {
                _rtbLog.Clear();
            }
        }

        private void AppendLog(string message, Color color)
        {
            if (_rtbLog == null || _rtbLog.IsDisposed)
            {
                return;
            }

            TrimLog();
            _rtbLog.SelectionStart = _rtbLog.TextLength;
            _rtbLog.SelectionLength = 0;
            _rtbLog.SelectionColor = Theme.TextDim;
            _rtbLog.AppendText(DateTime.Now.ToString("HH:mm:ss", Cul) + "   ");
            _rtbLog.SelectionColor = color;
            _rtbLog.AppendText(message + Environment.NewLine);
            _rtbLog.SelectionColor = _rtbLog.ForeColor;
            _rtbLog.ScrollToCaret();
        }

        private void TrimLog()
        {
            if (_rtbLog.Lines.Length <= 300)
            {
                return;
            }

            try
            {
                int cutLength = _rtbLog.GetFirstCharIndexFromLine(80);
                if (cutLength <= 0)
                {
                    return;
                }
                _rtbLog.ReadOnly = false;
                _rtbLog.Select(0, cutLength);
                _rtbLog.SelectedText = string.Empty;
                _rtbLog.ReadOnly = true;
            }
            catch
            {
                _rtbLog.ReadOnly = true;
            }
        }

        // ----- Форматирование (с учётом языка) -----

        private static string FormatStat(ulong bytes, int decimals)
        {
            return Localization.FormatStat(bytes, decimals);
        }

        private static string FormatFreed(long bytes)
        {
            return Localization.FormatFreed(bytes);
        }

        private static string FilesPhrase(int count)
        {
            return Localization.FilesPhrase(count);
        }

        private static string ItemsPhrase(long count)
        {
            return Localization.ItemsPhrase(count);
        }
    }
}
