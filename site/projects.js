/*
 * Zero Process — site data: supported languages, interface translations and projects.
 *
 * The site is a static catalog. Everything here is plain data; app.js renders it.
 *
 * To add a new project:
 *   1. Put the archive next to index.html (in the site folder).
 *   2. Put the icon either next to index.html (for example "my-icon.svg") or inline it
 *      as a data:image/svg+xml;base64,... URI in the "icon" field.
 *   3. Add an object to SITE_PROJECTS below, following the zero-process example.
 *
 * Project fields:
 *   id          — unique identifier (latin letters, hyphens)
 *   name        — project name (not translated)
 *   version     — version for the badge
 *   icon        — icon path or data URI
 *   platforms   — supported systems
 *   fileName    — archive name next to index.html
 *   downloadUrl — download link (file name in the site root)
 *   repoUrl     — source repository URL (optional)
 *   screenshots — single sprite image with localized screenshots (optional):
 *                 { sprite, cols, rows, order: ["en", "ru", ...] } in row-major order
 *   screenshot  — plain single screenshot file name (optional, used when there is no sprite)
 *   exeName     — executable name (for the SHA-256 caption)
 *   sha256      — SHA-256 checksum of the EXE (optional)
 *   content     — per-language content object keyed by language code:
 *                 category, tagline, summary, description, features, meta, sizeLabel,
 *                 sections, note, screenshotAlt
 *
 * UI strings live in SITE_UI below. Keys are flat strings such as "hero.title".
 * Values may contain HTML for elements marked with data-i18n-html in index.html
 * (those strings are trusted, written by the site author).
 */

window.SITE_LANGS = [
  { code: "en", name: "English", htmlLang: "en", ogLocale: "en_US" },
  { code: "ru", name: "Русский", htmlLang: "ru", ogLocale: "ru_RU" },
  { code: "es", name: "Español", htmlLang: "es", ogLocale: "es_ES" },
  { code: "de", name: "Deutsch", htmlLang: "de", ogLocale: "de_DE" },
  { code: "fr", name: "Français", htmlLang: "fr", ogLocale: "fr_FR" },
  { code: "zh", name: "中文（简体）", htmlLang: "zh-CN", ogLocale: "zh_CN" }
];

window.SITE_UI = {};

window.SITE_UI.en = {
  "meta.title": "Zero Process — projects for Windows",
  "meta.description": "Free portable Windows utilities with no ads and no subscriptions. Zero Process is a memory optimizer and cleaner: download it free.",
  "meta.ogTitle": "Zero Process — projects for Windows",
  "meta.ogDescription": "Portable Windows utilities with no ads, subscriptions or telemetry. The first project is Zero Process, a memory optimizer and cleaner.",

  "a11y.skip": "Skip to content",
  "brand.aria": "Zero Process — home",
  "nav.aria": "Main navigation",
  "nav.projects": "Projects",
  "nav.about": "About",
  "nav.faq": "FAQ",
  "nav.download": "Download",
  "lang.label": "Language",

  "hero.eyebrow": "Free · no ads · no subscriptions",
  "hero.title": "Useful utilities for Windows. <span class=\"gradient-text\">No extra noise.</span>",
  "hero.lead": "Here I publish my projects: portable tools that solve specific tasks and need no installation. First on the list is <strong>Zero Process</strong>, a memory optimizer and cleaner.",
  "hero.download": "Download Zero Process",
  "hero.viewProjects": "Browse projects",
  "hero.trustAria": "Project highlights",
  "hero.trust1": "Windows 10/11 x64",
  "hero.trust2": "No installation",
  "hero.trust3": "No telemetry",
  "hero.trust4": "Open source · MIT",

  "mock.title": "Zero Process — memory cleanup and optimization",
  "mock.sub": "Windows memory optimizer and cleaner",
  "mock.badge": "Administrator mode",
  "mock.memoryCaption": "MEMORY",
  "mock.autoRefresh": "Updated automatically",
  "mock.totalLabel": "Total RAM",
  "mock.totalValue": "16.0 GB",
  "mock.usedLabel": "Used",
  "mock.usedValue": "6.2 GB",
  "mock.availLabel": "Available",
  "mock.availValue": "9.8 GB",
  "mock.loadLabel": "Load",
  "mock.loadValue": "39%",
  "mock.optCaption": "OPTIMIZATION",
  "mock.optTitle": "Optimize memory",
  "mock.optBtn": "Optimize memory",
  "mock.cleanCaption": "CLEANUP",
  "mock.cleanTitle": "Clean temporary files",
  "mock.cleanBtn": "Clean selected",
  "mock.chip1": "Standby list cleared",
  "mock.chip2": "≈ 34 MB can be freed",

  "projects.kicker": "Catalog",
  "projects.title": "Projects",
  "projects.note": "New projects appear here as they are ready. All of them are free, portable and ad-free.",
  "soon.aria": "Upcoming projects",
  "soon.title": "The next project will appear here",
  "soon.text": "New portable Windows tools will be added to the catalog as they are ready.",
  "noscript.note": "Enable JavaScript for interactive cards and details. You can still download the program with the button above.",

  "about.kicker": "Principles",
  "about.title": "About this site",
  "about.note": "No “10× speed boosters” and no forced subscriptions. Just clear tools with an honest description of what they do.",
  "p1.title": "Free and ad-free",
  "p1.text": "No paid tiers, subscriptions, pop-ups or hidden charges. Download it and use it.",
  "p2.title": "Safe by default",
  "p2.text": "The app asks for confirmation before deleting anything. Personal files, the registry and services are never touched.",
  "p3.title": "Portable",
  "p3.text": "A single executable — no installation, no background services, no clutter left on your system. You can carry it on a USB drive.",
  "p4.title": "Honest about what it does",
  "p4.text": "Windows manages memory on its own. The optimizer frees RAM temporarily, and the description says so plainly.",

  "faq.kicker": "FAQ",
  "faq.title": "Frequently asked questions",
  "faq.note": "The essentials to know before downloading and running the app.",
  "faq.q1": "Are the programs really free?",
  "faq.a1": "Yes. Every project on this site is free: there are no paid tiers, subscriptions, ads or mandatory registration.",
  "faq.q2": "Why does Windows ask for administrator rights?",
  "faq.a2": "Zero Process runs as administrator (UAC) because clearing the standby list, the <code>Windows\\Temp</code> folder and system-wide error reports requires elevated rights. If you decline the prompt, the program will not start.",
  "faq.q3": "Why does SmartScreen warn about an unknown publisher?",
  "faq.a3": "The executable is not signed with a paid certificate — that is normal for small independent projects. The source code is open on <a href=\"https://github.com/damirbloxruss2014-wq/Zero-Process\" target=\"_blank\" rel=\"noopener noreferrer\">GitHub</a>, and you can verify file integrity with the SHA-256 checksum shown in the “Details” window of the project.",
  "faq.q4": "Does memory optimization really speed up my PC?",
  "faq.a4": "In the short term, yes: the app trims process working sets and clears the standby cache, returning memory to the system. But Windows manages RAM well on its own, and the freed cache fills up again over time. It makes a real difference when memory is genuinely short — for example, before a heavy game or render — not when run on a schedule all the time.",
  "faq.q5": "Does the app delete anything without asking?",
  "faq.a5": "No. Before cleaning, you see the list of selected categories and a confirmation prompt. The Recycle Bin is off by default, files in use are skipped, and cleanup never follows symbolic links or junction folders.",
  "faq.q6": "Where can I report a problem or suggest an idea?",
  "faq.a6": "Email <a href=\"mailto:zeroprocessfaq@gmail.com\">zeroprocessfaq@gmail.com</a> or open a <a href=\"https://github.com/damirbloxruss2014-wq/Zero-Process/issues\" target=\"_blank\" rel=\"noopener noreferrer\">GitHub Issue</a>. Bug reports, comments and ideas for new projects are all welcome.",

  "footer.brandAria": "Zero Process — back to top",
  "footer.tagline": "Portable Windows projects: free, local and without extra noise.",
  "footer.contact": "Feedback:",
  "footer.navAria": "Footer navigation",
  "footer.projects": "Projects",
  "footer.about": "About",
  "footer.faq": "FAQ",
  "footer.releases": "Releases",
  "footer.feedback": "Feedback",
  "footer.origin": "Static site · no cookies or trackers",
  "footer.license": "Source code · MIT",
  "footer.top": "Back to top ↑",

  "modal.closeAria": "Close window",
  "modal.archive": "Archive",
  "modal.size": "Size",
  "modal.platform": "Platform",
  "modal.copy": "Copy",
  "modal.copied": "Copied",
  "modal.copyManual": "Copy manually",
  "modal.important": "Important.",
  "modal.sourceCode": "Source code on GitHub",
  "modal.download": "Download {name} ({size})",
  "modal.close": "Close",
  "modal.feedback": "Found a bug or have a suggestion? Write to <a href=\"mailto:zeroprocessfaq@gmail.com\">zeroprocessfaq@gmail.com</a>",

  "card.download": "Download",
  "card.details": "Details",
  "card.downloadAria": "Download {name} (ZIP archive, {size})",

  "shot.openTitle": "Open screenshot in a new tab",
  "shot.alt": "Zero Process main window ({lang}): RAM usage, memory optimization and file cleanup buttons",
  "shot.langAria": "Screenshot language"
};

