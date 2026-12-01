# Presentations

A collection of talks from Engineering Studio, with the templates, examples and tools that go with them. Each presentation has its own folder under [`slides/`](slides/).

**View online:** https://slides.esail.work/

## Presentations

| Presentation | Topic | Folder |
| --- | --- | --- |
| [Accessible Media: Beyond the Checker](slides/accessible-media-overview/) | Accessibility | `slides/accessible-media-overview/` |
| [Beyond Play: Designing Interactive Videos](slides/beyond-play/) | Interactive video | `slides/beyond-play/` |
| [Agentic AI](slides/agentic-ai/) *(draft)* | AI | `slides/agentic-ai/` |

### Accessible Media: Beyond the Checker

Why a document can pass an accessibility checker and still fail students. Open it in any browser; press **H** for the handout view (all slides on one page, printable) and **G** for the glossary.

### Beyond Play: Designing Interactive Videos

Turn prerecorded course videos into active learning with Panopto quizzes, and send the quiz scores to Canvas. Open it in any browser; press **H** for the handout view and **G** for the glossary.

### Agentic AI

A shared vocabulary for Engineering Studio: what agentic AI is, who's conducting the work, and how to use it well and safely. Work in progress; marked as a draft.

## Viewing the slides

The HTML slide decks are plain HTML and need no build step. Open a deck's `index.html` in any browser, or use the [published site](https://slides.esail.work/). Each deck lives at `https://slides.esail.work/slides/<folder>/`. The slides are built to be accessible: real headings and lists, alt text on every image, full keyboard control, and slide changes announced to screen readers.

## Related resources

### Applications

- [Beamer to LTX Converter](https://beam2ltx.gerrypedraza.com/): turns existing LaTeX Beamer slide decks into tagged, accessible PDF presentations by converting them to the ltx-talk class. Web app, currently in beta.

### Templates & Examples

- [LaTeX Accessible Template](templates-and-examples/latex/latex-accessible-template.tex): a LaTeX preamble that produces a tagged PDF 2.0 file meeting PDF/UA-2, with equations stored as MathML. Start your document from it and compile with LuaLaTeX (on Overleaf, choose the Rolling TeX Live version).
- [Accessible Template Example In Use](templates-and-examples/latex/accessible-template-example-in-use.pdf): a full document built on the template, with headings, lists, tables, figures with alt text, equations, and decorative content (PDF 2.0, PDF/UA-2). [Download the source (.zip)](templates-and-examples/latex/accessible-template-example-in-use.zip): the LaTeX file and its images folder, ready to upload to Overleaf.

## Repository layout

```
player/                    the shared slide player, used by every deck
  player.js                navigation, presenter mode, handout, glossary
  player.css               slide frame, layouts, controls, handout and print styles
  themes/
    esail.css              colors, fonts and the roles the layouts use
slides/                    one folder per presentation
  accessible-media-overview/
    index.html             the slides, plus that deck's own overrides
    images/                images used by the deck
templates-and-examples/    reusable templates and worked examples
index.html                 landing page listing every presentation
roadmap.md                 where the player is headed
```

## The slide player

Every deck loads the same three shared files, so a change to the colors, a layout or a feature reaches all decks at once:

```html
<link rel="stylesheet" href="../../player/themes/esail.css">   <!-- 1. theme -->
<link rel="stylesheet" href="../../player/player.css">         <!-- 2. shared styles -->
<style> /* 3. this deck only */ </style>
...slides...
<script src="../../player/player.js"></script>
```

Styles are layered, and each layer overrides the ones before it:

| Layer | Where | Use it for |
| --- | --- | --- |
| Theme | `player/themes/esail.css` | Colors, fonts and roles for every deck |
| Player | `player/player.css`, `player/player.js` | Layouts and controls for every deck |
| Deck | the `<style>` block in a deck's `index.html` | Tweaks for that deck only, for example `:root { --accent: #0b5394; }` |
| Slide | a class or `style` on one slide | One-off tweaks |

Because decks load the player from `../../player/`, open them from the repository folder or the published site. A lone copy of a deck's `index.html` won't have its styles or controls.

Changes to the player affect every deck, including one you're about to present. Make them on a branch and check each deck before merging.

## Adding a presentation

1. Create a folder under `slides/` with a short, lowercase, hyphenated name (for example `slides/agentic-ai/`).
2. Copy an existing deck's `index.html` into it, keeping the player `<link>` and `<script>` lines. Replace the slides and clear the deck's `<style>` block. Put images in an `images/` subfolder.
3. Add the deck to the table above and to the root `index.html` landing page.

## Presenter mode and presenter-only slides

The player (`player/player.js`) handles navigation for every deck. Besides the arrow keys, **G** (glossary) and **H** (handout), it has a presenter mode for slides that should only appear when you present live, such as a Mentimeter poll.

**Marking a slide.** Add `data-presenter-only="label"` to the slide's `<section>`. The label becomes the slide's address (`#label`).

```html
<section class="slide" data-presenter-only="0">          <!-- before the title: #0 -->
<section class="slide" data-presenter-only="feedback">   <!-- reached with F: #feedback -->
```

Presenter-only slides are left out of the public deck, its handout and print. Regular slides are numbered 1 to N in both modes, so links like `#5` and the counter never shift. Put the slide wherever it belongs in the HTML; there is nothing to renumber.

**Keys while presenting**

| Key | What it does |
| --- | --- |
| **P** | Start presenting: adds presenter-only slides, goes full screen, jumps to `#0` (or the title). If you left full screen, P goes back in. Pressed in full screen, P ends presenter mode. |
| **F** | Jump to the slide labelled `feedback` (presenter mode only). |
| **R** | Restart: back to the first slide (`#0` in presenter mode, `#1` otherwise). |

Opening a presenter-only address (for example `.../beyond-play/#0`) also turns presenter mode on. It lasts for that browser tab, including refreshes; a new tab starts in the public view. In presenter mode the handout shows every slide, with presenter-only ones tagged.

## Hosting / teardown

The site is served at [slides.esail.work](https://slides.esail.work/) via GitHub Pages, with a Cloudflare CNAME (`slides` → `esail-work.github.io`). If this repository or its Pages site is ever deleted or renamed, the `slides` CNAME in Cloudflare must be removed at the same time. The publishing bot handles DNS.

## License

Slides and templates are shared under the MIT License. Credit for each presentation is listed on its title slide.
