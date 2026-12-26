---
layout: page
permalink: /reserach/
title: Research
description: How the mind rates its own perception, and why no two minds experience it quite the same way.
nav: true
nav_order: 2
---

<!-- _pages/reserach.md -->

<div class="research">

  <section class="research-area">
    <div class="research-visual">
      {% include research/confidence-illustration.svg %}
    </div>
    <div class="research-body">
      <h2>Confidence & Metacognition</h2>
      <p>
        Every perceptual decision comes bundled with a feeling of certainty — the sense that you
        definitely saw a face in the crowd, or merely think you might have. This subjective
        confidence doesn't always track objective accuracy, and understanding when and why the
        two diverge is central to the study of metacognition. I use psychophysics and
        computational modeling to characterize how confidence is computed from perceptual
        evidence, how it becomes miscalibrated, and what this reveals about the brain's capacity
        to monitor its own performance.
      </p>
      <h3 class="research-pubs-heading">Selected Publications</h3>
      <div class="publications">
        {% bibliography --group_by none --query @*[research_area=confidence,selected=true]* %}
      </div>
    </div>
  </section>

  <section class="research-area reverse">
    <div class="research-visual">
      {% include research/individual-differences-illustration.svg %}
    </div>
    <div class="research-body">
      <h2>Individual Differences & Subjective Perception</h2>
      <p>
        Two people looking at the same image do not necessarily see the same thing. Some of
        this variability is idiosyncratic noise, but much of it reflects stable, measurable
        differences between individuals in how they process visual information. I study these
        individual differences in perceptual style and subjective experience, combining
        behavioral tasks, neuroimaging, and neural network models to ask what makes each
        person's perceptual world a little different from everyone else's.
      </p>
      <h3 class="research-pubs-heading">Selected Publications</h3>
      <div class="publications">
        {% bibliography --group_by none --query @*[research_area=individualdiff,selected=true]* %}
      </div>
    </div>
  </section>

</div>
