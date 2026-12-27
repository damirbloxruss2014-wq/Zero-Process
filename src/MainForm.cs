using System;
using System.Drawing;
using System.Windows.Forms;

namespace ZeroProcess
{
    /// <summary>Главное окно программы. Логика действий — в MainForm.Actions.cs.</summary>
    internal sealed partial class MainForm : Form
    {
        private const int CardDesignWidth = 432;

        private readonly Timer _refreshTimer;
        private bool _busy;
        private CleanupEstimate _estimate;
        private int _scanVersion;
        private bool _memoryErrorLogged;

        private Label _lblTotalValue;
        private Label _lblUsedValue;
        private Label _lblAvailValue;
        private Label _lblLoadValue;
        private MemoryBar _memoryBar;

        private RoundedButton _btnOptimize;
        private RoundedButton _btnClean;
        private RoundedButton _btnRefreshEstimate;
        private ThemedCheckBox _chkTemp;
        private ThemedCheckBox _chkRecycle;
        private ThemedCheckBox _chkThumbs;
        private ThemedCheckBox _chkWer;
        private Label _lblEstimate;
        private Label _lblMemHint;
        private Label _lblOptimizeResult;
        private Label _lblCleanResult;

        private RichTextBox _rtbLog;
        private LinkLabel _lnkClearLog;
        private Label _lblStatus;
        private Label _lblFooterHint;
        private Label _lblAdmin;
        private BusyIndicator _busyIndicator;

        public MainForm()
        {
            InitializeForm();
            BuildUi();

            AppendLog("Zero Process запущен. Все операции выполняются локально на этом компьютере.", Theme.LogInfo);

            _refreshTimer = new Timer();
            _refreshTimer.Interval = 1500;
            _refreshTimer.Tick += delegate { RefreshMemory(false); };

            Shown += OnShown;
            FormClosing += OnFormClosing;
        }

        private void InitializeForm()
        {
            AutoScaleDimensions = new SizeF(96f, 96f);
            AutoScaleMode = AutoScaleMode.Dpi;

            Text = "Zero Process — очистка и оптимизация памяти";
            Font = new Font("Segoe UI", 9f);
            BackColor = Theme.Background;
            ForeColor = Theme.TextPrimary;
            ClientSize = new Size(920, 640);
            MinimumSize = new Size(900, 660);
            StartPosition = FormStartPosition.CenterScreen;
            DoubleBuffered = true;

            try
            {
                Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath);
            }
            catch
            {
                // Без иконки приложение продолжит работать.
            }
        }

