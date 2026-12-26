---
layout: page
permalink: /publications/
title: Publications
bib_filter: true # shows the filter box beside the title
---

<div class="publications">

<h2 class="bibliography">Preprints</h2>
{% bibliography --group_by none --query @unpublished[note=Under review] %}

<h2 class="bibliography">Journal Articles</h2>
{% bibliography --group_by none --query @article %}

<h2 class="bibliography">Conference Presentations</h2>
{% bibliography --group_by none --query @inproceedings %}

</div>
