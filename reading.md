---
layout: homepage
title: "Reading"
permalink: /reading/
description: "Books on AI engineering, machine learning, and data systems that Korede R. Bishi is reading, with chapter-by-chapter notes."
---

<header class="article-header">
  <h1>Reading</h1>
  <p>My reading list for AI engineering, scientific computing and reliable systems. Select a cover to explore chapter notes, code and experiments. January priorities support my agentic experimentation and scientific computing projects; all other titles are planned study.</p>
</header>
{% assign groups = site.data.reading | group_by: "group" %}
{% for g in groups %}
<section class="bookshelf-group" aria-labelledby="shelf-{{ forloop.index }}">
  <h2 id="shelf-{{ forloop.index }}">{{ g.name }}</h2>
  <ul class="bookshelf">
  {% for b in g.items %}
    <li class="book">
      <a class="book-cover" href="{{ b.notes }}"><img src="{% if b.cover_url %}{{ b.cover_url }}{% else %}{{ '/assets/img/books/' | append: b.slug | append: '.jpg' | relative_url }}{% endif %}" alt="Cover of {{ b.title }}" loading="lazy" width="360" height="480"></a>
      <p class="book-title"><a href="{{ b.notes }}">{{ b.title }}</a></p>
      <p class="meta">{{ b.authors }}</p>
      <p class="meta">{{ b.chapters }} chapters · {{ b.status }}</p>
    </li>
  {% endfor %}
  </ul>
</section>
{% endfor %}

<p class="meta">All notes live in the <a href="https://github.com/koredebishi/reading-notes">reading-notes repository</a>. Cover images are shown for identification only; all rights belong to the respective publishers.</p>
