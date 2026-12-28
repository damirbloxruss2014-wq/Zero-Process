using System.Drawing;
using System.Drawing.Drawing2D;
using System.Windows.Forms;

namespace ZeroProcess
{
    /// <summary>Цвета выпадающего меню в тёмной теме приложения.</summary>
    internal sealed class DarkMenuColorTable : ProfessionalColorTable
    {
        public override Color ToolStripDropDownBackground { get { return Theme.Card; } }
        public override Color ToolStripBorder { get { return Theme.CardBorder; } }
        public override Color MenuBorder { get { return Theme.CardBorder; } }
        public override Color MenuItemBorder { get { return Color.Transparent; } }
        public override Color MenuItemSelected { get { return Theme.SecondaryHover; } }
        public override Color MenuItemSelectedGradientBegin { get { return Theme.SecondaryHover; } }
        public override Color MenuItemSelectedGradientEnd { get { return Theme.SecondaryHover; } }
        public override Color MenuItemPressedGradientBegin { get { return Theme.SecondaryHover; } }
        public override Color MenuItemPressedGradientEnd { get { return Theme.SecondaryHover; } }
        public override Color ImageMarginGradientBegin { get { return Theme.Card; } }
        public override Color ImageMarginGradientMiddle { get { return Theme.Card; } }
        public override Color ImageMarginGradientEnd { get { return Theme.Card; } }
        public override Color SeparatorDark { get { return Theme.CardBorder; } }
        public override Color SeparatorLight { get { return Theme.CardBorder; } }
    }

    /// <summary>Отрисовка выпадающего меню выбора языка.</summary>
    internal sealed class DarkMenuRenderer : ToolStripProfessionalRenderer
    {
        public DarkMenuRenderer()
            : base(new DarkMenuColorTable())
        {
            RoundedEdges = false;
        }

        protected override void OnRenderItemText(ToolStripItemTextRenderEventArgs e)
        {
            e.TextColor = e.Item.Selected ? Theme.TextPrimary : Theme.TextSecondary;
            base.OnRenderItemText(e);
        }

        protected override void OnRenderItemCheck(ToolStripItemImageRenderEventArgs e)
        {
            Rectangle r = e.ImageRectangle;
            if (r.Width <= 0 || r.Height <= 0)
            {
                return;
            }

            float cx = r.Left + r.Width / 2f;
            float cy = r.Top + r.Height / 2f;
            SmoothingMode previous = e.Graphics.SmoothingMode;
            e.Graphics.SmoothingMode = SmoothingMode.AntiAlias;
            using (Pen pen = new Pen(Theme.Accent, 2f))
            {
                pen.StartCap = LineCap.Round;
                pen.EndCap = LineCap.Round;
                pen.LineJoin = LineJoin.Round;
                e.Graphics.DrawLines(pen, new PointF[]
                {
                    new PointF(cx - 4.5f, cy + 0.5f),
                    new PointF(cx - 1.5f, cy + 3.5f),
                    new PointF(cx + 4.5f, cy - 3.5f)
                });
            }
            e.Graphics.SmoothingMode = previous;
        }
    }
}
