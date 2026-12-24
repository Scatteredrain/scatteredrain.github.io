(() => {
  const root = document.documentElement;
  const toggle = document.querySelector('.theme-toggle');
  const labelToggle = () => {
    toggle.title = root.dataset.theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode';
    toggle.setAttribute('aria-label', toggle.title);
  };
  labelToggle();
  toggle.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue('--bg').trim();
    try { localStorage.setItem('scatteredrain-theme', root.dataset.theme); } catch (_) {}
    labelToggle();
  });

  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  const setOpen = open => menu.setAttribute('aria-expanded', String(open));

  menu.addEventListener('click', () => setOpen(menu.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) setOpen(false);
  });
  document.addEventListener('focusin', event => {
    if (!event.target.closest('.masthead')) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      menu.focus();
    }
  });
  window.matchMedia('(max-width: 850px)').addEventListener('change', () => setOpen(false));

  for (const link of document.querySelectorAll('a[href^="https://"], a[href^="http://"]')) {
    if (link.origin !== location.origin) {
      link.target = '_blank';
      link.relList.add('noopener');
    }
  }

  const news = document.getElementById('news-list');
  const track = document.querySelector('.news-scrollbar');
  if (news && track && 'ResizeObserver' in window && 'PointerEvent' in window) {
    const thumb = track.querySelector('.news-thumb');
    let range = 0;
    let scale = 0;
    let grabOffset = 0;

    const positionThumb = () => {
      // Touch overscroll can move scrollTop beyond either end in Safari.
      const top = Math.max(0, Math.min(news.scrollTop, range));
      thumb.style.transform = 'translateY(' + top * scale + 'px)';
    };
    const sizeThumb = () => {
      const height = news.clientHeight;
      range = news.scrollHeight - height;
      news.parentElement.classList.toggle('has-scrollbar', range > 0);
      if (range <= 0) return;
      const length = Math.max(32, height * height / news.scrollHeight);
      thumb.style.height = length + 'px';
      scale = (height - length) / range;
      positionThumb();
    };
    new ResizeObserver(sizeThumb).observe(news);
    document.fonts.ready.then(sizeThumb);
    news.addEventListener('scroll', positionThumb, {passive: true});

    const drag = event => {
      if (!track.hasPointerCapture(event.pointerId) || !scale) return;
      news.scrollTop = (event.clientY - track.getBoundingClientRect().top - grabOffset) / scale;
    };
    track.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0) return;
      const rect = thumb.getBoundingClientRect();
      grabOffset = event.clientY >= rect.top && event.clientY <= rect.bottom
        ? event.clientY - rect.top : rect.height / 2;
      track.setPointerCapture(event.pointerId);
      drag(event);
    });
    track.addEventListener('pointermove', drag);
  }

  const masthead = document.querySelector('.masthead');
  const progress = () => {
    const range = root.scrollHeight - root.clientHeight;
    const fraction = range > 0 ? Math.max(0, Math.min(1, scrollY / range)) : 0;
    masthead.style.setProperty('--progress', fraction);
  };
  window.addEventListener('scroll', progress, {passive: true});
  window.addEventListener('resize', progress);
  if ('ResizeObserver' in window) new ResizeObserver(progress).observe(document.body);
  progress();

  // Leave hash navigation to the browser. Short final sections can share a scroll position.
  const links = [...nav.querySelectorAll('a')];
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  if (!sections[0]) return;

  let activeLink = nav.querySelector('[aria-current]');
  const updateSection = () => {
    const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    let current = 0;
    sections.forEach((section, i) => {
      if (!section) return;
      const top = section.getBoundingClientRect().top;
      if (top <= 120 || atEnd) current = i;
    });
    const chosen = links.findIndex(link => link.hash === location.hash);
    if (atEnd && sections[chosen]?.getBoundingClientRect().top >= 0) current = chosen;
    if (activeLink === links[current]) return;
    activeLink?.removeAttribute('aria-current');
    activeLink = links[current];
    activeLink.setAttribute('aria-current', 'location');
  };
  window.addEventListener('scroll', updateSection, {passive: true});
  window.addEventListener('resize', updateSection);
  window.addEventListener('hashchange', updateSection);
  updateSection();
})();

const copyButton = document.querySelector('.pl-copy');
if (copyButton) {
  const citation = document.getElementById('pl-bibtex');
  let resetCopy;
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(citation.textContent);
      document.dispatchEvent(new Event('citation:copied'));
      copyButton.textContent = 'Copied!';
    } catch {
      window.getSelection().selectAllChildren(citation);
      copyButton.textContent = 'Selected for manual copy';
    }
    clearTimeout(resetCopy);
    resetCopy = setTimeout(() => { copyButton.textContent = 'Copy'; }, 2200);
  });
}

