(() => {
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
  window.matchMedia('(max-width: 760px)').addEventListener('change', () => setOpen(false));

  for (const link of document.querySelectorAll('a[href^="https://"], a[href^="http://"]')) {
    if (link.origin !== location.origin) {
      link.target = '_blank';
      link.relList.add('noopener');
    }
  }

  const pager = document.querySelector('.news-controls');
  if (pager) {
    const deck = document.getElementById('news-list');
    const pages = deck.querySelectorAll('.news-list');
    const prev = pager.querySelector('.news-prev');
    const next = pager.querySelector('.news-next');
    const status = pager.querySelector('.news-page');
    let current = 0;

    function turn(direction) {
      const target = current + direction;
      if (!pages[target]) return;
      if (pages[current].contains(document.activeElement)) {
        (direction > 0 ? prev : next).focus({preventScroll: true});
      }
      deck.dataset.direction = direction > 0 ? 'next' : 'prev';
      pages[current].classList.remove('is-current');
      current = target;
      pages[current].classList.add('is-current');
      prev.setAttribute('aria-disabled', String(current === 0));
      next.setAttribute('aria-disabled', String(current === pages.length - 1));
      status.textContent = (current + 1) + ' / ' + pages.length;
    }
    prev.addEventListener('click', () => turn(-1));
    next.addEventListener('click', () => turn(1));
    pager.addEventListener('keydown', event => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      turn(event.key === 'ArrowRight' ? 1 : -1);
    });

    let start;
    deck.addEventListener('touchstart', event => {
      start = event.touches.length === 1 ? event.touches[0] : null;
    }, {passive: true});
    deck.addEventListener('touchend', event => {
      if (!start) return;
      const end = event.changedTouches[0];
      const dx = end.clientX - start.clientX;
      const dy = end.clientY - start.clientY;
      start = null;
      if (Math.abs(dx) > Math.max(45, 1.5 * Math.abs(dy))) turn(dx < 0 ? 1 : -1);
    }, {passive: true});

    // Count a horizontal trackpad gesture once, leaving vertical page scrolling alone.
    let distance = 0;
    let resetGesture;
    deck.addEventListener('wheel', event => {
      if (event.ctrlKey || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      clearTimeout(resetGesture);
      resetGesture = setTimeout(() => { distance = 0; }, 180);
      if (Math.abs(distance) >= 45) return;
      distance += event.deltaX;
      if (Math.abs(distance) >= 45) turn(Math.sign(distance));
    }, {passive: false});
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
    if (atEnd) {
      const target = links.findIndex(link => link.hash === location.hash);
      if (target >= 0 && sections[target]?.getBoundingClientRect().top >= 0) current = target;
    }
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
