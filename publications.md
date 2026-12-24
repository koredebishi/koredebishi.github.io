---
layout: homepage
title: "Publications"
permalink: /publications/
description: "Peer-reviewed publications and accepted papers by Korede R. Bishi."
---

<header class="article-header">
  <h1>Publications</h1>
  <p>Peer-reviewed research and accepted papers. See also <a href="{{ site.google_scholar }}">Google Scholar</a> and <a href="{{ site.orcid }}">ORCID</a>.</p>
</header>
<ul class="pub-list">
{% for paper in site.data.publications.main %}
  <li id="{{ paper.anchor }}">
    <h2>{% if paper.page %}<a href="{{ paper.page }}">{{ paper.title | escape }}</a>{% else %}{{ paper.title | escape }}{% endif %}</h2>
    <p>{{ paper.authors }}</p>
    <p class="meta">{{ paper.conference | escape }}{% if paper.notes %} · {{ paper.notes | escape }}{% endif %}</p>
    <div class="resource-links">
      {% if paper.pdf %}<a href="{{ paper.pdf | relative_url }}">PDF</a>{% endif %}
      {% if paper.page %}<a href="{{ paper.page }}">Paper details</a>{% endif %}
      {% if paper.arxiv %}<a href="{{ paper.arxiv }}">arXiv</a>{% endif %}
      {% if paper.bibtex %}<a href="{{ paper.bibtex | relative_url }}">BibTeX</a>{% endif %}
      {% if paper.code %}<a href="{{ paper.code }}">Code &amp; results</a>{% endif %}
    </div>
  </li>
{% endfor %}
</ul>