window.SITE_UI.ru = {
  "meta.title": "Zero Process — проекты для Windows",
  "meta.description": "Бесплатные портативные программы для Windows без рекламы и подписок. Zero Process — оптимизатор и очиститель памяти: скачать бесплатно.",
  "meta.ogTitle": "Zero Process — проекты для Windows",
  "meta.ogDescription": "Портативные программы для Windows без рекламы, подписок и телеметрии. Первый проект — Zero Process: оптимизатор и очиститель памяти.",

  "a11y.skip": "Перейти к содержимому",
  "brand.aria": "Zero Process — на главную",
  "nav.aria": "Основная навигация",
  "nav.projects": "Проекты",
  "nav.about": "О сайте",
  "nav.faq": "Вопросы",
  "nav.download": "Скачать",
  "lang.label": "Язык",

  "hero.eyebrow": "Бесплатно · без рекламы · без подписок",
  "hero.title": "Полезные программы для Windows. <span class=\"gradient-text\">Без лишнего шума.</span>",
  "hero.lead": "Здесь я выкладываю свои проекты: портативные утилиты, которые решают конкретные задачи и не требуют установки. Первый в списке — <strong>Zero Process</strong>: оптимизатор и очиститель памяти.",
  "hero.download": "Скачать Zero Process",
  "hero.viewProjects": "Смотреть проекты",
  "hero.trustAria": "Кратко о проектах",
  "hero.trust1": "Windows 10/11 x64",
  "hero.trust2": "Без установки",
  "hero.trust3": "Без телеметрии",
  "hero.trust4": "Открытый код · MIT",

  "mock.title": "Zero Process — очистка и оптимизация памяти",
  "mock.sub": "Оптимизатор и очиститель памяти Windows",
  "mock.badge": "Режим администратора",
  "mock.memoryCaption": "ОПЕРАТИВНАЯ ПАМЯТЬ",
  "mock.autoRefresh": "Обновляется автоматически",
  "mock.totalLabel": "Всего ОЗУ",
  "mock.totalValue": "16,0 ГБ",
  "mock.usedLabel": "Используется",
  "mock.usedValue": "6,2 ГБ",
  "mock.availLabel": "Доступно",
  "mock.availValue": "9,8 ГБ",
  "mock.loadLabel": "Занято",
  "mock.loadValue": "39%",
  "mock.optCaption": "ОПТИМИЗАЦИЯ",
  "mock.optTitle": "Оптимизировать память",
  "mock.optBtn": "Оптимизировать память",
  "mock.cleanCaption": "ОЧИСТКА",
  "mock.cleanTitle": "Очистить временные файлы",
  "mock.cleanBtn": "Очистить выбранное",
  "mock.chip1": "Список ожидания очищен",
  "mock.chip2": "≈ 34 МБ можно освободить",

  "projects.kicker": "Каталог",
  "projects.title": "Проекты",
  "projects.note": "Новые проекты появляются здесь по мере готовности. Все — бесплатные, портативные и без рекламы.",
  "soon.aria": "Будущие проекты",
  "soon.title": "Здесь появится следующий проект",
  "soon.text": "Новые портативные инструменты для Windows будут добавляться в каталог по мере готовности.",
  "noscript.note": "Для интерактивных карточек и подробностей включите JavaScript. Скачать программу можно и без него — по кнопке выше.",

  "about.kicker": "Принципы",
  "about.title": "О сайте",
  "about.note": "Никаких «ускорителей в 10 раз» и навязанных подписок. Только понятные инструменты с честным описанием возможностей.",
  "p1.title": "Бесплатно и без рекламы",
  "p1.text": "Никаких платных версий, подписок, всплывающих окон и скрытых списаний. Скачал — пользуешься.",
  "p2.title": "Безопасно по умолчанию",
  "p2.text": "Перед удалением программа спрашивает подтверждение. Личные файлы, реестр и службы не затрагиваются.",
  "p3.title": "Портативно",
  "p3.text": "Один исполняемый файл — без установки, фоновых служб и мусора в системе. Можно носить на флешке.",
  "p4.title": "Честно о возможностях",
  "p4.text": "Windows сама управляет памятью. Оптимизатор временно освобождает RAM, и об этом прямо написано в описании.",

  "faq.kicker": "FAQ",
  "faq.title": "Частые вопросы",
  "faq.note": "Коротко о том, что важно знать перед скачиванием и запуском.",
  "faq.q1": "Программы действительно бесплатные?",
  "faq.a1": "Да. Все проекты на сайте бесплатные: нет платных версий, подписок, рекламы и обязательной регистрации.",
  "faq.q2": "Почему Windows запрашивает права администратора?",
  "faq.a2": "Zero Process запускается с правами администратора (UAC), потому что очистка списка ожидания (standby list), папки <code>Windows\\Temp</code> и общих отчётов об ошибках требует повышенных прав. Без подтверждения запроса программа не запустится.",
  "faq.q3": "Почему SmartScreen может предупредить о неизвестном издателе?",
  "faq.a3": "Исполняемый файл не подписан платным сертификатом — это обычная ситуация для небольших независимых проектов. Исходный код открыт на <a href=\"https://github.com/damirbloxruss2014-wq/Zero-Process\" target=\"_blank\" rel=\"noopener noreferrer\">GitHub</a>, а убедиться в целостности файла можно по контрольной сумме SHA-256: она указана в окне «Подробнее» у проекта.",
  "faq.q4": "Оптимизация памяти действительно ускоряет компьютер?",
  "faq.a4": "Краткосрочно — да: программа сворачивает рабочие наборы процессов и очищает кэш ожидания, возвращая память системе. Но Windows хорошо управляет RAM сама, а освобождённый кэш со временем снова заполнится. Заметный смысл есть при реальной нехватке памяти — например, перед тяжёлой игрой или рендером, а не при постоянном запуске по расписанию.",
  "faq.q5": "Программа что-то удаляет без спроса?",
  "faq.a5": "Нет. Перед очисткой показывается список выбранных категорий и запрос подтверждения. Корзина по умолчанию отключена, занятые файлы пропускаются, а по символическим ссылкам и junction-папкам очистка не переходит.",
  "faq.q6": "Куда написать о проблеме или предложить идею?",
  "faq.a6": "Пишите на почту <a href=\"mailto:zeroprocessfaq@gmail.com\">zeroprocessfaq@gmail.com</a> или создайте <a href=\"https://github.com/damirbloxruss2014-wq/Zero-Process/issues\" target=\"_blank\" rel=\"noopener noreferrer\">Issue на GitHub</a>. Ошибки, замечания и идеи по новым проектам — всё пригодится.",

  "footer.brandAria": "Zero Process — наверх",
  "footer.tagline": "Портативные проекты для Windows: бесплатно, локально и без лишнего шума.",
  "footer.contact": "Обратная связь:",
  "footer.navAria": "Навигация в подвале",
  "footer.projects": "Проекты",
  "footer.about": "О сайте",
  "footer.faq": "Вопросы",
  "footer.releases": "Релизы",
  "footer.feedback": "Обратная связь",
  "footer.origin": "Статический сайт · без cookies и трекеров",
  "footer.license": "Исходный код · MIT",
  "footer.top": "Наверх ↑",

  "modal.closeAria": "Закрыть окно",
  "modal.archive": "Архив",
  "modal.size": "Размер",
  "modal.platform": "Платформа",
  "modal.copy": "Скопировать",
  "modal.copied": "Скопировано",
  "modal.copyManual": "Скопируйте вручную",
  "modal.important": "Важно.",
  "modal.sourceCode": "Исходный код на GitHub",
  "modal.download": "Скачать {name} ({size})",
  "modal.close": "Закрыть",
  "modal.feedback": "Нашли ошибку или есть предложение? Пишите: <a href=\"mailto:zeroprocessfaq@gmail.com\">zeroprocessfaq@gmail.com</a>",

  "card.download": "Скачать",
  "card.details": "Подробнее",
  "card.downloadAria": "Скачать {name} (архив {size})",

  "shot.openTitle": "Открыть скриншот в новой вкладке",
  "shot.alt": "Главное окно Zero Process ({lang}): загрузка ОЗУ, кнопки оптимизации памяти и очистки файлов",
  "shot.langAria": "Язык скриншота"
};

