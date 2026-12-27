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
        private static readonly CultureInfo Ru = CultureInfo.GetCultureInfo("ru-RU");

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
                _lblLoadValue.Text = string.Format(Ru, "{0:0}%", load * 100.0);
                _lblLoadValue.ForeColor = load >= 0.85 ? Theme.Danger : (load >= 0.70 ? Theme.Warning : Theme.Accent);
                _memoryBar.Value = load;

                if (writeInitialLog && !_memoryErrorLogged)
                {
                    AppendLog(string.Format(Ru, "Система: ОЗУ {0}, доступно {1}, занято {2:0}%.",
                        FormatStat(total, 1), FormatStat(available, 1), load * 100.0), Theme.LogInfo);
                }
            }
            catch (Exception ex)
            {
                if (!_memoryErrorLogged)
                {
                    _memoryErrorLogged = true;
                    AppendLog("Не удалось получить сведения о памяти: " + ex.Message, Theme.LogWarning);
                }
            }
        }

        private async void OnOptimizeClick(object sender, EventArgs e)
        {
            if (_busy)
            {
                return;
            }

            SetBusy(true, "Оптимизация памяти…");
            _refreshTimer.Stop();

            bool failed = false;
            bool warning = false;

            try
            {
                MemoryOptimizeResult result = await Task.Run(() => MemoryOptimizer.Optimize());
                RefreshMemory(false);

                string freed = FormatFreed(result.FreedBytes);
                string beforeAfter = string.Format(Ru, "{0} → {1}",
                    FormatStat(result.AvailableBeforeBytes, 2), FormatStat(result.AvailableAfterBytes, 2));
                string processes = string.Format(Ru, "свёрнуто процессов: {0}", result.ProcessesTrimmed);
                if (result.ProcessesSkipped > 0)
                {
                    processes += string.Format(Ru, ", пропущено: {0}", result.ProcessesSkipped);
                }

                if (result.StandbyListPurged)
                {
                    _lblOptimizeResult.ForeColor = Theme.LogSuccess;
                    _lblOptimizeResult.Text = string.Format(Ru, "Освобождено {0}. Доступно: {1}.", freed, beforeAfter);
                    AppendLog(string.Format(Ru, "Оптимизация памяти: освобождено {0}; доступно {1}; {2}.",
                        freed, beforeAfter, processes), Theme.LogSuccess);
                }
                else
                {
                    warning = true;
                    string reason = string.IsNullOrEmpty(result.StandbyError) ? "неизвестная ошибка" : result.StandbyError;

                    _lblOptimizeResult.ForeColor = Theme.Warning;
                    if (reason.IndexOf("администратор", StringComparison.OrdinalIgnoreCase) >= 0)
                    {
                        _lblOptimizeResult.Text = "Рабочие наборы свёрнуты. Для очистки списка ожидания нужны права администратора.";
                    }
                    else
                    {
                        _lblOptimizeResult.Text = "Рабочие наборы свёрнуты, но список ожидания очистить не удалось.";
                    }

                    AppendLog(string.Format(Ru, "Оптимизация памяти: освобождено {0}; доступно {1}; {2}. Список ожидания не очищен: {3}.",
                        freed, beforeAfter, processes, reason), Theme.LogWarning);
                }
            }
            catch (Exception ex)
            {
                failed = true;
                _lblOptimizeResult.ForeColor = Theme.LogError;
                _lblOptimizeResult.Text = "Не удалось выполнить оптимизацию памяти.";
                AppendLog("Ошибка оптимизации памяти: " + ex.Message, Theme.LogError);
                MessageBox.Show(this, "Не удалось оптимизировать память:\n\n" + ex.Message,
                    "Zero Process", MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
            finally
            {
                SetBusy(false, failed ? "Ошибка" : (warning ? "Готово с замечаниями" : "Готово"));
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
                lines.Add("•  Временные файлы (Temp пользователя и Windows)");
            }
            if ((targets & CleanupTargets.RecycleBin) != 0)
            {
                lines.Add("•  Корзина (безвозвратное удаление)");
            }
            if ((targets & CleanupTargets.Thumbnails) != 0)
            {
                lines.Add("•  Кэш эскизов (Windows создаст его заново)");
            }
            if ((targets & CleanupTargets.ErrorReports) != 0)
            {
                lines.Add("•  Отчёты об ошибках Windows");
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
                MessageBox.Show(this, "Выберите хотя бы один пункт для очистки.", "Zero Process",
                    MessageBoxButtons.OK, MessageBoxIcon.Information);
                return;
            }

            string question = "Очистить выбранные элементы?\n\n" + BuildTargetsList(targets) +
                "\n\nФайлы будут удалены безвозвратно. Занятые системой файлы будут пропущены.";
            DialogResult answer = MessageBox.Show(this, question, "Подтверждение очистки",
                MessageBoxButtons.YesNo, MessageBoxIcon.Warning, MessageBoxDefaultButton.Button2);
            if (answer != DialogResult.Yes)
            {
                return;
            }

            SetBusy(true, "Очистка файлов…");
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
                    details.Add(string.Format(Ru, "временные файлы — {0}, удалено {1}",
                        FormatFreed(result.TempBytesFreed), FilesPhrase(result.TempFilesDeleted)));
                }
                if ((targets & CleanupTargets.RecycleBin) != 0)
                {
                    if (result.RecycleSucceeded)
                    {
                        details.Add(string.Format(Ru, "корзина — {0}, {1}",
                            FormatFreed(result.RecycleBytesFreed), ItemsPhrase(result.RecycleItems)));
                    }
                    else
                    {
                        details.Add("корзина — ошибка: " + (string.IsNullOrEmpty(result.RecycleError)
                            ? "не удалось очистить" : result.RecycleError));
                    }
                }
                if ((targets & CleanupTargets.Thumbnails) != 0)
                {
                    details.Add(string.Format(Ru, "кэш эскизов — {0}, удалено {1}",
                        FormatFreed(result.ThumbBytesFreed), FilesPhrase(result.ThumbFilesDeleted)));
                }
                if ((targets & CleanupTargets.ErrorReports) != 0)
                {
                    details.Add(string.Format(Ru, "отчёты об ошибках — {0}, удалено {1}",
                        FormatFreed(result.WerBytesFreed), FilesPhrase(result.WerFilesDeleted)));
                }

                string totalText = FormatFreed(result.TotalBytesFreed);
                int deletedFiles = result.TotalFilesDeleted;
                bool nothingDeleted = deletedFiles == 0 && result.RecycleBytesFreed == 0 && result.RecycleItems == 0;

                if (nothingDeleted && !warning)
                {
                    _lblCleanResult.ForeColor = Theme.TextMuted;
                    _lblCleanResult.Text = "Удалять нечего: выбранные категории уже пусты.";
                    AppendLog("Очистка завершена: удалять нечего, выбранные категории пусты.", Theme.LogInfo);
                }
                else
                {
                    List<string> summaryParts = new List<string>();
                    summaryParts.Add("освобождено " + totalText);
                    if (deletedFiles > 0)
                    {
                        summaryParts.Add("удалено " + FilesPhrase(deletedFiles));
                    }
                    if (result.RecycleSucceeded && result.RecycleItems > 0)
                    {
                        summaryParts.Add("очищено элементов корзины: " + result.RecycleItems.ToString("N0", Ru));
                    }
                    if (summaryParts.Count == 1)
                    {
                        summaryParts.Add("удалено 0 файлов");
                    }

                    string summary = string.Join(", ", summaryParts.ToArray());
                    string labelText = char.ToUpper(summary[0], Ru) + summary.Substring(1) + ".";
                    if (anySkipped)
                    {
                        labelText += string.Format(Ru, " Пропущено: {0}.", result.TotalSkipped);
                    }
                    if (recycleFailed)
                    {
                        labelText += " Корзина не очищена.";
                    }
                    _lblCleanResult.Text = labelText;
                    _lblCleanResult.ForeColor = warning ? Theme.Warning : Theme.LogSuccess;

                    AppendLog("Очистка завершена: " + summary + ".",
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
                _lblCleanResult.Text = "Не удалось выполнить очистку.";
                AppendLog("Ошибка очистки: " + ex.Message, Theme.LogError);
                MessageBox.Show(this, "Не удалось выполнить очистку:\n\n" + ex.Message,
                    "Zero Process", MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
            finally
            {
                SetBusy(false, failed ? "Ошибка" : (warning ? "Готово с замечаниями" : "Готово"));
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
                        AppendLog("Оценка объёма обновлена.", Theme.LogInfo);
                    }
                    else
                    {
                        AppendLog("Оценка объёма обновлена: можно освободить ≈ " +
                            FormatFreed(estimate.BytesFor(selected)) + ".", Theme.LogInfo);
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
                _lblEstimate.Text = "Не удалось оценить объём";
                _lblEstimate.ForeColor = Theme.Warning;
                if (manual)
                {
                    AppendLog("Не удалось оценить объём файлов: " + ex.Message, Theme.LogWarning);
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
                _lblEstimate.Text = "Выберите, что очистить";
                _lblEstimate.ForeColor = Theme.TextMuted;
                return;
            }

            if (_estimate == null)
            {
                _lblEstimate.Text = "Оценка объёма…";
                _lblEstimate.ForeColor = Theme.TextMuted;
                return;
            }

            _lblEstimate.Text = "Можно освободить: ≈ " + FormatFreed(_estimate.BytesFor(selected));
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
            _rtbLog.AppendText(DateTime.Now.ToString("HH:mm:ss", Ru) + "   ");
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

        // ----- Форматирование -----

        private static string FormatStat(ulong bytes, int decimals)
        {
            const double GiB = 1024.0 * 1024.0 * 1024.0;
            const double MiB = 1024.0 * 1024.0;
            if (bytes >= 1073741824UL)
            {
                return (bytes / GiB).ToString("N" + decimals, Ru) + " ГБ";
            }
            return (bytes / MiB).ToString("N0", Ru) + " МБ";
        }

        private static string FormatFreed(long bytes)
        {
            const double GiB = 1024.0 * 1024.0 * 1024.0;
            const double MiB = 1024.0 * 1024.0;
            if (bytes <= 0L)
            {
                return "0 МБ";
            }
            if (bytes >= 1024L * 1024L * 1024L)
            {
                return (bytes / GiB).ToString("N2", Ru) + " ГБ";
            }
            if (bytes >= 10L * 1024L * 1024L)
            {
                return Math.Round(bytes / MiB).ToString("N0", Ru) + " МБ";
            }
            if (bytes >= 1024L * 1024L)
            {
                return (bytes / MiB).ToString("N1", Ru) + " МБ";
            }
            long kilobytes = Math.Max(1L, (long)Math.Round(bytes / 1024.0));
            return kilobytes.ToString("N0", Ru) + " КБ";
        }

        private static string FilesPhrase(int count)
        {
            return count.ToString("N0", Ru) + " " + Plural(count, "файл", "файла", "файлов");
        }

        private static string ItemsPhrase(long count)
        {
            int mod10 = (int)(count % 10L);
            int mod100 = (int)(count % 100L);
            string word;
            if (mod10 == 1 && mod100 != 11)
            {
                word = "элемент";
            }
            else if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14))
            {
                word = "элемента";
            }
            else
            {
                word = "элементов";
            }
            return count.ToString("N0", Ru) + " " + word;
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
    }
}
