---
permalink: /papers/
title: "First and Co-First Author Papers"
---

<div class="paper-index" id="papers-index">
  <a class="pl-back" href="{{ '/#publications' | relative_url }}">&larr; Back to publications</a>
  <h1>{{ page.title }}</h1>
  <p class="author-note">Select a paper for its abstract, resources, and BibTeX citation. * denotes equal contribution.</p>
  {% assign sorted_papers = site.papers | sort: "rank" %}
  {% for p in sorted_papers %}
    <a class="pi-card" href="{{ p.url | relative_url }}">
      <div class="pi-thumb">
        <img src="{{ 'images/thumbs/' | append: p.slug | append: '.webp' | relative_url }}" alt="" loading="lazy" decoding="async">
      </div>
      <div>
        <div class="paper-badge">{{ p.venue }}{% if p.venue_note %} · {{ p.venue_note | escape }}{% endif %}</div>
        <h2 class="pi-title">{{ p.title }}</h2>
        <div class="paper-authors">
          {% for a in p.authors %}
            {% if a.name == site.author.name %}<strong>{{ a.name }}</strong>{% else %}{{ a.name }}{% endif %}{% if a.note == 'co-first' %}*{% endif %}{% unless forloop.last %}, {% endunless %}
          {% endfor %}
        </div>
        {% if p.tldr %}<p class="paper-summary">{{ p.tldr }}</p>{% endif %}
      </div>
    </a>
  {% endfor %}
</div>
