using System;
using System.Drawing;
using System.Windows.Forms;

namespace ZeroProcess
{
    /// <summary>Главное окно программы. Логика действий — в MainForm.Actions.cs.</summary>
    internal sealed partial class MainForm : Form
    {
        private const int CardDesignWidth = 432;

        private static string T(string key)
        {
            return Localization.T(key);
        }

        private readonly Timer _refreshTimer;
        private bool _busy;
        private CleanupEstimate _estimate;
        private int _scanVersion;
        private bool _memoryErrorLogged;
        private bool _hasOptimizeResult;
        private bool _hasCleanResult;

        private Panel _headerPanel;
        private Panel _logHeadPanel;
        private Panel _footerPanel;
        private RoundedButton _btnLanguage;
        private ContextMenuStrip _languageMenu;

        private Label _lblSubtitle;
        private Label _lblAdmin;
        private Label _lblMemCaption;
        private Label _lblAutoRefresh;
        private Label _lblTotalCaption;
        private Label _lblUsedCaption;
        private Label _lblAvailCaption;
        private Label _lblLoadCaption;
        private Label _lblOptimizeCaption;
        private Label _lblOptimizeTitle;
        private Label _lblOptimizeDescription;
        private Label _lblCleanupCaption;
        private Label _lblCleanupTitle;
        private Label _lblLogCaption;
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
        private BusyIndicator _busyIndicator;

        public MainForm()
        {
            InitializeForm();
            BuildUi();

            AppendLog(T(K.LogStarted), Theme.LogInfo);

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

            Text = T(K.AppTitle);
            Font = new Font(Localization.UiFontFamily, 9f);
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
            label.Font = new Font(Localization.UiFontFamily, fontSize, fontStyle);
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
            _headerPanel = panel;

            Label title = CreateLabel("Zero Process", 19f, FontStyle.Bold, Theme.TextPrimary, Theme.Background);
            title.AutoSize = true;
            title.Location = new Point(0, 0);

            _lblSubtitle = CreateLabel(T(K.Subtitle), 8.75f, FontStyle.Regular, Theme.TextMuted, Theme.Background);
            _lblSubtitle.AutoSize = true;
            _lblSubtitle.Location = new Point(2, 30);

            _lblAdmin = CreateLabel(string.Empty, 8.5f, FontStyle.Bold, Theme.SuccessSoft, Theme.Background);
            _lblAdmin.AutoSize = true;
            _lblAdmin.TextAlign = ContentAlignment.MiddleRight;
            if (NativeMethods.IsAdministrator())
            {
                _lblAdmin.Text = T(K.AdminMode);
                _lblAdmin.ForeColor = Theme.SuccessSoft;
            }
            else
            {
                _lblAdmin.Text = T(K.LimitedMode);
                _lblAdmin.ForeColor = Theme.Warning;
            }
            _lblAdmin.Location = new Point(520, 13);

            _btnLanguage = new RoundedButton();
            _btnLanguage.ShowArrow = true;
            _btnLanguage.Font = new Font(Localization.UiFontFamily, 8.25f, FontStyle.Bold);
            _btnLanguage.Height = 28;
            _btnLanguage.CornerRadius = 7;
            _btnLanguage.NormalColor = Theme.SecondaryFill;
            _btnLanguage.HoverColor = Theme.SecondaryHover;
            _btnLanguage.PressedColor = Theme.SecondaryPressed;
            _btnLanguage.NormalTextColor = Theme.SecondaryText;
            _btnLanguage.BorderColor = Theme.SecondaryBorder;
            _btnLanguage.BackColor = Theme.Background;
            _btnLanguage.Text = Localization.NativeName(Localization.Code);
            _btnLanguage.Width = MeasureLanguageButton();
            _btnLanguage.AccessibleName = T(K.LanguageLabel);
            _btnLanguage.TabIndex = 0;
            _btnLanguage.Location = new Point(520, 8);
            _btnLanguage.Click += OnLanguageButtonClick;

            BuildLanguageMenu();

            panel.Resize += delegate { LayoutHeader(); };

            panel.Controls.Add(title);
            panel.Controls.Add(_lblSubtitle);
            panel.Controls.Add(_lblAdmin);
            panel.Controls.Add(_btnLanguage);
            return panel;
        }

