// Busca do blog (página /busca.html).
(function () {
  var form = document.getElementById('busca-form');
  if (!form) return;
  form.addEventListener('submit', function (e) { e.preventDefault(); });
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
  fetch(document.getElementById('busca-form').getAttribute('data-indice')).then(function (r) { return r.json(); }).then(function (dados) {
    posts = dados;
    var q = new URL(window.location).searchParams.get('q');
    if (q) campo.value = q;
    campo.addEventListener('input', buscar);
    buscar();
    campo.focus();
  }).catch(function () { status.textContent = 'Não foi possível carregar a busca agora.'; });
})();
