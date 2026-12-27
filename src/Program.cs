using System;
using System.Threading;
using System.Windows.Forms;

namespace ZeroProcess
{
    internal static class Program
    {
        [STAThread]
        private static void Main(string[] args)
        {
            Localization.Initialize(args);

            bool createdNew;
            using (Mutex mutex = new Mutex(true, "Local\\ZeroProcessSingleInstance", out createdNew))
            {
                if (!createdNew)
                {
                    MessageBox.Show(Localization.T(K.MsgAlreadyRunning), "Zero Process",
                        MessageBoxButtons.OK, MessageBoxIcon.Information);
                    return;
                }

                Application.EnableVisualStyles();
                Application.SetCompatibleTextRenderingDefault(false);
                Application.Run(new MainForm());
            }
        }
    }
}
