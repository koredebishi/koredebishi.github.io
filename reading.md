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
<ul class="bookshelf">
{% for b in site.data.reading %}
  <li class="book">
    <a class="book-cover" href="{{ b.notes }}"><img src="{% if b.cover_url %}{{ b.cover_url }}{% else %}{{ '/assets/img/books/' | append: b.slug | append: '.jpg' | relative_url }}{% endif %}" alt="Cover of {{ b.title }}" loading="lazy" width="120" height="160"></a>
    <p class="book-title"><a href="{{ b.notes }}">{{ b.title }}</a></p>
    <p class="meta book-author">{{ b.authors }}</p>
    <p class="book-blurb">{{ b.blurb }}</p>
    <p class="meta book-status">{{ b.status }} · <a href="{{ b.notes }}">Chapter notes</a></p>
  </li>
{% endfor %}
</ul>

<p class="meta">All notes live in the <a href="https://github.com/koredebishi/reading-notes">reading-notes repository</a>. Cover images are shown for identification only; all rights belong to the respective publishers.</p>
