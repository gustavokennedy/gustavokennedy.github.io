// Scripts gerais do site: realce de código, botão "copiar" e e-mail protegido.
(function () {
  // Realce de sintaxe (highlight.js carregado com defer antes deste arquivo).
  if (window.hljs) { window.hljs.highlightAll(); }

  // Botão "copiar" em cada bloco de código.
  document.querySelectorAll('pre > code').forEach(function (code) {
    var pre = code.parentElement;
    if (pre.parentElement.classList.contains('bloco-codigo')) return;
    var caixa = document.createElement('div');
    caixa.className = 'bloco-codigo';
    pre.parentNode.insertBefore(caixa, pre);
    caixa.appendChild(pre);
    var botao = document.createElement('button');
    botao.type = 'button';
    botao.className = 'copiar-codigo';
    botao.textContent = 'Copiar';
    botao.setAttribute('aria-label', 'Copiar o código');
    botao.addEventListener('click', function () {
      var texto = code.innerText;
      var ok = function () { botao.textContent = 'Copiado!'; setTimeout(function () { botao.textContent = 'Copiar'; }, 2000); };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(texto).then(ok, function () { botao.textContent = 'Erro'; });
      } else {
        var area = document.createElement('textarea');
        area.value = texto; document.body.appendChild(area); area.select();
        try { document.execCommand('copy'); ok(); } catch (e) { botao.textContent = 'Erro'; }
        document.body.removeChild(area);
      }
    });
    caixa.appendChild(botao);
  });

  // E-mail protegido: o endereço só é montado no navegador, longe dos robôs de spam.
  document.querySelectorAll('[data-email-usuario][data-email-dominio]').forEach(function (el) {
    var email = el.getAttribute('data-email-usuario') + '@' + el.getAttribute('data-email-dominio');
    var link = document.createElement('a');
    link.href = 'mailto:' + email;
    link.textContent = el.getAttribute('data-email-texto') || email;
    if (el.className) link.className = el.className;
    el.replaceWith(link);
  });
})();
