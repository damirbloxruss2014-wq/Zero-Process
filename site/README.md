# Zero Process website

Live site: <https://zeroprocess.zero-process.workers.dev/>

Source code of the app and the site: <https://github.com/damirbloxruss2014-wq/Zero-Process> (MIT license).

Feedback: <zeroprocessfaq@gmail.com>.

A fully static project catalog: HTML + CSS + two JavaScript files. No build step, frameworks, external fonts, CDN, analytics or cookies. Icons (logo, favicon and the project icon) are inlined into `index.html` and `projects.js` as `data:image/svg+xml;base64,...`, so the site needs only a handful of files.

The `site` folder is self-contained: its contents are exactly what gets uploaded to the hosting. `README.md` is not needed on the hosting.

## The site is localized

The site is available in six languages: English, Russian, Spanish, German, French and Simplified Chinese.

- **English is the default.** On first visit the site tries the browser language; if there is no translation for it, English is shown.
- The language switcher is in the header (a `<select id="lang-select">`). The choice is saved in `localStorage` under `zp-lang`.
- You can also link to a language directly: `?lang=ru`, `?lang=de`, `?lang=zh` and so on. A valid `?lang=` value takes priority and is saved.
- On every switch the site updates the static texts, project cards, the open project window, `<html lang>`, `document.title`, the meta description and the Open Graph tags.

Where everything lives:

- `projects.js` → `SITE_LANGS` — the list of languages (`code`, native `name`, `htmlLang`, `ogLocale`).
- `projects.js` → `SITE_UI.en`, `.ru`, `.es`, `.de`, `.fr`, `.zh` — interface strings, flat keys such as `"hero.title"`.
- `projects.js` → `SITE_PROJECTS[].content.en`, `.ru`, ... — per-language project content.
- `index.html` — the English default markup with `data-i18n`, `data-i18n-html` and `data-i18n-attr` hooks; `app.js` fills them in at load time.
- `app.js` — picks the language, renders the cards and the "Details" window, handles the modal, the screenshot gallery, the hash copy button and the events.

Strings with HTML (links, `<code>`, `<strong>`, `<span class="gradient-text">`) are used on purpose and come from `projects.js` written by the site author. Do not put user input into them.

### Adding or editing a translation

1. Pick a key from `SITE_UI.en` in `projects.js` and add the same key to the other language objects. Every language should have the same set of keys; a missing key silently falls back to English.
2. Keep placeholders such as `{name}` and `{size}` intact — `app.js` substitutes them in `card.downloadAria`, `modal.download` and `shot.alt`.
3. Add the language object to `SITE_PROJECTS[i].content` (category, tagline, summary, description, features, meta, sizeLabel, sections, note, screenshotAlt). If a translation is missing, the card shows the English version.
4. To add a completely new language: add an entry to `SITE_LANGS`, a dictionary `SITE_UI.<code>`, and `content.<code>` for every project. Add the code to `screenshots.order` if you have a localized screenshot for it (otherwise the gallery falls back to the first available language).

## View locally

From the `site` folder:

```powershell
cd "<project folder>\site"
python -m http.server 8000
```

Then open `http://localhost:8000/` in a browser. Try the language switcher and `http://localhost:8000/?lang=zh`.

You can also double-click `index.html`; the site works from `file://` as well.

## What is inside

```
site\
  index.html                            home page (English default + i18n hooks)
  styles.css                            styling (dark theme matching the app)
  projects.js                           languages, interface translations and projects
  app.js                                rendering, language switcher, modal, screenshot gallery
  robots.txt                            crawler rules
  sitemap.xml                           sitemap
  screenshots.png                       sprite with six localized app screenshots (3 × 2 grid)
  ZeroProcess-1.2.0-win64-portable.zip  Zero Process download archive
  coderecall.png                        CodeRecall screenshot for the "Details" window
  CodeRecall-1.1.0-win64-portable.zip   CodeRecall download archive
  README.md                             this file (not needed on the hosting)
```