const filters = document.querySelector('.paper-filters');
if (filters) {
  const groups = document.querySelectorAll('.paper-group');
  const buttons = filters.querySelectorAll('[data-filter]');
  const search = filters.querySelector('input');
  const empty = document.querySelector('.paper-empty');
  const normalize = value => value.toLowerCase().replace(/[\s\-‐–—]+/g, '');
  const index = new Map();
  for (const paper of document.querySelectorAll('.pi-card')) {
    index.set(paper, normalize(paper.dataset.name + ' ' + paper.textContent));
  }
  let active = 'all';
  const filterPapers = (filter = active) => {
    active = filter;
    const words = search.value.split(/\s+/).map(normalize).filter(Boolean);
    let count = 0;
    for (const group of groups) {
      let shown = 0;
      for (const paper of group.querySelectorAll('.pi-card')) {
        const inGroup = filter === 'all' || filter === group.id ||
          (filter === 'first' && paper.hasAttribute('data-first'));
        const match = inGroup && words.every(word => index.get(paper).includes(word));
        paper.hidden = !match;
        if (match) shown++;
      }
      group.hidden = !shown;
      count += shown;
    }
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
    }
    empty.hidden = count !== 0;
    document.getElementById('paper-count').textContent = count + (count === 1 ? ' paper' : ' papers');
  };
  for (const button of buttons) {
    button.addEventListener('click', () => filterPapers(button.dataset.filter));
  }
  search.addEventListener('input', () => filterPapers());
  empty.querySelector('button').addEventListener('click', () => {
    search.value = '';
    filterPapers('all');
    search.focus();
  });
  filterPapers();
  filters.hidden = false;
}

const intro = document.querySelector('.intro');
if (intro) {
  const follow = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const rain = intro.querySelector('.rain');
  intro.addEventListener('pointermove', event => {
    if (!follow.matches || event.pointerType !== 'mouse') return;
    const rect = intro.getBoundingClientRect();
    rain.style.setProperty('--wave-y', ((event.clientY - rect.top) / rect.height - .5) * 22 + 'px');
    rain.style.setProperty('--star-x', ((event.clientX - rect.left) / rect.width - .5) * 28 + 'px');
  });
  intro.addEventListener('pointerleave', () => {
    rain.style.removeProperty('--wave-y');
    rain.style.removeProperty('--star-x');
  });
}

const timeline = document.querySelector('.timeline');
if (timeline) {
  const wide = matchMedia('(min-width: 901px)');
  const preview = document.createElement('div');
  preview.className = 'research-preview';
  preview.hidden = true;
  preview.setAttribute('aria-hidden', 'true');
  const label = document.createElement('strong');
  const title = document.createElement('span');
  preview.append(label, title);
  document.body.append(preview);

  let year;
  let delay;
  const dismiss = () => {
    clearTimeout(delay);
    preview.hidden = true;
    year?.classList.remove('active-year');
  };
  const show = node => {
    dismiss();
    if (!wide.matches) return;
    const rect = node.getBoundingClientRect();
    const accent = getComputedStyle(node).getPropertyValue('--accent');
    year = timeline.querySelectorAll('.timeline-years span')[
      [...node.closest('.research-flow').children].indexOf(node.parentElement)
    ];
    year.classList.add('active-year');
    year.style.setProperty('--accent', accent);
    preview.style.setProperty('--accent', accent);
    label.textContent = node.dataset.venue + (node.hash ? '  ↓' : '  ↗');
    title.textContent = node.dataset.title;
    preview.hidden = false;
    const x = rect.left + (rect.width - preview.offsetWidth) / 2;
    const y = rect.top - preview.offsetHeight - 10;
    preview.style.left = Math.max(12, Math.min(x, innerWidth - preview.offsetWidth - 16)) + 'px';
    preview.style.top = (y > 86 ? y : rect.bottom + 10) + 'px';
  };
  for (const node of timeline.querySelectorAll('.research-node')) {
    node.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') delay = setTimeout(() => show(node), 160);
    });
    node.addEventListener('focus', () => {
      if (node.matches(':focus-visible')) requestAnimationFrame(() => {
        if (node === document.activeElement) show(node);
      });
    });
    node.addEventListener('blur', dismiss);
    node.addEventListener('pointerleave', dismiss);
    node.addEventListener('click', dismiss);
  }
  window.addEventListener('scroll', dismiss, {passive: true});
  window.addEventListener('resize', dismiss);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') dismiss();
  });
}