window.SITE_UI.es = {
  "meta.title": "Zero Process — proyectos para Windows",
  "meta.description": "Utilidades portátiles gratuitas para Windows sin anuncios ni suscripciones. Zero Process es un optimizador y limpiador de memoria: descárgalo gratis.",
  "meta.ogTitle": "Zero Process — proyectos para Windows",
  "meta.ogDescription": "Utilidades portátiles para Windows sin anuncios, suscripciones ni telemetría. El primer proyecto es Zero Process: optimizador y limpiador de memoria.",

  "a11y.skip": "Saltar al contenido",
  "brand.aria": "Zero Process — inicio",
  "nav.aria": "Navegación principal",
  "nav.projects": "Proyectos",
  "nav.about": "Acerca de",
  "nav.faq": "Preguntas",
  "nav.download": "Descargar",
  "lang.label": "Idioma",

  "hero.eyebrow": "Gratis · sin anuncios · sin suscripciones",
  "hero.title": "Utilidades útiles para Windows. <span class=\"gradient-text\">Sin ruido innecesario.</span>",
  "hero.lead": "Aquí publico mis proyectos: herramientas portátiles que resuelven tareas concretas y no requieren instalación. El primero de la lista es <strong>Zero Process</strong>, un optimizador y limpiador de memoria.",
  "hero.download": "Descargar Zero Process",
  "hero.viewProjects": "Ver proyectos",
  "hero.trustAria": "Lo esencial de los proyectos",
  "hero.trust1": "Windows 10/11 x64",
  "hero.trust2": "Sin instalación",
  "hero.trust3": "Sin telemetría",
  "hero.trust4": "Código abierto · MIT",

  "mock.title": "Zero Process — limpieza y optimización de memoria",
  "mock.sub": "Optimizador y limpiador de memoria para Windows",
  "mock.badge": "Modo administrador",
  "mock.memoryCaption": "MEMORIA RAM",
  "mock.autoRefresh": "Se actualiza automáticamente",
  "mock.totalLabel": "RAM total",
  "mock.totalValue": "16,0 GB",
  "mock.usedLabel": "En uso",
  "mock.usedValue": "6,2 GB",
  "mock.availLabel": "Disponible",
  "mock.availValue": "9,8 GB",
  "mock.loadLabel": "Carga",
  "mock.loadValue": "39%",
  "mock.optCaption": "OPTIMIZACIÓN",
  "mock.optTitle": "Optimizar memoria",
  "mock.optBtn": "Optimizar memoria",
  "mock.cleanCaption": "LIMPIEZA",
  "mock.cleanTitle": "Limpiar archivos temporales",
  "mock.cleanBtn": "Limpiar selección",
  "mock.chip1": "Lista de espera vaciada",
  "mock.chip2": "≈ 34 MB se pueden liberar",

  "projects.kicker": "Catálogo",
  "projects.title": "Proyectos",
  "projects.note": "Los nuevos proyectos aparecen aquí a medida que estén listos. Todos son gratuitos, portátiles y sin anuncios.",
  "soon.aria": "Próximos proyectos",
  "soon.title": "Aquí aparecerá el próximo proyecto",
  "soon.text": "Las nuevas herramientas portátiles para Windows se añadirán al catálogo a medida que estén listas.",
  "noscript.note": "Activa JavaScript para ver tarjetas interactivas y los detalles. Aun así puedes descargar el programa con el botón de arriba.",

  "about.kicker": "Principios",
  "about.title": "Acerca de este sitio",
  "about.note": "Sin «aceleradores 10 veces más rápidos» ni suscripciones impuestas. Solo herramientas claras con una descripción honesta de lo que hacen.",
  "p1.title": "Gratis y sin anuncios",
  "p1.text": "Sin versiones de pago, suscripciones, ventanas emergentes ni cargos ocultos. Lo descargas y lo usas.",
  "p2.title": "Seguro por defecto",
  "p2.text": "La aplicación pide confirmación antes de eliminar nada. Nunca toca archivos personales, el registro ni los servicios.",
  "p3.title": "Portátil",
  "p3.text": "Un solo ejecutable: sin instalación, sin servicios en segundo plano y sin dejar basura en el sistema. Puedes llevarlo en un USB.",
  "p4.title": "Honesto sobre lo que hace",
  "p4.text": "Windows gestiona la memoria por sí mismo. El optimizador libera RAM de forma temporal y la descripción lo dice con claridad.",

  "faq.kicker": "FAQ",
  "faq.title": "Preguntas frecuentes",
  "faq.note": "Lo esencial que conviene saber antes de descargar y ejecutar la aplicación.",
  "faq.q1": "¿Los programas son realmente gratuitos?",
  "faq.a1": "Sí. Todos los proyectos del sitio son gratuitos: no hay versiones de pago, suscripciones, anuncios ni registro obligatorio.",
  "faq.q2": "¿Por qué Windows pide permisos de administrador?",
  "faq.a2": "Zero Process se ejecuta como administrador (UAC) porque vaciar la lista de espera, la carpeta <code>Windows\\Temp</code> y los informes de errores del sistema requiere permisos elevados. Si rechazas el aviso, el programa no se iniciará.",
  "faq.q3": "¿Por qué SmartScreen avisa de un editor desconocido?",
  "faq.a3": "El ejecutable no está firmado con un certificado de pago, algo habitual en proyectos independientes pequeños. El código fuente está abierto en <a href=\"https://github.com/damirbloxruss2014-wq/Zero-Process\" target=\"_blank\" rel=\"noopener noreferrer\">GitHub</a> y puedes comprobar la integridad del archivo con la suma SHA-256 que aparece en la ventana «Detalles» del proyecto.",
  "faq.q4": "¿La optimización de memoria realmente acelera el equipo?",
  "faq.a4": "A corto plazo, sí: la aplicación reduce los conjuntos de trabajo de los procesos y vacía la caché de espera, devolviendo memoria al sistema. Pero Windows gestiona bien la RAM por sí solo y la caché liberada se vuelve a llenar con el tiempo. Tiene sentido cuando falta memoria de verdad —por ejemplo, antes de un juego o un render pesado—, no cuando se ejecuta todo el tiempo de forma programada.",
  "faq.q5": "¿La aplicación elimina algo sin preguntar?",
  "faq.a5": "No. Antes de limpiar se muestra la lista de categorías seleccionadas y una confirmación. La Papelera de reciclaje está desactivada por defecto, los archivos en uso se omiten y la limpieza nunca sigue enlaces simbólicos ni carpetas de unión (junction).",
  "faq.q6": "¿Dónde puedo informar de un problema o proponer una idea?",
  "faq.a6": "Escribe a <a href=\"mailto:zeroprocessfaq@gmail.com\">zeroprocessfaq@gmail.com</a> o abre un <a href=\"https://github.com/damirbloxruss2014-wq/Zero-Process/issues\" target=\"_blank\" rel=\"noopener noreferrer\">Issue en GitHub</a>. Los informes de errores, comentarios e ideas para nuevos proyectos son bienvenidos.",

  "footer.brandAria": "Zero Process — volver arriba",
  "footer.tagline": "Proyectos portátiles para Windows: gratis, locales y sin ruido innecesario.",
  "footer.contact": "Contacto:",
  "footer.navAria": "Navegación del pie de página",
  "footer.projects": "Proyectos",
  "footer.about": "Acerca de",
  "footer.faq": "Preguntas",
  "footer.releases": "Versiones",
  "footer.feedback": "Contacto",
  "footer.origin": "Sitio estático · sin cookies ni rastreadores",
  "footer.license": "Código fuente · MIT",
  "footer.top": "Volver arriba ↑",

  "modal.closeAria": "Cerrar ventana",
  "modal.archive": "Archivo",
  "modal.size": "Tamaño",
  "modal.platform": "Plataforma",
  "modal.copy": "Copiar",
  "modal.copied": "Copiado",
  "modal.copyManual": "Copia manualmente",
  "modal.important": "Importante.",
  "modal.sourceCode": "Código fuente en GitHub",
  "modal.download": "Descargar {name} ({size})",
  "modal.close": "Cerrar",
  "modal.feedback": "¿Has encontrado un error o tienes una sugerencia? Escribe a <a href=\"mailto:zeroprocessfaq@gmail.com\">zeroprocessfaq@gmail.com</a>",

  "card.download": "Descargar",
  "card.details": "Detalles",
  "card.downloadAria": "Descargar {name} (archivo ZIP, {size})",

  "shot.openTitle": "Abrir captura en una pestaña nueva",
  "shot.alt": "Ventana principal de Zero Process ({lang}): uso de RAM, botones de optimización de memoria y limpieza de archivos",
  "shot.langAria": "Idioma de la captura"
};

