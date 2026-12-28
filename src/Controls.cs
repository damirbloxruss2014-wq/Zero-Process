using System;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Windows.Forms;

namespace ZeroProcess
{
    /// <summary>Панель с закруглёнными углами и тонкой рамкой.</summary>
    internal sealed class CardPanel : Panel
    {
        public int CornerRadius { get; set; }
        public Color FillColor { get; set; }
        public Color BorderColor { get; set; }

        public CardPanel()
        {
            CornerRadius = 14;
            FillColor = Theme.Card;
            BorderColor = Theme.CardBorder;
            BackColor = Theme.Card;
            SetStyle(ControlStyles.UserPaint | ControlStyles.AllPaintingInWmPaint |
                     ControlStyles.OptimizedDoubleBuffer | ControlStyles.ResizeRedraw, true);
        }

        protected override void OnPaint(PaintEventArgs e)
        {
            Graphics g = e.Graphics;
            g.SmoothingMode = SmoothingMode.AntiAlias;
            Color parentColor = Parent != null ? Parent.BackColor : Theme.Background;
            g.Clear(parentColor);

            RectangleF rect = new RectangleF(0f, 0f, Width - 1f, Height - 1f);
            using (GraphicsPath path = Theme.RoundedRect(rect, CornerRadius))
            using (SolidBrush fill = new SolidBrush(FillColor))
            using (Pen border = new Pen(BorderColor, 1f))
            {
                g.FillPath(fill, path);
                g.DrawPath(border, path);
            }
        }
    }

    /// <summary>Кнопка с закруглёнными углами и собственной отрисовкой состояний.</summary>
    internal sealed class RoundedButton : Button
    {
        private bool _hover;
        private bool _pressed;

        public Color NormalColor { get; set; }
        public Color HoverColor { get; set; }
        public Color PressedColor { get; set; }
        public Color NormalTextColor { get; set; }
        public Color DisabledColor { get; set; }
        public Color DisabledTextColor { get; set; }
        public Color BorderColor { get; set; }
        public int CornerRadius { get; set; }
        public bool ShowArrow { get; set; }

        public RoundedButton()
        {
            SetStyle(ControlStyles.UserPaint | ControlStyles.AllPaintingInWmPaint |
                     ControlStyles.OptimizedDoubleBuffer | ControlStyles.ResizeRedraw |
                     ControlStyles.SupportsTransparentBackColor, true);
            FlatStyle = FlatStyle.Flat;
            FlatAppearance.BorderSize = 0;
            UseMnemonic = false;
            Font = new Font(Localization.UiFontFamily, 9.5f, FontStyle.Bold);
            Cursor = Cursors.Hand;
            CornerRadius = 8;

            NormalColor = Theme.Accent;
            HoverColor = Theme.AccentHover;
            PressedColor = Theme.AccentPressed;
            NormalTextColor = Theme.AccentDarkText;
            DisabledColor = Theme.DisabledFill;
            DisabledTextColor = Theme.DisabledText;
            BorderColor = Color.Transparent;
            BackColor = Theme.Card;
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
            _pressed = false;
            Invalidate();
            base.OnMouseLeave(e);
        }

        protected override void OnMouseDown(MouseEventArgs e)
        {
            if (e.Button == MouseButtons.Left)
            {
                _pressed = true;
                Invalidate();
            }
            base.OnMouseDown(e);
        }

        protected override void OnMouseUp(MouseEventArgs e)
        {
            _pressed = false;
            Invalidate();
            base.OnMouseUp(e);
        }

