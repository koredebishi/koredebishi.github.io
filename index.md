---
layout: homepage
description: "Korede R. Bishi, a computer science Ph.D. candidate at the University of Georgia, working on applied machine learning, modeling and simulation, and model evaluation."
---

<div class="home-hero">
  <div class="hero-copy">
    <p class="eyebrow">Ph.D. Candidate in Computer Science · University of Georgia</p>
    <h1>Building and evaluating reliable computational systems.</h1>
    <p class="lead">I work at the intersection of machine learning, modeling and simulation, and data science. My research focuses on how computational models behave, fail and perform in real-world settings.</p>
    <p>I am part of the Modeling, Simulation &amp; Analytics Lab (MSAL), advised by <a href="https://openreview.net/profile?id=~John_A._Miller1">Dr. John A. Miller</a>.</p>
    <nav class="resource-links" aria-label="Professional profiles">
      <a href="{{ site.cv_link | relative_url }}">Academic CV</a>
      <a href="{{ site.google_scholar }}">Google Scholar</a>
      <a href="{{ site.github_link }}">GitHub</a>
      <a href="{{ site.linkedin }}">LinkedIn</a>
      <a href="mailto:{{ site.email }}">Email</a>
    </nav>
  </div>
  <img class="profile-photo" src="{{ '/images/profile.jpeg' | relative_url }}" alt="Korede R. Bishi" width="200" height="200">
</div>

<section class="home-section" aria-labelledby="selected-work">
  <div class="section-heading">
    <h2 id="selected-work">Selected work</h2>
    <a href="{{ '/publications/' | relative_url }}">All publications →</a>
  </div>
  {% assign annsim = site.data.publications.main | where: "anchor", "pub-annsim" | first %}
  <article class="work-item">
    <p class="eyebrow">Modeling &amp; simulation</p>
    <h3><a href="{{ annsim.page | relative_url }}">{{ annsim.title | escape }}</a></h3>
    <p>Lane-level validation exposed traffic dynamics hidden by corridor averages. Empirically parameterized arrivals reduced flow-prediction error by approximately 28% compared with Poisson arrivals.</p>
    <p class="meta">{{ annsim.award | escape }}</p>
    <div class="resource-links"><a href="{{ annsim.page | relative_url }}">Paper details</a><a href="{{ annsim.pdf | relative_url }}">PDF</a><a href="{{ annsim.bibtex | relative_url }}">BibTeX</a><a href="{{ '/projects/#traffic' | relative_url }}">Project</a></div>
  </article>
  {% assign bigdata = site.data.publications.main | where: "anchor", "pub-bigdata" | first %}
  <article class="work-item">
    <p class="eyebrow">Machine learning &amp; model evaluation</p>
    <h3><a href="{{ bigdata.page | relative_url }}">{{ bigdata.title | escape }}</a></h3>
    <p>Experiments across nine traffic regime shifts reveal that measured distribution shift severity does not reliably predict degradation for instance-normalized forecasting models.</p>
    <p class="meta">IEEE BigData 2026 · Accepted; proceedings publication pending</p>
    <div class="resource-links"><a href="{{ bigdata.page | relative_url }}">Paper details</a><a href="{{ bigdata.arxiv }}">arXiv</a><a href="{{ bigdata.code }}">Code &amp; results</a></div>
  </article>
  <article class="work-item">
    <p class="eyebrow">Applied AI &amp; scientific data</p>
    <h3><a href="{{ '/projects/#telemetry' | relative_url }}">Spacecraft telemetry and anomaly detection</a></h3>
    <p>Evaluating time-series foundation models, forecasting baselines and monitoring signals to understand failure modes in spacecraft telemetry.</p>
    <p class="meta">IEEE RISC 2026 · Accepted</p>
    <div class="resource-links"><a href="{{ '/research/' | relative_url }}">Research overview</a><a href="{{ '/publications/#pub-risc' | relative_url }}">Publication</a></div>
  </article>
</section>

<div class="home-section content-grid">
  <section>
    <div class="section-heading"><h2>Research areas</h2><a href="{{ '/research/' | relative_url }}">Explore →</a></div>
    <ul>
      <li>Machine learning and model evaluation</li>
      <li>Modeling and simulation</li>
      <li>Time-series forecasting and anomaly detection</li>
      <li>Verification and validation</li>
    </ul>
  </section>
  <section>
    <div class="section-heading"><h2>Applications</h2></div>
    <ul>
      <li>Transportation and mobility</li>
      <li>Aerospace telemetry</li>
      <li>Computational biology</li>
      <li>Scientific computing</li>
    </ul>
  </section>
</div>

<section class="home-section">
  <div class="section-heading"><h2>Software and demonstrations</h2><a href="{{ '/projects/' | relative_url }}">All projects →</a></div>
  <div class="work-item">
    <h3><a href="https://github.com/scalation/scalation_2.0">ScalaTion 2.0</a></h3>
    <p>Contributions to process-interaction simulation, traffic modeling and empirical evaluation.</p>
    <div class="resource-links"><a href="{{ '/demos/' | relative_url }}">Interactive simulation demos</a><a href="https://github.com/scalation/scalation_2.0">Source repository</a></div>
  </div>
</section>
