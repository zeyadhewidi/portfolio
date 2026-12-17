# Zeyad Hewidi — portfolio site

A single page. No build step, no framework, nothing to install.
Plain HTML, CSS, and one small JavaScript file.

## Files

- `index.html` — the page. English and Arabic text sit side by side in the markup.
- `styles.css` — all styling, including the right-to-left rules for Arabic.
- `script.js` — language toggle, chart image swapping, section highlighting.
  The config object at the top of this file is the only thing you need to edit.
- `assets/` — the twelve chart images (three charts, each in a wide and a phone
  version, in both languages) and the self-hosted font files.
- `screenshots/` — how the page looked when it was checked: desktop and phone,
  English and Arabic. Kept out of the zip; sent separately.

## Publish it on GitHub Pages

1. Create a new **public** repository on GitHub. Name it `portfolio`
   (or `<your-handle>.github.io` if you want the short address).
2. In a terminal, from this folder:

   ```
   git init
   git add .
   git commit -m "Portfolio site"
   git branch -M main
   ```

   Then add your new repository as the remote and push:

   ```
   git remote add origin https://github.com/zeyadhewidi/portfolio.git
   git push -u origin main
   ```

3. On GitHub, open **Settings → Pages**. Under *Build and deployment* set
   **Source: Deploy from a branch**, **Branch: main**, **Folder: / (root)**, Save.
4. Wait about a minute. The site appears at
   `https://zeyadhewidi.github.io/portfolio/`

If the repository is named `zeyadhewidi.github.io` instead, the address is
`https://zeyadhewidi.github.io/` with no folder.

## Linking to the Arabic version

The page opens in English. Adding `?lang=ar` opens it in Arabic, so
`https://zeyadhewidi.github.io/portfolio/?lang=ar` is a link you can send to an
Arabic reader. The toggle in the header remembers the choice for next time.

## Adding the platform repository link

Open `script.js` and fill in the first line:

```js
const SITE = {
  platformRepoUrl: "https://github.com/zeyadhewidi/your-repo"
};
```

The "Repository" link then appears on the pipeline project, and the
"code is not public yet" line disappears on its own.

The pipeline entry is deliberately one sentence with no figures until that
repository is public. The figures (raw files, dbt models, quality tests,
Postgres, CI) and the stage strip that showed them are noted in a comment in
`index.html`, so they can be restored in one edit when the repository opens.

## The charts

The three chart images were drawn from the Olist public dataset, not from a
design mock-up. Each one exists in a wide and a phone version, in both
languages, because small chart type becomes unreadable when a wide image is
squeezed onto a phone screen.
