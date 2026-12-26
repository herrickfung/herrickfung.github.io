---
published: false # hidden; delete this line to show the page
layout: page
title: News
permalink: /news/
---

{% assign news = site.news | reverse %}
{% for item in news %}
**{{ item.date | date: '%b %d, %Y' }}** {{ item.content | remove: '<p>' | remove: '</p>' | strip }}
{% endfor %}
