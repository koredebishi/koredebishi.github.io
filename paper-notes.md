---
layout: homepage
title: "Writing"
permalink: /paper-notes/
---

# Writing

Research explanations, technical notes and experiments in machine learning, modeling and simulation, and scientific computing.

## Research write-ups

- [Severe but Harmless: Stress-Testing Shift Severity for Frozen Time-Series Forecasters]({{ '/papers/severe-but-harmless/' | relative_url }})
- [Beyond Corridor Averages: Lane-Level Validation of Microscopic Freeway Simulation]({{ '/papers/beyond-corridor-averages/' | relative_url }})

{% assign notes = site.posts %}
{% if notes.size > 0 %}
<h2>Technical notes</h2>
<ul class="paper-notes-list">
  {% for post in notes %}
  <li>
    <h3><a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a></h3>
    <p class="meta"><time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%B %-d, %Y" }}</time></p>
    <p>{{ post.excerpt | strip_html | strip_newlines | truncate: 180 }}</p>
  </li>
  {% endfor %}
</ul>
{% endif %}
