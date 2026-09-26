---
layout: page
permalink: /publications/
title: Publications
description: 
nav: true
nav_order: 3
---

<!-- _pages/publications.md -->

<!-- Bibsearch Feature -->

{% include bib_search.liquid %}

<div class="publications publications-page">

<h2 class="bibliography">Preprints</h2>
{% bibliography --group_by none --query @unpublished[note=Under review] %}

<h2 class="bibliography">Journal Articles</h2>
{% bibliography --group_by none --query @article %}

<h2 class="bibliography">Conference Presentations</h2>
{% bibliography --group_by none --query @inproceedings %}

</div>
