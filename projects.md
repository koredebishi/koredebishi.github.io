---
layout: homepage
title: "Projects"
permalink: /projects/
description: "Research software, machine learning experiments, and simulation demonstrations by Korede R. Bishi."
---

<header class="article-header">
  <h1>Projects</h1>
  <p>Research software, applied data science experiments and interactive simulations.</p>
</header>
<article class="work-item" id="traffic">
  <p class="eyebrow">Scientific computing · Scala · Empirical validation</p>
  <h2>Traffic simulation and lane-level validation</h2>
  <p>I contribute to the ScalaTion simulation framework and evaluate vehicle-level models against California PeMS freeway detector observations. The ANNSIM study compares integration schemes and arrival processes using lane-specific flow and speed measurements.</p>
  <p><strong>Result:</strong> Approximately 28% lower flow-prediction error with shifted Erlang-2 arrivals compared with Poisson arrivals, in the reported study.</p>
  <div class="resource-links"><a href="https://github.com/scalation/scalation_2.0">ScalaTion repository</a><a href="{{ '/papers/beyond-corridor-averages/' | relative_url }}">Paper details</a><a href="{{ '/demos/traffic/' | relative_url }}">Traffic visualization</a></div>
</article>
<article class="work-item" id="forecasting">
  <p class="eyebrow">Time-series forecasting · Python · Model evaluation</p>
  <h2>Stress-testing time-series foundation models</h2>
  <p>An evaluation pipeline for comparing shift severity and forecasting error across temporal and spatial traffic regimes. The study includes forecasting baselines and multiple statistical severity measures.</p>
  <p><strong>Result:</strong> Forecasting degradation can reach 29% even in the lowest-scoring regime according to the reported severity measures.</p>
  <div class="resource-links"><a href="https://github.com/koredebishi/ST-TSFM">Code and results</a><a href="{{ '/papers/severe-but-harmless/' | relative_url }}">Paper details</a></div>
</article>
<article class="work-item" id="telemetry">
  <p class="eyebrow">Aerospace · Forecasting · Anomaly detection</p>
  <h2>Spacecraft telemetry modeling and monitoring</h2>
  <p>Research into forecasting spacecraft sensor measurements, comparing pretrained time-series models and channel-specific baselines, and evaluating whether drift metrics identify increased prediction error.</p>
  <div class="resource-links"><a href="{{ '/publications/#pub-risc' | relative_url }}">Research publication</a><a href="{{ '/research/' | relative_url }}">Research overview</a></div>
</article>
<article class="work-item">
  <p class="eyebrow">Collaborative machine learning research</p>
  <h2>Robust prediction and computational biology</h2>
  <p>Collaborative studies of graph neural networks under sensor corruption and selective classification of glycan structures under distribution shift.</p>
  <div class="resource-links"><a href="{{ '/publications/#pub-rcgnn' | relative_url }}">RC-GNN</a><a href="{{ '/publications/#pub-glycollm' | relative_url }}">GlycoLLM</a></div>
</article>
<article class="work-item">
  <h2>Interactive simulation demos</h2>
  <p>Explore a DEVS single-server queue and an illustrative four-lane freeway visualization.</p>
  <div class="resource-links"><a href="{{ '/demos/' | relative_url }}">Browse demos</a></div>
</article>
