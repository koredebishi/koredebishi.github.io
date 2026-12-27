---
layout: homepage
author_profile: true
description: "Korede R. Bishi is a Ph.D. candidate in the School of Computing at the University of Georgia, researching modeling and simulation, machine learning evaluation, scientific computing, and agentic AI engineering."
---

# About Me

I am a Ph.D. candidate in Computer Science in the [School of Computing](https://www.computing.uga.edu/) at the University of Georgia, where I work in the Modeling, Simulation & Analytics Lab (MSAL) under the supervision of [Dr. John A. Miller](https://www.computing.uga.edu/directory/people/john-miller).

My work lies at the intersection of **modeling and simulation, machine learning, scientific computing, and AI engineering**. I am particularly interested in the design, verification, validation, evaluation, and computational performance of systems operating under real-world conditions.

My doctoral research focuses on reliable and scalable simulation systems, including the use of agentic AI for scientific experimentation, runtime verification, and model validation. I use discrete-event traffic simulation as a research testbed for investigating these problems.

Beyond my doctoral research, I work on time-series foundation models, distribution shift, forecasting, anomaly detection, robust machine learning, and interdisciplinary applications of data science. My research has involved transportation systems, spacecraft telemetry, and computational biology.

I enjoy building software, investigating how systems behave, and designing experiments that establish not only whether a method works, but when, why, and under what conditions it fails.

I received my B.Sc. in Computer Science from the [University of Benin](https://uniben.edu/) in Edo State, Nigeria. Before pursuing my Ph.D., I spent approximately nine years in industry, working in logistics, distribution, and operations management. This experience informs my interest in applying AI, computational modeling, and data science to practical industrial problems.

```python
# AI can write code. The hard part is knowing
# what to build, why it works, and when it fails.

class Researcher:
    def solve(self, problem):
        system = design(problem)
        implementation = engineer(system)

        verify(implementation)
        validate(implementation)
        evaluate(implementation)
        stress_test(implementation)

        return implementation  # Until reality disagrees.
```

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

{% include candidacy-talk.html %}

## Academic background
- Ph.D. Candidate, Computer Science, School of Computing, University of Georgia (2022–present; admitted to candidacy in July 2026)
- B.Sc. in Computer Science, University of Benin, Edo State, Nigeria (2007–2012)
- Member, Modeling, Simulation & Analytics Lab (MSAL)
- Advised by [Dr. John A. Miller](https://www.computing.uga.edu/directory/people/john-miller) ([Google Scholar](https://scholar.google.com/citations?user=K7j2Uk8AAAAJ&hl=en))

## Professional experience

- **Graduate Research Assistant**, Modeling, Simulation & Analytics Lab, University of Georgia (September 2022–present).
- **Graduate Teaching Assistant**, School of Computing, University of Georgia (September 2022–present). See my [teaching experience]({{ '/teaching/' | relative_url }}).
- **Distribution Operations (ultimately Distribution Manager)**, [Seven-Up Bottling Company Ltd.](https://www.sevenup.org/about-us/), Lagos, Nigeria (November 2019–September 2022). Held progressively responsible roles at a PepsiCo franchise bottler.
- **Logistics Manager**, [Graceco Industries Ltd.](https://graceco.com.ng/), Lagos, Nigeria (August 2013–October 2019).

## Research interests

- **AI engineering:** agentic AI, automated scientific experimentation, and reliable AI systems.
- **AI evaluation and verification:** model reliability, robustness, distribution shift, and reproducibility.
- **Modeling and simulation:** discrete-event simulation, hybrid simulation, empirical calibration, and validation.
- **Scientific computing:** numerical methods, computational efficiency, and scalability.
- **Machine learning and applied data science:** foundation models, forecasting, anomaly detection, and interdisciplinary applications.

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

## Honors & awards

- **Overall Best Paper Runner-Up Award**, [Annual Modeling and Simulation Conference (ANNSIM 2026)](https://sigsim.acm.org/2026-annual-modeling-and-simulation-conference-annsim26/).
- [Graduate Student Travel Grant](https://grad.uga.edu/funding/travel-grants/), The Graduate School, University of Georgia (2026).

## Professional service

- Journal reviewer, [ACM Transactions on Modeling and Computer Simulation (TOMACS)](https://dl.acm.org/journal/tomacs), 2026.
- Reviewer, [IEEE International Symposium on Circuits and Systems (ISCAS 2027)](https://2027.ieee-iscas.org/).
- External reviewer, [IEEE International Conference on Big Data (2026)](https://bigdataieee.org/BigData2026/index.html).

## Technical skills

- **Programming:** Python, Scala, Java.
- **Machine learning and data science:** PyTorch, scikit-learn, Pandas, NumPy, time-series modeling, and graph neural networks.
- **Cloud and software engineering:** AWS (EC2, IAM, VPC), Docker, CI/CD.
- **Modeling and simulation:** ScalaTion 2.0, SUMO, microscopic traffic simulation.

## Open-source contributions
- Contributor to [Scalation 2.0](https://github.com/scalation/scalation_2.0)

<section class="home-section">
  <div class="section-heading"><h2>Software and demonstrations</h2><a href="{{ '/projects/' | relative_url }}">All projects →</a></div>
  <div class="work-item">
    <h3><a href="https://github.com/scalation/scalation_2.0">ScalaTion 2.0</a></h3>
    <p>Contributions to process-interaction simulation, traffic modeling and empirical evaluation.</p>
    <div class="resource-links"><a href="{{ '/demos/' | relative_url }}">Interactive simulation demos</a><a href="https://github.com/scalation/scalation_2.0">Source repository</a></div>
  </div>
</section>

## Certifications
- [DeepLearning.AI — Neural Networks and Deep Learning](https://coursera.org/verify/1V8OP0C1JOPT)
- [DeepLearning.AI — Improving Deep Neural Networks: Hyperparameter Tuning, Regularization and Optimization](https://coursera.org/verify/NANMU1733ILS)
- [AWS Certified Cloud Practitioner](https://aws.amazon.com/certification/certified-cloud-practitioner/) (earned 2022).
- [Certified in Logistics, Transportation and Distribution (CLTD)](/assets/files/certifications/cltd-certificate.pdf), Association for Supply Chain Management (ASCM; earned 2022).

## Contact
- [LinkedIn](https://www.linkedin.com/in/koredebishi/)
- [Google Scholar](https://scholar.google.com/citations?user=qY9Vpm4AAAAJ&hl=en)
- [ORCID](https://orcid.org/0009-0003-4123-4428)
- [GitHub](https://github.com/koredebishi)
- [Email](mailto:korede.bishi@uga.edu)