window.SITE_UI.de = {
  "meta.title": "Zero Process — Projekte für Windows",
  "meta.description": "Kostenlose portable Windows-Programme ohne Werbung und Abos. Zero Process ist ein Speicher-Optimierer und -Reiniger: kostenlos herunterladen.",
  "meta.ogTitle": "Zero Process — Projekte für Windows",
  "meta.ogDescription": "Portable Windows-Programme ohne Werbung, Abos oder Telemetrie. Das erste Projekt ist Zero Process – Speicher-Optimierer und -Reiniger.",

  "a11y.skip": "Zum Inhalt springen",
  "brand.aria": "Zero Process — Startseite",
  "nav.aria": "Hauptnavigation",
  "nav.projects": "Projekte",
  "nav.about": "Über die Seite",
  "nav.faq": "FAQ",
  "nav.download": "Herunterladen",
  "lang.label": "Sprache",

  "hero.eyebrow": "Kostenlos · keine Werbung · keine Abos",
  "hero.title": "Nützliche Programme für Windows. <span class=\"gradient-text\">Ohne unnötigen Lärm.</span>",
  "hero.lead": "Hier veröffentliche ich meine Projekte: portable Werkzeuge, die konkrete Aufgaben lösen und keine Installation brauchen. Den Anfang macht <strong>Zero Process</strong> – ein Speicher-Optimierer und -Reiniger.",
  "hero.download": "Zero Process herunterladen",
  "hero.viewProjects": "Projekte ansehen",
  "hero.trustAria": "Projekte auf einen Blick",
  "hero.trust1": "Windows 10/11 x64",
  "hero.trust2": "Keine Installation",
  "hero.trust3": "Keine Telemetrie",
  "hero.trust4": "Open Source · MIT",

  "mock.title": "Zero Process — Speicher reinigen und optimieren",
  "mock.sub": "Speicher-Optimierer und -Reiniger für Windows",
  "mock.badge": "Administrator-Modus",
  "mock.memoryCaption": "ARBEITSSPEICHER",
  "mock.autoRefresh": "Wird automatisch aktualisiert",
  "mock.totalLabel": "RAM gesamt",
  "mock.totalValue": "16,0 GB",
  "mock.usedLabel": "Belegt",
  "mock.usedValue": "6,2 GB",
  "mock.availLabel": "Verfügbar",
  "mock.availValue": "9,8 GB",
  "mock.loadLabel": "Auslastung",
  "mock.loadValue": "39%",
  "mock.optCaption": "OPTIMIERUNG",
  "mock.optTitle": "Speicher optimieren",
  "mock.optBtn": "Speicher optimieren",
  "mock.cleanCaption": "REINIGUNG",
  "mock.cleanTitle": "Temporäre Dateien löschen",
  "mock.cleanBtn": "Auswahl reinigen",
  "mock.chip1": "Standby-Liste geleert",
  "mock.chip2": "≈ 34 MB können freigegeben werden",

  "projects.kicker": "Katalog",
  "projects.title": "Projekte",
  "projects.note": "Neue Projekte erscheinen hier, sobald sie fertig sind. Alle sind kostenlos, portabel und werbefrei.",
  "soon.aria": "Künftige Projekte",
  "soon.title": "Hier erscheint das nächste Projekt",
  "soon.text": "Neue portable Windows-Werkzeuge werden nach und nach in den Katalog aufgenommen.",
  "noscript.note": "Aktiviere JavaScript für interaktive Karten und Details. Das Programm lässt sich trotzdem über die Schaltfläche oben herunterladen.",

  "about.kicker": "Prinzipien",
  "about.title": "Über diese Seite",
  "about.note": "Keine „10-fach schneller“-Booster und keine aufgezwungenen Abos. Nur klare Werkzeuge mit ehrlicher Beschreibung.",
  "p1.title": "Kostenlos und werbefrei",
  "p1.text": "Keine Bezahlversionen, Abos, Pop-ups oder versteckten Kosten. Herunterladen und nutzen.",
  "p2.title": "Standardmäßig sicher",
  "p2.text": "Die App fragt vor dem Löschen immer nach. Persönliche Dateien, Registry und Dienste werden nie angefasst.",
  "p3.title": "Portabel",
  "p3.text": "Eine einzelne EXE – keine Installation, keine Hintergrunddienste und kein Ballast im System. Sie passt auf jeden USB-Stick.",
  "p4.title": "Ehrlich über die Möglichkeiten",
  "p4.text": "Windows verwaltet den Speicher selbst. Der Optimierer gibt RAM vorübergehend frei, und das steht klar in der Beschreibung.",

  "faq.kicker": "FAQ",
  "faq.title": "Häufige Fragen",
  "faq.note": "Das Wichtigste vor dem Herunterladen und Starten.",
  "faq.q1": "Sind die Programme wirklich kostenlos?",
  "faq.a1": "Ja. Alle Projekte auf dieser Seite sind kostenlos: Es gibt keine Bezahlversionen, Abos, Werbung oder Pflichtregistrierung.",
  "faq.q2": "Warum fragt Windows nach Administratorrechten?",
  "faq.a2": "Zero Process läuft als Administrator (UAC), weil das Leeren der Standby-Liste, des Ordners <code>Windows\\Temp</code> und der systemweiten Fehlerberichte erhöhte Rechte erfordert. Wenn du die Abfrage ablehnst, startet das Programm nicht.",
  "faq.q3": "Warum warnt SmartScreen vor einem unbekannten Herausgeber?",
  "faq.a3": "Die EXE ist nicht mit einem kostenpflichtigen Zertifikat signiert – das ist bei kleinen unabhängigen Projekten normal. Der Quellcode ist auf <a href=\"https://github.com/damirbloxruss2014-wq/Zero-Process\" target=\"_blank\" rel=\"noopener noreferrer\">GitHub</a> offen, und die Dateiintegrität lässt sich über die SHA-256-Prüfsumme im Fenster „Details“ des Projekts kontrollieren.",
  "faq.q4": "Macht die Speicheroptimierung den PC wirklich schneller?",
  "faq.a4": "Kurzfristig ja: Die App verkleinert die Arbeitssätze der Prozesse und leert den Standby-Cache, wodurch Speicher ans System zurückgeht. Windows verwaltet den RAM aber selbst gut, und der freigegebene Cache füllt sich mit der Zeit wieder. Einen echten Unterschied macht es bei akutem Speichermangel – etwa vor einem schweren Spiel oder Rendern –, nicht bei ständiger Ausführung nach Zeitplan.",
  "faq.q5": "Löscht die App etwas ohne Nachfrage?",
  "faq.a5": "Nein. Vor der Reinigung siehst du die Liste der ausgewählten Kategorien und eine Bestätigungsabfrage. Der Papierkorb ist standardmäßig aus, genutzte Dateien werden übersprungen, und die Reinigung folgt keinen symbolischen Links oder Junction-Ordnern.",
  "faq.q6": "Wo kann ich ein Problem melden oder eine Idee vorschlagen?",
  "faq.a6": "Schreib an <a href=\"mailto:zeroprocessfaq@gmail.com\">zeroprocessfaq@gmail.com</a> oder öffne ein <a href=\"https://github.com/damirbloxruss2014-wq/Zero-Process/issues\" target=\"_blank\" rel=\"noopener noreferrer\">GitHub-Issue</a>. Fehlerberichte, Anmerkungen und Ideen für neue Projekte sind willkommen.",

  "footer.brandAria": "Zero Process — nach oben",
  "footer.tagline": "Portable Windows-Projekte: kostenlos, lokal und ohne unnötigen Lärm.",
  "footer.contact": "Rückmeldung:",
  "footer.navAria": "Fußzeilennavigation",
  "footer.projects": "Projekte",
  "footer.about": "Über die Seite",
  "footer.faq": "FAQ",
  "footer.releases": "Releases",
  "footer.feedback": "Kontakt",
  "footer.origin": "Statische Website · keine Cookies oder Tracker",
  "footer.license": "Quellcode · MIT",
  "footer.top": "Nach oben ↑",

  "modal.closeAria": "Fenster schließen",
  "modal.archive": "Archiv",
  "modal.size": "Größe",
  "modal.platform": "Plattform",
  "modal.copy": "Kopieren",
  "modal.copied": "Kopiert",
  "modal.copyManual": "Manuell kopieren",
  "modal.important": "Wichtig.",
  "modal.sourceCode": "Quellcode auf GitHub",
  "modal.download": "{name} herunterladen ({size})",
  "modal.close": "Schließen",
  "modal.feedback": "Fehler gefunden oder eine Idee? Schreib an <a href=\"mailto:zeroprocessfaq@gmail.com\">zeroprocessfaq@gmail.com</a>",

  "card.download": "Herunterladen",
  "card.details": "Details",
  "card.downloadAria": "{name} herunterladen (ZIP-Archiv, {size})",

  "shot.openTitle": "Screenshot in neuem Tab öffnen",
  "shot.alt": "Hauptfenster von Zero Process ({lang}): RAM-Auslastung, Schaltflächen zur Speicheroptimierung und Dateireinigung",
  "shot.langAria": "Sprache des Screenshots"
};

