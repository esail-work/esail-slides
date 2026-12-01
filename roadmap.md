# esail-slides roadmap

The goal is to turn esail-slides into a small slide app: one shared player that runs every slide set, with each folder under `slides/` holding only a talk's content. Changing the colors or adding a feature in one place should update every deck, while each deck can still override what it needs.

## Where we are (December 2026)

- Three decks: `accessible-media-overview`, `agentic-ai`, `beyond-play`.
- Phase 1 is done: every deck loads the shared player (`player/player.js`, `player/player.css`, `player/themes/esail.css`) and keeps only its own overrides in its `<style>` block.
- All three decks share the same navigation script, including presenter mode:
  - `data-presenter-only="label"` keeps a slide out of the public deck, its handout and print; its address is `#label`.
  - Regular slides are numbered 1 to N in both modes.
  - Keys: **P** start/end presenting (full screen, jump to `#0`), **F** feedback slide, **R** restart, **G** glossary, **H** handout.

## Architecture: four layers

Each layer can override the ones above it.

| Layer | Where it lives | What it's for |
| --- | --- | --- |
| Theme | `player/themes/esail.css` | Colors, fonts, spacing. Change once, every deck follows. |
| Player | `player/player.js`, `player/player.css` | Mechanics and layouts: navigation, presenter mode, handout, glossary, auto-fit. |
| Deck | `slides/<deck>/` | The talk's content, plus optional CSS that overrides the theme or player for that deck only. |
| Slide | a class or style on one slide | One-off tweaks to a single slide. |

### Target repo layout

```
esail-slides/
  index.html            library page listing all decks
  player/               the engine: script, styles, themes
    player.js
    player.css
    themes/
      esail.css
  layouts/gallery/      every layout once; doubles as the test page
  slides/<deck>/        one folder per talk (later: deck.md plus generated index.html)
  templates/starter/    copy this to start a new talk
```

A deck would then load the player like this:

```html
<link rel="stylesheet" href="../../player/themes/esail.css">
<link rel="stylesheet" href="../../player/player.css">
<style> /* this deck's overrides */ </style>
...slides...
<script src="../../player/player.js"></script>
```

### Trade-offs to keep in mind

- Decks stop being single files. They work from the repo folder or the website, but a lone downloaded `index.html` won't run its controls.
- A player change reaches every deck at once, including one about to be presented. Player changes go on a branch and are checked against the layout gallery and every deck before merging.

## Phases

### 1. Shared player (done, December 2026)

- Move the shared script, styles and theme into `player/`, starting from Beyond Play (newest and most complete) and folding in what the other decks need.
- Convert all three decks to load the player; keep deck-specific CSS in each deck.
- Screenshot every slide of every deck before and after (public, presenter and handout views) and compare, so nothing changes visually.
- Update the README: how the player works and how decks override it.
- Work on a `slide-player` branch; merge to main after review.
- Result: every slide of every deck matched the previous version pixel for pixel (public, presenter, handout and glossary views).
- Left in decks for now: Agentic AI's diagram styles and Beyond Play's diagram styles both use `.slide--viz` / `.viz` with different sizes, so each deck keeps its own version (see phase 2).

### 2. Layout catalog

- Turn the layouts the decks already use into named, documented layouts with slots, for example:
  - `title`: title, subtitle, presenter
  - `title-bullets`: title, list
  - `image-right`: title, text, image
  - `chapter`: chapter number, title, photo
  - `two-column`, `agenda`, `info-banner`, `poll`
- Build a layout gallery deck that shows every layout once. It doubles as the test page for player changes.
- Reconcile the two diagram styles (`.slide--viz` / `.viz` in Agentic AI and Beyond Play) into one shared diagram layout, then move it into the player.
- Move deck-level components that turn out to be reusable (for example Beyond Play's screenshot steps and cards) into the player.

### 3. Authoring format

- Settle on a simple way to write slides that maps to layout slots. Options:
  - Bracket syntax, e.g. `[slide 1: template: title and bullets] <title>Title Goes Here <bullet>...`
  - Markdown with a small header per slide:

    ```
    ---
    layout: title-bullets
    ---
    # Title Goes Here
    - First point
    - Second point
    ```

- Convert it to HTML with a build step: a small script, run automatically by GitHub on push, generates the same accessible HTML as today. Published decks stay plain HTML (fast, screen-reader friendly, printable), and the output can still be hand-edited. Rendering in the browser instead is possible, but content would then depend on the script loading.
- Auto-fit: layouts get sized regions; the player shrinks text step by step until it fits, with a minimum readable size. Content that still doesn't fit is flagged rather than squeezed.

### 4. Starter template

- `templates/starter/`: a blank deck wired to the player, to copy for new talks.
- A short "new deck" guide in the README.

## Open questions

- Bracket syntax or Markdown for the authoring format?
- Should the player add the toolbar markup itself, or should each deck keep it?
- Additional themes beyond `esail.css`?
