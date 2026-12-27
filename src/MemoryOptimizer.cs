using System;
using System.Diagnostics;
using System.Threading;

namespace ZeroProcess
{
    internal sealed class MemoryOptimizeResult
    {
        public ulong AvailableBeforeBytes { get; set; }
        public ulong AvailableAfterBytes { get; set; }
        public int ProcessesTrimmed { get; set; }
        public int ProcessesSkipped { get; set; }
        public bool StandbyListPurged { get; set; }
        public bool StandbyRequiresAdmin { get; set; }
        public int StandbyStatus { get; set; }
        public string StandbyError { get; set; }

        public long FreedBytes
        {
            get
            {
                return AvailableAfterBytes > AvailableBeforeBytes
                    ? (long)(AvailableAfterBytes - AvailableBeforeBytes)
                    : 0L;
            }
        }
    }

    /// <summary>
    /// Сворачивает рабочие наборы процессов и очищает список ожидания (standby list).
    /// Используются штатные системные механизмы Windows без патчей и перехватов.
    /// </summary>
    internal static class MemoryOptimizer
    {
        public static MemoryOptimizeResult Optimize()
        {
            MemoryOptimizeResult result = new MemoryOptimizeResult();

            NativeMethods.MEMORYSTATUSEX before = NativeMethods.GetMemoryStatus();
            result.AvailableBeforeBytes = before.ullAvailPhys;

            bool profilePrivilege = NativeMethods.EnablePrivilege("SeProfileSingleProcessPrivilege");
            NativeMethods.EnablePrivilege("SeDebugPrivilege");

            int currentPid;
            using (Process current = Process.GetCurrentProcess())
            {
                currentPid = current.Id;
            }
            Process[] processes = Process.GetProcesses();

            foreach (Process process in processes)
            {
                try
                {
                    int pid = process.Id;
                    if (pid <= 4 || pid == currentPid)
                    {
                        continue;
                    }

                    if (TrimProcess(pid))
                    {
                        result.ProcessesTrimmed++;
                    }
                    else
                    {
                        result.ProcessesSkipped++;
                    }
                }
                catch
                {
                    result.ProcessesSkipped++;
                }
                finally
                {
                    process.Dispose();
                }
            }

            if (!profilePrivilege)
            {
                result.StandbyListPurged = false;
                result.StandbyRequiresAdmin = true;
                result.StandbyStatus = unchecked((int)0xC0000061);
                result.StandbyError = Localization.T(K.ErrStandbyNoAdmin);
            }
            else
            {
                int command = NativeMethods.MemoryPurgeStandbyList;
                int status = NativeMethods.NtSetSystemInformation(
                    NativeMethods.SystemMemoryListInformation, ref command, sizeof(int));

                result.StandbyStatus = status;
                result.StandbyListPurged = status >= 0;
                if (!result.StandbyListPurged)
                {
                    result.StandbyError = NativeMethods.GetNtStatusMessage(status);
                }
            }

            // Даём счётчикам памяти несколько миллисекунд, чтобы значение успело обновиться.
            Thread.Sleep(120);

            NativeMethods.MEMORYSTATUSEX after = NativeMethods.GetMemoryStatus();
            result.AvailableAfterBytes = after.ullAvailPhys;
            return result;
        }

        /// <summary>Сворачивает рабочий набор одного процесса.</summary>
        internal static bool TrimProcess(int pid)
        {
            IntPtr handle = NativeMethods.OpenProcess(
                NativeMethods.PROCESS_QUERY_INFORMATION | NativeMethods.PROCESS_SET_QUOTA, false, pid);
            if (handle == IntPtr.Zero)
            {
                return false;
            }

            try
            {
                return NativeMethods.EmptyWorkingSet(handle);
            }
            finally
            {
                NativeMethods.CloseHandle(handle);
            }
        }

        /// <summary>
        /// Очищает список ожидания напрямую. Возвращает true при успехе.
        /// Без привилегии SeProfileSingleProcessPrivilege завершается с ошибкой, ничего не меняя.
        /// </summary>
        internal static bool TryPurgeStandbyList(out int status)
        {
            status = 0;
            bool profilePrivilege = NativeMethods.EnablePrivilege("SeProfileSingleProcessPrivilege");
            if (!profilePrivilege)
            {
                status = unchecked((int)0xC0000061);
                return false;
            }

            int command = NativeMethods.MemoryPurgeStandbyList;
            status = NativeMethods.NtSetSystemInformation(
                NativeMethods.SystemMemoryListInformation, ref command, sizeof(int));
            return status >= 0;
        }
    }
}
