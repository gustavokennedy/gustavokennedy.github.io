---
layout: page
title: Assuntos
permalink: /assuntos.html
description: "Os assuntos do blog: segurança, cripto, desenvolvimento, IA, tecnologia e investimentos."
---

<ul class="assuntos" style="list-style:none;margin-left:0;">
{%- for item in site.data.tags -%}
  {%- assign nome = item[0] -%}
  {%- assign info = item[1] -%}
  {%- assign total = site.tags[nome].size | default: 0 %}
  <li style="margin-bottom:18px;">
    <a href="{{ '/assunto/' | append: info.slug | append: '.html' | relative_url }}" style="font-size:20px;">{{ nome }}</a>
    <span class="post-meta">({{ total }} {% if total == 1 %}post{% else %}posts{% endif %})</span><br>
    {{ info.descricao }}
  </li>
{%- endfor %}
</ul>