const viewer = document.querySelector('.viewer');
if (viewer && typeof viewer.showModal === 'function') {
  const links = [...document.querySelectorAll('a[data-figure]')];
  const frame = viewer.querySelector('.viewer-frame');
  const image = frame.querySelector('img');
  const zoom = viewer.querySelector('.viewer-zoom');
  const prev = viewer.querySelector('.viewer-prev');
  const next = viewer.querySelector('.viewer-next');
  const count = viewer.querySelector('#figure-count');
  viewer.classList.toggle('gallery', links.length > 1);
  image.draggable = false;
  prev.hidden = next.hidden = count.hidden = links.length < 2;
  let index = 0;

  const setZoom = (enlarge, x = .5, y = .5) => {
    frame.classList.toggle('zoomed', enlarge);
    zoom.title = enlarge ? 'Zoom out' : 'Zoom in';
    zoom.setAttribute('aria-label', zoom.title);
    if (enlarge) {
      frame.scrollLeft = x * frame.scrollWidth - frame.clientWidth / 2;
      frame.scrollTop = y * frame.scrollHeight - frame.clientHeight / 2;
    }
  };
  const display = position => {
    index = (position + links.length) % links.length;
    const link = links[index];
    const thumb = link.querySelector('img');
    setZoom(false);
    viewer.querySelector('#figure-name').textContent = link.dataset.figure;
    count.textContent = (index + 1) + ' / ' + links.length;
    viewer.querySelector('.viewer-title').textContent = link.closest('.paper-box, .pl-wrap')
      .querySelector('.paper-title, .pl-title').textContent.trim();
    viewer.querySelector('.viewer-original').href = link.href;
    image.alt = thumb.alt;
    // Keep the static picture source for readers who opt out of animation.
    image.src = link.querySelector('picture') && matchMedia('(prefers-reduced-motion: reduce)').matches
      ? thumb.currentSrc || link.querySelector('source').srcset : link.href;
  };
  links.forEach((link, i) => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button) return;
      event.preventDefault();
      display(i);
      viewer.showModal();
      document.documentElement.classList.add('viewing-figure');
    });
  });
  viewer.addEventListener('close', () => {
    document.documentElement.classList.remove('viewing-figure');
    image.removeAttribute('src');
  });
  viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  zoom.addEventListener('click', () => setZoom(!frame.classList.contains('zoomed')));
  let pan;
  let dragged = false;
  image.addEventListener('pointerdown', event => {
    dragged = false;
    if (event.pointerType !== 'mouse' || event.button || !frame.classList.contains('zoomed')) return;
    image.setPointerCapture(event.pointerId);
    pan = {x: event.clientX, y: event.clientY, left: frame.scrollLeft, top: frame.scrollTop};
  });
  image.addEventListener('pointermove', event => {
    if (!pan) return;
    const dx = event.clientX - pan.x;
    const dy = event.clientY - pan.y;
    if (Math.abs(dx) + Math.abs(dy) > 4) dragged = true;
    frame.scrollLeft = pan.left - dx;
    frame.scrollTop = pan.top - dy;
  });
  image.addEventListener('lostpointercapture', () => { pan = null; });
  image.addEventListener('click', event => {
    if (dragged) return;
    const rect = image.getBoundingClientRect();
    setZoom(!frame.classList.contains('zoomed'),
      (event.clientX - rect.left) / rect.width, (event.clientY - rect.top) / rect.height);
  });
  prev.addEventListener('click', () => display(index - 1));
  next.addEventListener('click', () => display(index + 1));
  viewer.addEventListener('keydown', event => {
    if (frame.classList.contains('zoomed')) {
      const shifts = {ArrowLeft: [-70, 0], ArrowRight: [70, 0], ArrowUp: [0, -70], ArrowDown: [0, 70]};
      if (shifts[event.key]) {
        event.preventDefault();
        frame.scrollBy(...shifts[event.key]);
      }
      return;
    }
    if (links.length < 2) return;
    if (event.key === 'ArrowLeft') display(index - 1);
    if (event.key === 'ArrowRight') display(index + 1);
  });

  // Let the browser pan a zoomed image and handle pinch gestures.
  let start;
  frame.addEventListener('touchstart', event => {
    start = !next.hidden && !frame.classList.contains('zoomed') && event.touches.length === 1
      ? event.touches[0] : null;
  }, {passive: true});
  frame.addEventListener('touchend', event => {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    if (Math.abs(dx) > Math.max(50, Math.abs(end.clientY - start.clientY) * 1.5)) {
      display(index + (dx < 0 ? 1 : -1));
    }
    start = null;
  }, {passive: true});
}
