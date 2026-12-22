// Gráfico interativo do post "Minha estratégia de investimentos".
(function () {
  var root = document.getElementById('gi-root');
  if (!root || typeof Chart === 'undefined') return;
  // Valores investidos: vêm do atributo data-investido do gráfico, no próprio post.
  var investido = JSON.parse(root.getAttribute('data-investido') || '{}');
  var classes = [
    { id: 'reserva', nome: 'Reserva de emergência', meta: 10000, cor: '#257de0' },
    { id: 'dolar',   nome: 'Dólar',                 meta: 10000, cor: '#f47230' },
    { id: 'bitcoin', nome: 'Bitcoin',               meta: 10000, cor: '#00b894' },
    { id: 'tesouro', nome: 'Tesouro IPCA+',         meta: 10000, cor: '#f2a600' },
    { id: 'acoes',   nome: 'Ações',                 meta: 10000, cor: '#ee7fac' }
  ];
  var acoes = [
    { nome: 'IBOV (ETF)', meta: 4500, cor: '#c2427a' },
    { nome: 'BIVB39 (S&P 500)', meta: 4500, cor: '#ee7fac' },
    { nome: 'Caixa (CDB)', meta: 1000, cor: '#f7b8d2' }
  ];
  var brl = function (v) { return 'R$ ' + v.toLocaleString('pt-BR', { maximumFractionDigits: 0 }); };
  var pct = function (a, b) { return Math.round(a / b * 100) + '%'; };
  var metaTotal = classes.reduce(function (s, c) { return s + c.meta; }, 0);
  var investTotal = classes.reduce(function (s, c) { return s + (investido[c.id] || 0); }, 0);
  var hint = document.getElementById('gi-hint');
  var voltar = document.getElementById('gi-voltar');
  var ctx = document.getElementById('gi-canvas');
  document.getElementById('gi-total').innerHTML = '<span>Total investido</span><span>' + brl(investTotal) + ' de ' + brl(metaTotal) + ' · ' + pct(investTotal, metaTotal) + '</span>';
  Chart.defaults.font.family = getComputedStyle(root).fontFamily;
  Chart.defaults.color = '#666';
  var chart = null, view = 'divisao';
  // Linha tracejada do marco de 50% em cada barra.
  var marco50 = {
    id: 'marco50',
    afterDatasetsDraw: function (ch, args, opts) {
      var x = ch.scales.x.getPixelForValue(opts.valor), c = ch.ctx, meta = ch.getDatasetMeta(0);
      c.save();
      c.strokeStyle = '#191919'; c.lineWidth = 2; c.setLineDash([4, 3]);
      meta.data.forEach(function (bar) { c.beginPath(); c.moveTo(x, bar.y - 14); c.lineTo(x, bar.y + 14); c.stroke(); });
      c.setLineDash([]); c.fillStyle = '#191919'; c.font = '600 12px ' + Chart.defaults.font.family; c.textAlign = 'center';
      c.fillText('50%', x, ch.chartArea.top - 6);
      c.restore();
    }
  };
  function legenda() { return { position: 'bottom', labels: { usePointStyle: true, pointStyle: 'rectRounded', boxWidth: 10, padding: 14, color: '#191919' } }; }
  function rosca(itens, total, aoClicar) {
    return {
      type: 'doughnut',
      data: { labels: itens.map(function (i) { return i.nome; }), datasets: [{ data: itens.map(function (i) { return i.meta; }), backgroundColor: itens.map(function (i) { return i.cor; }), borderColor: '#fff', borderWidth: 2, hoverOffset: 8 }] },
      options: {
        maintainAspectRatio: false, cutout: '58%',
        plugins: { legend: legenda(), tooltip: { callbacks: { title: function () { return ''; }, label: function (c) { return ' ' + c.label + ': ' + brl(c.raw) + ' (' + pct(c.raw, total) + ')'; } } } },
        onClick: aoClicar,
        onHover: function (e, els) { e.native.target.style.cursor = (aoClicar && els.length && els[0].index === 4) ? 'pointer' : 'default'; }
      }
    };
  }
  function divisao() {
    voltar.style.display = 'none';
    hint.textContent = 'Cinco classes de R$ 10.000 (20% cada). Clique em Ações para ver a divisão.';
    return rosca(classes, metaTotal, function (e, els) { if (els.length && els[0].index === 4) setTimeout(function () { desenhar('acoes'); }, 0); });
  }
  function detalheAcoes() {
    voltar.style.display = 'inline-block';
    hint.textContent = 'Ações: R$ 10.000 divididos em dois índices e um caixa.';
    return rosca(acoes, 10000, null);
  }
  function progresso() {
    voltar.style.display = 'none';
    hint.textContent = 'Quanto já investi em cada classe, de R$ 10.000. A linha tracejada marca os 50% (R$ 5.000).';
    return {
      type: 'bar',
      data: {
        labels: classes.map(function (c) { return c.nome; }),
        datasets: [
          { label: 'Investido', data: classes.map(function (c) { return investido[c.id] || 0; }), backgroundColor: classes.map(function (c) { return c.cor; }), borderRadius: 4, borderSkipped: false, barThickness: 18 },
          { label: 'Falta', data: classes.map(function (c) { return c.meta - (investido[c.id] || 0); }), backgroundColor: '#e6e6e6', borderRadius: 4, borderSkipped: false, barThickness: 18 }
        ]
      },
      plugins: [marco50],
      options: {
        indexAxis: 'y', maintainAspectRatio: false, layout: { padding: { top: 18 } },
        scales: {
          x: { stacked: true, max: 10000, grid: { color: '#eee' }, border: { display: false }, ticks: { callback: function (v) { return brl(v); }, maxTicksLimit: 6 } },
          y: { stacked: true, grid: { display: false }, border: { display: false }, ticks: { color: '#191919' } }
        },
        plugins: {
          legend: { display: false },
          marco50: { valor: 5000 },
          tooltip: { mode: 'index', callbacks: { title: function (i) { return i[0].label; }, label: function (c) { return ' ' + c.dataset.label + ': ' + brl(c.raw); }, footer: function (i) { var v = investido[classes[i[0].dataIndex].id] || 0; return pct(v, 10000) + ' da meta · ' + (v >= 5000 ? 'marco de 50% atingido' : 'faltam ' + brl(5000 - v) + ' para os 50%'); } } }
        }
      }
    };
  }
  function desenhar(v) {
    if (v !== 'acoes') view = v;
    root.querySelectorAll('[data-gi-view]').forEach(function (b) {
      var ativo = b.getAttribute('data-gi-view') === view;
      b.style.background = ativo ? '#fff' : 'transparent';
      b.style.fontWeight = ativo ? '600' : '400';
      b.style.boxShadow = ativo ? '0 1px 2px rgba(0,0,0,.12)' : 'none';
      b.setAttribute('aria-selected', ativo);
    });
    if (chart) chart.destroy();
    chart = new Chart(ctx, v === 'divisao' ? divisao() : v === 'acoes' ? detalheAcoes() : progresso());
  }
  root.querySelectorAll('[data-gi-view]').forEach(function (b) { b.addEventListener('click', function () { desenhar(b.getAttribute('data-gi-view')); }); });
  voltar.addEventListener('click', function () { desenhar('divisao'); });
  desenhar('divisao');
})();