window.SITE_UI.fr = {
  "meta.title": "Zero Process — des projets pour Windows",
  "meta.description": "Utilitaires portables gratuits pour Windows, sans publicité ni abonnement. Zero Process est un optimiseur et nettoyeur de mémoire : à télécharger gratuitement.",
  "meta.ogTitle": "Zero Process — des projets pour Windows",
  "meta.ogDescription": "Des utilitaires portables pour Windows sans publicité, abonnement ni télémétrie. Premier projet : Zero Process, optimiseur et nettoyeur de mémoire.",

  "a11y.skip": "Aller au contenu",
  "brand.aria": "Zero Process — accueil",
  "nav.aria": "Navigation principale",
  "nav.projects": "Projets",
  "nav.about": "À propos",
  "nav.faq": "FAQ",
  "nav.download": "Télécharger",
  "lang.label": "Langue",

  "hero.eyebrow": "Gratuit · sans publicité · sans abonnement",
  "hero.title": "Des utilitaires utiles pour Windows. <span class=\"gradient-text\">Sans bruit inutile.</span>",
  "hero.lead": "Je publie ici mes projets : des outils portables qui résolvent des tâches précises et ne demandent aucune installation. Le premier de la liste est <strong>Zero Process</strong>, un optimiseur et nettoyeur de mémoire.",
  "hero.download": "Télécharger Zero Process",
  "hero.viewProjects": "Voir les projets",
  "hero.trustAria": "L'essentiel des projets",
  "hero.trust1": "Windows 10/11 x64",
  "hero.trust2": "Sans installation",
  "hero.trust3": "Sans télémétrie",
  "hero.trust4": "Open source · MIT",

  "mock.title": "Zero Process — nettoyage et optimisation de la mémoire",
  "mock.sub": "Optimiseur et nettoyeur de mémoire pour Windows",
  "mock.badge": "Mode administrateur",
  "mock.memoryCaption": "MÉMOIRE VIVE",
  "mock.autoRefresh": "Mis à jour automatiquement",
  "mock.totalLabel": "RAM totale",
  "mock.totalValue": "16,0 Go",
  "mock.usedLabel": "Utilisée",
  "mock.usedValue": "6,2 Go",
  "mock.availLabel": "Disponible",
  "mock.availValue": "9,8 Go",
  "mock.loadLabel": "Charge",
  "mock.loadValue": "39%",
  "mock.optCaption": "OPTIMISATION",
  "mock.optTitle": "Optimiser la mémoire",
  "mock.optBtn": "Optimiser la mémoire",
  "mock.cleanCaption": "NETTOYAGE",
  "mock.cleanTitle": "Nettoyer les fichiers temporaires",
  "mock.cleanBtn": "Nettoyer la sélection",
  "mock.chip1": "Liste de veille vidée",
  "mock.chip2": "≈ 34 Mo peuvent être libérés",

  "projects.kicker": "Catalogue",
  "projects.title": "Projets",
  "projects.note": "Les nouveaux projets apparaissent ici dès qu'ils sont prêts. Tous sont gratuits, portables et sans publicité.",
  "soon.aria": "Prochains projets",
  "soon.title": "Le prochain projet apparaîtra ici",
  "soon.text": "De nouveaux outils portables pour Windows seront ajoutés au catalogue dès qu'ils seront prêts.",
  "noscript.note": "Activez JavaScript pour les cartes interactives et les détails. Vous pouvez tout de même télécharger le programme avec le bouton ci-dessus.",

  "about.kicker": "Principes",
  "about.title": "À propos de ce site",
  "about.note": "Pas de « boosters 10 fois plus rapides » ni d'abonnements forcés. Juste des outils clairs, avec une description honnête de ce qu'ils font.",
  "p1.title": "Gratuit et sans publicité",
  "p1.text": "Pas de versions payantes, d'abonnements, de fenêtres surgissantes ni de frais cachés. Vous téléchargez, vous utilisez.",
  "p2.title": "Sûr par défaut",
  "p2.text": "L'application demande confirmation avant toute suppression. Les fichiers personnels, le registre et les services ne sont jamais touchés.",
  "p3.title": "Portable",
  "p3.text": "Un seul exécutable : pas d'installation, pas de service en arrière-plan, rien qui encombre le système. Il tient sur une clé USB.",
  "p4.title": "Honnête sur ses capacités",
  "p4.text": "Windows gère la mémoire tout seul. L'optimiseur libère la RAM temporairement, et la description le dit clairement.",

  "faq.kicker": "FAQ",
  "faq.title": "Questions fréquentes",
  "faq.note": "L'essentiel à savoir avant de télécharger et lancer l'application.",
  "faq.q1": "Les programmes sont-ils vraiment gratuits ?",
  "faq.a1": "Oui. Tous les projets de ce site sont gratuits : pas de version payante, d'abonnement, de publicité ni d'inscription obligatoire.",
  "faq.q2": "Pourquoi Windows demande-t-il les droits administrateur ?",
  "faq.a2": "Zero Process s'exécute en tant qu'administrateur (UAC), car vider la liste de veille, le dossier <code>Windows\\Temp</code> et les rapports d'erreurs système exige des droits élevés. Si vous refusez l'invite, le programme ne démarrera pas.",
  "faq.q3": "Pourquoi SmartScreen signale-t-il un éditeur inconnu ?",
  "faq.a3": "L'exécutable n'est pas signé avec un certificat payant, ce qui est courant pour les petits projets indépendants. Le code source est ouvert sur <a href=\"https://github.com/damirbloxruss2014-wq/Zero-Process\" target=\"_blank\" rel=\"noopener noreferrer\">GitHub</a>, et vous pouvez vérifier l'intégrité du fichier avec la somme SHA-256 indiquée dans la fenêtre « Détails » du projet.",
  "faq.q4": "L'optimisation de la mémoire accélère-t-elle vraiment le PC ?",
  "faq.a4": "À court terme, oui : l'application réduit les ensembles de travail des processus et vide le cache de veille, ce qui rend de la mémoire au système. Mais Windows gère bien la RAM tout seul, et le cache libéré se remplit à nouveau avec le temps. Cela fait une vraie différence quand la mémoire manque réellement — par exemple avant un jeu ou un rendu lourd —, pas lorsqu'on la lance en permanence selon un planning.",
  "faq.q5": "L'application supprime-t-elle quelque chose sans demander ?",
  "faq.a5": "Non. Avant le nettoyage, vous voyez la liste des catégories sélectionnées et une demande de confirmation. La corbeille est désactivée par défaut, les fichiers en cours d'utilisation sont ignorés, et le nettoyage ne suit jamais les liens symboliques ni les dossiers de jonction.",
  "faq.q6": "Où signaler un problème ou proposer une idée ?",
  "faq.a6": "Écrivez à <a href=\"mailto:zeroprocessfaq@gmail.com\">zeroprocessfaq@gmail.com</a> ou ouvrez une <a href=\"https://github.com/damirbloxruss2014-wq/Zero-Process/issues\" target=\"_blank\" rel=\"noopener noreferrer\">issue GitHub</a>. Rapports de bugs, remarques et idées de nouveaux projets sont les bienvenus.",

  "footer.brandAria": "Zero Process — retour en haut",
  "footer.tagline": "Des projets portables pour Windows : gratuits, locaux et sans bruit inutile.",
  "footer.contact": "Contact :",
  "footer.navAria": "Navigation de pied de page",
  "footer.projects": "Projets",
  "footer.about": "À propos",
  "footer.faq": "FAQ",
  "footer.releases": "Versions",
  "footer.feedback": "Contact",
  "footer.origin": "Site statique · sans cookies ni traceurs",
  "footer.license": "Code source · MIT",
  "footer.top": "Retour en haut ↑",

  "modal.closeAria": "Fermer la fenêtre",
  "modal.archive": "Archive",
  "modal.size": "Taille",
  "modal.platform": "Plateforme",
  "modal.copy": "Copier",
  "modal.copied": "Copié",
  "modal.copyManual": "Copier manuellement",
  "modal.important": "Important.",
  "modal.sourceCode": "Code source sur GitHub",
  "modal.download": "Télécharger {name} ({size})",
  "modal.close": "Fermer",
  "modal.feedback": "Un bug ou une suggestion ? Écrivez à <a href=\"mailto:zeroprocessfaq@gmail.com\">zeroprocessfaq@gmail.com</a>",

  "card.download": "Télécharger",
  "card.details": "Détails",
  "card.downloadAria": "Télécharger {name} (archive ZIP, {size})",

  "shot.openTitle": "Ouvrir la capture dans un nouvel onglet",
  "shot.alt": "Fenêtre principale de Zero Process ({lang}) : utilisation de la RAM, boutons d'optimisation de la mémoire et de nettoyage des fichiers",
  "shot.langAria": "Langue de la capture"
};

