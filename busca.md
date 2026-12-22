---
layout: page
title: Buscar
permalink: /busca.html
description: "Busque nos posts do blog por título, assunto ou texto."
---

<form id="busca-form" role="search" data-indice="{{ '/search.json' | relative_url }}" style="margin-bottom:20px;">
  <label for="busca-campo" style="display:block;margin-bottom:6px;">O que você procura?</label>
  <input id="busca-campo" type="search" autocomplete="off" placeholder="Ex.: malware, Bitcoin, Go, Node.js" style="width:100%;box-sizing:border-box;padding:10px 12px;font:inherit;border:1px solid #ccc;border-radius:6px;">
</form>
<p id="busca-status" class="post-meta" aria-live="polite"></p>
<ul id="busca-resultados" class="post-list"></ul>
<noscript><p>A busca precisa de JavaScript. Você também pode navegar pelo <a href="{{ '/archive.html' | relative_url }}">arquivo do blog</a>.</p></noscript>

<script src="{{ '/js/busca.js' | relative_url }}" defer></script>