        private void BuildUi()
        {
            SuspendLayout();
            Padding = new Padding(20);

            TableLayoutPanel root = new TableLayoutPanel();
            root.Dock = DockStyle.Fill;
            root.BackColor = Theme.Background;
            root.Margin = new Padding(0);
            root.Padding = new Padding(0);
            root.ColumnCount = 1;
            root.RowCount = 5;
            root.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 100f));
            root.RowStyles.Add(new RowStyle(SizeType.Absolute, 42f));
            root.RowStyles.Add(new RowStyle(SizeType.Absolute, 144f));
            root.RowStyles.Add(new RowStyle(SizeType.Absolute, 250f));
            root.RowStyles.Add(new RowStyle(SizeType.Percent, 100f));
            root.RowStyles.Add(new RowStyle(SizeType.Absolute, 24f));

            root.Controls.Add(BuildHeader(), 0, 0);
            root.Controls.Add(BuildMemoryCard(), 0, 1);
            root.Controls.Add(BuildActions(), 0, 2);
            root.Controls.Add(BuildLogCard(), 0, 3);
            root.Controls.Add(BuildFooter(), 0, 4);

            Controls.Add(root);
            ResumeLayout(true);
        }

        private static Label CreateLabel(string text, float fontSize, FontStyle fontStyle, Color foreColor, Color backColor)
        {
            Label label = new Label();
            label.Text = text;
            label.Font = new Font("Segoe UI", fontSize, fontStyle);
            label.ForeColor = foreColor;
            label.BackColor = backColor;
            label.AutoSize = false;
            label.UseMnemonic = false;
            return label;
        }

        private Panel BuildHeader()
        {
            Panel panel = new Panel();
            panel.Dock = DockStyle.Fill;
            panel.Margin = new Padding(0);
            panel.BackColor = Theme.Background;

            Label title = CreateLabel("Zero Process", 19f, FontStyle.Bold, Theme.TextPrimary, Theme.Background);
            title.AutoSize = true;
            title.Location = new Point(0, 0);

            Label subtitle = CreateLabel("Оптимизатор и очиститель памяти Windows", 8.75f, FontStyle.Regular, Theme.TextMuted, Theme.Background);
            subtitle.AutoSize = true;
            subtitle.Location = new Point(2, 30);

            _lblAdmin = CreateLabel(string.Empty, 8.5f, FontStyle.Bold, Theme.SuccessSoft, Theme.Background);
            _lblAdmin.AutoSize = true;
            _lblAdmin.TextAlign = ContentAlignment.MiddleRight;
            if (NativeMethods.IsAdministrator())
            {
                _lblAdmin.Text = "●  Режим администратора";
                _lblAdmin.ForeColor = Theme.SuccessSoft;
            }
            else
            {
                _lblAdmin.Text = "●  Ограниченный режим";
                _lblAdmin.ForeColor = Theme.Warning;
            }
            _lblAdmin.Location = new Point(520, 13);

            panel.Resize += delegate
            {
                _lblAdmin.Location = new Point(Math.Max(0, panel.ClientSize.Width - _lblAdmin.Width), 13);
            };

            panel.Controls.Add(title);
            panel.Controls.Add(subtitle);
            panel.Controls.Add(_lblAdmin);
            return panel;
        }

        private CardPanel BuildMemoryCard()
        {
            CardPanel card = new CardPanel();
            card.Dock = DockStyle.Fill;
            card.Margin = new Padding(0, 8, 0, 8);
            card.Padding = new Padding(16, 9, 16, 12);

            Panel head = new Panel();
            head.Dock = DockStyle.Top;
            head.Height = 18;
            head.BackColor = Theme.Card;

            Label caption = CreateLabel("ОПЕРАТИВНАЯ ПАМЯТЬ", 8f, FontStyle.Bold, Theme.AccentSoft, Theme.Card);
            caption.AutoSize = true;
            caption.Dock = DockStyle.Left;
            caption.TextAlign = ContentAlignment.MiddleLeft;

            Label auto = CreateLabel("Обновляется автоматически", 8.25f, FontStyle.Regular, Theme.TextDim, Theme.Card);
            auto.AutoSize = true;
            auto.Dock = DockStyle.Right;
            auto.TextAlign = ContentAlignment.MiddleRight;

            head.Controls.Add(caption);
            head.Controls.Add(auto);

            TableLayoutPanel stats = new TableLayoutPanel();
            stats.Dock = DockStyle.Top;
            stats.Height = 52;
            stats.BackColor = Theme.Card;
            stats.Margin = new Padding(0);
            stats.Padding = new Padding(0);
            stats.ColumnCount = 4;
            stats.RowCount = 2;
            for (int i = 0; i < 4; i++)
            {
                stats.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 25f));
            }
            stats.RowStyles.Add(new RowStyle(SizeType.Absolute, 17f));
            stats.RowStyles.Add(new RowStyle(SizeType.Percent, 100f));

            AddStat(stats, 0, "Всего ОЗУ", Theme.TextPrimary, out _lblTotalValue);
            AddStat(stats, 1, "Используется", Theme.TextPrimary, out _lblUsedValue);
            AddStat(stats, 2, "Доступно", Theme.SuccessSoft, out _lblAvailValue);
            AddStat(stats, 3, "Занято", Theme.Accent, out _lblLoadValue);

            _memoryBar = new MemoryBar();
            _memoryBar.Dock = DockStyle.Bottom;
            _memoryBar.Height = 10;
            _memoryBar.BackColor = Theme.Card;

            // Порядок добавления важен для докинга: последний добавленный панель сверху.
            card.Controls.Add(_memoryBar);
            card.Controls.Add(stats);
            card.Controls.Add(head);
            return card;
        }

        private static void AddStat(TableLayoutPanel stats, int column, string captionText, Color valueColor, out Label valueLabel)
        {
            Label caption = CreateLabel(captionText, 8.25f, FontStyle.Regular, Theme.TextMuted, Theme.Card);
            caption.Dock = DockStyle.Fill;
            caption.Margin = new Padding(0);
            caption.TextAlign = ContentAlignment.BottomLeft;

            Label value = CreateLabel("—", 17f, FontStyle.Bold, valueColor, Theme.Card);
            value.Dock = DockStyle.Fill;
            value.Margin = new Padding(0);
            value.TextAlign = ContentAlignment.TopLeft;

            stats.Controls.Add(caption, column, 0);
            stats.Controls.Add(value, column, 1);
            valueLabel = value;
        }

        private TableLayoutPanel BuildActions()
        {
            TableLayoutPanel layout = new TableLayoutPanel();
            layout.Dock = DockStyle.Fill;
            layout.Margin = new Padding(0);
            layout.Padding = new Padding(0);
            layout.BackColor = Theme.Background;
            layout.ColumnCount = 2;
            layout.RowCount = 1;
            layout.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 50f));
            layout.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 50f));
            layout.RowStyles.Add(new RowStyle(SizeType.Percent, 100f));

            CardPanel optimize = BuildOptimizeCard();
            optimize.Dock = DockStyle.Fill;
            optimize.Margin = new Padding(0, 0, 8, 10);

            CardPanel cleanup = BuildCleanupCard();
            cleanup.Dock = DockStyle.Fill;
            cleanup.Margin = new Padding(8, 0, 0, 10);

            layout.Controls.Add(optimize, 0, 0);
            layout.Controls.Add(cleanup, 1, 0);
            return layout;
        }

        private static RoundedButton CreatePrimaryButton(string text, int width)
        {
            RoundedButton button = new RoundedButton();
            button.Text = text;
            button.Size = new Size(width, 38);
            button.NormalColor = Theme.Accent;
            button.HoverColor = Theme.AccentHover;
            button.PressedColor = Theme.AccentPressed;
            button.NormalTextColor = Theme.AccentDarkText;
            return button;
        }

        private CardPanel BuildOptimizeCard()
        {
            CardPanel card = new CardPanel();
            // Ширина на этапе проектирования: от неё рассчитываются отступы для Anchor Left|Right.
            card.Size = new Size(CardDesignWidth, 240);
            card.BackColor = Theme.Card;

            Label caption = CreateLabel("ОПЕРАТИВНАЯ ПАМЯТЬ", 8f, FontStyle.Bold, Theme.AccentSoft, Theme.Card);
            caption.AutoSize = true;
            caption.Location = new Point(16, 12);

            Label title = CreateLabel("Оптимизировать память", 13f, FontStyle.Bold, Theme.TextPrimary, Theme.Card);
            title.AutoSize = true;
            title.Location = new Point(15, 28);

            Label description = CreateLabel(
                "Сворачивает рабочие наборы процессов и очищает список ожидания (standby list), возвращая память системе.",
                8.75f, FontStyle.Regular, Theme.TextMuted, Theme.Card);
            description.Location = new Point(16, 60);
            description.Size = new Size(CardDesignWidth - 32, 44);
            description.Anchor = AnchorStyles.Top | AnchorStyles.Left;

            _lblMemHint = CreateLabel("Обычно занимает 1–2 секунды", 8.25f, FontStyle.Regular, Theme.TextDim, Theme.Card);
            _lblMemHint.Location = new Point(16, 117);
            _lblMemHint.Size = new Size(CardDesignWidth - 32, 22);
            _lblMemHint.Anchor = AnchorStyles.Top | AnchorStyles.Left;
            _lblMemHint.TextAlign = ContentAlignment.MiddleLeft;

            _btnOptimize = CreatePrimaryButton("Оптимизировать память", 218);
            _btnOptimize.Location = new Point(16, 144);
            _btnOptimize.TabIndex = 0;
            _btnOptimize.Click += OnOptimizeClick;

            _lblOptimizeResult = CreateLabel("Результат появится здесь после оптимизации.", 8.5f, FontStyle.Regular, Theme.TextDim, Theme.Card);
            _lblOptimizeResult.Location = new Point(16, 192);
            _lblOptimizeResult.Size = new Size(CardDesignWidth - 32, 38);
            _lblOptimizeResult.Anchor = AnchorStyles.Top | AnchorStyles.Left;
            _lblOptimizeResult.TextAlign = ContentAlignment.MiddleLeft;

            // Ширину текстовых блоков задаём вручную: привязки Left|Right зависят от порядка layout-событий.
            card.Resize += delegate
            {
                int innerWidth = Math.Max(120, card.ClientSize.Width - description.Left * 2);
                description.Width = innerWidth;
                _lblMemHint.Width = innerWidth;
                _lblOptimizeResult.Width = innerWidth;
            };

            card.Controls.Add(caption);
            card.Controls.Add(title);
            card.Controls.Add(description);
            card.Controls.Add(_lblMemHint);
            card.Controls.Add(_btnOptimize);
            card.Controls.Add(_lblOptimizeResult);
            return card;
        }

        private ThemedCheckBox CreateCheckBox(string text, Point location, Size size, bool isChecked, int tabIndex)
        {
            ThemedCheckBox checkBox = new ThemedCheckBox();
            checkBox.Text = text;
            checkBox.Location = location;
            checkBox.Size = size;
            checkBox.Checked = isChecked;
            checkBox.TabIndex = tabIndex;
            checkBox.CheckedChanged += OnCleanTargetChanged;
            return checkBox;
        }

        private CardPanel BuildCleanupCard()
        {
            CardPanel card = new CardPanel();
            // Ширина на этапе проектирования: от неё рассчитываются отступы для Anchor Left|Right.
            card.Size = new Size(CardDesignWidth, 240);
            card.BackColor = Theme.Card;

            Label caption = CreateLabel("ОЧИСТКА ФАЙЛОВ", 8f, FontStyle.Bold, Theme.SuccessSoft, Theme.Card);
            caption.AutoSize = true;
            caption.Location = new Point(16, 12);

            Label title = CreateLabel("Очистить временные файлы", 13f, FontStyle.Bold, Theme.TextPrimary, Theme.Card);
            title.AutoSize = true;
            title.Location = new Point(15, 28);

            _chkTemp = CreateCheckBox("Временные файлы", new Point(16, 58), new Size(176, 24), true, 0);
            _chkRecycle = CreateCheckBox("Корзина", new Point(200, 58), new Size(196, 24), false, 1);
            _chkThumbs = CreateCheckBox("Кэш эскизов", new Point(16, 84), new Size(176, 24), true, 2);
            _chkWer = CreateCheckBox("Отчёты об ошибках", new Point(200, 84), new Size(196, 24), true, 3);

            _lblEstimate = CreateLabel("Оценка объёма…", 8.75f, FontStyle.Bold, Theme.TextMuted, Theme.Card);
            _lblEstimate.Location = new Point(16, 117);
            _lblEstimate.Size = new Size(288, 24);
            _lblEstimate.Anchor = AnchorStyles.Top | AnchorStyles.Left;
            _lblEstimate.TextAlign = ContentAlignment.MiddleLeft;
            _lblEstimate.AutoEllipsis = true;

            _btnRefreshEstimate = new RoundedButton();
            _btnRefreshEstimate.Text = "Пересчитать";
            _btnRefreshEstimate.Font = new Font("Segoe UI", 8.25f, FontStyle.Bold);
            _btnRefreshEstimate.Size = new Size(104, 28);
            _btnRefreshEstimate.Location = new Point(312, 115);
            _btnRefreshEstimate.Anchor = AnchorStyles.Top | AnchorStyles.Left;
            _btnRefreshEstimate.CornerRadius = 7;
            _btnRefreshEstimate.NormalColor = Theme.SecondaryFill;
            _btnRefreshEstimate.HoverColor = Theme.SecondaryHover;
            _btnRefreshEstimate.PressedColor = Theme.SecondaryPressed;
            _btnRefreshEstimate.NormalTextColor = Theme.SecondaryText;
            _btnRefreshEstimate.BorderColor = Theme.SecondaryBorder;
            _btnRefreshEstimate.TabIndex = 5;
            _btnRefreshEstimate.Click += OnRefreshEstimateClick;

            _btnClean = CreatePrimaryButton("Очистить выбранное", 194);
            _btnClean.NormalColor = Theme.Success;
            _btnClean.HoverColor = Theme.SuccessHover;
            _btnClean.PressedColor = Theme.SuccessPressed;
            _btnClean.NormalTextColor = Theme.SuccessDarkText;
            _btnClean.Location = new Point(16, 144);
            _btnClean.TabIndex = 4;
            _btnClean.Click += OnCleanClick;

            _lblCleanResult = CreateLabel("Результат появится здесь после очистки.", 8.5f, FontStyle.Regular, Theme.TextDim, Theme.Card);
            _lblCleanResult.Location = new Point(16, 192);
            _lblCleanResult.Size = new Size(CardDesignWidth - 32, 38);
            _lblCleanResult.Anchor = AnchorStyles.Top | AnchorStyles.Left;
            _lblCleanResult.TextAlign = ContentAlignment.MiddleLeft;

            card.Resize += delegate
            {
                int width = card.ClientSize.Width;
                int padding = _btnClean.Left;
                int gap = Math.Max(4, padding / 2);
                _btnRefreshEstimate.Left = Math.Max(padding, width - padding - _btnRefreshEstimate.Width);
                _lblEstimate.Width = Math.Max(40, _btnRefreshEstimate.Left - gap - _lblEstimate.Left);
                _lblCleanResult.Width = Math.Max(120, width - _lblCleanResult.Left * 2);
            };

            card.Controls.Add(caption);
            card.Controls.Add(title);
            card.Controls.Add(_chkTemp);
            card.Controls.Add(_chkRecycle);
            card.Controls.Add(_chkThumbs);
            card.Controls.Add(_chkWer);
            card.Controls.Add(_lblEstimate);
            card.Controls.Add(_btnRefreshEstimate);
            card.Controls.Add(_btnClean);
            card.Controls.Add(_lblCleanResult);
            return card;
        }

        private CardPanel BuildLogCard()
        {
            CardPanel card = new CardPanel();
            card.Dock = DockStyle.Fill;
            card.Margin = new Padding(0);
            card.Padding = new Padding(14, 8, 14, 10);

            Panel head = new Panel();
            head.Dock = DockStyle.Top;
            head.Height = 22;
            head.BackColor = Theme.Card;

            Label caption = CreateLabel("ЖУРНАЛ ДЕЙСТВИЙ", 8f, FontStyle.Bold, Theme.TextMuted, Theme.Card);
            caption.AutoSize = true;
            caption.Location = new Point(0, 3);

            _lnkClearLog = new LinkLabel();
            _lnkClearLog.Text = "Очистить журнал";
            _lnkClearLog.Font = new Font("Segoe UI", 8.25f);
            _lnkClearLog.AutoSize = true;
            _lnkClearLog.LinkColor = Theme.TextMuted;
            _lnkClearLog.ActiveLinkColor = Theme.Accent;
            _lnkClearLog.VisitedLinkColor = Theme.TextMuted;
            _lnkClearLog.LinkBehavior = LinkBehavior.HoverUnderline;
            _lnkClearLog.BackColor = Theme.Card;
            _lnkClearLog.TabStop = false;
            _lnkClearLog.Location = new Point(600, 2);
            _lnkClearLog.LinkClicked += OnClearLogClick;

            head.Resize += delegate
            {
                _lnkClearLog.Location = new Point(Math.Max(0, head.ClientSize.Width - _lnkClearLog.Width), 2);
            };
            head.Controls.Add(caption);
            head.Controls.Add(_lnkClearLog);

            _rtbLog = new RichTextBox();
            _rtbLog.Dock = DockStyle.Fill;
            _rtbLog.BorderStyle = BorderStyle.None;
            _rtbLog.BackColor = Theme.Card;
            _rtbLog.ForeColor = Theme.LogText;
            _rtbLog.Font = new Font("Segoe UI", 8.75f);
            _rtbLog.ReadOnly = true;
            _rtbLog.DetectUrls = false;
            _rtbLog.WordWrap = true;
            _rtbLog.ScrollBars = RichTextBoxScrollBars.Vertical;
            _rtbLog.HideSelection = false;
            _rtbLog.ShortcutsEnabled = true;
            _rtbLog.TabStop = false;

            card.Controls.Add(_rtbLog);
            card.Controls.Add(head);
            return card;
        }

        private Panel BuildFooter()
        {
            Panel panel = new Panel();
            panel.Dock = DockStyle.Fill;
            panel.Margin = new Padding(0);
            panel.BackColor = Theme.Background;

            _busyIndicator = new BusyIndicator();
            _busyIndicator.Location = new Point(0, 9);
            _busyIndicator.Size = new Size(96, 6);
            _busyIndicator.Visible = false;

            _lblStatus = CreateLabel("Готово к работе", 8.25f, FontStyle.Regular, Theme.TextMuted, Theme.Background);
            _lblStatus.AutoSize = true;
            _lblStatus.Location = new Point(0, 3);

            _lblFooterHint = CreateLabel("Все операции выполняются локально", 8.25f, FontStyle.Regular, Theme.TextDim, Theme.Background);
            _lblFooterHint.AutoSize = true;
            _lblFooterHint.TextAlign = ContentAlignment.MiddleRight;
            _lblFooterHint.Location = new Point(600, 3);

            panel.Resize += delegate
            {
                _lblFooterHint.Location = new Point(Math.Max(0, panel.ClientSize.Width - _lblFooterHint.Width), 3);
            };

            panel.Controls.Add(_busyIndicator);
            panel.Controls.Add(_lblStatus);
            panel.Controls.Add(_lblFooterHint);
            return panel;
        }
    }
}
