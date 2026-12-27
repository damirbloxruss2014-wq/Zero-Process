/* Zero Process — логика сайта: карточки проектов и окно «Подробнее». */
(function () {
  'use strict';

  var projects = Array.isArray(window.SITE_PROJECTS) ? window.SITE_PROJECTS : [];
  var grid = document.getElementById('projects-grid');
  var modal = document.getElementById('project-modal');
  var modalContent = document.getElementById('modal-content');
  var modalDialog = modal ? modal.querySelector('.modal-dialog') : null;
  var lastFocused = null;

  var ICON_PATHS = {
    download: '<path d="M12 3v12m0 0 4.5-4.5M12 15l-4.5-4.5M5 20h14"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.8v.4"/>'
  };

  function icon(name, size) {
    var body = ICON_PATHS[name] || '';
    var px = size || 18;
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

  function renderCard(project) {
    var features = (project.features || []).map(function (item) {
      return '<li>' + esc(item) + '</li>';
    }).join('');

    var meta = (project.meta || []).map(function (item) {
      return '<span>' + esc(item) + '</span>';
    }).join('');

    var version = project.version
      ? '<span class="pill pill-version">v' + esc(project.version) + '</span>'
      : '';

    return [
      '<article class="project-card">',
        '<div class="project-top">',
          '<div class="project-icon"><img src="' + esc(project.icon) + '" alt="" width="58" height="58"></div>',
          '<div class="project-heading">',
            '<div class="project-tags">',
              '<span class="pill">' + esc(project.category) + '</span>',
              version,
            '</div>',
            '<h3>' + esc(project.name) + '</h3>',
            '<p class="project-tagline">' + esc(project.tagline) + '</p>',
          '</div>',
        '</div>',
        '<p class="project-summary">' + esc(project.summary) + '</p>',
        features ? '<ul class="feature-list">' + features + '</ul>' : '',
        meta ? '<div class="project-meta">' + meta + '</div>' : '',
        '<div class="project-actions">',
          '<a class="btn btn-primary" href="' + esc(project.downloadUrl) + '" download="' + esc(project.fileName) + '" aria-label="Скачать ' + esc(project.name) + ' (архив ' + esc(project.sizeLabel) + ')">',
            icon('download', 18),
            'Скачать <span class="btn-sub">ZIP</span>',
          '</a>',
          '<button class="btn btn-ghost js-details" type="button" data-project-id="' + esc(project.id) + '">Подробнее</button>',
        '</div>',
      '</article>'
    ].join('');
  }

  function renderSoonCard() {
    return [
      '<article class="project-card soon-card" aria-label="Будущие проекты">',
        '<div class="soon-icon" aria-hidden="true">+</div>',
        '<h3>Здесь появится следующий проект</h3>',
        '<p>Новые портативные инструменты для Windows будут добавляться в каталог по мере готовности.</p>',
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

  function renderModal(project) {
    var sections = (project.sections || []).map(function (section) {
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
        '<div><span>Архив</span><strong>' + esc(project.fileName) + '</strong></div>',
        '<div><span>Размер</span><strong>' + esc(project.sizeLabel) + '</strong></div>',
        '<div><span>Платформа</span><strong>' + esc((project.platforms || []).join(', ')) + '</strong></div>',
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
            '<span>Скопировать</span>',
          '</button>',
        '</div>'
      ].join('');
    }

    var note = project.note
      ? '<div class="modal-note">' + icon('info', 18) + '<span><strong>Важно.</strong> ' + esc(project.note) + '</span></div>'
      : '';

    return [
      '<div class="modal-head">',
        '<div class="modal-icon"><img src="' + esc(project.icon) + '" alt="" width="64" height="64"></div>',
        '<div>',
          '<div class="modal-eyebrow">' + esc(project.category) + ' · v' + esc(project.version) + '</div>',
          '<h2 id="modal-title">' + esc(project.name) + '</h2>',
          '<p>' + esc(project.tagline) + '</p>',
        '</div>',
      '</div>',
      '<p class="modal-lead">' + esc(project.description) + '</p>',
      sections,
      note,
      fileInfo,
      hashBox,
      '<div class="modal-actions">',
        '<a class="btn btn-primary" href="' + esc(project.downloadUrl) + '" download="' + esc(project.fileName) + '">',
          icon('download', 18),
          'Скачать ' + esc(project.name) + ' (' + esc(project.sizeLabel) + ')',
        '</a>',
        '<button class="btn btn-ghost" type="button" data-modal-close>Закрыть</button>',
      '</div>'
    ].join('');
  }

  function openModal(projectId) {
    if (!modal || !modalDialog || !modalContent) {
      return;
    }

    var project = null;
    for (var i = 0; i < projects.length; i++) {
      if (projects[i].id === projectId) {
        project = projects[i];
        break;
      }
    }
    if (!project) {
      return;
    }

    lastFocused = document.activeElement;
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

    var nodes = modalDialog.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])');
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

  function legacyCopy(text) {
    return new Promise(function (resolve, reject) {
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

      var ok = false;
      try {
        ok = document.execCommand('copy');
      } catch (error) {
        ok = false;
      }
      document.body.removeChild(area);

      if (ok) {
        resolve();
      } else {
        reject(new Error('copy failed'));
      }
    });
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () {
        return legacyCopy(text);
      });
    }
    return legacyCopy(text);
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
          label.textContent = 'Скопировано';
        }
        window.setTimeout(function () {
          button.classList.remove('is-copied');
          if (label) {
            label.textContent = original;
          }
        }, 2200);
      }).catch(function () {
        if (label) {
          label.textContent = 'Скопируйте вручную';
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

  renderProjects();
})();
