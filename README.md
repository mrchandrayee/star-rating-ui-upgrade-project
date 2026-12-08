# Star Rating UI Upgrade — Runnable Project

Recreation of the uploaded **“STAR RATING UI UPGRADE — HTML | CSS | JS”** video.

## What the video shows

### Basic Star Rating
- Five outlined stars.
- Clicking a star fills that star and all stars before it in gold.
- A caption reports `You rated N out of 5`.

### Premium Star Rating
- Larger stars on a warm white/cream gradient card.
- Gold active stars with glow and a small lift animation.
- A rating badge appears with an emoji and rating label:
  - 1 — Poor
  - 2 — Fair
  - 3 — Good
  - 4 — Great
  - 5 — Excellent
- Rating caption updates with the selected score.

## Readable code transcribed from the video

### HTML (visible section)

```html
<div class="rating-view">
  <div class="stars premium-stars">
    <i class="fa-solid fa-star active" data-rate="1"></i>
    <i class="fa-regular fa-star" data-rate="2"></i>
    <i class="fa-regular fa-star" data-rate="3"></i>
    <i class="fa-regular fa-star" data-rate="4"></i>
    <i class="fa-regular fa-star" data-rate="5"></i>
  </div>
  <div class="badge show">
    <span class="emoji">⭐</span>
    <span class="status">Poor</span>
  </div>
  <p class="premium-text">Tap a star</p>
</div>
```

### CSS (visible section)

```css
.premium-stars i {
  font-size: 38px;
  color: #e0d6ba;
}

.premium-stars i.active {
  color: #FFC107;
  text-shadow: 0 0 4px rgba(255,193,7,.6),
    0 0 12px rgba(255,193,7,.35);
  transform: translateY(-4px) scale(1.12);
}

.badge {
  background: #FFF8E1;
  color: #B77900;
  border: 1px solid #FFE082;
}
```

### JavaScript (visible section)

```js
stars.forEach((star, i) => {
  star.className = i < count
    ? "fa-solid fa-star active"
    : "fa-regular fa-star";
});
```

The editor panels are small, so only legible portions are transcribed. The rest of the HTML,
CSS and JavaScript in this project is reconstructed to provide the complete working behavior.

## Run locally

No dependencies or build step required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Project structure

```text
star-rating-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Accuracy note

The snippets above are transcribed from the readable portions of the video code panels.
This is a faithful functional recreation of the visible design, not a byte-for-byte copy of
the creator's complete original source project.
