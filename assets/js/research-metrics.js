---
layout: null
---
// Build a fixed list of research destinations from the same data as the pages.
// Only approved labels are sent. No URL, search text or clipboard content goes in an event.
(() => {
  if (location.hostname !== 'scatteredrain.github.io') return;
  const works = [
    {% assign records = site.papers | concat: site.data.bibliography.published | concat: site.data.bibliography.additional_published | concat: site.data.bibliography.preprints | concat: site.data.research.projects %}
    {% for record in records %} [{{ record.short_name | jsonify }}, {{ record.url | jsonify }}, {{ record.links | jsonify }}],
    {% endfor %}
  ];
  const destinations = new Map();
  const pending = [];
  const goat = document.querySelector('script[data-goatcounter]');
  const key = href => {
    const url = new URL(href, location.origin);
    const id = url.hostname === 'arxiv.org' && url.pathname.match(/^\/(?:abs|html|pdf)\/(\d+\.\d+)/i);
    if (id) return 'arxiv:' + id[1]; // The news entry may point to a specific version.
    return url.origin + url.pathname.replace(/\/$/, '') + (url.hostname === 'openreview.net' ? '?' + url.searchParams.get('id') : '');
  };
  for (const [name, page, links] of works) {
    if (!name) continue;
    if (page) destinations.set(key(page), [name, 'detail']);
    for (const [type, href] of Object.entries(links || {})) {
      const kind = { paper: 'paper', arxiv: 'paper', code: 'code', huggingface: 'model', project: 'project' }[type];
      if (kind && href) destinations.set(key(href), [name, kind]);
    }
  }

  function flush() {
    if (typeof window.goatcounter?.count !== 'function') return;
    while (pending.length) {
      const hit = pending.shift();
      try { window.goatcounter.count(hit); } catch (_) { /* Tracking is optional. */ }
    }
  }
  goat?.addEventListener('load', flush, {once: true});

  function record(name, kind, area) {
    // One event per action. Never add the GA4 enhanced-measurement "click" to this total.
    const slug = name.toLowerCase().replace(/[^a-z0-9-]+/g, '-');
    if (goat && pending.length < 30) {
      pending.push({ event: true, no_session: true, referrer: '',
        path: ['acad', kind, slug, area].join('/'), title: name + ' · ' + kind + ' · ' + area });
      flush();
    }
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'research_' + kind, { research_id: slug, research_area: area });
    }
  }

  function follow(event) {
    if (event.button !== (event.type === 'click' ? 0 : 1)) return;
    const a = event.target.closest?.('a[href]');
    if (!a || a.hasAttribute('data-figure')) return;
    const area = a.closest('.research-node') ? 'timeline' : a.closest('#news') ? 'news' :
      a.closest('.paper-box') ? 'selected' : a.closest('#papers-index') ? 'index' :
      a.closest('.pl-wrap') ? 'detail' : '';
    if (area === 'timeline' && a.hash.startsWith('#paper-')) {
      const label = a.querySelector('.node-label')?.firstChild?.textContent.trim();
      if (works.some(([name]) => name === label)) record(label, 'jump', area);
      return;
    }
    const work = area && destinations.get(key(a.href));
    if (work) record(work[0], work[1], area);
    else if (a.protocol === 'mailto:') record('Email', 'contact', a.closest('#phd') ? 'phd' : a.closest('footer') ? 'footer' : 'bio');
  }
  document.addEventListener('click', follow, {capture: true, passive: true});
  document.addEventListener('auxclick', follow, {capture: true, passive: true});
  document.addEventListener('citation:copied', () => {
    const work = destinations.get(key(location.href));
    if (work?.[1] === 'detail') record(work[0], 'bibtex', 'detail');
  });
})();
