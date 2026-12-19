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

  const news = document.querySelector('.news-toggle');
  if (news) {
    news.addEventListener('click', () => {
      const expanded = news.getAttribute('aria-expanded') !== 'true';
      news.setAttribute('aria-expanded', String(expanded));
      news.querySelector('span').textContent = expanded ? 'Show less' : 'View all';
      document.getElementById('news-list').classList.toggle('expanded', expanded);
    });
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
