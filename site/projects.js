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
  "meta.description": "Free portable Windows apps with no ads or subscriptions: Zero Process (memory optimizer and cleaner) and CodeRecall (Python trainer with spaced repetition).",
  "meta.ogTitle": "Zero Process — projects for Windows",
  "meta.ogDescription": "Portable Windows apps with no ads, subscriptions or telemetry: Zero Process memory cleaner and CodeRecall Python trainer.",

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
  "hero.lead": "Here I publish my projects: portable tools that solve specific tasks and need no installation. <strong>Zero Process</strong> is a memory optimizer and cleaner, and <strong>CodeRecall</strong> is a Python trainer with spaced repetition.",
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
  "faq.a3": "The executable is not signed with a paid certificate — that is normal for small independent projects. The source code of both projects is open on GitHub (<a href=\"https://github.com/damirbloxruss2014-wq/Zero-Process\" target=\"_blank\" rel=\"noopener noreferrer\">Zero Process</a> and <a href=\"https://github.com/damirbloxruss2014-wq/CodeRecall\" target=\"_blank\" rel=\"noopener noreferrer\">CodeRecall</a>), and you can verify file integrity with the SHA-256 checksum shown in the “Details” window of the project.",
  "faq.q4": "Does memory optimization really speed up my PC?",
  "faq.a4": "In the short term, yes: the app trims process working sets and clears the standby cache, returning memory to the system. But Windows manages RAM well on its own, and the freed cache fills up again over time. It makes a real difference when memory is genuinely short — for example, before a heavy game or render — not when run on a schedule all the time.",
  "faq.q5": "Does the app delete anything without asking?",
  "faq.a5": "No. Before cleaning, you see the list of selected categories and a confirmation prompt. The Recycle Bin is off by default, files in use are skipped, and cleanup never follows symbolic links or junction folders.",
  "faq.q6": "Where can I report a problem or suggest an idea?",
  "faq.a6": "Email <a href=\"mailto:zeroprocessfaq@gmail.com\">zeroprocessfaq@gmail.com</a> — the same address for all projects — or open a GitHub Issue in the project's repository (<a href=\"https://github.com/damirbloxruss2014-wq/Zero-Process/issues\" target=\"_blank\" rel=\"noopener noreferrer\">Zero Process</a>, <a href=\"https://github.com/damirbloxruss2014-wq/CodeRecall/issues\" target=\"_blank\" rel=\"noopener noreferrer\">CodeRecall</a>). Bug reports, comments and ideas for new projects are all welcome.",
  "faq.q7": "Does CodeRecall need Python?",
  "faq.a7": "Only for automatic code checks. Install Python 3.9+ and CodeRecall will find it as python, py -3 or python3; without it, theory, quizzes, predict tasks, line assembly, bug hunts, recall and reviews still work. CodeRecall does not require administrator rights and runs fully offline.",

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
  "meta.description": "Бесплатные портативные программы для Windows без рекламы и подписок: Zero Process — оптимизатор и очиститель памяти, CodeRecall — тренажёр основ Python с интервальным повторением.",
  "meta.ogTitle": "Zero Process — проекты для Windows",
  "meta.ogDescription": "Портативные программы для Windows без рекламы, подписок и телеметрии: очиститель памяти Zero Process и тренажёр Python CodeRecall.",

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
  "hero.lead": "Здесь я выкладываю свои проекты: портативные утилиты, которые решают конкретные задачи и не требуют установки. <strong>Zero Process</strong> — оптимизатор и очиститель памяти, а <strong>CodeRecall</strong> — тренажёр основ Python с интервальным повторением.",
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
  "faq.a3": "Исполняемый файл не подписан платным сертификатом — это обычная ситуация для небольших независимых проектов. Исходный код обоих проектов открыт на GitHub (<a href=\"https://github.com/damirbloxruss2014-wq/Zero-Process\" target=\"_blank\" rel=\"noopener noreferrer\">Zero Process</a> и <a href=\"https://github.com/damirbloxruss2014-wq/CodeRecall\" target=\"_blank\" rel=\"noopener noreferrer\">CodeRecall</a>), а убедиться в целостности файла можно по контрольной сумме SHA-256: она указана в окне «Подробнее» у проекта.",
  "faq.q4": "Оптимизация памяти действительно ускоряет компьютер?",
  "faq.a4": "Краткосрочно — да: программа сворачивает рабочие наборы процессов и очищает кэш ожидания, возвращая память системе. Но Windows хорошо управляет RAM сама, а освобождённый кэш со временем снова заполнится. Заметный смысл есть при реальной нехватке памяти — например, перед тяжёлой игрой или рендером, а не при постоянном запуске по расписанию.",
  "faq.q5": "Программа что-то удаляет без спроса?",
  "faq.a5": "Нет. Перед очисткой показывается список выбранных категорий и запрос подтверждения. Корзина по умолчанию отключена, занятые файлы пропускаются, а по символическим ссылкам и junction-папкам очистка не переходит.",
  "faq.q6": "Куда написать о проблеме или предложить идею?",
  "faq.a6": "Пишите на почту <a href=\"mailto:zeroprocessfaq@gmail.com\">zeroprocessfaq@gmail.com</a> — она одна для всех проектов — или создайте Issue в репозитории проекта на GitHub (<a href=\"https://github.com/damirbloxruss2014-wq/Zero-Process/issues\" target=\"_blank\" rel=\"noopener noreferrer\">Zero Process</a>, <a href=\"https://github.com/damirbloxruss2014-wq/CodeRecall/issues\" target=\"_blank\" rel=\"noopener noreferrer\">CodeRecall</a>). Ошибки, замечания и идеи по новым проектам — всё пригодится.",
  "faq.q7": "Нужен ли CodeRecall установленный Python?",
  "faq.a7": "Только для автопроверки кода. Установи Python 3.9+ — CodeRecall найдёт его как python, py -3 или python3. Без Python остаются доступны теория, тесты, предсказание вывода, сборка кода из строк, поиск ошибок, задания «Вспомни» и повторения. Права администратора CodeRecall не нужны, интернет тоже: приложение работает полностью офлайн.",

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
  "meta.description": "Aplicaciones portátiles gratuitas para Windows sin anuncios ni suscripciones: Zero Process (optimizador y limpiador de memoria) y CodeRecall (entrenador de Python con repetición espaciada).",
  "meta.ogTitle": "Zero Process — proyectos para Windows",
  "meta.ogDescription": "Aplicaciones portátiles para Windows sin anuncios, suscripciones ni telemetría: Zero Process para limpiar memoria y CodeRecall para aprender Python.",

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
  "hero.lead": "Aquí publico mis proyectos: herramientas portátiles que resuelven tareas concretas y no requieren instalación. <strong>Zero Process</strong> es un optimizador y limpiador de memoria, y <strong>CodeRecall</strong> es un entrenador de Python con repetición espaciada.",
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
  "faq.a3": "El ejecutable no está firmado con un certificado de pago, algo habitual en proyectos independientes pequeños. El código fuente de ambos proyectos está abierto en GitHub (<a href=\"https://github.com/damirbloxruss2014-wq/Zero-Process\" target=\"_blank\" rel=\"noopener noreferrer\">Zero Process</a> y <a href=\"https://github.com/damirbloxruss2014-wq/CodeRecall\" target=\"_blank\" rel=\"noopener noreferrer\">CodeRecall</a>), y puedes comprobar la integridad del archivo con la suma SHA-256 que aparece en la ventana «Detalles» del proyecto.",
  "faq.q4": "¿La optimización de memoria realmente acelera el equipo?",
  "faq.a4": "A corto plazo, sí: la aplicación reduce los conjuntos de trabajo de los procesos y vacía la caché de espera, devolviendo memoria al sistema. Pero Windows gestiona bien la RAM por sí solo y la caché liberada se vuelve a llenar con el tiempo. Tiene sentido cuando falta memoria de verdad —por ejemplo, antes de un juego o un render pesado—, no cuando se ejecuta todo el tiempo de forma programada.",
  "faq.q5": "¿La aplicación elimina algo sin preguntar?",
  "faq.a5": "No. Antes de limpiar se muestra la lista de categorías seleccionadas y una confirmación. La Papelera de reciclaje está desactivada por defecto, los archivos en uso se omiten y la limpieza nunca sigue enlaces simbólicos ni carpetas de unión (junction).",
  "faq.q6": "¿Dónde puedo informar de un problema o proponer una idea?",
  "faq.a6": "Escribe a <a href=\"mailto:zeroprocessfaq@gmail.com\">zeroprocessfaq@gmail.com</a> —la misma dirección para todos los proyectos— o abre un Issue en el repositorio del proyecto en GitHub (<a href=\"https://github.com/damirbloxruss2014-wq/Zero-Process/issues\" target=\"_blank\" rel=\"noopener noreferrer\">Zero Process</a>, <a href=\"https://github.com/damirbloxruss2014-wq/CodeRecall/issues\" target=\"_blank\" rel=\"noopener noreferrer\">CodeRecall</a>). Los informes de errores, comentarios e ideas para nuevos proyectos son bienvenidos.",
  "faq.q7": "¿CodeRecall necesita tener Python instalado?",
  "faq.a7": "Solo para la comprobación automática de código. Instala Python 3.9+ y CodeRecall lo encontrará como python, py -3 o python3; sin él siguen funcionando la teoría, los cuestionarios, la predicción de salida, el ensamblaje de líneas, la búsqueda de errores, las tareas de recuerdo y las repeticiones. CodeRecall no pide permisos de administrador y funciona sin conexión.",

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
  "meta.description": "Kostenlose portable Windows-Programme ohne Werbung und Abos: Zero Process (Speicher-Optimierer und -Reiniger) und CodeRecall (Python-Trainer mit verteilter Wiederholung).",
  "meta.ogTitle": "Zero Process — Projekte für Windows",
  "meta.ogDescription": "Portable Windows-Programme ohne Werbung, Abos oder Telemetrie: Zero Process als Speicherreiniger und CodeRecall als Python-Trainer.",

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
  "hero.lead": "Hier veröffentliche ich meine Projekte: portable Werkzeuge, die konkrete Aufgaben lösen und keine Installation brauchen. <strong>Zero Process</strong> ist ein Speicher-Optimierer und -Reiniger, <strong>CodeRecall</strong> ein Python-Trainer mit verteilter Wiederholung.",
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
  "faq.a3": "Die EXE ist nicht mit einem kostenpflichtigen Zertifikat signiert – das ist bei kleinen unabhängigen Projekten normal. Der Quellcode beider Projekte ist auf GitHub offen (<a href=\"https://github.com/damirbloxruss2014-wq/Zero-Process\" target=\"_blank\" rel=\"noopener noreferrer\">Zero Process</a> und <a href=\"https://github.com/damirbloxruss2014-wq/CodeRecall\" target=\"_blank\" rel=\"noopener noreferrer\">CodeRecall</a>), und die Dateiintegrität lässt sich über die SHA-256-Prüfsumme im Fenster „Details“ des Projekts kontrollieren.",
  "faq.q4": "Macht die Speicheroptimierung den PC wirklich schneller?",
  "faq.a4": "Kurzfristig ja: Die App verkleinert die Arbeitssätze der Prozesse und leert den Standby-Cache, wodurch Speicher ans System zurückgeht. Windows verwaltet den RAM aber selbst gut, und der freigegebene Cache füllt sich mit der Zeit wieder. Einen echten Unterschied macht es bei akutem Speichermangel – etwa vor einem schweren Spiel oder Rendern –, nicht bei ständiger Ausführung nach Zeitplan.",
  "faq.q5": "Löscht die App etwas ohne Nachfrage?",
  "faq.a5": "Nein. Vor der Reinigung siehst du die Liste der ausgewählten Kategorien und eine Bestätigungsabfrage. Der Papierkorb ist standardmäßig aus, genutzte Dateien werden übersprungen, und die Reinigung folgt keinen symbolischen Links oder Junction-Ordnern.",
  "faq.q6": "Wo kann ich ein Problem melden oder eine Idee vorschlagen?",
  "faq.a6": "Schreib an <a href=\"mailto:zeroprocessfaq@gmail.com\">zeroprocessfaq@gmail.com</a> – dieselbe Adresse für alle Projekte – oder öffne ein GitHub-Issue im Repository des Projekts (<a href=\"https://github.com/damirbloxruss2014-wq/Zero-Process/issues\" target=\"_blank\" rel=\"noopener noreferrer\">Zero Process</a>, <a href=\"https://github.com/damirbloxruss2014-wq/CodeRecall/issues\" target=\"_blank\" rel=\"noopener noreferrer\">CodeRecall</a>). Fehlerberichte, Anmerkungen und Ideen für neue Projekte sind willkommen.",
  "faq.q7": "Braucht CodeRecall Python?",
  "faq.a7": "Nur für die automatische Code-Prüfung. Installiere Python 3.9+; CodeRecall findet es als python, py -3 oder python3. Ohne Python funktionieren Theorie, Quiz, Vorhersage der Ausgabe, Zeilen-Zusammenbau, Fehlersuche, Recall-Aufgaben und Wiederholungen weiter. CodeRecall braucht keine Administratorrechte und läuft vollständig offline.",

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
  "meta.description": "Applications portables gratuites pour Windows, sans publicité ni abonnement : Zero Process (optimiseur et nettoyeur de mémoire) et CodeRecall (entraîneur Python avec répétition espacée).",
  "meta.ogTitle": "Zero Process — des projets pour Windows",
  "meta.ogDescription": "Applications portables pour Windows sans publicité, abonnement ni télémétrie : Zero Process pour la mémoire et CodeRecall pour apprendre Python.",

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
  "hero.lead": "Je publie ici mes projets : des outils portables qui résolvent des tâches précises et ne demandent aucune installation. <strong>Zero Process</strong> est un optimiseur et nettoyeur de mémoire, et <strong>CodeRecall</strong> un entraîneur Python avec répétition espacée.",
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
  "faq.a3": "L'exécutable n'est pas signé avec un certificat payant, ce qui est courant pour les petits projets indépendants. Le code source des deux projets est ouvert sur GitHub (<a href=\"https://github.com/damirbloxruss2014-wq/Zero-Process\" target=\"_blank\" rel=\"noopener noreferrer\">Zero Process</a> et <a href=\"https://github.com/damirbloxruss2014-wq/CodeRecall\" target=\"_blank\" rel=\"noopener noreferrer\">CodeRecall</a>), et vous pouvez vérifier l'intégrité du fichier avec la somme SHA-256 indiquée dans la fenêtre « Détails » du projet.",
  "faq.q4": "L'optimisation de la mémoire accélère-t-elle vraiment le PC ?",
  "faq.a4": "À court terme, oui : l'application réduit les ensembles de travail des processus et vide le cache de veille, ce qui rend de la mémoire au système. Mais Windows gère bien la RAM tout seul, et le cache libéré se remplit à nouveau avec le temps. Cela fait une vraie différence quand la mémoire manque réellement — par exemple avant un jeu ou un rendu lourd —, pas lorsqu'on la lance en permanence selon un planning.",
  "faq.q5": "L'application supprime-t-elle quelque chose sans demander ?",
  "faq.a5": "Non. Avant le nettoyage, vous voyez la liste des catégories sélectionnées et une demande de confirmation. La corbeille est désactivée par défaut, les fichiers en cours d'utilisation sont ignorés, et le nettoyage ne suit jamais les liens symboliques ni les dossiers de jonction.",
  "faq.q6": "Où signaler un problème ou proposer une idée ?",
  "faq.a6": "Écrivez à <a href=\"mailto:zeroprocessfaq@gmail.com\">zeroprocessfaq@gmail.com</a> — la même adresse pour tous les projets — ou ouvrez une issue GitHub dans le dépôt du projet (<a href=\"https://github.com/damirbloxruss2014-wq/Zero-Process/issues\" target=\"_blank\" rel=\"noopener noreferrer\">Zero Process</a>, <a href=\"https://github.com/damirbloxruss2014-wq/CodeRecall/issues\" target=\"_blank\" rel=\"noopener noreferrer\">CodeRecall</a>). Rapports de bugs, remarques et idées de nouveaux projets sont les bienvenus.",
  "faq.q7": "CodeRecall a-t-il besoin de Python ?",
  "faq.a7": "Seulement pour la vérification automatique du code. Installez Python 3.9+ et CodeRecall le trouvera comme python, py -3 ou python3 ; sans lui, la théorie, les quiz, la prédiction de sortie, l'assemblage de lignes, la chasse aux erreurs, les tâches de rappel et les révisions fonctionnent toujours. CodeRecall ne demande pas de droits administrateur et fonctionne entièrement hors ligne.",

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
  "meta.description": "免费便携的 Windows 应用，无广告、无订阅：Zero Process（内存优化与清理工具）和 CodeRecall（带间隔重复的 Python 训练器）。",
  "meta.ogTitle": "Zero Process — Windows 实用项目",
  "meta.ogDescription": "便携的 Windows 应用，无广告、无订阅、无遥测：Zero Process 内存清理工具与 CodeRecall Python 训练器。",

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
  "hero.lead": "这里发布我的项目：解决具体问题、无需安装的便携工具。<strong>Zero Process</strong> 是内存优化与清理工具，<strong>CodeRecall</strong> 是带间隔重复的 Python 基础训练器。",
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
  "faq.a3": "这些可执行文件没有使用付费证书签名——这对小型独立项目很常见。两个项目的源代码都在 GitHub 上公开（<a href=\"https://github.com/damirbloxruss2014-wq/Zero-Process\" target=\"_blank\" rel=\"noopener noreferrer\">Zero Process</a> 和 <a href=\"https://github.com/damirbloxruss2014-wq/CodeRecall\" target=\"_blank\" rel=\"noopener noreferrer\">CodeRecall</a>），你还可以用项目“详情”窗口中显示的 SHA-256 校验值验证文件完整性。",
  "faq.q4": "优化内存真的能让电脑变快吗？",
  "faq.a4": "短期内可以：程序会收缩进程工作集并清除待机缓存，把内存归还给系统。但 Windows 本身就能很好地管理内存，被释放的缓存过一段时间又会重新填满。真正缺内存时（例如运行大型游戏或渲染前）才有意义，而不是一直定时运行。",
  "faq.q5": "程序会在不询问的情况下删除东西吗？",
  "faq.a5": "不会。清理前会显示所选类别列表并请求确认。回收站默认关闭，正在使用的文件会被跳过，清理也不会跟随符号链接或 junction 文件夹。",
  "faq.q6": "在哪里反馈问题或提出建议？",
  "faq.a6": "请发送邮件至 <a href=\"mailto:zeroprocessfaq@gmail.com\">zeroprocessfaq@gmail.com</a>（所有项目共用同一邮箱），或在项目仓库中提交 GitHub Issue（<a href=\"https://github.com/damirbloxruss2014-wq/Zero-Process/issues\" target=\"_blank\" rel=\"noopener noreferrer\">Zero Process</a>、<a href=\"https://github.com/damirbloxruss2014-wq/CodeRecall/issues\" target=\"_blank\" rel=\"noopener noreferrer\">CodeRecall</a>）。欢迎反馈错误、意见和新项目想法。",
  "faq.q7": "CodeRecall 需要安装 Python 吗？",
  "faq.a7": "只有自动检查代码时才需要。安装 Python 3.9+ 后，CodeRecall 会自动找到 python、py -3 或 python3；没有 Python 时，理论、选择题、预测输出、代码排序、找错误、回忆题和复习仍可正常使用。CodeRecall 不需要管理员权限，且完全离线运行。",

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
  },
  {
    id: "coderecall",
    name: "CodeRecall",
    version: "1.1.0",
    icon: "data:image/png;base64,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",
    platforms: ["Windows 10/11 x64"],
    fileName: "CodeRecall-1.1.0-win64-portable.zip",
    downloadUrl: "CodeRecall-1.1.0-win64-portable.zip",
    repoUrl: "https://github.com/damirbloxruss2014-wq/CodeRecall",
    screenshot: "coderecall.png",
    exeName: "CodeRecall.exe",
    sha256: "BDC17A08AC239A271D03DE5B8D03868753E983EDD9894FADB3CC5C8727C607DB",
    content: {
      en: {
        category: "Education",
        tagline: "Python basics trainer with spaced repetition",
        summary: "A portable offline app for learning Python from scratch: short theory, 144 exercises of 7 types, spaced repetition and automatic code checks. Single executable, no installation, ads or telemetry.",
        description: "CodeRecall is a portable offline trainer for Windows 10/11 x64 that helps you learn Python basics and remember them over time. The course has 6 modules, 22 lessons, 45 theory cards and 144 exercises: multiple choice, predict the output, assemble code from lines, fill in the blanks, find the buggy line, write code with automated tests and active recall. Spaced repetition brings tasks back just before you would forget them. Interface and course in English and Russian, source code open on GitHub under the MIT license.",
        features: [
          "Python course from scratch: 6 modules, 22 lessons, 144 exercises",
          "7 exercise types, including auto-checked code tasks",
          "Spaced repetition (SM-2-lite) and active recall",
          "Daily goal, XP, streaks and progress statistics",
          "Cheat sheet with 37 reference cards and search",
          "English and Russian interface with a language selector"
        ],
        meta: ["Windows 10/11 x64", "803 KB archive", "No installation", "MIT license"],
        sizeLabel: "803 KB",
        sections: [
          {
            title: "What it does",
            items: [
              "Teaches Python basics step by step: 6 modules, 22 lessons, 45 theory cards and 144 exercises with explanations.",
              "Seven exercise types: multiple choice (26), predict the output (20), assemble code from lines (8), fill in the blanks (19), find the buggy line (18), write code with automated tests (32) and active recall (21).",
              "Spaced repetition (SM-2-lite): every task has its own next-review date; correct answers stretch the interval and mistakes bring the task back sooner.",
              "Active recall first: you answer before seeing the explanation. The \"Show solution\" button reveals the answer honestly without counting the task as solved.",
              "Daily goal, XP, streaks, a 14-day activity chart, module progress, weak spots and first-try accuracy; 37 reference cards in the cheat sheet.",
              "Interface and course in English and Russian with 90-125% font scale. Progress is stored locally in %APPDATA%\\CodeRecall\\progress.txt and can be exported from Settings."
            ]
          },
          {
            title: "How it helps you remember",
            items: [
              "Spaced repetition returns each exercise just before it would be forgotten.",
              "Active recall: try to answer first, then read the explanation; peeking at the solution does not count as solved.",
              "Interleaved practice: mixed training and code-only practice draw from unlocked lessons.",
              "Immediate feedback: failed code tests show the input, expected output and actual output, plus a hint and explanation.",
              "Small daily steps: XP goals of 15/30/50/80/120 per day and a day streak."
            ]
          },
          {
            title: "System requirements and limitations",
            items: [
              "Windows 10 or Windows 11 (x64); .NET Framework 4.x is included in Windows.",
              "Python 3.9+ is required only for automatic code checks (detected as python, py -3 or python3). Theory, quizzes, predict, line assembly, bug hunts, recall and reviews work without it.",
              "Your code is not sandboxed: it runs locally on this PC with a 6-second timeout per test. Only run your own study solutions.",
              "No installation, no administrator rights, no ads, no telemetry and no internet access.",
              "Archive contents: CodeRecall.exe, README.md, LICENSE and screenshots. Interface and course in English and Russian."
            ]
          }
        ],
        note: "Python 3 is needed only for automatic code checks; everything else works without it. The app runs your code locally without a sandbox. Interface and course in English and Russian.",
        screenshotAlt: "CodeRecall main window: daily goal, day streak and the Continue learning button"
      },
      ru: {
        category: "Образование",
        tagline: "Тренажёр основ Python с интервальным повторением",
        summary: "Портативное офлайн-приложение для изучения Python с нуля: короткая теория, 144 задания семи типов, интервальное повторение и автопроверка кода. Один exe, без установки, рекламы и телеметрии.",
        description: "CodeRecall - портативный офлайн-тренажёр для Windows 10/11 x64, который помогает выучить основы Python и не растерять знания со временем. В курсе 6 модулей, 22 урока, 45 карточек теории и 144 задания: выбор ответа, предсказание вывода, сборка кода из строк, заполнение пропусков, поиск ошибочной строки, написание кода с автопроверкой тестами и активное припоминание. Интервальное повторение возвращает задания перед забыванием. Интерфейс и курс на русском и английском языках, исходный код открыт на GitHub под лицензией MIT.",
        features: [
          "Курс Python с нуля: 6 модулей, 22 урока, 144 задания",
          "7 типов заданий, включая код с автопроверкой тестами",
          "Интервальное повторение (SM-2-lite) и активное припоминание",
          "Ежедневная цель, XP, серия дней и статистика прогресса",
          "Шпаргалка с 37 карточками-справочниками и поиском",
          "Русский и английский интерфейс с переключателем языка"
        ],
        meta: ["Windows 10/11 x64", "Архив 803 КБ", "Без установки", "Лицензия MIT"],
        sizeLabel: "803 КБ",
        sections: [
          {
            title: "Что умеет",
            items: [
              "Пошагово учит основам Python: 6 модулей, 22 урока, 45 карточек теории и 144 задания с разборами.",
              "Семь типов заданий: выбор ответа (26), предскажи вывод программы (20), собери код из строк (8), заполни пропуски (19), найди ошибку в строке (18), напиши код с автопроверкой тестами (32) и вспомни ответ сам (21).",
              "Интервальное повторение (SM-2-lite): у каждого задания своя дата следующего показа; верный ответ увеличивает интервал, ошибка возвращает задание раньше.",
              "Сначала активное припоминание: ответ, потом разбор. Кнопка «Показать решение» честно показывает ответ и не засчитывает задание как решённое.",
              "Ежедневная цель, XP, серия дней, 14-дневный график активности, прогресс по модулям, слабые места и точность с первой попытки; 37 карточек в шпаргалке.",
              "Русский и английский интерфейс и курс с масштабом шрифта 90-125%. Прогресс хранится локально в %APPDATA%\\CodeRecall\\progress.txt и экспортируется из настроек."
            ]
          },
          {
            title: "Как это помогает запоминать",
            items: [
              "Интервальное повторение возвращает каждое задание перед тем, как оно забудется.",
              "Активное припоминание: сначала попробуй ответить сам, потом читай разбор; подсмотренное решение не засчитывается.",
              "Чередование тем: смешанная тренировка и практика кода собирают задания из уже открытых уроков.",
              "Мгновенная обратная связь: в кодовых задачах видно вход, ожидаемый и фактический вывод, а также подсказку и разбор.",
              "Маленькие ежедневные шаги: цель 15/30/50/80/120 XP в день и серия дней."
            ]
          },
          {
            title: "Системные требования и ограничения",
            items: [
              "Windows 10 или Windows 11 (x64); .NET Framework 4.x входит в состав Windows.",
              "Python 3.9+ нужен только для автопроверки кода (находится как python, py -3 или python3). Теория, тесты, предсказание вывода, сборка из строк, поиск ошибок, задания «Вспомни» и повторения работают без него.",
              "Код не изолирован в песочнице: он запускается локально на этом компьютере с таймаутом 6 секунд на тест. Запускай только собственные учебные решения.",
              "Без установки, без прав администратора, без рекламы, телеметрии и доступа в интернет.",
              "В архиве: CodeRecall.exe, README.md, LICENSE и скриншоты. Интерфейс и курс на русском и английском языках."
            ]
          }
        ],
        note: "Python 3 нужен только для автопроверки кода, остальное работает без него. Код запускается локально без песочницы. Интерфейс и курс на русском и английском языках.",
        screenshotAlt: "Главный экран CodeRecall: ежедневная цель, серия дней и кнопка «Продолжить обучение»"
      },
      es: {
        category: "Educación",
        tagline: "Entrenador de fundamentos de Python con repetición espaciada",
        summary: "Aplicación portátil y sin conexión para aprender Python desde cero: teoría breve, 144 ejercicios de 7 tipos, repetición espaciada y comprobación automática de código. Un solo ejecutable, sin instalación, anuncios ni telemetría.",
        description: "CodeRecall es un entrenador portátil y sin conexión para Windows 10/11 x64 que ayuda a aprender los fundamentos de Python y a recordarlos con el tiempo. El curso tiene 6 módulos, 22 lecciones, 45 tarjetas de teoría y 144 ejercicios: opción múltiple, predecir la salida, ensamblar código a partir de líneas, rellenar huecos, encontrar la línea con error, escribir código con pruebas automáticas y recuerdo activo. La repetición espaciada devuelve las tareas antes de que se olviden. Interfaz y curso en inglés y ruso, código fuente abierto en GitHub con licencia MIT.",
        features: [
          "Curso de Python desde cero: 6 módulos, 22 lecciones, 144 ejercicios",
          "7 tipos de ejercicios, incluidos retos de código con pruebas automáticas",
          "Repetición espaciada (SM-2-lite) y recuerdo activo",
          "Objetivo diario, XP, rachas y estadísticas de progreso",
          "Chuleta con 37 tarjetas de referencia y búsqueda",
          "Interfaz en inglés y ruso con selector de idioma"
        ],
        meta: ["Windows 10/11 x64", "Archivo de 803 KB", "Sin instalación", "Licencia MIT"],
        sizeLabel: "803 KB",
        sections: [
          {
            title: "Qué hace",
            items: [
              "Enseña los fundamentos de Python paso a paso: 6 módulos, 22 lecciones, 45 tarjetas de teoría y 144 ejercicios con explicaciones.",
              "Siete tipos de ejercicios: opción múltiple (26), predecir la salida (20), ensamblar código a partir de líneas (8), rellenar huecos (19), encontrar la línea con error (18), escribir código con pruebas automáticas (32) y recuerdo activo (21).",
              "Repetición espaciada (SM-2-lite): cada tarea tiene su propia fecha de próximo repaso; los aciertos alargan el intervalo y los errores hacen que vuelva antes.",
              "Primero el recuerdo activo: respondes antes de ver la explicación. El botón «Mostrar solución» enseña la respuesta sin contar la tarea como resuelta.",
              "Objetivo diario, XP, rachas, gráfico de actividad de 14 días, progreso por módulo, puntos débiles y precisión al primer intento; 37 tarjetas de referencia en la chuleta.",
              "Interfaz y curso en inglés y ruso con escala de fuente del 90-125%. El progreso se guarda localmente en %APPDATA%\\CodeRecall\\progress.txt y se puede exportar desde Ajustes."
            ]
          },
          {
            title: "Cómo ayuda a recordar",
            items: [
              "La repetición espaciada devuelve cada ejercicio justo antes de que se olvide.",
              "Recuerdo activo: intenta responder primero y luego lee la explicación; mirar la solución no cuenta como resuelto.",
              "Práctica intercalada: el entrenamiento mixto y la práctica de código usan ejercicios de lecciones ya desbloqueadas.",
              "Respuesta inmediata: las pruebas fallidas muestran la entrada, la salida esperada y la real, además de una pista y una explicación.",
              "Pequeños pasos diarios: objetivos de 15/30/50/80/120 XP al día y una racha de días."
            ]
          },
          {
            title: "Requisitos del sistema y limitaciones",
            items: [
              "Windows 10 u Windows 11 (x64); .NET Framework 4.x viene incluido en Windows.",
              "Python 3.9+ solo es necesario para la comprobación automática de código (se detecta como python, py -3 o python3). La teoría, los cuestionarios, la predicción, el ensamblaje de líneas, la búsqueda de errores, el recuerdo y los repasos funcionan sin él.",
              "El código no está aislado en una sandbox: se ejecuta localmente en este equipo con un límite de 6 segundos por prueba. Ejecuta solo tus propias soluciones de estudio.",
              "Sin instalación, sin permisos de administrador, sin anuncios, telemetría ni acceso a internet.",
              "Contenido del archivo: CodeRecall.exe, README.md, LICENSE y capturas. Interfaz y curso en inglés y ruso."
            ]
          }
        ],
        note: "Python 3 solo hace falta para la comprobación automática de código; el resto funciona sin él. El código se ejecuta localmente sin sandbox. Interfaz y curso en inglés y ruso.",
        screenshotAlt: "Ventana principal de CodeRecall: objetivo diario, racha de días y botón Continuar aprendiendo"
      },
      de: {
        category: "Bildung",
        tagline: "Python-Grundlagentrainer mit verteilter Wiederholung",
        summary: "Portable Offline-App zum Lernen von Python von Grund auf: kurze Theorie, 144 Übungen in 7 Typen, verteilte Wiederholung und automatische Code-Prüfung. Eine einzelne EXE, ohne Installation, Werbung oder Telemetrie.",
        description: "CodeRecall ist ein portabler Offline-Trainer für Windows 10/11 x64, der die Grundlagen von Python vermittelt und langfristig im Gedächtnis hält. Der Kurs umfasst 6 Module, 22 Lektionen, 45 Theoriekarten und 144 Übungen: Multiple Choice, Ausgabe vorhersagen, Code aus Zeilen zusammensetzen, Lücken füllen, fehlerhafte Zeile finden, Code mit automatischen Tests schreiben und aktives Abrufen. Verteilte Wiederholung bringt Aufgaben zurück, bevor man sie vergisst. Oberfläche und Kurs auf Englisch und Russisch, Quellcode offen auf GitHub unter MIT-Lizenz.",
        features: [
          "Python-Kurs von Grund auf: 6 Module, 22 Lektionen, 144 Übungen",
          "7 Aufgabentypen, darunter Codieren mit automatischen Tests",
          "Verteilte Wiederholung (SM-2-lite) und aktives Abrufen",
          "Tagesziel, XP, Serien und Fortschrittsstatistiken",
          "Spickzettel mit 37 Nachschlagekarten und Suche",
          "Englische und russische Oberfläche mit Sprachauswahl"
        ],
        meta: ["Windows 10/11 x64", "Archiv 803 KB", "Ohne Installation", "MIT-Lizenz"],
        sizeLabel: "803 KB",
        sections: [
          {
            title: "Was es kann",
            items: [
              "Vermittelt Python-Grundlagen Schritt für Schritt: 6 Module, 22 Lektionen, 45 Theoriekarten und 144 Übungen mit Erklärungen.",
              "Sieben Aufgabentypen: Multiple Choice (26), Ausgabe vorhersagen (20), Code aus Zeilen bauen (8), Lücken füllen (19), fehlerhafte Zeile finden (18), Code mit automatischen Tests schreiben (32) und aktives Abrufen (21).",
              "Verteilte Wiederholung (SM-2-lite): Jede Aufgabe hat ihr eigenes nächstes Wiederholungsdatum; richtige Antworten verlängern den Abstand, Fehler holen sie früher zurück.",
              "Erst aktives Abrufen: Du antwortest, bevor du die Erklärung siehst. Die Schaltfläche „Lösung zeigen“ zeigt die Antwort ehrlich an und zählt die Aufgabe nicht als gelöst.",
              "Tagesziel, XP, Serien, 14-Tage-Aktivitätsdiagramm, Fortschritt pro Modul, Schwachstellen und Trefferquote beim ersten Versuch; 37 Nachschlagekarten im Spickzettel.",
              "Englische und russische Oberfläche und Kurs mit Schriftgröße 90-125 %. Der Fortschritt liegt lokal in %APPDATA%\\CodeRecall\\progress.txt und lässt sich in den Einstellungen exportieren."
            ]
          },
          {
            title: "Wie es beim Merken hilft",
            items: [
              "Verteilte Wiederholung bringt jede Übung zurück, kurz bevor sie vergessen wäre.",
              "Aktives Abrufen: Erst selbst antworten, dann die Erklärung lesen; ein Blick in die Lösung zählt nicht als gelöst.",
              "Abwechselnde Übung: gemischtes Training und reine Code-Praxis nutzen Aufgaben aus bereits freigeschalteten Lektionen.",
              "Sofortige Rückmeldung: fehlgeschlagene Codetests zeigen Eingabe, erwartete und tatsächliche Ausgabe sowie Hinweis und Erklärung.",
              "Kleine tägliche Schritte: XP-Ziele von 15/30/50/80/120 pro Tag und eine Tagesserie."
            ]
          },
          {
            title: "Systemanforderungen und Einschränkungen",
            items: [
              "Windows 10 oder Windows 11 (x64); .NET Framework 4.x ist in Windows enthalten.",
              "Python 3.9+ wird nur für die automatische Code-Prüfung benötigt (erkannt als python, py -3 oder python3). Theorie, Quiz, Vorhersage, Zeilenbau, Fehlersuche, Abrufaufgaben und Wiederholungen funktionieren ohne.",
              "Der Code läuft nicht in einer Sandbox: Er wird lokal auf diesem PC mit 6 Sekunden Zeitlimit pro Test ausgeführt. Starte nur eigene Übungslösungen.",
              "Keine Installation, keine Administratorrechte, keine Werbung, Telemetrie oder Internetverbindung.",
              "Archivinhalt: CodeRecall.exe, README.md, LICENSE und Screenshots. Oberfläche und Kurs auf Englisch und Russisch."
            ]
          }
        ],
        note: "Python 3 wird nur für die automatische Code-Prüfung gebraucht; alles andere funktioniert ohne. Der Code läuft lokal ohne Sandbox. Oberfläche und Kurs auf Englisch und Russisch.",
        screenshotAlt: "CodeRecall-Hauptfenster: Tagesziel, Tagesserie und Schaltfläche „Weiterlernen“"
      },
      fr: {
        category: "Éducation",
        tagline: "Entraîneur des bases de Python avec répétition espacée",
        summary: "Application portable et hors ligne pour apprendre Python depuis zéro : théorie courte, 144 exercices de 7 types, répétition espacée et vérification automatique du code. Un seul exécutable, sans installation, publicité ni télémétrie.",
        description: "CodeRecall est un entraîneur portable et hors ligne pour Windows 10/11 x64 qui aide à apprendre les bases de Python et à les retenir dans le temps. Le cours comprend 6 modules, 22 leçons, 45 fiches de théorie et 144 exercices : choix multiple, prédire la sortie, assembler du code à partir de lignes, remplir les blancs, trouver la ligne erronée, écrire du code avec des tests automatiques et rappel actif. La répétition espacée ramène les tâches juste avant l'oubli. Interface et cours en anglais et en russe, code source ouvert sur GitHub sous licence MIT.",
        features: [
          "Cours de Python depuis zéro : 6 modules, 22 leçons, 144 exercices",
          "7 types d'exercices, dont des tâches de code vérifiées automatiquement",
          "Répétition espacée (SM-2-lite) et rappel actif",
          "Objectif quotidien, XP, séries et statistiques de progression",
          "Aide-mémoire avec 37 fiches de référence et recherche",
          "Interface en anglais et en russe avec sélecteur de langue"
        ],
        meta: ["Windows 10/11 x64", "Archive 803 Ko", "Sans installation", "Licence MIT"],
        sizeLabel: "803 Ko",
        sections: [
          {
            title: "Ce qu'il fait",
            items: [
              "Enseigne les bases de Python pas à pas : 6 modules, 22 leçons, 45 fiches de théorie et 144 exercices avec explications.",
              "Sept types d'exercices : choix multiple (26), prédire la sortie (20), assembler le code à partir de lignes (8), remplir les blancs (19), trouver la ligne erronée (18), écrire du code avec des tests automatiques (32) et rappel actif (21).",
              "Répétition espacée (SM-2-lite) : chaque tâche a sa propre date de révision ; les bonnes réponses allongent l'intervalle, les erreurs la ramènent plus tôt.",
              "Rappel actif d'abord : vous répondez avant de voir l'explication. Le bouton « Afficher la solution » révèle la réponse honnêtement sans compter la tâche comme résolue.",
              "Objectif quotidien, XP, séries, graphique d'activité sur 14 jours, progression par module, points faibles et précision au premier essai ; 37 fiches de référence dans l'aide-mémoire.",
              "Interface et cours en anglais et en russe avec échelle de police de 90 à 125 %. La progression est stockée localement dans %APPDATA%\\CodeRecall\\progress.txt et peut être exportée depuis les paramètres."
            ]
          },
          {
            title: "Comment cela aide à retenir",
            items: [
              "La répétition espacée ramène chaque exercice juste avant qu'il ne soit oublié.",
              "Rappel actif : essayez de répondre d'abord, puis lisez l'explication ; regarder la solution ne compte pas comme résolu.",
              "Pratique entrelacée : l'entraînement mixte et la pratique du code puisent dans les leçons déjà débloquées.",
              "Retour immédiat : les tests échoués montrent l'entrée, la sortie attendue et la sortie réelle, ainsi qu'un indice et une explication.",
              "Petits pas quotidiens : objectifs de 15/30/50/80/120 XP par jour et une série de jours."
            ]
          },
          {
            title: "Configuration requise et limites",
            items: [
              "Windows 10 ou Windows 11 (x64) ; .NET Framework 4.x est inclus dans Windows.",
              "Python 3.9+ n'est nécessaire que pour la vérification automatique du code (détecté comme python, py -3 ou python3). La théorie, les quiz, la prédiction, l'assemblage de lignes, la chasse aux erreurs, le rappel et les révisions fonctionnent sans lui.",
              "Le code n'est pas isolé dans un bac à sable : il s'exécute localement sur ce PC avec un délai de 6 secondes par test. N'exécutez que vos propres solutions d'entraînement.",
              "Sans installation, sans droits administrateur, sans publicité, télémétrie ni accès à Internet.",
              "Contenu de l'archive : CodeRecall.exe, README.md, LICENSE et captures d'écran. Interface et cours en anglais et en russe."
            ]
          }
        ],
        note: "Python 3 n'est nécessaire que pour la vérification automatique du code ; le reste fonctionne sans lui. Le code s'exécute localement sans bac à sable. Interface et cours en anglais et en russe.",
        screenshotAlt: "Fenêtre principale de CodeRecall : objectif quotidien, série de jours et bouton Continuer l'apprentissage"
      },
      zh: {
        category: "教育",
        tagline: "带间隔重复的 Python 基础训练器",
        summary: "便携离线学习应用，帮助你从零学习 Python：简短理论、7 种类型共 144 道练习、间隔重复和代码自动检查。单个可执行文件，无需安装，无广告、无遥测。",
        description: "CodeRecall 是一款适用于 Windows 10/11 x64 的便携离线训练器，帮助学习 Python 基础并长期记住。课程包含 6 个模块、22 节课、45 张理论卡片和 144 道练习：选择题、预测输出、代码排序、填空、找错误行、带自动测试的编程题以及主动回忆。间隔重复会在你即将遗忘时安排复习。界面和课程支持英语和俄语，源代码在 GitHub 上以 MIT 许可证开源。",
        features: [
          "从零开始的 Python 课程：6 个模块、22 节课、144 道练习",
          "7 种练习类型，包括带自动测试的编程题",
          "间隔重复（SM-2-lite）与主动回忆",
          "每日目标、XP、连续天数和进度统计",
          "包含 37 张参考卡片和搜索功能的速查表",
          "英语和俄语界面，可随时切换语言"
        ],
        meta: ["Windows 10/11 x64", "压缩包 803 KB", "无需安装", "MIT 许可证"],
        sizeLabel: "803 KB",
        sections: [
          {
            title: "功能",
            items: [
              "循序渐进地讲解 Python 基础：6 个模块、22 节课、45 张理论卡片和 144 道带解析的练习。",
              "七种练习类型：选择题（26）、预测输出（20）、代码排序（8）、填空（19）、找错误行（18）、带自动测试的编程题（32）和主动回忆（21）。",
              "间隔重复（SM-2-lite）：每道题有自己的下次复习日期；答对会延长间隔，答错会更早再次出现。",
              "先主动回忆：先作答再看解析。点击“显示答案”会如实展示答案，但该题不计为已解决。",
              "每日目标、XP、连续天数、14 天活动图表、模块进度、薄弱点和首次正确率；速查表中有 37 张参考卡片。",
              "英语和俄语界面与课程，支持 90-125% 字体缩放。进度保存在本地的 %APPDATA%\\CodeRecall\\progress.txt，可在设置中导出。"
            ]
          },
          {
            title: "如何帮助记忆",
            items: [
              "间隔重复会在每道练习即将被遗忘时再次安排。",
              "主动回忆：先尝试作答，再看解析；直接看答案不会计为已解决。",
              "交错练习：混合训练和纯代码练习会从已解锁的课程中抽题。",
              "即时反馈：未通过的代码测试会显示输入、期望输出和实际输出，并提供提示和解析。",
              "每天一小步：每日 15/30/50/80/120 XP 目标和连续学习天数。"
            ]
          },
          {
            title: "系统要求与限制",
            items: [
              "Windows 10 或 Windows 11（x64）；Windows 已自带 .NET Framework 4.x。",
              "只有代码自动检查需要安装 Python 3.9+（会自动识别 python、py -3 或 python3）。理论、选择题、预测输出、代码排序、找错误、回忆题和复习无需 Python 也可使用。",
              "代码不在沙盒中运行：它会在本机执行，每个测试限时 6 秒。请只运行自己的学习代码。",
              "无需安装、无需管理员权限、无广告、无遥测、无需联网。",
              "压缩包内容：CodeRecall.exe、README.md、LICENSE 和截图。界面和课程支持英语和俄语。"
            ]
          }
        ],
        note: "只有代码自动检查需要 Python 3，其他功能无需 Python。代码在本机运行且没有沙盒隔离。界面和课程支持英语和俄语。",
        screenshotAlt: "CodeRecall 主窗口：每日目标、连续学习天数和“继续学习”按钮"
      }
    }
  }
];