        protected override void OnEnabledChanged(EventArgs e)
        {
            _hover = false;
            _pressed = false;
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

            Color parentColor = Parent != null ? Parent.BackColor : Theme.Card;
            g.Clear(parentColor);

            Color fill;
            Color textColor;
            if (!Enabled)
            {
                fill = DisabledColor;
                textColor = DisabledTextColor;
            }
            else if (_pressed && _hover)
            {
                fill = PressedColor;
                textColor = NormalTextColor;
            }
            else if (_hover)
            {
                fill = HoverColor;
                textColor = NormalTextColor;
            }
            else
            {
                fill = NormalColor;
                textColor = NormalTextColor;
            }

            RectangleF rect = new RectangleF(0f, 0f, Width - 1f, Height - 1f);
            using (GraphicsPath path = Theme.RoundedRect(rect, CornerRadius))
            using (SolidBrush brush = new SolidBrush(fill))
            {
                g.FillPath(brush, path);
                if (BorderColor != Color.Transparent)
                {
                    Color borderColor = Enabled ? BorderColor : Theme.CardBorder;
                    using (Pen pen = new Pen(borderColor, 1f))
                    {
                        g.DrawPath(pen, path);
                    }
                }
            }

            Rectangle textRect = ClientRectangle;
            if (ShowArrow)
            {
                textRect = new Rectangle(6, 0, Math.Max(0, Width - 26), Height);
                float cx = Width - 14f;
                float cy = Height / 2f;
                using (Pen arrow = new Pen(textColor, 1.6f))
                {
                    arrow.StartCap = LineCap.Round;
                    arrow.EndCap = LineCap.Round;
                    arrow.LineJoin = LineJoin.Round;
                    g.DrawLines(arrow, new PointF[]
                    {
                        new PointF(cx - 4f, cy - 2f),
                        new PointF(cx, cy + 2f),
                        new PointF(cx + 4f, cy - 2f)
                    });
                }
            }

            TextRenderer.DrawText(g, Text, Font, textRect, textColor,
                TextFormatFlags.HorizontalCenter | TextFormatFlags.VerticalCenter |
                TextFormatFlags.SingleLine | TextFormatFlags.NoPrefix |
                TextFormatFlags.EndEllipsis);

            if (Focused && Enabled && ShowFocusCues)
            {
                Rectangle focusRect = Rectangle.Inflate(ClientRectangle, -4, -4);
                using (GraphicsPath path = Theme.RoundedRect(focusRect, Math.Max(2, CornerRadius - 3)))
                using (Pen pen = new Pen(Color.FromArgb(150, textColor), 1f))
                {
                    pen.DashStyle = DashStyle.Dot;
                    g.DrawPath(pen, path);
                }
            }
        }
    }

    /// <summary>Индикатор заполнения физической памяти.</summary>
    internal sealed class MemoryBar : Control
    {
        private double _value;

        public double Value
        {
            get { return _value; }
            set
            {
                double clamped = Math.Max(0.0, Math.Min(1.0, value));
                if (Math.Abs(clamped - _value) > 0.0005)
                {
                    _value = clamped;
                    Invalidate();
                }
            }
        }

        public MemoryBar()
        {
            SetStyle(ControlStyles.UserPaint | ControlStyles.AllPaintingInWmPaint |
                     ControlStyles.OptimizedDoubleBuffer | ControlStyles.ResizeRedraw |
                     ControlStyles.SupportsTransparentBackColor, true);
            BackColor = Theme.Card;
            TabStop = false;
        }

        protected override void OnPaint(PaintEventArgs e)
        {
            Graphics g = e.Graphics;
            g.SmoothingMode = SmoothingMode.AntiAlias;
            g.Clear(BackColor);

            float width = Width;
            float height = Height;
            if (width < 2f || height < 2f)
            {
                return;
            }

            float radius = (height - 1f) / 2f;
            RectangleF track = new RectangleF(0f, 0f, width - 1f, height - 1f);
            using (GraphicsPath trackPath = Theme.RoundedRect(track, radius))
            using (SolidBrush trackBrush = new SolidBrush(Theme.BarTrack))
            {
                g.FillPath(trackBrush, trackPath);
            }

            if (_value <= 0.001)
            {
                return;
            }

            float fillWidth = (float)((width - 1f) * _value);
            float minWidth = Math.Min(height - 1f, width - 1f);
            if (fillWidth < minWidth)
            {
                fillWidth = minWidth;
            }

            Color light;
            Color dark;
            if (_value >= 0.85)
            {
                light = Color.FromArgb(248, 113, 113);
                dark = Color.FromArgb(220, 38, 38);
            }
            else if (_value >= 0.70)
            {
                light = Color.FromArgb(251, 191, 36);
                dark = Color.FromArgb(217, 119, 6);
            }
            else
            {
                light = Color.FromArgb(56, 189, 248);
                dark = Color.FromArgb(37, 99, 235);
            }

            RectangleF fill = new RectangleF(0f, 0f, fillWidth, height - 1f);
            using (GraphicsPath fillPath = Theme.RoundedRect(fill, Math.Min(radius, fillWidth / 2f)))
            using (LinearGradientBrush brush = new LinearGradientBrush(
                new RectangleF(0f, 0f, Math.Max(fillWidth, 2f), height), dark, light, LinearGradientMode.Horizontal))
            {
                g.FillPath(brush, fillPath);
            }
        }
    }
}
