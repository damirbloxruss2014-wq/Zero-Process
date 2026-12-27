/* Zero Process — site logic: localization, project cards and the "Details" modal. */
(function () {
  'use strict';

  var LANGS = Array.isArray(window.SITE_LANGS) ? window.SITE_LANGS : [];
  var UI = (window.SITE_UI && typeof window.SITE_UI === 'object') ? window.SITE_UI : {};
  var projects = Array.isArray(window.SITE_PROJECTS) ? window.SITE_PROJECTS : [];
  var DEFAULT_LANG = 'en';
  var STORAGE_KEY = 'zp-lang';

  var grid = document.getElementById('projects-grid');
  var modal = document.getElementById('project-modal');
  var modalContent = document.getElementById('modal-content');
  var modalDialog = modal ? modal.querySelector('.modal-dialog') : null;
  var langSelect = document.getElementById('lang-select');
  var lastFocused = null;
  var FEEDBACK_EMAIL = 'zeroprocessfaq@gmail.com';

  var currentLang = DEFAULT_LANG;
  var activeModalProjectId = null;
  var shotLang = DEFAULT_LANG;

  var ICON_PATHS = {
    download: '<path d="M12 3v12m0 0 4.5-4.5M12 15l-4.5-4.5M5 20h14"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v2"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.8v.4"/>',
    github: '<path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"/>'
  };

  function icon(name, size) {
    var body = ICON_PATHS[name] || '';
    var px = size || 18;
    if (name === 'github') {
      return '<svg viewBox="0 0 16 16" width="' + px + '" height="' + px + '" fill="currentColor" aria-hidden="true">' + body + '</svg>';
    }
    return '<svg viewBox="0 0 24 24" width="' + px + '" height="' + px + '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + '</svg>';
  }

  function esc(value) {
    return String(value === null || value === undefined ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // ----- Languages -----

  function langCodes() {
    var codes = [];
    for (var i = 0; i < LANGS.length; i++) {
      codes.push(LANGS[i].code);
    }
    return codes;
  }

  function isSupported(code) {
    return !!code && langCodes().indexOf(code) !== -1;
  }

  function baseCode(value) {
    return String(value || '').toLowerCase().split(/[-_]/)[0];
  }

  function langInfo(code) {
    for (var i = 0; i < LANGS.length; i++) {
      if (LANGS[i].code === code) {
        return LANGS[i];
      }
    }
    return LANGS.length ? LANGS[0] : { code: 'en', name: 'English', htmlLang: 'en', ogLocale: 'en_US' };
  }

  function langName(code) {
    return langInfo(code).name || code;
  }

  function queryLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var requested = baseCode(params.get('lang'));
      if (isSupported(requested)) {
        return requested;
      }
    } catch (error) {
      // Older browsers without URLSearchParams simply skip the query parameter.
    }
    return null;
  }

  function detectLang() {
    var fromQuery = queryLang();
    if (fromQuery) {
      return fromQuery;
    }
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (isSupported(saved)) {
        return saved;
      }
    } catch (error) {
      // Local storage can be unavailable (private mode, file://); ignore it.
    }
    var prefs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || ''];
    for (var i = 0; i < prefs.length; i++) {
      var code = baseCode(prefs[i]);
      if (isSupported(code)) {
        return code;
      }
    }
    return DEFAULT_LANG;
  }

  function t(key) {
    var table = UI[currentLang] || {};
    if (Object.prototype.hasOwnProperty.call(table, key)) {
      return table[key];
    }
    var fallback = UI[DEFAULT_LANG] || {};
    if (Object.prototype.hasOwnProperty.call(fallback, key)) {
      return fallback[key];
    }
    return key;
  }

  function tf(key, vars) {
    return String(t(key)).replace(/\{(\w+)\}/g, function (match, name) {
      return (vars && vars[name] !== undefined) ? String(vars[name]) : match;
    });
  }

  function setMeta(selector, value) {
    var node = document.querySelector(selector);
    if (node) {
      node.setAttribute('content', value);
    }
  }

  function applyStaticText() {
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].textContent = t(nodes[i].getAttribute('data-i18n'));
    }

    var htmlNodes = document.querySelectorAll('[data-i18n-html]');
    for (var j = 0; j < htmlNodes.length; j++) {
      htmlNodes[j].innerHTML = t(htmlNodes[j].getAttribute('data-i18n-html'));
    }

    var attrNodes = document.querySelectorAll('[data-i18n-attr]');
    for (var k = 0; k < attrNodes.length; k++) {
      var pairs = (attrNodes[k].getAttribute('data-i18n-attr') || '').split(';');
      for (var p = 0; p < pairs.length; p++) {
        var colon = pairs[p].indexOf(':');
        if (colon > 0) {
          attrNodes[k].setAttribute(pairs[p].slice(0, colon).trim(), t(pairs[p].slice(colon + 1).trim()));
        }
      }
    }

    var info = langInfo(currentLang);
    document.title = t('meta.title');
    setMeta('meta[name="description"]', t('meta.description'));
    setMeta('meta[property="og:title"]', t('meta.ogTitle'));
    setMeta('meta[property="og:description"]', t('meta.ogDescription'));
    setMeta('meta[property="og:locale"]', info.ogLocale || 'en_US');
    document.documentElement.setAttribute('lang', info.htmlLang || 'en');
  }

  // ----- Projects -----

  function projectContent(project, code) {
    var content = project.content || {};
    return content[code] || content[DEFAULT_LANG] || {};
  }

  function findProject(projectId) {
    for (var i = 0; i < projects.length; i++) {
      if (projects[i].id === projectId) {
        return projects[i];
      }
    }
    return null;
  }

  function renderCard(project) {
    var content = projectContent(project, currentLang);
    var features = (content.features || []).map(function (item) {
      return '<li>' + esc(item) + '</li>';
    }).join('');

    var meta = (content.meta || []).map(function (item) {
      return '<span>' + esc(item) + '</span>';
    }).join('');

    var version = project.version
      ? '<span class="pill pill-version">v' + esc(project.version) + '</span>'
      : '';

    var downloadLabel = tf('card.downloadAria', { name: project.name, size: content.sizeLabel });

    return [
      '<article class="project-card">',
        '<div class="project-top">',
          '<div class="project-icon"><img src="' + esc(project.icon) + '" alt="" width="58" height="58"></div>',
          '<div class="project-heading">',
            '<div class="project-tags">',
              '<span class="pill">' + esc(content.category) + '</span>',
              version,
            '</div>',
            '<h3>' + esc(project.name) + '</h3>',
            '<p class="project-tagline">' + esc(content.tagline) + '</p>',
          '</div>',
        '</div>',
        '<p class="project-summary">' + esc(content.summary) + '</p>',
        features ? '<ul class="feature-list">' + features + '</ul>' : '',
        meta ? '<div class="project-meta">' + meta + '</div>' : '',
        '<div class="project-actions">',
          '<a class="btn btn-primary" href="' + esc(project.downloadUrl) + '" download="' + esc(project.fileName) + '" aria-label="' + esc(downloadLabel) + '">',
            icon('download', 18),
            '<span>' + esc(t('card.download')) + ' <span class="btn-sub">ZIP</span></span>',
          '</a>',
          '<button class="btn btn-ghost js-details" type="button" data-project-id="' + esc(project.id) + '">' + esc(t('card.details')) + '</button>',
        '</div>',
      '</article>'
    ].join('');
  }

  function renderSoonCard() {
    return [
      '<article class="project-card soon-card" aria-label="' + esc(t('soon.aria')) + '">',
        '<div class="soon-icon" aria-hidden="true">+</div>',
        '<h3>' + esc(t('soon.title')) + '</h3>',
        '<p>' + esc(t('soon.text')) + '</p>',
      '</article>'
    ].join('');
  }

  function renderProjects() {
    if (!grid) {
      return;
    }
    var html = projects.map(renderCard).join('');
    html += renderSoonCard();
    grid.innerHTML = html;
  }

  // ----- Screenshots -----

  function renderSingleShot(project, content) {
    if (!project.screenshot) {
      return '';
    }
    var alt = content.screenshotAlt || content.tagline || project.name;
    return [
      '<figure class="modal-shot">',
        '<a href="' + esc(project.screenshot) + '" target="_blank" rel="noopener" title="' + esc(t('shot.openTitle')) + '">',
          '<img src="' + esc(project.screenshot) + '" alt="' + esc(alt) + '" width="936" height="679" loading="lazy">',
        '</a>',
      '</figure>'
    ].join('');
  }

  function renderScreenshot(project, content) {
    var shots = project.screenshots;
    if (!shots || !shots.sprite || !Array.isArray(shots.order) || !shots.order.length) {
      return renderSingleShot(project, content);
    }

    var order = shots.order;
    var cols = Math.max(1, shots.cols || order.length);
    var rows = Math.max(1, shots.rows || Math.ceil(order.length / cols));
    if (order.indexOf(shotLang) === -1) {
      shotLang = order.indexOf(currentLang) !== -1 ? currentLang : order[0];
    }
    var index = order.indexOf(shotLang);
    var col = index % cols;
    var row = Math.floor(index / cols);

    var tabs = order.map(function (code) {
      var active = code === shotLang;
      var info = langInfo(code);
      return '<button type="button" class="shot-tab' + (active ? ' is-active' : '') + '" data-shot-lang="' + esc(code) + '" aria-pressed="' + (active ? 'true' : 'false') + '" lang="' + esc(info.htmlLang || code) + '">' + esc(info.name || code) + '</button>';
    }).join('');

    var alt = tf('shot.alt', { lang: langName(shotLang) });
    var frameStyle = 'width:' + (cols * 100) + '%;height:' + (rows * 100) + '%;left:-' + (col * 100) + '%;top:-' + (row * 100) + '%';

    return [
      '<figure class="modal-shot">',
        '<div class="shot-frame" role="img" aria-label="' + esc(alt) + '">',
          '<img class="shot-sprite" src="' + esc(shots.sprite) + '" alt="" width="' + (936 * cols) + '" height="' + (679 * rows) + '" loading="lazy" style="' + frameStyle + '">',
        '</div>',
        '<div class="shot-tabs" role="group" aria-label="' + esc(t('shot.langAria')) + '">' + tabs + '</div>',
      '</figure>'
    ].join('');
  }

  function updateScreenshotFigure() {
    if (!modalContent || !activeModalProjectId) {
      return;
    }
    var project = findProject(activeModalProjectId);
    var figure = modalContent.querySelector('.modal-shot');
    if (!project || !figure) {
      return;
    }
    var holder = document.createElement('div');
    holder.innerHTML = renderScreenshot(project, projectContent(project, currentLang));
    if (holder.firstChild) {
      figure.parentNode.replaceChild(holder.firstChild, figure);
    }
  }

  // ----- Modal -----

  function renderModal(project) {
    var content = projectContent(project, currentLang);

    var sections = (content.sections || []).map(function (section) {
      var items = (section.items || []).map(function (item) {
        return '<li>' + esc(item) + '</li>';
      }).join('');
      return [
        '<section class="modal-section">',
          '<h3>' + esc(section.title) + '</h3>',
          items ? '<ul>' + items + '</ul>' : '',
        '</section>'
      ].join('');
    }).join('');

    var fileInfo = [
      '<div class="modal-file">',
        '<div><span>' + esc(t('modal.archive')) + '</span><strong>' + esc(project.fileName) + '</strong></div>',
        '<div><span>' + esc(t('modal.size')) + '</span><strong>' + esc(content.sizeLabel) + '</strong></div>',
        '<div><span>' + esc(t('modal.platform')) + '</span><strong>' + esc((project.platforms || []).join(', ')) + '</strong></div>',
      '</div>'
    ].join('');

    var hashBox = '';
    if (project.sha256) {
      hashBox = [
        '<div class="hash-box">',
          '<div>',
            '<span class="hash-label">SHA-256 · ' + esc(project.exeName || project.fileName) + '</span>',
            '<code>' + esc(project.sha256) + '</code>',
          '</div>',
          '<button class="copy-btn" type="button" data-copy-hash="' + esc(project.sha256) + '">',
            icon('copy', 15),
            '<span>' + esc(t('modal.copy')) + '</span>',
          '</button>',
        '</div>'
      ].join('');
    }

    var note = content.note
      ? '<div class="modal-note">' + icon('info', 18) + '<span><strong>' + esc(t('modal.important')) + '</strong> ' + esc(content.note) + '</span></div>'
      : '';

    var repoLink = project.repoUrl
      ? '<a class="btn btn-ghost" href="' + esc(project.repoUrl) + '" target="_blank" rel="noopener noreferrer">' + icon('github', 17) + esc(t('modal.sourceCode')) + '</a>'
      : '';

    var downloadLabel = tf('modal.download', { name: project.name, size: content.sizeLabel });

    return [
      '<div class="modal-head">',
        '<div class="modal-icon"><img src="' + esc(project.icon) + '" alt="" width="64" height="64"></div>',
        '<div>',
          '<div class="modal-eyebrow">' + esc(content.category) + ' · v' + esc(project.version) + '</div>',
          '<h2 id="modal-title">' + esc(project.name) + '</h2>',
          '<p>' + esc(content.tagline) + '</p>',
        '</div>',
      '</div>',
      '<p class="modal-lead">' + esc(content.description) + '</p>',
      renderScreenshot(project, content),
      sections,
      note,
      fileInfo,
      hashBox,
      '<div class="modal-actions">',
        '<a class="btn btn-primary" href="' + esc(project.downloadUrl) + '" download="' + esc(project.fileName) + '">',
          icon('download', 18),
          esc(downloadLabel),
        '</a>',
        repoLink,
        '<button class="btn btn-ghost" type="button" data-modal-close>' + esc(t('modal.close')) + '</button>',
      '</div>',
      '<p class="modal-feedback">' + t('modal.feedback') + '</p>'
    ].join('');
  }

  function openModal(projectId) {
    if (!modal || !modalDialog || !modalContent) {
      return;
    }

    var project = findProject(projectId);
    if (!project) {
      return;
    }

    lastFocused = document.activeElement;
    activeModalProjectId = project.id;
    shotLang = currentLang;
    modalContent.innerHTML = renderModal(project);
    modal.hidden = false;
    document.body.classList.add('modal-open');
    modalDialog.scrollTop = 0;

    try {
      modalDialog.focus({ preventScroll: true });
    } catch (error) {
      modalDialog.focus();
    }
  }

  function closeModal() {
    if (!modal || modal.hidden) {
      return;
    }

    modal.hidden = true;
    activeModalProjectId = null;
    if (modalContent) {
      modalContent.innerHTML = '';
    }
    document.body.classList.remove('modal-open');

    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
    lastFocused = null;
  }

  function trapFocus(event) {
    if (!modalDialog) {
      return;
    }

    var nodes = modalDialog.querySelectorAll('a[href], button:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])');
    var focusable = [];
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i].offsetParent !== null) {
        focusable.push(nodes[i]);
      }
    }
    if (!focusable.length) {
      event.preventDefault();
      return;
    }

    var first = focusable[0];
    var last = focusable[focusable.length - 1];
    var active = document.activeElement;

    if (event.shiftKey && (active === first || active === modalDialog)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  // ----- Language switching -----

  function applyLanguage(code, options) {
    currentLang = isSupported(code) ? code : DEFAULT_LANG;
    if (langSelect && langSelect.value !== currentLang) {
      langSelect.value = currentLang;
    }
    applyStaticText();
    renderProjects();

    if (activeModalProjectId) {
      var project = findProject(activeModalProjectId);
      if (project) {
        shotLang = currentLang;
        if (modalContent) {
          var scrollTop = modalDialog ? modalDialog.scrollTop : 0;
          modalContent.innerHTML = renderModal(project);
          if (modalDialog) {
            modalDialog.scrollTop = scrollTop;
          }
        }
      }
    }

    if (options && options.persist) {
      try {
        window.localStorage.setItem(STORAGE_KEY, currentLang);
      } catch (error) {
        // Ignore unavailable storage: the language still applies to this page view.
      }
    }
  }

  // ----- Clipboard -----

  function legacyCopy(text) {
    var previous = document.activeElement;
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '0';
    area.style.left = '-9999px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.focus();
    area.select();
    area.setSelectionRange(0, text.length);

    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (error) {
      ok = false;
    }
    document.body.removeChild(area);

    if (previous && typeof previous.focus === 'function') {
      try {
        previous.focus({ preventScroll: true });
      } catch (error) {
        previous.focus();
      }
    }
    return ok;
  }

  // Try the synchronous path first: it keeps the click's user activation and
  // also works on file:// and plain http, where navigator.clipboard is missing.
  function copyText(text) {
    var legacyOk = false;
    try {
      legacyOk = legacyCopy(text);
    } catch (error) {
      legacyOk = false;
    }
    if (legacyOk) {
      return Promise.resolve();
    }
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return Promise.reject(new Error('copy failed'));
  }

  // ----- Events -----

  if (langSelect) {
    langSelect.addEventListener('change', function () {
      applyLanguage(langSelect.value, { persist: true });
    });
  }

  if (grid) {
    grid.addEventListener('click', function (event) {
      var trigger = event.target.closest ? event.target.closest('.js-details') : null;
      if (!trigger || !grid.contains(trigger)) {
        return;
      }
      openModal(trigger.getAttribute('data-project-id'));
    });
  }

  if (modal) {
    modal.addEventListener('click', function (event) {
      if (event.target.closest && event.target.closest('[data-modal-close]')) {
        closeModal();
      }
    });
  }

  if (modalContent) {
    modalContent.addEventListener('click', function (event) {
      var shotTab = event.target.closest ? event.target.closest('[data-shot-lang]') : null;
      if (shotTab) {
        var chosen = shotTab.getAttribute('data-shot-lang');
        if (chosen && isSupported(chosen) && chosen !== shotLang) {
          shotLang = chosen;
          updateScreenshotFigure();
          var nextTab = modalContent.querySelector('[data-shot-lang="' + chosen + '"]');
          if (nextTab) {
            nextTab.focus();
          }
        }
        return;
      }

      var button = event.target.closest ? event.target.closest('[data-copy-hash]') : null;
      if (!button) {
        return;
      }

      var hash = button.getAttribute('data-copy-hash') || '';
      var label = button.querySelector('span');
      var original = label ? label.textContent : '';

      copyText(hash).then(function () {
        button.classList.add('is-copied');
        if (label) {
          label.textContent = t('modal.copied');
        }
        window.setTimeout(function () {
          button.classList.remove('is-copied');
          if (label) {
            label.textContent = original;
          }
        }, 2200);
      }).catch(function () {
        if (label) {
          label.textContent = t('modal.copyManual');
        }
        window.setTimeout(function () {
          if (label) {
            label.textContent = original;
          }
        }, 2200);
      });
    });
  }

  document.addEventListener('keydown', function (event) {
    if (!modal || modal.hidden) {
      return;
    }
    if (event.key === 'Escape') {
      event.preventDefault();
      closeModal();
    } else if (event.key === 'Tab') {
      trapFocus(event);
    }
  });

  var year = document.querySelector('[data-year]');
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  // ----- Init -----

  applyLanguage(detectLang(), { persist: !!queryLang() });
})();