window.SITE_UI.zh = {
  "meta.title": "Zero Process — Windows 实用项目",
  "meta.description": "免费便携的 Windows 工具，无广告、无订阅。Zero Process 是内存优化与清理工具，免费下载。",
  "meta.ogTitle": "Zero Process — Windows 实用项目",
  "meta.ogDescription": "便携的 Windows 工具，无广告、无订阅、无遥测。首个项目是 Zero Process：内存优化与清理工具。",

  "a11y.skip": "跳到正文",
  "brand.aria": "Zero Process — 首页",
  "nav.aria": "主导航",
  "nav.projects": "项目",
  "nav.about": "关于",
  "nav.faq": "常见问题",
  "nav.download": "下载",
  "lang.label": "语言",

  "hero.eyebrow": "免费 · 无广告 · 无订阅",
  "hero.title": "实用的 Windows 工具。<span class=\"gradient-text\">没有多余的干扰。</span>",
  "hero.lead": "这里发布我的项目：解决具体问题、无需安装的便携工具。第一个是 <strong>Zero Process</strong>，一款内存优化与清理工具。",
  "hero.download": "下载 Zero Process",
  "hero.viewProjects": "查看项目",
  "hero.trustAria": "项目亮点",
  "hero.trust1": "Windows 10/11 x64",
  "hero.trust2": "无需安装",
  "hero.trust3": "无遥测",
  "hero.trust4": "开源 · MIT",

  "mock.title": "Zero Process — 内存清理与优化",
  "mock.sub": "Windows 内存优化与清理工具",
  "mock.badge": "管理员模式",
  "mock.memoryCaption": "内存",
  "mock.autoRefresh": "自动刷新",
  "mock.totalLabel": "内存总量",
  "mock.totalValue": "16.0 GB",
  "mock.usedLabel": "已用",
  "mock.usedValue": "6.2 GB",
  "mock.availLabel": "可用",
  "mock.availValue": "9.8 GB",
  "mock.loadLabel": "占用",
  "mock.loadValue": "39%",
  "mock.optCaption": "优化",
  "mock.optTitle": "优化内存",
  "mock.optBtn": "优化内存",
  "mock.cleanCaption": "清理",
  "mock.cleanTitle": "清理临时文件",
  "mock.cleanBtn": "清理所选",
  "mock.chip1": "待机列表已清空",
  "mock.chip2": "可释放约 34 MB",

  "projects.kicker": "目录",
  "projects.title": "项目",
  "projects.note": "新项目完成后会显示在这里。所有项目均免费、便携、无广告。",
  "soon.aria": "即将推出的项目",
  "soon.title": "下一个项目会出现在这里",
  "soon.text": "新的 Windows 便携工具准备好后会加入目录。",
  "noscript.note": "启用 JavaScript 以查看交互卡片和详细信息。仍可通过上方按钮下载程序。",

  "about.kicker": "原则",
  "about.title": "关于本站",
  "about.note": "没有“提速 10 倍”的噱头，也没有强制订阅。只有说明清楚、诚实介绍功能的工具。",
  "p1.title": "免费且无广告",
  "p1.text": "没有付费版、订阅、弹窗或隐藏收费。下载即可使用。",
  "p2.title": "默认安全",
  "p2.text": "删除任何内容前都会请求确认。绝不触碰个人文件、注册表和服务。",
  "p3.title": "便携",
  "p3.text": "单个可执行文件：无需安装、无后台服务、不在系统中留下垃圾。可以放在 U 盘里随身携带。",
  "p4.title": "如实说明功能",
  "p4.text": "Windows 会自行管理内存。优化工具只是临时释放内存，说明中也会如实写明。",

  "faq.kicker": "常见问题",
  "faq.title": "常见问题",
  "faq.note": "下载和运行前需要了解的重点。",
  "faq.q1": "这些程序真的免费吗？",
  "faq.a1": "是的。本站所有项目都免费：没有付费版、订阅、广告，也不需要注册。",
  "faq.q2": "为什么 Windows 要求管理员权限？",
  "faq.a2": "Zero Process 以管理员身份运行（UAC），因为清空待机列表、<code>Windows\\Temp</code> 文件夹和系统级错误报告需要更高权限。如果拒绝该提示，程序将无法启动。",
  "faq.q3": "为什么 SmartScreen 会提示未知发布者？",
  "faq.a3": "该可执行文件没有使用付费证书签名——这对小型独立项目很常见。源代码已在 <a href=\"https://github.com/damirbloxruss2014-wq/Zero-Process\" target=\"_blank\" rel=\"noopener noreferrer\">GitHub</a> 上公开，你还可以用项目“详情”窗口中显示的 SHA-256 校验值验证文件完整性。",
  "faq.q4": "优化内存真的能让电脑变快吗？",
  "faq.a4": "短期内可以：程序会收缩进程工作集并清除待机缓存，把内存归还给系统。但 Windows 本身就能很好地管理内存，被释放的缓存过一段时间又会重新填满。真正缺内存时（例如运行大型游戏或渲染前）才有意义，而不是一直定时运行。",
  "faq.q5": "程序会在不询问的情况下删除东西吗？",
  "faq.a5": "不会。清理前会显示所选类别列表并请求确认。回收站默认关闭，正在使用的文件会被跳过，清理也不会跟随符号链接或 junction 文件夹。",
  "faq.q6": "在哪里反馈问题或提出建议？",
  "faq.a6": "请发送邮件至 <a href=\"mailto:zeroprocessfaq@gmail.com\">zeroprocessfaq@gmail.com</a>，或提交 <a href=\"https://github.com/damirbloxruss2014-wq/Zero-Process/issues\" target=\"_blank\" rel=\"noopener noreferrer\">GitHub Issue</a>。欢迎反馈错误、意见和新项目想法。",

  "footer.brandAria": "Zero Process — 返回顶部",
  "footer.tagline": "便携的 Windows 项目：免费、本地、没有多余的干扰。",
  "footer.contact": "反馈：",
  "footer.navAria": "页脚导航",
  "footer.projects": "项目",
  "footer.about": "关于",
  "footer.faq": "常见问题",
  "footer.releases": "版本发布",
  "footer.feedback": "反馈",
  "footer.origin": "静态网站 · 无 Cookie 或跟踪器",
  "footer.license": "源代码 · MIT",
  "footer.top": "返回顶部 ↑",

  "modal.closeAria": "关闭窗口",
  "modal.archive": "压缩包",
  "modal.size": "大小",
  "modal.platform": "平台",
  "modal.copy": "复制",
  "modal.copied": "已复制",
  "modal.copyManual": "请手动复制",
  "modal.important": "重要提示。",
  "modal.sourceCode": "GitHub 上的源代码",
  "modal.download": "下载 {name}（{size}）",
  "modal.close": "关闭",
  "modal.feedback": "发现错误或有建议？请写信至 <a href=\"mailto:zeroprocessfaq@gmail.com\">zeroprocessfaq@gmail.com</a>",

  "card.download": "下载",
  "card.details": "详情",
  "card.downloadAria": "下载 {name}（ZIP 压缩包，{size}）",

  "shot.openTitle": "在新标签页中打开截图",
  "shot.alt": "Zero Process 主窗口（{lang}）：内存占用、优化内存和清理文件按钮",
  "shot.langAria": "截图语言"
};

