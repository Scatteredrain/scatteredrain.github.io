---
permalink: /papers/
title: "Publications & Preprints"
description: "Research papers by Zhenyu Yi on multimodal learning, computer vision, and medical AI."
---

<div class="paper-index" id="papers-index">
  <a class="pl-back" href="{{ '/#publications' | relative_url }}">&larr; Back to selected publications</a>
  <div class="section-heading">
    <h1>{{ page.title | escape }}</h1>
    <a class="more-link" href="{{ site.author.googlescholar | escape }}">Google Scholar <span aria-hidden="true">↗</span></a>
  </div>
  <p class="author-note">* Equal contribution · † Corresponding author <span id="paper-count" role="status"></span></p>
  <div class="paper-filters" role="group" aria-label="Filter papers" hidden>
    <label class="paper-search">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
      <input type="search" aria-label="Search papers by title, author or venue" placeholder="Title, author or venue" autocomplete="off">
    </label>
    <button type="button" data-filter="all" aria-pressed="true">All</button>
    <button type="button" data-filter="first" aria-pressed="false">First &amp; co-first</button>
    <button type="button" data-filter="published" aria-pressed="false">Published &amp; accepted</button>
    <button type="button" data-filter="preprints" aria-pressed="false">Preprints</button>
  </div>
  <p class="paper-empty" hidden>No matching papers. <button type="button">Clear search and filters</button></p>
  {% assign published = site.papers | concat: site.data.bibliography.published | concat: site.data.bibliography.additional_published | sort: "rank" %}
  {% include paper-list.html group="published" heading="Published & accepted" papers=published %}
  {% include paper-list.html group="preprints" heading="Preprints" papers=site.data.bibliography.preprints %}
</div>
