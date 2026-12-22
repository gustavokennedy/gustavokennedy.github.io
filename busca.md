---
layout: page
title: Buscar
permalink: /busca.html
description: "Busque nos posts do blog por título, assunto ou texto."
---

<form id="busca-form" role="search" onsubmit="return false;" style="margin-bottom:20px;">
  <label for="busca-campo" style="display:block;margin-bottom:6px;">O que você procura?</label>
  <input id="busca-campo" type="search" autocomplete="off" placeholder="Ex.: malware, Bitcoin, Go, Node.js" style="width:100%;box-sizing:border-box;padding:10px 12px;font:inherit;border:1px solid #ccc;border-radius:6px;">
</form>
<p id="busca-status" class="post-meta" aria-live="polite"></p>
<ul id="busca-resultados" class="post-list"></ul>
<noscript><p>A busca precisa de JavaScript. Você também pode navegar pelo <a href="{{ '/archive.html' | relative_url }}">arquivo do blog</a>.</p></noscript>

<script>
(function () {
  var campo = document.getElementById('busca-campo');
  var status = document.getElementById('busca-status');
  var lista = document.getElementById('busca-resultados');
  var posts = null;
  function normalizar(t) { return (t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function escapar(t) { var d = document.createElement('div'); d.textContent = t; return d.innerHTML; }
  function buscar() {
    var termos = normalizar(campo.value).split(/\s+/).filter(Boolean);
    var url = new URL(window.location);
    if (campo.value) { url.searchParams.set('q', campo.value); } else { url.searchParams.delete('q'); }
    history.replaceState(null, '', url);
    lista.innerHTML = '';
    if (!termos.length) { status.textContent = posts.length + ' posts no blog. Digite para buscar.'; return; }
    var achados = posts.map(function (p) {
      var titulo = normalizar(p.titulo), assuntos = normalizar(p.assuntos.join(' ')), texto = normalizar(p.texto);
      var pontos = 0;
      for (var i = 0; i < termos.length; i++) {
        var t = termos[i], achou = false;
        if (titulo.indexOf(t) > -1) { pontos += 10; achou = true; }
        if (assuntos.indexOf(t) > -1) { pontos += 5; achou = true; }
        if (texto.indexOf(t) > -1) { pontos += 1; achou = true; }
        if (!achou) return null;
      }
      return { p: p, pontos: pontos };
    }).filter(Boolean).sort(function (a, b) { return b.pontos - a.pontos; });
    status.textContent = achados.length ? achados.length + (achados.length === 1 ? ' resultado' : ' resultados') : 'Nenhum post encontrado.';
    achados.forEach(function (a) {
      var li = document.createElement('li');
      li.innerHTML = '<span class="post-meta">' + escapar(a.p.data) + (a.p.assuntos.length ? ' · ' + escapar(a.p.assuntos.join(', ')) : '') + '</span>' +
        '<h3><a class="post-link" href="' + escapar(a.p.url) + '">' + escapar(a.p.titulo) + '</a></h3>' +
        '<p>' + escapar(a.p.resumo) + '</p>';
      lista.appendChild(li);
    });
  }
  status.textContent = 'Carregando…';
  fetch('{{ "/search.json" | relative_url }}').then(function (r) { return r.json(); }).then(function (dados) {
    posts = dados;
    var q = new URL(window.location).searchParams.get('q');
    if (q) campo.value = q;
    campo.addEventListener('input', buscar);
    buscar();
    campo.focus();
  }).catch(function () { status.textContent = 'Não foi possível carregar a busca agora.'; });
})();
</script>
