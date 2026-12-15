# Royal birthday page 👑

Colors: royal velvet, imperial violet, sapphire, ruby and royal gold. Change them in style.css (:root) and the Tailwind palette in index.html.

A single-file page (`index.html`) for GitHub Pages. Tailwind and Google Fonts load from their CDNs, so there is no build step.

`style.css` adds the gold foil headings, frames and button glow. `script.js` adds gold dust, pointer sparkles, fireworks on button taps, ornate gold frames around photos (with a 3D tilt on hover), bokeh light, a Share button, floating cute emojis, and a cream cover-letter style with two teddy bears (party-hat and sleepy) on the letter. Both are linked from `index.html`; upload them with it.

## Files the page expects (put them in the same folder as index.html)

| File | Used for |
|---|---|
| `photo1.jpg`, `photo2.jpg`, ... | Memory photos (list is in the `embedded-keepsake-data` block) |
| `nebula.jpg` | Background image |
| `stage1_hero.png` | Hero art on the first screen (a fallback drawing shows if missing) |
| `video.mp4` | Video moment |
| `Buji.mp3` | Voice note |
| `excuses.mp3` | Background music (renamed from the original filename, which had spaces and brackets) |
| `slideshow.mp3`, `slideshow2.mp3` | Slideshow music |
| `bonus_music.mp3` | Bonus track |

Missing files do not break the page; the fallback art or the default look is used instead.

## Edit the content
Open `index.html` and find the `embedded-keepsake-data` block near the bottom. Change `recipient`, `sender`, the memory captions, and so on.

## Host on GitHub Pages
1. Create a new repo and upload `index.html`, `style.css`, `script.js`, `.nojekyll` and all the media files above.
2. Repo → **Settings → Pages** → Source: *Deploy from a branch* → `main` / `(root)` → Save.
3. After a minute the site is live at `https://<your-username>.github.io/<repo>/`.

Keep media files small (photos around 300 KB–1 MB each, video under about 25 MB) so the page loads quickly on phones. GitHub Pages has a 1 GB repo limit and a 100 MB per-file limit.
