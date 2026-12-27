using System.Drawing;
using System.Drawing.Drawing2D;

namespace ZeroProcess
{
    /// <summary>
    /// Цветовая палитра и общие графические примитивы интерфейса.
    /// </summary>
    internal static class Theme
    {
        public static readonly Color Background = Color.FromArgb(10, 17, 32);
        public static readonly Color Card = Color.FromArgb(17, 28, 47);
        public static readonly Color CardBorder = Color.FromArgb(30, 45, 70);

        public static readonly Color TextPrimary = Color.FromArgb(241, 245, 249);
        public static readonly Color TextSecondary = Color.FromArgb(203, 213, 225);
        public static readonly Color TextMuted = Color.FromArgb(148, 163, 184);
        public static readonly Color TextDim = Color.FromArgb(116, 139, 168);

        public static readonly Color Accent = Color.FromArgb(56, 189, 248);
        public static readonly Color AccentHover = Color.FromArgb(125, 211, 252);
        public static readonly Color AccentPressed = Color.FromArgb(14, 165, 233);
        public static readonly Color AccentSoft = Color.FromArgb(125, 211, 252);
        public static readonly Color AccentDarkText = Color.FromArgb(8, 47, 73);

        public static readonly Color Success = Color.FromArgb(52, 211, 153);
        public static readonly Color SuccessHover = Color.FromArgb(110, 231, 183);
        public static readonly Color SuccessPressed = Color.FromArgb(16, 185, 129);
        public static readonly Color SuccessSoft = Color.FromArgb(110, 231, 183);
        public static readonly Color SuccessDarkText = Color.FromArgb(5, 46, 34);

        public static readonly Color Warning = Color.FromArgb(251, 191, 36);
        public static readonly Color Danger = Color.FromArgb(248, 113, 113);

        public static readonly Color BarTrack = Color.FromArgb(31, 47, 73);

        public static readonly Color LogInfo = Color.FromArgb(148, 163, 184);
        public static readonly Color LogText = Color.FromArgb(203, 213, 225);
        public static readonly Color LogSuccess = Color.FromArgb(110, 231, 183);
        public static readonly Color LogWarning = Color.FromArgb(252, 211, 77);
        public static readonly Color LogError = Color.FromArgb(252, 165, 165);

        public static readonly Color DisabledFill = Color.FromArgb(30, 44, 68);
        public static readonly Color DisabledText = Color.FromArgb(100, 116, 139);

        public static readonly Color SecondaryFill = Color.FromArgb(24, 42, 68);
        public static readonly Color SecondaryHover = Color.FromArgb(34, 57, 91);
        public static readonly Color SecondaryPressed = Color.FromArgb(18, 32, 54);
        public static readonly Color SecondaryBorder = Color.FromArgb(45, 70, 107);
        public static readonly Color SecondaryText = Color.FromArgb(186, 230, 253);

        /// <summary>Создаёт путь прямоугольника со скруглёнными углами.</summary>
        public static GraphicsPath RoundedRect(RectangleF rect, float radius)
        {
            GraphicsPath path = new GraphicsPath();
            if (rect.Width <= 0f || rect.Height <= 0f)
            {
                return path;
            }

            float diameter = radius * 2f;
            if (diameter <= 0.1f)
            {
                path.AddRectangle(rect);
                path.CloseFigure();
                return path;
            }

            if (diameter > rect.Width)
            {
                diameter = rect.Width;
            }
            if (diameter > rect.Height)
            {
                diameter = rect.Height;
            }

            path.AddArc(rect.X, rect.Y, diameter, diameter, 180f, 90f);
            path.AddArc(rect.Right - diameter, rect.Y, diameter, diameter, 270f, 90f);
            path.AddArc(rect.Right - diameter, rect.Bottom - diameter, diameter, diameter, 0f, 90f);
            path.AddArc(rect.X, rect.Bottom - diameter, diameter, diameter, 90f, 90f);
            path.CloseFigure();
            return path;
        }
    }
}
