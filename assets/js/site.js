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
    // Research and News share a row on wide screens.
    const chosen = links.findIndex(link => link.hash === location.hash);
    if (sections[chosen]?.offsetTop === sections[current].offsetTop) {
      current = chosen;
    } else if (current > 0 && sections[current - 1].offsetTop === sections[current].offsetTop) {
      current--;
    }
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
  const buttons = filters.querySelectorAll('button');
  const filterPapers = filter => {
    let count = 0;
    for (const group of groups) {
      let shown = 0;
      for (const paper of group.querySelectorAll('.pi-card')) {
        const match = filter === 'all' || filter === group.id ||
          (filter === 'first' && paper.hasAttribute('data-first'));
        paper.hidden = !match;
        if (match) shown++;
      }
      group.hidden = !shown;
      count += shown;
    }
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
    }
    document.getElementById('paper-count').textContent = count + (count === 1 ? ' paper' : ' papers');
  };
  for (const button of buttons) {
    button.addEventListener('click', () => filterPapers(button.dataset.filter));
  }
  filterPapers('all');
  filters.hidden = false;
}
