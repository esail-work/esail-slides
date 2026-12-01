/* esail slide player: navigation, presenter mode, handout, glossary.
   Shared by every deck; load it at the end of <body>:
     <script src="../../player/player.js"></script>
   Keys: arrows/Space/PageUp/PageDown, Home, End, G glossary, H handout,
         P present, F feedback slide, R restart. See README "Presenter mode". */
(function () {
  // ---------- Presenter-only slides ----------
  // Mark a slide <section class="slide" data-presenter-only="label"> to keep it
  // out of the public deck, its handout and print. Its address is #label
  // (use "0" for a slide before the title, e.g. an opening poll). Regular
  // slides are numbered 1..N in both modes, so links and the counter never shift.
  // Presenter mode adds those slides back for this browser tab:
  //   P            start presenting: full screen, jump to #0 (or the title)
  //   P again      back to full screen if you left it; if already full screen, end presenter mode
  //   F            jump to the slide labelled "feedback"
  //   R            restart: back to the first slide (#0 in presenter mode, #1 otherwise)
  //   #label       opening any presenter-only address also turns it on
  const allSlides = Array.from(document.querySelectorAll('.slide'));
  const isExtra = (s) => s.hasAttribute('data-presenter-only');
  let count = 0;
  allSlides.forEach((s) => { s.dataset.label = isExtra(s) ? (s.dataset.presenterOnly || 'extra') : String(++count); });
  const total = count;                       // regular slides only
  const extraLabels = allSlides.filter(isExtra).map((s) => s.dataset.label);
  const wantsPresenter = (h) => h === '0' || extraLabels.includes(h);
  let presenter = wantsPresenter(location.hash.slice(1));
  try { if (!presenter) presenter = sessionStorage.getItem('deckPresenter') === '1'; } catch (e) {}
  let slides = [];                           // the slides in the current mode, in order
  function setPresenter(on) {
    presenter = on;
    try { if (on) sessionStorage.setItem('deckPresenter', '1'); else sessionStorage.removeItem('deckPresenter'); } catch (e) {}
    document.body.classList.toggle('presenter', on);
    allSlides.forEach((s) => s.classList.toggle('slide--out', !on && isExtra(s)));
    slides = allSlides.filter((s) => on || !isExtra(s));
  }
  setPresenter(presenter);
  const indexOfLabel = (l) => slides.findIndex((s) => s.dataset.label === l);
  function labelText(s) {
    const l = s.dataset.label;
    return isExtra(s) && l !== '0' ? l.charAt(0).toUpperCase() + l.slice(1) : l;
  }

  const counter = document.getElementById('counter');
  const status = document.getElementById('status');
  const handoutBtn = document.getElementById('handout');
  let current = 0;

  function titleOf(slide) {
    const h = slide.querySelector('h1, h2');
    return h ? h.textContent.trim() : '';
  }

  function show(n, moveFocus) {
    current = Math.max(0, Math.min(slides.length - 1, n));
    const cur = slides[current];
    allSlides.forEach((s) => { s.hidden = (s !== cur); });
    const numbered = !isExtra(cur) || cur.dataset.label === '0';
    counter.textContent = numbered ? cur.dataset.label + ' / ' + total : labelText(cur);
    status.textContent = (isExtra(cur) ? 'Presenter-only slide: ' : 'Slide ' + cur.dataset.label + ' of ' + total + ': ') + titleOf(cur);
    history.replaceState(null, '', '#' + cur.dataset.label);
    if (moveFocus) {
      const h = cur.querySelector('h1, h2');
      if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
    }
  }

  // Start or end presenter mode (P key)
  function goFullscreen() {
    try { const r = document.documentElement.requestFullscreen && document.documentElement.requestFullscreen(); if (r) r.catch(() => {}); } catch (e) {}
  }
  function togglePresenting() {
    const handout = document.body.classList.contains('handout');
    if (!presenter) {
      setPresenter(true);
      if (handout) setHandout(false);
      const i = indexOfLabel('0');
      show(i >= 0 ? i : indexOfLabel('1'), true);
      goFullscreen();
    } else if (!document.fullscreenElement) {
      goFullscreen();
    } else {
      // Leave on the same slide, or the next regular one
      let k = allSlides.indexOf(slides[current]);
      while (k < allSlides.length - 1 && isExtra(allSlides[k])) k++;
      while (k > 0 && isExtra(allSlides[k])) k--;
      const keep = allSlides[k];
      setPresenter(false);
      try { document.exitFullscreen(); } catch (e) {}
      if (handout) setHandout(true); else show(slides.indexOf(keep), true);
    }
  }

  // Code blocks: split into numbered lines and highlight LaTeX
  // (\commands, % comments, braces). Plain text stays readable without it.
  function esc(t) { return t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function highlightLatex(line) {
    let out = '', i = 0;
    const re = /(\\%)|(%.*$)|(\\[A-Za-z@]+|\\.)|([{}\[\]])/g;
    let m;
    while ((m = re.exec(line))) {
      out += esc(line.slice(i, m.index));
      if (m[1]) out += esc(m[1]);
      else if (m[2]) out += '<span class="tok-com">' + esc(m[2]) + '</span>';
      else if (m[3]) out += '<span class="tok-cmd">' + esc(m[3]) + '</span>';
      else out += '<span class="tok-brace">' + esc(m[4]) + '</span>';
      i = re.lastIndex;
    }
    return out + esc(line.slice(i));
  }
  document.querySelectorAll('pre.code > code').forEach((code) => {
    const latex = code.parentElement.classList.contains('lang-latex');
    code.innerHTML = code.textContent.split('\n').map((l) =>
      '<span class="ln">' + (latex ? highlightLatex(l) : esc(l)) + '\n</span>'
    ).join('');
  });

  function setHandout(on) {
    document.body.classList.toggle('handout', on);
    handoutBtn.setAttribute('aria-pressed', String(on));
    handoutBtn.textContent = on ? 'Slide view' : 'Handout view';
    if (on) {
      slides.forEach(s => { s.hidden = false; });
      counter.textContent = 'All';
      status.textContent = 'Handout view: all ' + slides.length + ' slides shown';
      slides[current].scrollIntoView({ block: 'center' });
    } else {
      show(current, true);
    }
  }

  // Handout view: a "Go to slide N" button on each tile, and click-to-present
  function present(i) { setHandout(false); show(i, true); }
  allSlides.forEach((s) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'tile-go';
    b.textContent = isExtra(s) ? 'Presenter only: ' + labelText(s) : 'Slide ' + s.dataset.label;
    b.setAttribute('aria-label', 'Go to ' + (isExtra(s) ? 'presenter-only slide ' + labelText(s) : 'slide ' + s.dataset.label) + ': ' + titleOf(s));
    b.addEventListener('click', (e) => { e.stopPropagation(); present(slides.indexOf(s)); });
    s.prepend(b);
    s.addEventListener('click', (e) => {
      if (!document.body.classList.contains('handout')) return;
      if (e.target.closest('a')) return;   // let links inside a slide work
      present(slides.indexOf(s));
    });
  });

  // In handout view, Previous/Next return to slide view first
  function step(d) {
    if (document.body.classList.contains('handout')) { present(current + d); }
    else { show(current + d, false); }
  }
  document.getElementById('prev').addEventListener('click', () => step(-1));
  document.getElementById('next').addEventListener('click', () => step(1));
  handoutBtn.addEventListener('click', () => setHandout(!document.body.classList.contains('handout')));

  // Glossary dialog (G key or button). Native <dialog>: Esc closes it,
  // focus stays inside while open, and returns to where it was on close.
  const glossary = document.getElementById('glossary');
  const gFilter = document.getElementById('glossary-filter');
  const gStatus = document.getElementById('glossary-status');
  function openGlossary() {
    if (glossary.open) return;
    glossary.showModal();
    gFilter.focus();
  }
  document.getElementById('glossary-open').addEventListener('click', openGlossary);
  document.getElementById('glossary-close').addEventListener('click', () => glossary.close());
  glossary.addEventListener('click', (e) => { if (e.target === glossary) glossary.close(); });
  // Esc always closes (in a search box, browsers would otherwise just clear the text)
  glossary.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.preventDefault(); glossary.close(); } });
  gFilter.addEventListener('input', () => {
    const q = gFilter.value.trim().toLowerCase();
    let shown = 0;
    glossary.querySelectorAll('.term').forEach((t) => {
      const hit = !q || t.textContent.toLowerCase().includes(q);
      t.hidden = !hit; if (hit) shown++;
    });
    // Hide group headings with no matching terms
    glossary.querySelectorAll('.glossary-body h3').forEach((h) => {
      const dl = h.nextElementSibling;
      h.hidden = dl && ![...dl.querySelectorAll('.term')].some((t) => !t.hidden);
    });
    gStatus.textContent = q ? shown + (shown === 1 ? ' term' : ' terms') + ' found' : '';
  });

  document.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (glossary.open) return;                       // keys belong to the glossary while it is open
    const onControl = e.target.closest('button, a, input, textarea, select');
    // Inside a focused code panel, scrolling keys scroll the panel
    if (e.target.closest('pre.code') &&
        ['PageUp', 'PageDown', ' ', 'Home', 'End'].includes(e.key)) return;
    if (e.key === 'g' || e.key === 'G') { openGlossary(); e.preventDefault(); return; }
    if (e.key === 'h' || e.key === 'H') { setHandout(!document.body.classList.contains('handout')); return; }
    if (e.key === 'p' || e.key === 'P') { togglePresenting(); e.preventDefault(); return; }
    if (e.key === 'r' || e.key === 'R') { present(0); e.preventDefault(); return; }   // restart: first slide (#0 in presenter mode)
    if (document.body.classList.contains('handout')) return;
    switch (e.key) {
      case 'ArrowRight': case 'PageDown':
        show(current + 1, true); e.preventDefault(); break;
      case ' ':
        if (onControl) return;
        show(current + 1, true); e.preventDefault(); break;
      case 'ArrowLeft': case 'PageUp':
        show(current - 1, true); e.preventDefault(); break;
      case 'Home': show(0, true); e.preventDefault(); break;
      case 'End': show(slides.length - 1, true); e.preventDefault(); break;
      case 'f': case 'F': {
        const i = presenter ? indexOfLabel('feedback') : -1;
        if (i >= 0) { show(i, true); e.preventDefault(); }
        break;
      }
    }
  });

  // Links to a slide number (e.g. <a href="#5"> on the agenda) jump to that slide
  window.addEventListener('hashchange', () => {
    const h = location.hash.slice(1);
    if (!presenter && wantsPresenter(h)) setPresenter(true);   // e.g. typing #0 into an open tab
    let i = indexOfLabel(h);
    if (i < 0 && h === '0') i = indexOfLabel('1');               // no #0 slide: start at the title
    if (i < 0 || i === current) return;
    if (document.body.classList.contains('handout')) present(i); else show(i, true);
  });

  // Start on the slide in the URL (e.g. index.html#5), or the first slide
  const h0 = location.hash.slice(1);
  const i0 = indexOfLabel(h0);
  show(i0 >= 0 ? i0 : (h0 === '0' ? Math.max(0, indexOfLabel('1')) : 0), false);
})();
