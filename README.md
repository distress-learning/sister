# Happy Birthday Rafiya 💖

A standalone birthday-surprise website made for Rafiya by her elder brother. This project is completely independent of the original `birthday-surprise` website.

## Preview

Open `index.html` directly in any modern browser, or serve this folder locally:

```bash
cd "sister rafiya"
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Structure

```
sister rafiya/
├── index.html
├── css/
│   ├── style.css
│   └── animations.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   ├── full cake.png
│   │   ├── piece cake.png
│   │   ├── photo-placeholder.svg
│   │   └── rafiya-photo-placeholder.svg
│   ├── audio/
│   │   └── birthday-music.mp3
│   └── fonts/
└── README.md
```

## Experience

1. Welcome screen for Rafiya with **Start Your Surprise ✨**
2. Balloon pop stage revealing **R-A-F-I-Y-A** and **HAPPY BIRTHDAY RAFIYA! 🎂**
3. Cake stage with glowing candles and a swipe/tap cake-cutting animation
4. Special sibling message card (no quiz)
5. Magical door opening to a handwritten-style letter

Every stage advances only when you click the on-screen button.

## Adding Rafiya's Photos

Replace `assets/images/rafiya-photo-placeholder.svg` with a photo of Rafiya (keep the same filename, or update the `src` in `index.html`). Nothing in the original website needs to be changed.
