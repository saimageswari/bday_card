# From Best Friend to My Forever

A responsive, interactive birthday story made with plain HTML, CSS, and JavaScript. It has no build step and no required libraries.

## Run it in VS Code

1. Open this folder in VS Code.
2. Open `index.html` in a browser. For a local server with automatic refresh, install the free **Live Server** VS Code extension, right-click `index.html`, and choose **Open with Live Server**.

The site also works by opening `index.html` directly in a browser. An internet connection is used only for the optional Google Fonts; the fallback fonts still work offline.

## Personalize it

- **Story and letters:** Edit the chapter text, captions, and letter paragraphs in `index.html`.
- **Photos:** Replace the CSS scrapbook and mall placeholders with your own images. The relevant selectors are `.photo-placeholder` and `.mall-placeholder` in `style.css`; for example, set `background: url('assets/school-photo.jpg') center/cover` on the appropriate placeholder. Create an `assets` folder and put your image there.
- **Beach illustration:** The twilight beach, ship, waves, and the couple (black outfit; red top and sky-blue jeans) are drawn with CSS in `style.css`. The illustration can be replaced with a photo or generated image by setting a background image on `.beach-scene`; add it to `assets` and adjust the overlay gradients as desired. The walk illustration uses the same outfit colors in `.walk-scene`.
- **Music:** Add an MP3 named `music.mp3` inside `assets/`. The play button is opt-in and references `assets/music.mp3` in `index.html`.
- **Style:** Change colors, fonts, spacing, or animations in `style.css`.

The chapter dots, progress display, scroll reveals, replay button, letter envelopes, and music control are wired up in `script.js`.

live and demo

https://astonishing-rabanadas-88d5c9.netlify.app
