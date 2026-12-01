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
slides/                    one folder per presentation
  accessible-media-overview/
    index.html             the slide deck
    images/                images used by the deck
templates-and-examples/    reusable templates and worked examples
index.html                 landing page listing every presentation
```

## Adding a presentation

1. Create a folder under `slides/` with a short, lowercase, hyphenated name (for example `slides/agentic-ai/`).
2. Put the deck's `index.html` in it, with its images in an `images/` subfolder.
3. Add the deck to the table above and to the root `index.html` landing page.

## Hosting / teardown

The site is served at [slides.esail.work](https://slides.esail.work/) via GitHub Pages, with a Cloudflare CNAME (`slides` → `esail-work.github.io`). If this repository or its Pages site is ever deleted or renamed, the `slides` CNAME in Cloudflare must be removed at the same time. The publishing bot handles DNS.

## License

Slides and templates are shared under the MIT License. Credit for each presentation is listed on its title slide.