window.SITE_PROJECTS = [
  {
    id: "zero-process",
    name: "Zero Process",
    version: "1.2.0",
    icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCIgcm9sZT0iaW1nIiBhcmlhLWxhYmVsPSJaZXJvIFByb2Nlc3MiPgogIDxkZWZzPgogICAgPGxpbmVhckdyYWRpZW50IGlkPSJiZyIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPgogICAgICA8c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiMzOGJkZjgiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIwLjUyIiBzdG9wLWNvbG9yPSIjMjU2M2ViIi8+CiAgICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzBmMTcyYSIvPgogICAgPC9saW5lYXJHcmFkaWVudD4KICAgIDxsaW5lYXJHcmFkaWVudCBpZD0iYm9sdCIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPgogICAgICA8c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNmZWYzYzciLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZmJiZjI0Ii8+CiAgICA8L2xpbmVhckdyYWRpZW50PgogIDwvZGVmcz4KICA8cmVjdCB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHJ4PSIxNiIgZmlsbD0idXJsKCNiZykiLz4KICA8cmVjdCB4PSIxIiB5PSIxIiB3aWR0aD0iNjIiIGhlaWdodD0iNjIiIHJ4PSIxNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmZmZmIiBzdHJva2Utb3BhY2l0eT0iMC4yMiIvPgogIDxyZWN0IHg9IjE2IiB5PSIxNiIgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiByeD0iNyIgZmlsbD0iIzBiMTczMCIgZmlsbC1vcGFjaXR5PSIwLjg4IiBzdHJva2U9IiM3ZGQzZmMiIHN0cm9rZS13aWR0aD0iMiIvPgogIDxyZWN0IHg9IjIzIiB5PSIyMyIgd2lkdGg9IjE4IiBoZWlnaHQ9IjE4IiByeD0iNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzhiZGY4IiBzdHJva2Utb3BhY2l0eT0iMC41NSIgc3Ryb2tlLXdpZHRoPSIxLjUiLz4KICA8ZyBzdHJva2U9IiM3ZGQzZmMiIHN0cm9rZS13aWR0aD0iMi41IiBzdHJva2UtbGluZWNhcD0icm91bmQiIGZpbGw9Im5vbmUiPgogICAgPHBhdGggZD0iTTIyIDEwdjZNMzIgMTB2Nk00MiAxMHY2TTIyIDQ4djZNMzIgNDh2Nk00MiA0OHY2TTEwIDIyaDZNMTAgMzJoNk0xMCA0Mmg2TTQ4IDIyaDZNNDggMzJoNk00OCA0Mmg2Ii8+CiAgPC9nPgogIDxwYXRoIGQ9Ik0zNC41IDIwIDI1IDM1aDdsLTIuNSAxMUwzOSAzMC41aC03LjJMMzQuNSAyMFoiIGZpbGw9InVybCgjYm9sdCkiIHN0cm9rZT0iIzc4MzUwZiIgc3Ryb2tlLW9wYWNpdHk9IjAuMjUiIHN0cm9rZS13aWR0aD0iMSIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8L3N2Zz4K",
    platforms: ["Windows 10/11 x64"],
    fileName: "ZeroProcess-1.2.0-win64-portable.zip",
    downloadUrl: "ZeroProcess-1.2.0-win64-portable.zip",
    repoUrl: "https://github.com/damirbloxruss2014-wq/Zero-Process",
    screenshots: {
      sprite: "screenshots.png",
      cols: 3,
      rows: 2,
      order: ["en", "ru", "es", "de", "fr", "zh"]
    },
    exeName: "ZeroProcess.exe",
    sha256: "F5068C78972C745CE09E50ACB6371369D1B316739B62E0C66C2DAA2315605A4B",
    content: {
      en: {
        category: "System utilities",
        tagline: "Windows memory optimizer and cleaner",
        summary: "A portable tool for monitoring and optimizing RAM and safely cleaning temporary files, the thumbnail cache and Windows Error Reporting files. Interface in six languages with a switcher right in the window.",
        description: "Zero Process is a small portable tool for Windows 10/11 x64. It shows RAM usage in real time, trims process working sets and clears the standby list on demand, and helps remove temporary junk. Interface in six languages, switchable right in the app window. No installation, background services, ads or telemetry. The source code is open on GitHub under the MIT license.",
        features: [
          "Real-time RAM monitoring",
          "Memory optimization without closing apps",
          "Cleans Temp, thumbnail cache and WER reports",
          "Recycle Bin: optional, with confirmation",
          "In-app language switcher (six languages)"
        ],
        meta: ["Windows 10/11 x64", "79 KB archive", "No installation", "MIT license"],
        sizeLabel: "79 KB",
        sections: [
          {
            title: "What it does",
            items: [
              "Shows total RAM, used and available memory, load percentage and a visual bar. Data refreshes every 1.5 seconds.",
              "Optimizes memory: trims process working sets via EmptyWorkingSet and clears the standby list. Processes are not terminated.",
              "Cleans selected categories: user and Windows temporary files, the Recycle Bin, the thumbnail cache and Windows Error Reporting files.",
              "Estimates how much space can be freed, asks for confirmation and keeps a detailed activity log.",
              "Interface in six languages: English, Russian, Spanish, German, French and Simplified Chinese. Switch the language right in the window; the choice is saved for the next launch."
            ]
          },
          {
            title: "Safety",
            items: [
              "Does not delete personal files, documents, downloads, browser caches, installed programs or drivers.",
              "Does not modify the registry, services, startup apps or the page file.",
              "Files in use are skipped; cleanup never follows symbolic links, junction folders or mount points.",
              "The Recycle Bin is off by default. The app sends no data to the internet and does not run in the background."
            ]
          },
          {
            title: "System requirements",
            items: [
              "Windows 10 or Windows 11 (x64).",
              ".NET Framework 4.8: included in Windows 10/11.",
              "Administrator rights (UAC prompt at startup). They are needed to clear the standby list, the Windows\\Temp folder and system-wide WER reports.",
              "Archive contents: ZeroProcess.exe and README.md. No installation required."
            ]
          }
        ],
        note: "Memory optimization has a temporary effect: Windows manages RAM on its own, and the freed cache fills up again over time. Use it when memory is genuinely short, not on a schedule.",
        screenshotAlt: "Zero Process main window: RAM usage, memory optimization and file cleanup buttons"
      },
      ru: {
        category: "Системные утилиты",
        tagline: "Оптимизатор и очиститель памяти Windows",
        summary: "Портативная утилита для мониторинга и оптимизации оперативной памяти, а также безопасной очистки временных файлов, кэша эскизов и отчётов об ошибках. Интерфейс на шести языках с переключателем прямо в окне.",
        description: "Zero Process — небольшой портативный инструмент для Windows 10/11 x64. Он показывает загрузку ОЗУ в реальном времени, по кнопке сворачивает рабочие наборы процессов и очищает список ожидания, а также помогает убрать временный мусор. Интерфейс на шести языках, язык переключается прямо в окне программы. Никакой установки, фоновых служб, рекламы и телеметрии. Исходный код открыт на GitHub под лицензией MIT.",
        features: [
          "Мониторинг ОЗУ в реальном времени",
          "Оптимизация памяти без завершения процессов",
          "Очистка Temp, кэша эскизов и отчётов WER",
          "Корзина — по выбору, с подтверждением",
          "Переключатель языка прямо в окне (6 языков)"
        ],
        meta: ["Windows 10/11 x64", "Архив 79 КБ", "Без установки", "Лицензия MIT"],
        sizeLabel: "79 КБ",
        sections: [
          {
            title: "Что умеет",
            items: [
              "Показывает общий объём ОЗУ, использованную и доступную память, процент загрузки и наглядный индикатор. Данные обновляются каждые 1,5 секунды.",
              "Оптимизирует память: сворачивает рабочие наборы процессов через EmptyWorkingSet и очищает список ожидания (standby list). Процессы не завершаются.",
              "Очищает по выбору: временные файлы пользователя и Windows, корзину, кэш эскизов и отчёты об ошибках Windows.",
              "Считает примерный освобождаемый объём, запрашивает подтверждение и ведёт подробный журнал действий.",
              "Интерфейс на шести языках: русский, английский, испанский, немецкий, французский и китайский (упрощённый). Язык переключается прямо в окне, выбор сохраняется до следующего запуска."
            ]
          },
          {
            title: "Безопасность",
            items: [
              "Не удаляет личные файлы, документы, загрузки, кэши браузеров, установленные программы и драйверы.",
              "Не меняет реестр, службы, автозагрузку и файл подкачки.",
              "Занятые файлы пропускаются; по символическим ссылкам, junction-папкам и точкам монтирования очистка не переходит.",
              "Корзина по умолчанию отключена. Не отправляет данные в интернет и не работает в фоне."
            ]
          },
          {
            title: "Системные требования",
            items: [
              "Windows 10 или Windows 11 (x64).",
              ".NET Framework 4.8 — входит в состав Windows 10/11.",
              "Права администратора (запрос UAC при запуске). Нужны для очистки списка ожидания, папки Windows\\Temp и общих отчётов WER.",
              "В архиве: ZeroProcess.exe и README.md. Установка не требуется."
            ]
          }
        ],
        note: "Оптимизация памяти даёт временный эффект: Windows сама управляет ОЗУ, а освобождённый кэш со временем снова заполнится. Запускайте оптимизацию при реальной нехватке памяти, а не по расписанию.",
        screenshotAlt: "Главное окно Zero Process: загрузка ОЗУ, кнопки оптимизации памяти и очистки файлов"
      },
      es: {
        category: "Utilidades del sistema",
        tagline: "Optimizador y limpiador de memoria para Windows",
        summary: "Herramienta portátil para supervisar y optimizar la memoria RAM y limpiar de forma segura archivos temporales, la caché de miniaturas y los informes de errores de Windows. Interfaz en seis idiomas con selector en la propia ventana.",
        description: "Zero Process es una pequeña herramienta portátil para Windows 10/11 x64. Muestra el uso de RAM en tiempo real, reduce los conjuntos de trabajo de los procesos y vacía la lista de espera cuando lo pides, y además ayuda a eliminar archivos temporales. Interfaz en seis idiomas, con cambio de idioma desde la propia ventana. Sin instalación, servicios en segundo plano, anuncios ni telemetría. El código fuente está abierto en GitHub con licencia MIT.",
        features: [
          "Supervisión de RAM en tiempo real",
          "Optimización de memoria sin cerrar aplicaciones",
          "Limpieza de Temp, caché de miniaturas e informes WER",
          "Papelera de reciclaje: opcional y con confirmación",
          "Selector de idioma en la ventana (seis idiomas)"
        ],
        meta: ["Windows 10/11 x64", "Archivo de 79 KB", "Sin instalación", "Licencia MIT"],
        sizeLabel: "79 KB",
        sections: [
          {
            title: "Qué hace",
            items: [
              "Muestra la RAM total, la memoria usada y disponible, el porcentaje de carga y una barra visual. Los datos se actualizan cada 1,5 segundos.",
              "Optimiza la memoria: reduce los conjuntos de trabajo de los procesos mediante EmptyWorkingSet y vacía la lista de espera (standby list). Los procesos no se cierran.",
              "Limpia las categorías seleccionadas: archivos temporales del usuario y de Windows, la Papelera de reciclaje, la caché de miniaturas y los informes de errores de Windows.",
              "Calcula el espacio aproximado que se puede liberar, pide confirmación y guarda un registro detallado de las acciones.",
              "Interfaz en seis idiomas: inglés, ruso, español, alemán, francés y chino simplificado. El idioma se cambia desde la propia ventana y la elección se recuerda para el próximo inicio."
            ]
          },
          {
            title: "Seguridad",
            items: [
              "No elimina archivos personales, documentos, descargas, cachés de navegadores, programas instalados ni controladores.",
              "No modifica el registro, los servicios, el inicio automático ni el archivo de paginación.",
              "Los archivos en uso se omiten; la limpieza nunca sigue enlaces simbólicos, carpetas de unión (junction) ni puntos de montaje.",
              "La Papelera de reciclaje está desactivada por defecto. No envía datos a internet ni se ejecuta en segundo plano."
            ]
          },
          {
            title: "Requisitos del sistema",
            items: [
              "Windows 10 u Windows 11 (x64).",
              ".NET Framework 4.8: incluido en Windows 10/11.",
              "Permisos de administrador (aviso UAC al iniciar). Son necesarios para vaciar la lista de espera, la carpeta Windows\\Temp y los informes WER del sistema.",
              "Contenido del archivo: ZeroProcess.exe y README.md. No requiere instalación."
            ]
          }
        ],
        note: "La optimización de memoria tiene un efecto temporal: Windows gestiona la RAM por sí mismo y la caché liberada se vuelve a llenar con el tiempo. Úsala cuando falte memoria de verdad, no según una programación.",
        screenshotAlt: "Ventana principal de Zero Process: uso de RAM, botones de optimización de memoria y limpieza de archivos"
      },
      de: {
        category: "Systemprogramme",
        tagline: "Speicher-Optimierer und -Reiniger für Windows",
        summary: "Portables Werkzeug zum Überwachen und Optimieren des Arbeitsspeichers sowie zum sicheren Löschen temporärer Dateien, des Miniaturbild-Caches und der Windows-Fehlerberichte. Oberfläche in sechs Sprachen mit Umschalter direkt im Fenster.",
        description: "Zero Process ist ein kleines portables Werkzeug für Windows 10/11 x64. Es zeigt die RAM-Auslastung in Echtzeit, verkleinert auf Knopfdruck die Arbeitssätze der Prozesse und leert die Standby-Liste und hilft außerdem, temporären Ballast zu entfernen. Oberfläche in sechs Sprachen, direkt im Programmfenster umschaltbar. Keine Installation, keine Hintergrunddienste, keine Werbung und keine Telemetrie. Der Quellcode ist auf GitHub unter der MIT-Lizenz offen.",
        features: [
          "RAM-Überwachung in Echtzeit",
          "Speicheroptimierung ohne Schließen von Apps",
          "Reinigung von Temp, Miniaturbild-Cache und WER-Berichten",
          "Papierkorb: optional und nur mit Bestätigung",
          "Sprachumschalter im Fenster (sechs Sprachen)"
        ],
        meta: ["Windows 10/11 x64", "Archiv 79 KB", "Ohne Installation", "MIT-Lizenz"],
        sizeLabel: "79 KB",
        sections: [
          {
            title: "Was es kann",
            items: [
              "Zeigt Gesamt-RAM, belegten und verfügbaren Speicher, Auslastung in Prozent und einen anschaulichen Balken. Die Daten werden alle 1,5 Sekunden aktualisiert.",
              "Optimiert den Speicher: verkleinert die Arbeitssätze der Prozesse über EmptyWorkingSet und leert die Standby-Liste. Prozesse werden nicht beendet.",
              "Reinigt ausgewählte Kategorien: temporäre Dateien von Benutzer und Windows, den Papierkorb, den Miniaturbild-Cache und Windows-Fehlerberichte.",
              "Schätzt den ungefähr freigebbaren Speicherplatz, fragt vor dem Löschen nach und führt ein ausführliches Protokoll.",
              "Oberfläche in sechs Sprachen: Englisch, Russisch, Spanisch, Deutsch, Französisch und vereinfachtes Chinesisch. Die Sprache lässt sich direkt im Fenster umschalten; die Auswahl wird für den nächsten Start gespeichert."
            ]
          },
          {
            title: "Sicherheit",
            items: [
              "Löscht keine persönlichen Dateien, Dokumente, Downloads, Browser-Caches, installierte Programme oder Treiber.",
              "Ändert weder Registry noch Dienste, Autostart oder Auslagerungsdatei.",
              "Genutzte Dateien werden übersprungen; die Reinigung folgt keinen symbolischen Links, Junction-Ordnern oder Bereitstellungspunkten.",
              "Der Papierkorb ist standardmäßig deaktiviert. Es werden keine Daten ins Internet gesendet und die App läuft nicht im Hintergrund."
            ]
          },
          {
            title: "Systemanforderungen",
            items: [
              "Windows 10 oder Windows 11 (x64).",
              ".NET Framework 4.8: in Windows 10/11 enthalten.",
              "Administratorrechte (UAC-Abfrage beim Start). Sie werden benötigt, um die Standby-Liste, den Ordner Windows\\Temp und systemweite WER-Berichte zu leeren.",
              "Inhalt des Archivs: ZeroProcess.exe und README.md. Keine Installation nötig."
            ]
          }
        ],
        note: "Die Speicheroptimierung wirkt nur vorübergehend: Windows verwaltet den RAM selbst, und der freigegebene Cache füllt sich mit der Zeit wieder. Nutze sie bei echtem Speichermangel, nicht nach festem Zeitplan.",
        screenshotAlt: "Hauptfenster von Zero Process: RAM-Auslastung, Schaltflächen zur Speicheroptimierung und Dateireinigung"
      },
      fr: {
        category: "Utilitaires système",
        tagline: "Optimiseur et nettoyeur de mémoire pour Windows",
        summary: "Outil portable pour surveiller et optimiser la mémoire RAM et nettoyer en toute sécurité les fichiers temporaires, le cache des miniatures et les rapports d'erreurs Windows. Interface en six langues avec sélecteur directement dans la fenêtre.",
        description: "Zero Process est un petit outil portable pour Windows 10/11 x64. Il affiche l'utilisation de la RAM en temps réel, réduit les ensembles de travail des processus et vide la liste de veille sur demande, et aide aussi à supprimer les fichiers temporaires. Interface en six langues, modifiable directement dans la fenêtre du programme. Sans installation, service en arrière-plan, publicité ni télémétrie. Le code source est ouvert sur GitHub sous licence MIT.",
        features: [
          "Surveillance de la RAM en temps réel",
          "Optimisation de la mémoire sans fermer les applications",
          "Nettoyage de Temp, du cache des miniatures et des rapports WER",
          "Corbeille : en option, avec confirmation",
          "Sélecteur de langue dans la fenêtre (six langues)"
        ],
        meta: ["Windows 10/11 x64", "Archive 79 Ko", "Sans installation", "Licence MIT"],
        sizeLabel: "79 Ko",
        sections: [
          {
            title: "Ce qu'il fait",
            items: [
              "Affiche la RAM totale, la mémoire utilisée et disponible, le pourcentage de charge et une barre visuelle. Les données sont actualisées toutes les 1,5 seconde.",
              "Optimise la mémoire : réduit les ensembles de travail des processus via EmptyWorkingSet et vide la liste de veille (standby list). Les processus ne sont pas arrêtés.",
              "Nettoie les catégories sélectionnées : fichiers temporaires de l'utilisateur et de Windows, corbeille, cache des miniatures et rapports d'erreurs Windows.",
              "Estime l'espace qui peut être libéré, demande confirmation et tient un journal détaillé des actions.",
              "Interface en six langues : anglais, russe, espagnol, allemand, français et chinois simplifié. La langue se change directement dans la fenêtre et le choix est mémorisé pour le prochain lancement."
            ]
          },
          {
            title: "Sécurité",
            items: [
              "Ne supprime pas les fichiers personnels, documents, téléchargements, caches de navigateurs, programmes installés ni pilotes.",
              "Ne modifie ni le registre, ni les services, ni le démarrage automatique, ni le fichier d'échange.",
              "Les fichiers en cours d'utilisation sont ignorés ; le nettoyage ne suit jamais les liens symboliques, les dossiers de jonction ni les points de montage.",
              "La corbeille est désactivée par défaut. L'application n'envoie aucune donnée sur Internet et ne tourne pas en arrière-plan."
            ]
          },
          {
            title: "Configuration requise",
            items: [
              "Windows 10 ou Windows 11 (x64).",
              ".NET Framework 4.8 : inclus dans Windows 10/11.",
              "Droits administrateur (invite UAC au démarrage), nécessaires pour vider la liste de veille, le dossier Windows\\Temp et les rapports WER système.",
              "Contenu de l'archive : ZeroProcess.exe et README.md. Aucune installation requise."
            ]
          }
        ],
        note: "L'optimisation de la mémoire a un effet temporaire : Windows gère la RAM lui-même et le cache libéré se remplit à nouveau avec le temps. Utilisez-la en cas de manque réel de mémoire, pas à intervalles réguliers.",
        screenshotAlt: "Fenêtre principale de Zero Process : utilisation de la RAM, boutons d'optimisation de la mémoire et de nettoyage des fichiers"
      },
      zh: {
        category: "系统工具",
        tagline: "Windows 内存优化与清理工具",
        summary: "便携式工具，可实时监控并优化内存，安全清理临时文件、缩略图缓存和 Windows 错误报告。界面支持六种语言，可直接在窗口内切换。",
        description: "Zero Process 是一款适用于 Windows 10/11 x64 的小巧便携工具。它可以实时显示内存占用，一键收缩进程工作集并清空待机列表，还能帮助清理临时垃圾文件。界面支持六种语言，可直接在程序窗口内切换。无需安装，无后台服务、无广告、无遥测。源代码在 GitHub 上以 MIT 许可证开源。",
        features: [
          "实时内存监控",
          "优化内存，不结束进程",
          "清理 Temp、缩略图缓存和 WER 报告",
          "回收站为可选项，清理前会确认",
          "窗口内语言切换（六种语言）"
        ],
        meta: ["Windows 10/11 x64", "压缩包 79 KB", "无需安装", "MIT 许可证"],
        sizeLabel: "79 KB",
        sections: [
          {
            title: "功能",
            items: [
              "显示内存总量、已用和可用内存、占用百分比以及直观的进度条。数据每 1.5 秒刷新一次。",
              "优化内存：通过 EmptyWorkingSet 收缩进程工作集并清空待机列表（standby list）。不会结束进程。",
              "按所选类别清理：用户和 Windows 临时文件、回收站、缩略图缓存以及 Windows 错误报告。",
              "估算可释放的空间，删除前请求确认，并记录详细的操作日志。",
              "界面支持六种语言：英语、俄语、西班牙语、德语、法语和简体中文。可直接在窗口内切换语言，选择会在下次启动时保留。"
            ]
          },
          {
            title: "安全性",
            items: [
              "不会删除个人文件、文档、下载内容、浏览器缓存、已安装的程序或驱动程序。",
              "不会修改注册表、服务、启动项或页面文件。",
              "正在使用的文件会被跳过；清理不会跟随符号链接、junction 文件夹或装载点。",
              "回收站默认关闭。不会向互联网发送任何数据，也不会在后台运行。"
            ]
          },
          {
            title: "系统要求",
            items: [
              "Windows 10 或 Windows 11（x64）。",
              ".NET Framework 4.8 — Windows 10/11 已自带。",
              "需要管理员权限（启动时弹出 UAC 提示），用于清空待机列表、Windows\\Temp 文件夹和系统级 WER 报告。",
              "压缩包内容：ZeroProcess.exe 和 README.md。无需安装。"
            ]
          }
        ],
        note: "优化内存的效果是暂时的：Windows 会自行管理内存，释放的缓存过一段时间又会重新填满。请在确实内存不足时使用，而不是定时运行。",
        screenshotAlt: "Zero Process 主窗口：内存占用、优化内存和清理文件按钮"
      }
    }
  }
];

