using System;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Windows.Forms;

namespace ZeroProcess
{
    /// <summary>Флажок в тёмной теме приложения.</summary>
    internal sealed class ThemedCheckBox : CheckBox
    {
        private bool _hover;

        public ThemedCheckBox()
        {
            SetStyle(ControlStyles.UserPaint | ControlStyles.AllPaintingInWmPaint |
                     ControlStyles.OptimizedDoubleBuffer | ControlStyles.ResizeRedraw |
                     ControlStyles.SupportsTransparentBackColor, true);
            AutoSize = false;
            Font = new Font(Localization.UiFontFamily, 8.75f);
            ForeColor = Theme.TextSecondary;
            BackColor = Theme.Card;
            Cursor = Cursors.Hand;
        }

        protected override void OnMouseEnter(EventArgs e)
        {
            _hover = true;
            Invalidate();
            base.OnMouseEnter(e);
        }

        protected override void OnMouseLeave(EventArgs e)
        {
            _hover = false;
            Invalidate();
            base.OnMouseLeave(e);
        }

        protected override void OnCheckedChanged(EventArgs e)
        {
            Invalidate();
            base.OnCheckedChanged(e);
        }

        protected override void OnEnabledChanged(EventArgs e)
        {
            Invalidate();
            base.OnEnabledChanged(e);
        }

        protected override void OnGotFocus(EventArgs e)
        {
            Invalidate();
            base.OnGotFocus(e);
        }

        protected override void OnLostFocus(EventArgs e)
        {
            Invalidate();
            base.OnLostFocus(e);
        }

        protected override void OnPaint(PaintEventArgs e)
        {
            Graphics g = e.Graphics;
            g.SmoothingMode = SmoothingMode.AntiAlias;
            g.Clear(BackColor);

            float boxSize = 16f;
            RectangleF boxRect = new RectangleF(0.5f, (Height - boxSize) / 2f, boxSize - 1f, boxSize - 1f);

            Color boxFill;
            Color boxBorder;
            if (!Enabled)
            {
                boxFill = Theme.DisabledFill;
                boxBorder = Theme.CardBorder;
            }
            else if (Checked)
            {
                boxFill = _hover ? Theme.AccentHover : Theme.Accent;
                boxBorder = boxFill;
            }
            else
            {
                boxFill = Color.FromArgb(13, 25, 44);
                boxBorder = _hover ? Theme.Accent : Color.FromArgb(71, 95, 130);
            }

            using (GraphicsPath path = Theme.RoundedRect(boxRect, 4f))
            using (SolidBrush fill = new SolidBrush(boxFill))
            using (Pen border = new Pen(boxBorder, 1.2f))
            {
                g.FillPath(fill, path);
                g.DrawPath(border, path);
            }

            if (Checked)
            {
                float cy = Height / 2f;
                using (Pen check = new Pen(Enabled ? Theme.AccentDarkText : Color.FromArgb(120, 140, 165), 2f))
                {
                    check.StartCap = LineCap.Round;
                    check.EndCap = LineCap.Round;
                    check.LineJoin = LineJoin.Round;
                    PointF[] points = new PointF[]
                    {
                        new PointF(4.2f, cy + 0.2f),
                        new PointF(7.0f, cy + 3.0f),
                        new PointF(12.4f, cy - 3.0f)
                    };
                    g.DrawLines(check, points);
                }
            }

            int textX = (int)boxSize + 8;
            Rectangle textRect = new Rectangle(textX, 0, Math.Max(0, Width - textX), Height);
            Color textColor = Enabled ? (_hover ? Theme.TextPrimary : ForeColor) : Theme.DisabledText;
            TextRenderer.DrawText(g, Text, Font, textRect, textColor,
                TextFormatFlags.Left | TextFormatFlags.VerticalCenter |
                TextFormatFlags.SingleLine | TextFormatFlags.NoPrefix |
                TextFormatFlags.EndEllipsis);

            if (Focused && ShowFocusCues)
            {
                ControlPaint.DrawFocusRectangle(g, new Rectangle(0, 0, Width, Height - 1), Theme.TextPrimary, BackColor);
            }
        }
    }

    /// <summary>Небольшой бегущий индикатор выполнения работы.</summary>
    internal sealed class BusyIndicator : Control
    {
        private readonly Timer _timer;
        private float _phase;

        public BusyIndicator()
        {
            SetStyle(ControlStyles.UserPaint | ControlStyles.AllPaintingInWmPaint |
                     ControlStyles.OptimizedDoubleBuffer | ControlStyles.ResizeRedraw |
                     ControlStyles.SupportsTransparentBackColor, true);
            BackColor = Theme.Background;
            TabStop = false;
            Size = new Size(96, 6);

            _timer = new Timer();
            _timer.Interval = 15;
            _timer.Tick += delegate
            {
                _phase += 0.03f;
                if (_phase > 1f)
                {
                    _phase -= 1f;
                }
                Invalidate();
            };
        }

        public void SetActive(bool active)
        {
            if (active)
            {
                _phase = 0f;
                _timer.Start();
            }
            else
            {
                _timer.Stop();
            }
            Visible = active;
            Invalidate();
        }

        protected override void Dispose(bool disposing)
        {
            if (disposing)
            {
                _timer.Dispose();
            }
            base.Dispose(disposing);
        }

        protected override void OnPaint(PaintEventArgs e)
        {
            Graphics g = e.Graphics;
            g.SmoothingMode = SmoothingMode.AntiAlias;
            Color parentColor = Parent != null ? Parent.BackColor : Theme.Background;
            g.Clear(parentColor);

            float width = Width;
            float height = Height;
            if (width < 4f || height < 2f)
            {
                return;
            }

            RectangleF track = new RectangleF(0f, 0f, width - 1f, height - 1f);
            using (GraphicsPath trackPath = Theme.RoundedRect(track, (height - 1f) / 2f))
            using (SolidBrush trackBrush = new SolidBrush(Theme.BarTrack))
            {
                g.FillPath(trackBrush, trackPath);
            }

            float segmentWidth = width * 0.34f;
            float t = (float)(0.5 - 0.5 * Math.Cos(_phase * Math.PI * 2.0));
            float x = (width - 1f - segmentWidth) * t;
            RectangleF segment = new RectangleF(x, 0f, segmentWidth, height - 1f);
            using (GraphicsPath segmentPath = Theme.RoundedRect(segment, (height - 1f) / 2f))
            using (SolidBrush segmentBrush = new SolidBrush(Theme.Accent))
            {
                g.FillPath(segmentBrush, segmentPath);
            }
        }
    }
}