        private void BuildLanguageMenu()
        {
            _languageMenu = new ContextMenuStrip();
            _languageMenu.Renderer = new DarkMenuRenderer();
            _languageMenu.BackColor = Theme.Card;
            _languageMenu.ForeColor = Theme.TextSecondary;
            _languageMenu.Font = new Font(Localization.UiFontFamily, 9f);
            _languageMenu.ShowCheckMargin = true;
            _languageMenu.ShowImageMargin = false;
            _languageMenu.AccessibleName = T(K.LanguageLabel);

            string[] codes = Localization.Supported;
            for (int i = 0; i < codes.Length; i++)
            {
                ToolStripMenuItem item = new ToolStripMenuItem(Localization.NativeName(codes[i]));
                item.Tag = codes[i];
                item.Checked = string.Equals(codes[i], Localization.Code, StringComparison.Ordinal);
                item.Click += OnLanguageItemClick;
                _languageMenu.Items.Add(item);
            }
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

            Label caption = CreateLabel(T(K.MemoryCaption), 8f, FontStyle.Bold, Theme.AccentSoft, Theme.Card);
            caption.AutoSize = true;
            caption.Dock = DockStyle.Left;
            caption.TextAlign = ContentAlignment.MiddleLeft;
            _lblMemCaption = caption;

            Label auto = CreateLabel(T(K.AutoRefresh), 8.25f, FontStyle.Regular, Theme.TextDim, Theme.Card);
            auto.AutoSize = true;
            auto.Dock = DockStyle.Right;
            auto.TextAlign = ContentAlignment.MiddleRight;
            _lblAutoRefresh = auto;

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

            AddStat(stats, 0, T(K.StatTotal), Theme.TextPrimary, out _lblTotalCaption, out _lblTotalValue);
            AddStat(stats, 1, T(K.StatUsed), Theme.TextPrimary, out _lblUsedCaption, out _lblUsedValue);
            AddStat(stats, 2, T(K.StatAvail), Theme.SuccessSoft, out _lblAvailCaption, out _lblAvailValue);
            AddStat(stats, 3, T(K.StatLoad), Theme.Accent, out _lblLoadCaption, out _lblLoadValue);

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

        private static void AddStat(TableLayoutPanel stats, int column, string captionText, Color valueColor, out Label captionLabel, out Label valueLabel)
        {
            Label caption = CreateLabel(captionText, 8.25f, FontStyle.Regular, Theme.TextMuted, Theme.Card);
            caption.Dock = DockStyle.Fill;
            caption.Margin = new Padding(0);
            caption.TextAlign = ContentAlignment.BottomLeft;
            captionLabel = caption;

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

            Label caption = CreateLabel(T(K.MemoryCaption), 8f, FontStyle.Bold, Theme.AccentSoft, Theme.Card);
            caption.AutoSize = true;
            caption.Location = new Point(16, 12);
            _lblOptimizeCaption = caption;

            Label title = CreateLabel(T(K.OptimizeTitle), 13f, FontStyle.Bold, Theme.TextPrimary, Theme.Card);
            title.AutoSize = true;
            title.Location = new Point(15, 28);
            _lblOptimizeTitle = title;

            Label description = CreateLabel(
                T(K.OptimizeDescription),
                8.75f, FontStyle.Regular, Theme.TextMuted, Theme.Card);
            description.Location = new Point(16, 60);
            description.Size = new Size(CardDesignWidth - 32, 44);
            description.Anchor = AnchorStyles.Top | AnchorStyles.Left;
            _lblOptimizeDescription = description;

            _lblMemHint = CreateLabel(T(K.OptimizeHint), 8.25f, FontStyle.Regular, Theme.TextDim, Theme.Card);
            _lblMemHint.Location = new Point(16, 117);
            _lblMemHint.Size = new Size(CardDesignWidth - 32, 22);
            _lblMemHint.Anchor = AnchorStyles.Top | AnchorStyles.Left;
            _lblMemHint.TextAlign = ContentAlignment.MiddleLeft;

            _btnOptimize = CreatePrimaryButton(T(K.OptimizeButton), 218);
            _btnOptimize.Location = new Point(16, 144);
            _btnOptimize.TabIndex = 0;
            _btnOptimize.Click += OnOptimizeClick;

            _lblOptimizeResult = CreateLabel(T(K.OptimizeResultPlaceholder), 8.5f, FontStyle.Regular, Theme.TextDim, Theme.Card);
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

            Label caption = CreateLabel(T(K.CleanupCaption), 8f, FontStyle.Bold, Theme.SuccessSoft, Theme.Card);
            caption.AutoSize = true;
            caption.Location = new Point(16, 12);
            _lblCleanupCaption = caption;

            Label title = CreateLabel(T(K.CleanupTitle), 13f, FontStyle.Bold, Theme.TextPrimary, Theme.Card);
            title.AutoSize = true;
            title.Location = new Point(15, 28);
            _lblCleanupTitle = title;

            _chkTemp = CreateCheckBox(T(K.ChkTemp), new Point(16, 58), new Size(176, 24), true, 0);
            _chkRecycle = CreateCheckBox(T(K.ChkRecycle), new Point(200, 58), new Size(196, 24), false, 1);
            _chkThumbs = CreateCheckBox(T(K.ChkThumbs), new Point(16, 84), new Size(176, 24), true, 2);
            _chkWer = CreateCheckBox(T(K.ChkWer), new Point(200, 84), new Size(196, 24), true, 3);

            _lblEstimate = CreateLabel(T(K.EstimateScanning), 8.75f, FontStyle.Bold, Theme.TextMuted, Theme.Card);
            _lblEstimate.Location = new Point(16, 117);
            _lblEstimate.Size = new Size(288, 24);
            _lblEstimate.Anchor = AnchorStyles.Top | AnchorStyles.Left;
            _lblEstimate.TextAlign = ContentAlignment.MiddleLeft;
            _lblEstimate.AutoEllipsis = true;

            _btnRefreshEstimate = new RoundedButton();
            _btnRefreshEstimate.Text = T(K.RefreshButton);
            _btnRefreshEstimate.Font = new Font(Localization.UiFontFamily, 8.25f, FontStyle.Bold);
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

            _btnClean = CreatePrimaryButton(T(K.CleanButton), 194);
            _btnClean.NormalColor = Theme.Success;
            _btnClean.HoverColor = Theme.SuccessHover;
            _btnClean.PressedColor = Theme.SuccessPressed;
            _btnClean.NormalTextColor = Theme.SuccessDarkText;
            _btnClean.Location = new Point(16, 144);
            _btnClean.TabIndex = 4;
            _btnClean.Click += OnCleanClick;

            _lblCleanResult = CreateLabel(T(K.CleanResultPlaceholder), 8.5f, FontStyle.Regular, Theme.TextDim, Theme.Card);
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

            Label caption = CreateLabel(T(K.LogCaption), 8f, FontStyle.Bold, Theme.TextMuted, Theme.Card);
            caption.AutoSize = true;
            caption.Location = new Point(0, 3);
            _lblLogCaption = caption;
            _logHeadPanel = head;

            _lnkClearLog = new LinkLabel();
            _lnkClearLog.Text = T(K.ClearLog);
            _lnkClearLog.Font = new Font(Localization.UiFontFamily, 8.25f);
            _lnkClearLog.AutoSize = true;
            _lnkClearLog.LinkColor = Theme.TextMuted;
            _lnkClearLog.ActiveLinkColor = Theme.Accent;
            _lnkClearLog.VisitedLinkColor = Theme.TextMuted;
            _lnkClearLog.LinkBehavior = LinkBehavior.HoverUnderline;
            _lnkClearLog.BackColor = Theme.Card;
            _lnkClearLog.TabStop = false;
            _lnkClearLog.Location = new Point(600, 2);
            _lnkClearLog.LinkClicked += OnClearLogClick;

            head.Resize += delegate { LayoutLogHead(); };
            head.Controls.Add(caption);
            head.Controls.Add(_lnkClearLog);

            _rtbLog = new RichTextBox();
            _rtbLog.Dock = DockStyle.Fill;
            _rtbLog.BorderStyle = BorderStyle.None;
            _rtbLog.BackColor = Theme.Card;
            _rtbLog.ForeColor = Theme.LogText;
            _rtbLog.Font = new Font(Localization.UiFontFamily, 8.75f);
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
            _footerPanel = panel;

            _busyIndicator = new BusyIndicator();
            _busyIndicator.Location = new Point(0, 9);
            _busyIndicator.Size = new Size(96, 6);
            _busyIndicator.Visible = false;

            _lblStatus = CreateLabel(T(K.StatusReady), 8.25f, FontStyle.Regular, Theme.TextMuted, Theme.Background);
            _lblStatus.AutoSize = true;
            _lblStatus.Location = new Point(0, 3);

            _lblFooterHint = CreateLabel(T(K.FooterHint), 8.25f, FontStyle.Regular, Theme.TextDim, Theme.Background);
            _lblFooterHint.AutoSize = true;
            _lblFooterHint.TextAlign = ContentAlignment.MiddleRight;
            _lblFooterHint.Location = new Point(600, 3);

            panel.Resize += delegate { LayoutFooter(); };

            panel.Controls.Add(_busyIndicator);
            panel.Controls.Add(_lblStatus);
            panel.Controls.Add(_lblFooterHint);
            return panel;
        }

        // ----- Переключение языка интерфейса -----

        private int MeasureLanguageButton()
        {
            using (Font font = new Font(Localization.UiFontFamily, 8.25f, FontStyle.Bold))
            {
                Size text = TextRenderer.MeasureText(Localization.NativeName(Localization.Code), font);
                return Math.Max(96, text.Width + 36);
            }
        }

        private void LayoutHeader()
        {
            if (_headerPanel == null || _lblAdmin == null)
            {
                return;
            }
            int width = _headerPanel.ClientSize.Width;
            _lblAdmin.Location = new Point(Math.Max(0, width - _lblAdmin.Width), 13);
            if (_btnLanguage != null)
            {
                _btnLanguage.Location = new Point(Math.Max(0, _lblAdmin.Left - _btnLanguage.Width - 14), 8);
            }
        }

        private void LayoutLogHead()
        {
            if (_logHeadPanel == null || _lnkClearLog == null)
            {
                return;
            }
            _lnkClearLog.Location = new Point(Math.Max(0, _logHeadPanel.ClientSize.Width - _lnkClearLog.Width), 2);
        }

        private void LayoutFooter()
        {
            if (_footerPanel == null || _lblFooterHint == null)
            {
                return;
            }
            _lblFooterHint.Location = new Point(Math.Max(0, _footerPanel.ClientSize.Width - _lblFooterHint.Width), 3);
        }

        private void UpdateLanguageMenu()
        {
            if (_languageMenu == null)
            {
                return;
            }
            for (int i = 0; i < _languageMenu.Items.Count; i++)
            {
                ToolStripMenuItem item = _languageMenu.Items[i] as ToolStripMenuItem;
                if (item == null)
                {
                    continue;
                }
                item.Checked = string.Equals(item.Tag as string, Localization.Code, StringComparison.Ordinal);
            }
        }

        private void OnLanguageButtonClick(object sender, EventArgs e)
        {
            if (_busy || _btnLanguage == null || _languageMenu == null)
            {
                return;
            }
            UpdateLanguageMenu();
            _languageMenu.Show(_btnLanguage, new Point(_btnLanguage.Width, _btnLanguage.Height + 4), ToolStripDropDownDirection.BelowLeft);
        }

        private void OnLanguageItemClick(object sender, EventArgs e)
        {
            ToolStripMenuItem item = sender as ToolStripMenuItem;
            if (item == null || _busy)
            {
                return;
            }
            SwitchLanguage(item.Tag as string);
        }

        private void SwitchLanguage(string code)
        {
            if (_busy || string.IsNullOrEmpty(code) || !Localization.IsSupported(code) || code == Localization.Code)
            {
                return;
            }

            bool optimizePlaceholder = _lblOptimizeResult != null &&
                string.Equals(_lblOptimizeResult.Text, Localization.T(K.OptimizeResultPlaceholder), StringComparison.Ordinal);
            bool cleanPlaceholder = _lblCleanResult != null &&
                string.Equals(_lblCleanResult.Text, Localization.T(K.CleanResultPlaceholder), StringComparison.Ordinal);

            Localization.SetLanguage(code);
            Localization.SavePreference(Localization.Code);

            _hasOptimizeResult = !optimizePlaceholder;
            _hasCleanResult = !cleanPlaceholder;
            ApplyLanguage();
        }

        private void ApplyFonts(Control parent)
        {
            for (int i = 0; i < parent.Controls.Count; i++)
            {
                Control child = parent.Controls[i];
                Font old = child.Font;
                Font replacement = new Font(Localization.UiFontFamily, old.SizeInPoints, old.Style);
                child.Font = replacement;
                RichTextBox rtb = child as RichTextBox;
                if (rtb != null)
                {
                    rtb.SelectAll();
                    rtb.SelectionFont = replacement;
                    rtb.Select(rtb.TextLength, 0);
                    rtb.SelectionColor = rtb.ForeColor;
                }
                if (child.HasChildren)
                {
                    ApplyFonts(child);
                }
            }
        }

        private void ApplyLanguage()
        {
            SuspendLayout();
            try
            {
                Font = new Font(Localization.UiFontFamily, 9f);
                Text = T(K.AppTitle);
                ApplyFonts(this);

                _lblSubtitle.Text = T(K.Subtitle);
                if (NativeMethods.IsAdministrator())
                {
                    _lblAdmin.Text = T(K.AdminMode);
                    _lblAdmin.ForeColor = Theme.SuccessSoft;
                }
                else
                {
                    _lblAdmin.Text = T(K.LimitedMode);
                    _lblAdmin.ForeColor = Theme.Warning;
                }
                _lblMemCaption.Text = T(K.MemoryCaption);
                _lblAutoRefresh.Text = T(K.AutoRefresh);
                _lblTotalCaption.Text = T(K.StatTotal);
                _lblUsedCaption.Text = T(K.StatUsed);
                _lblAvailCaption.Text = T(K.StatAvail);
                _lblLoadCaption.Text = T(K.StatLoad);
                _lblOptimizeCaption.Text = T(K.MemoryCaption);
                _lblOptimizeTitle.Text = T(K.OptimizeTitle);
                _lblOptimizeDescription.Text = T(K.OptimizeDescription);
                _lblMemHint.Text = T(K.OptimizeHint);
                _btnOptimize.Text = T(K.OptimizeButton);
                if (!_hasOptimizeResult)
                {
                    _lblOptimizeResult.Text = T(K.OptimizeResultPlaceholder);
                }
                _lblCleanupCaption.Text = T(K.CleanupCaption);
                _lblCleanupTitle.Text = T(K.CleanupTitle);
                _chkTemp.Text = T(K.ChkTemp);
                _chkRecycle.Text = T(K.ChkRecycle);
                _chkThumbs.Text = T(K.ChkThumbs);
                _chkWer.Text = T(K.ChkWer);
                _btnRefreshEstimate.Text = T(K.RefreshButton);
                _btnClean.Text = T(K.CleanButton);
                if (!_hasCleanResult)
                {
                    _lblCleanResult.Text = T(K.CleanResultPlaceholder);
                }
                _lblLogCaption.Text = T(K.LogCaption);
                _lnkClearLog.Text = T(K.ClearLog);
                _lblStatus.Text = T(K.StatusReady);
                _lblFooterHint.Text = T(K.FooterHint);

                _btnLanguage.Text = Localization.NativeName(Localization.Code);
                _btnLanguage.AccessibleName = T(K.LanguageLabel);
                _btnLanguage.Width = MeasureLanguageButton();
                _languageMenu.Font = new Font(Localization.UiFontFamily, 9f);
                _languageMenu.AccessibleName = T(K.LanguageLabel);
                UpdateLanguageMenu();

                LayoutHeader();
                LayoutLogHead();
                LayoutFooter();
                UpdateEstimateLabel();
                RefreshMemory(false);
            }
            finally
            {
                ResumeLayout(true);
            }

            if (_estimate == null && GetSelectedTargets() != CleanupTargets.None)
            {
                StartEstimateRefresh(false);
            }
        }
    }
}
