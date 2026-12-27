/*
 * Список проектов для сайта.
 *
 * Чтобы добавить новый проект:
 *   1. Положите архив с программой в папку site (рядом с index.html).
 *   2. В поле icon укажите либо файл рядом с index.html (например, «my-icon.svg»),
 *      либо встроенную иконку data:image/svg+xml;base64,…
 *   3. Добавьте объект в массив ниже по образцу zero-process.
 *
 * Поля:
 *   id          — уникальный идентификатор (латиница, дефисы)
 *   name        — название проекта
 *   tagline     — короткая подпись под названием
 *   version     — версия для бейджа
 *   category    — категория (например, «Системные утилиты»)
 *   icon        — путь к иконке или data-URI (data:image/svg+xml;base64,...)
 *   summary     — описание для карточки
 *   description — полное описание для окна «Подробнее»
 *   features    — 2–4 коротких пункта для карточки
 *   meta        — 2–3 метки внизу карточки
 *   platforms   — список поддерживаемых систем
 *   sizeLabel   — размер архива для отображения
 *   fileName    — имя файла архива (лежит рядом с index.html)
 *   downloadUrl — ссылка на скачивание (имя файла в корне сайта)
 *   repoUrl     — ссылка на репозиторий с исходным кодом (необязательно)
 *   screenshot  — имя файла скриншота в корне сайта (необязательно)
 *   screenshotAlt — текстовое описание скриншота (необязательно)
 *   exeName     — имя исполняемого файла (для подписи SHA-256)
 *   sha256      — контрольная сумма EXE (необязательно)
 *   sections    — блоки списков для окна «Подробнее»
 *   note        — важное примечание (необязательно)
 */
window.SITE_PROJECTS = [
  {
    id: "zero-process",
    name: "Zero Process",
    tagline: "Оптимизатор и очиститель памяти Windows",
    version: "1.0.0",
    category: "Системные утилиты",
    icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCIgcm9sZT0iaW1nIiBhcmlhLWxhYmVsPSJaZXJvIFByb2Nlc3MiPgogIDxkZWZzPgogICAgPGxpbmVhckdyYWRpZW50IGlkPSJiZyIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPgogICAgICA8c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiMzOGJkZjgiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIwLjUyIiBzdG9wLWNvbG9yPSIjMjU2M2ViIi8+CiAgICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzBmMTcyYSIvPgogICAgPC9saW5lYXJHcmFkaWVudD4KICAgIDxsaW5lYXJHcmFkaWVudCBpZD0iYm9sdCIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPgogICAgICA8c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNmZWYzYzciLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZmJiZjI0Ii8+CiAgICA8L2xpbmVhckdyYWRpZW50PgogIDwvZGVmcz4KICA8cmVjdCB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHJ4PSIxNiIgZmlsbD0idXJsKCNiZykiLz4KICA8cmVjdCB4PSIxIiB5PSIxIiB3aWR0aD0iNjIiIGhlaWdodD0iNjIiIHJ4PSIxNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmZmZmIiBzdHJva2Utb3BhY2l0eT0iMC4yMiIvPgogIDxyZWN0IHg9IjE2IiB5PSIxNiIgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiByeD0iNyIgZmlsbD0iIzBiMTczMCIgZmlsbC1vcGFjaXR5PSIwLjg4IiBzdHJva2U9IiM3ZGQzZmMiIHN0cm9rZS13aWR0aD0iMiIvPgogIDxyZWN0IHg9IjIzIiB5PSIyMyIgd2lkdGg9IjE4IiBoZWlnaHQ9IjE4IiByeD0iNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzhiZGY4IiBzdHJva2Utb3BhY2l0eT0iMC41NSIgc3Ryb2tlLXdpZHRoPSIxLjUiLz4KICA8ZyBzdHJva2U9IiM3ZGQzZmMiIHN0cm9rZS13aWR0aD0iMi41IiBzdHJva2UtbGluZWNhcD0icm91bmQiIGZpbGw9Im5vbmUiPgogICAgPHBhdGggZD0iTTIyIDEwdjZNMzIgMTB2Nk00MiAxMHY2TTIyIDQ4djZNMzIgNDh2Nk00MiA0OHY2TTEwIDIyaDZNMTAgMzJoNk0xMCA0Mmg2TTQ4IDIyaDZNNDggMzJoNk00OCA0Mmg2Ii8+CiAgPC9nPgogIDxwYXRoIGQ9Ik0zNC41IDIwIDI1IDM1aDdsLTIuNSAxMUwzOSAzMC41aC03LjJMMzQuNSAyMFoiIGZpbGw9InVybCgjYm9sdCkiIHN0cm9rZT0iIzc4MzUwZiIgc3Ryb2tlLW9wYWNpdHk9IjAuMjUiIHN0cm9rZS13aWR0aD0iMSIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8L3N2Zz4K",
    summary: "Портативная утилита для мониторинга и оптимизации оперативной памяти, а также безопасной очистки временных файлов, кэша эскизов и отчётов об ошибках.",
    description: "Zero Process — небольшой портативный инструмент для Windows 10/11 x64. Он показывает загрузку ОЗУ в реальном времени, по кнопке сворачивает рабочие наборы процессов и очищает список ожидания, а также помогает убрать временный мусор. Никакой установки, фоновых служб, рекламы и телеметрии. Исходный код открыт на GitHub под лицензией MIT.",
    features: [
      "Мониторинг ОЗУ в реальном времени",
      "Оптимизация памяти без завершения процессов",
      "Очистка Temp, кэша эскизов и отчётов WER",
      "Корзина — по выбору, с подтверждением"
    ],
    meta: [
      "Windows 10/11 x64",
      "Архив 64 КБ",
      "Без установки",
      "Лицензия MIT"
    ],
    platforms: [
      "Windows 10/11 x64"
    ],
    sizeLabel: "64 КБ",
    fileName: "ZeroProcess-1.0.0-win64-portable.zip",
    downloadUrl: "ZeroProcess-1.0.0-win64-portable.zip",
    repoUrl: "https://github.com/damirbloxruss2014-wq/Zero-Process",
    screenshot: "screenshot.png",
    screenshotAlt: "Главное окно Zero Process: загрузка ОЗУ, кнопки оптимизации памяти и очистки файлов",
    exeName: "ZeroProcess.exe",
    sha256: "CAECE21F9FAB1298DF52E51A7A1DDE998AF1253D0E3A218E5316FDA14D5C91FB",
    sections: [
      {
        title: "Что умеет",
        items: [
          "Показывает общий объём ОЗУ, использованную и доступную память, процент загрузки и наглядный индикатор.",
          "Оптимизирует память: сворачивает рабочие наборы процессов через EmptyWorkingSet и очищает список ожидания (standby list). Процессы не завершаются.",
          "Очищает по выбору: временные файлы пользователя и Windows, корзину, кэш эскизов и отчёты об ошибках Windows.",
          "Считает примерный освобождаемый объём, запрашивает подтверждение и ведёт подробный журнал действий."
        ]
      },
      {
        title: "Безопасность",
        items: [
          "Не удаляет личные файлы, документы, загрузки, кэши браузеров, программы и драйверы.",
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
    note: "Оптимизация памяти даёт временный эффект: Windows сама управляет ОЗУ, а освобождённый кэш со временем снова заполнится. Запускайте оптимизацию при реальной нехватке памяти, а не по расписанию."
  }
];