All files except `README.md` form the deployable set. `screenshots.png` is 2808 × 1358 px: six 936 × 679 screenshots in row-major order `en, ru, es, de, fr, zh`. The individual PNGs live in `..\docs\screenshots\` (`main.png` for English, `main-<lang>.png` for the rest).

The SVG icon sources are in `..\assets\` (`logo.svg`, `favicon.svg`, `zero-process.svg`). They are already inlined into `index.html` and `projects.js`; there is no need to upload them separately.

## Adding a new project

The catalog currently contains two projects: `zero-process` and `coderecall` (added in 1.0.0, updated to 1.1.0 with the English/Russian language selector, archive `CodeRecall-1.1.0-win64-portable.zip`, screenshot `coderecall.png`, source <https://github.com/damirbloxruss2014-wq/CodeRecall>).

1. Put the program archive into `site\` (next to `index.html`).
   - If you update an existing project, replace the old archive with the new file and update `fileName`, `downloadUrl` and `content.*.sizeLabel` / `meta` in `projects.js`.
2. Prepare an icon:
   - the easiest way is a data URI: `data:image/svg+xml;base64,...` (base64 of the SVG) or `data:image/png;base64,...`;
   - or put an icon file next to `index.html` and use its name in the `icon` field.
3. If you want screenshots in the "Details" window, either:
   - put one or more images in `site\` and use the single-screenshot field `screenshot: "my-project.png"` with `screenshotAlt` in each language; or
   - build a sprite (same-sized localized screenshots in a grid) and use the localized gallery:
     ```js
     screenshots: {
       sprite: "my-project-shots.png",
       cols: 3,
       rows: 2,
       order: ["en", "ru", "es", "de", "fr", "zh"] // row-major order
     }
     ```
     `app.js` shows the region for the current site language and adds language tabs under the image.
4. Open `projects.js` and add a new object to `SITE_PROJECTS`, following the `zero-process` example:

```js
{
  id: "my-project",
  name: "My Project",
  version: "1.0.0",
  icon: "my-project.svg", // or data:image/svg+xml;base64,...
  platforms: ["Windows 10/11 x64"],
  fileName: "MyProject-1.0.0-win64-portable.zip",
  downloadUrl: "MyProject-1.0.0-win64-portable.zip",
  repoUrl: "https://github.com/user/repository", // optional: "Source code on GitHub" button
  screenshot: "my-project.png",                  // optional single screenshot
  exeName: "MyProject.exe",
  sha256: "EXE_SHA256_CHECKSUM",                // optional
  content: {
    en: {
      category: "Category",
      tagline: "Short line under the name",
      summary: "A sentence or two for the card.",
      description: "Full description for the Details window.",
      features: ["First feature", "Second feature", "Third feature"],
      meta: ["Windows 10/11 x64", "2 MB archive", "No installation"],
      sizeLabel: "2 MB",
      sections: [
        { title: "What it does", items: ["Item 1", "Item 2"] },
        { title: "Safety", items: ["Item 1", "Item 2"] },
        { title: "System requirements", items: ["Windows 10/11 x64"] }
      ],
      note: "Optional important note.",
      screenshotAlt: "My Project main window"
    }
    // ru, es, de, fr, zh — same structure; missing languages fall back to en
  }
}
```

5. Reload the page. The card appears in the catalog automatically, next to the placeholder card for future projects.

The SHA-256 checksum of the EXE can be obtained in PowerShell:

```powershell
Get-FileHash ".\dist\ZeroProcess.exe" -Algorithm SHA256
```

The EXE name inside the archive should match the `exeName` field — it is only used as the caption in the "Details" window.

### Rebuilding the screenshot sprite

From the repository root, after taking new screenshots into `docs\screenshots\` (`main.png` for English and `main-<lang>.png` for the others):

```powershell
Add-Type -AssemblyName System.Drawing
$order = @('en', 'ru', 'es', 'de', 'fr', 'zh')
$w = 936; $h = 679; $cols = 3; $rows = 2
$sprite = New-Object System.Drawing.Bitmap(($w * $cols), ($h * $rows))
$g = [System.Drawing.Graphics]::FromImage($sprite)
for ($i = 0; $i -lt $order.Count; $i++) {
  $lang = $order[$i]
  $file = if ($lang -eq 'en') { 'main.png' } else { "main-$lang.png" }
  $img = [System.Drawing.Image]::FromFile((Join-Path 'docs\screenshots' $file))
  $g.DrawImage($img, ($i % $cols) * $w, [math]::Floor($i / $cols) * $h, $w, $h)
  $img.Dispose()
}
$g.Dispose()
$sprite.Save('site\screenshots.png', [System.Drawing.Imaging.ImageFormat]::Png)
$sprite.Dispose()
```

## Updating the site on Cloudflare

The site is published as a Worker with static assets on the free plan:

- address: <https://zeroprocess.zero-process.workers.dev/>
- dashboard: <https://dash.cloudflare.com> → **Workers & Pages** → **zeroprocess**
- static requests for this Worker are not billed (see the note in the Metrics section).

Deployment steps:

1. Make the changes in `site`, test locally in all languages.
2. In the Cloudflare dashboard open **zeroprocess** → **New deployment**.
3. Upload the **complete set of site files** (without `README.md`):
   - either drag the whole `site` folder into the upload area in your browser (Chrome/Edge);
   - or click **file** (or the upload area) and select all site files except `README.md`.
4. Wait for the upload and click **Deploy**.
5. After a few seconds the updated site is live. Check the home page, the language switcher, the screenshot gallery and the archive download (use `Ctrl+F5` to bypass the cache).

Always upload the complete set: a new deployment replaces the site contents entirely.

## Other free options (if ever needed)

- **Netlify Drop** — <https://app.netlify.com/drop>: drag the `site` folder into the browser, you get an address like `https://name.netlify.app`.
- **GitHub Pages** — push the contents of `site` to a public repository, then **Settings → Pages → Deploy from a branch → main → / (root)**; the address will be `https://login.github.io/repository/`.
- **Cloudflare Pages** — in the Cloudflare dashboard: **Workers & Pages → Create → Pages → Upload assets**.

## Custom domain

A domain can be bought separately (usually paid, the price depends on the zone) and connected in the Cloudflare dashboard: **zeroprocess → Settings → Domains & Routes → Add custom domain**. The hosting itself and the HTTPS certificate stay free. Until you have a domain, the `*.workers.dev` address is more than enough.

If the site address changes (when connecting a custom domain), update the links in:

- `index.html` — `canonical` and `og:url`;
- `robots.txt` — the `Sitemap:` line;
- `sitemap.xml` — the `<loc>` tag.

## Notes

- There are no secrets or keys in the site files.
- Feedback: `zeroprocessfaq@gmail.com` (the same address for all projects) — `mailto:` links are in `index.html` (footer and FAQ), in `projects.js` (FAQ answers and modal feedback strings) and in `app.js` (`FEEDBACK_EMAIL` constant at the top).
- The site uses no database and no server-side code: everything lives in `site`.
- No external fonts, CDNs, trackers or ad scripts.
- The only browser storage is the `zp-lang` key in `localStorage`, which remembers the chosen language.
- If large archives appear later (tens or hundreds of megabytes), host them on GitHub Releases or another file host and put the direct URL into `downloadUrl` in `projects.js`.
