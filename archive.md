---
layout: page
title: Arquivo do blog
---

{%- assign meses = "janeiro,fevereiro,março,abril,maio,junho,julho,agosto,setembro,outubro,novembro,dezembro" | split: "," -%}
{%- assign grupos = site.posts | group_by_exp: "post", "post.date | date: '%Y-%m'" -%}
{%- for grupo in grupos -%}
  {%- assign partes = grupo.name | split: "-" -%}
  {%- assign indice = partes[1] | plus: 0 | minus: 1 %}
<h3>{{ meses[indice] | capitalize }} de {{ partes[0] }}</h3>
<ul>
  {%- for post in grupo.items %}
  <li><a href="{{ post.url | relative_url }}">{{ post.date | date: "%d/%m" }} - {{ post.title }}</a></li>
  {%- endfor %}
</ul>
{%- endfor %}
