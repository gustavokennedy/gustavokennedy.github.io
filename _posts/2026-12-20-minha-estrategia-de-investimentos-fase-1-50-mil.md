---
tags: [Investimentos]
---
# Minha estratégia de investimentos: rumo aos R$ 50 mil até dezembro de 2027

Resolvi abrir aqui no blog como estou organizando meus investimentos. A ideia é simples: uma primeira meta de R$ 50 mil, dividida em cinco partes de R$ 10 mil, cada uma com um papel diferente: primeiro a reserva de emergência e, depois dela, as outras quatro ao mesmo tempo. Todo mês vou publicar aqui quanto consegui aplicar, para acompanhar a evolução em público. Escrever sobre isso me obriga a manter a disciplina, e talvez ajude quem está começando do mesmo ponto.

> Aviso: este post descreve a minha estratégia pessoal. Não é recomendação de investimento. Cada pessoa tem objetivos, prazos e tolerância a risco diferentes.

## A meta: R$ 50 mil até dezembro de 2027

O objetivo é chegar a R$ 50 mil até dezembro de 2027, distribuídos em cinco classes de ativos com R$ 10 mil cada, ou seja, 20% para cada uma.

A meta será completada em **dois momentos**:

1. **Reserva de emergência sozinha:** todos os aportes vão para ela até completar os R$ 10 mil.
2. **As outras quatro em paralelo:** depois disso, cada aporte mensal é dividido igualmente entre dólar, Bitcoin, Tesouro IPCA+ e ações, 25% para cada um, até cada classe chegar aos R$ 10 mil.

Não vou dividir o caminho em fases fixas: cada mês de aporte é uma etapa. O Mês 1 é o primeiro aporte, o Mês 2 o segundo, e assim por diante, cada um com seu próprio post de acompanhamento.

No começo eu tinha pensado em completar uma classe de cada vez, mas isso faria eu esperar muitos meses para comprar a primeira ação ou o primeiro Bitcoin, e concentraria cada compra num único período do mercado. Aportando todo mês nas quatro, o preço médio se forma ao longo do tempo (o famoso DCA), e o risco de comprar tudo num topo diminui. Os R$ 5 mil (50%) de cada classe continuam funcionando como checkpoint no meio do caminho.

## Como o dinheiro está dividido

| Quando | Investimento | Onde | Meta | Marco de 50% | Valor atual |
|---|---|---|---|---|---|
| Primeiro, 100% do aporte | Reserva de emergência (CDB) | Nubank | R$ 10.000 | R$ 5.000 | R$ 0 |
| Depois da reserva, 25% do aporte | Dólar (papel-moeda) | Binance ou Nubank, depois casa de câmbio | R$ 10.000 | R$ 5.000 | R$ 0 |
| Depois da reserva, 25% do aporte | Bitcoin | Binance, depois paper wallet | R$ 10.000 | R$ 5.000 | R$ 0 |
| Depois da reserva, 25% do aporte | Tesouro IPCA+ (sem juros semestrais) | Nubank | R$ 10.000 | R$ 5.000 | R$ 0 |
| Depois da reserva, 25% do aporte | Ações | Nubank | R$ 10.000 | R$ 5.000 | R$ 0 |
| | **Total** | | **R$ 50.000** | **R$ 25.000** | **R$ 0** |

<div id="gi-root" style="font-size:15px;color:#191919;margin:24px 0;padding:16px;border:1px solid #e6e6e6;border-radius:8px;">
  <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;align-items:center;margin-bottom:12px;">
    <div style="font-weight:600;">Meta: R$ 50.000 até dezembro de 2027</div>
    <div role="tablist" style="display:flex;gap:4px;background:#f2f2f2;border-radius:8px;padding:3px;">
      <button type="button" data-gi-view="divisao" style="border:0;border-radius:6px;padding:5px 10px;font:inherit;font-size:13px;cursor:pointer;">Divisão da meta</button>
      <button type="button" data-gi-view="progresso" style="border:0;border-radius:6px;padding:5px 10px;font:inherit;font-size:13px;cursor:pointer;">Progresso</button>
    </div>
  </div>
  <div id="gi-sub" style="display:flex;justify-content:space-between;align-items:center;gap:8px;color:#666;font-size:13px;min-height:28px;">
    <span id="gi-hint"></span>
    <button type="button" id="gi-voltar" style="display:none;border:1px solid #ccc;background:#fff;border-radius:6px;padding:3px 10px;font:inherit;font-size:13px;cursor:pointer;">← Voltar</button>
  </div>
  <div style="position:relative;height:320px;"><canvas id="gi-canvas" aria-label="Gráfico dos investimentos" role="img"></canvas></div>
  <div id="gi-total" style="display:flex;flex-wrap:wrap;gap:2px 12px;justify-content:space-between;font-weight:600;border-top:1px solid #e6e6e6;padding-top:10px;margin-top:12px;"></div>
</div>
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.7/dist/chart.umd.js"></script>
<script>
(function () {
  // Atualize aqui todo mês: quanto já foi investido em cada classe (em reais).
  var investido = { reserva: 0, dolar: 0, bitcoin: 0, tesouro: 0, acoes: 0 };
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
  var root = document.getElementById('gi-root');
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
</script>

Para simplificar, concentro tudo em duas plataformas sempre que possível: o **Nubank** para renda fixa, Tesouro e bolsa, e a **Binance** para o Bitcoin. A única exceção é o dólar em espécie, que no fim precisa sair de uma casa de câmbio.

### 1. Reserva de emergência em CDB

É a base de tudo, e por isso vem primeiro, sozinha. A reserva existe para imprevistos, então precisa de liquidez e baixo risco. Um CDB com liquidez diária e cobertura do FGC no Nubank cumpre esse papel. Só depois de ela estar completa faz sentido assumir mais risco nas outras classes.

### 2. Dólar em papel-moeda

Essa parte serve como proteção contra a desvalorização do real. O destino final é dólar físico, em cédulas, guardado comigo. Assim o dinheiro não depende de banco, corretora ou emissor nenhum.

Como comprar cédulas aos poucos nem sempre compensa, talvez eu vá acumulando o valor em dólar na Binance ou no Nubank, se for possível, e só depois converta tudo em papel físico numa casa de câmbio, de uma vez ou em poucas compras maiores. Enquanto o dinheiro estiver nessas plataformas, ele ainda depende delas, então esse período é só uma ponte.

A contrapartida tem dois lados. O spread das casas de câmbio na compra e na venda costuma ser alto, e o próprio dólar também perde valor com a inflação americana, enquanto as cédulas paradas não rendem nada. Some a isso o cuidado com roubo, perda e umidade de guardar dinheiro em casa.

Aceito esse custo de forma consciente: essa parte funciona como um **seguro** para cenários extremos, como uma crise bancária, um apagão de sistemas ou uma viagem de emergência. Não é uma reserva de rentabilidade, e o preço desse seguro é justamente o que ela deixa de render.

### 3. Bitcoin: Binance e depois paper wallet

Aqui o foco é longo prazo e autocustódia. A ideia é ir comprando na Binance todo mês e manter o saldo lá até chegar aos R$ 10 mil. Quando bater a meta, migro tudo de uma vez para uma paper wallet, com as chaves comigo, fora da exchange e longe da internet. Concentrar a transferência num único momento também evita pagar várias taxas de envio pequenas pelo caminho.

Sei que, enquanto o saldo estiver na corretora, ele depende dela, como mostrou o caso do [USDC congelado após o ataque à Binance](https://renkel.com.br/2026/12/18/custodiante-da-binance-disputa-us-1-17-bilhao-em-usdc-congelado.html). Por isso a permanência lá tem prazo: só até completar os R$ 10 mil.

A paper wallet também exige cuidado. A carteira precisa ser gerada offline e o papel guardado em lugar seguro, porque, se ele se perder ou for exposto, não há suporte para recorrer. E, na hora de usar, o ideal é movimentar o saldo inteiro de uma vez, em vez de gastar só uma parte, para não deixar o troco da transação num endereço mal controlado.

### 4. Tesouro IPCA+ (sem juros semestrais)

É a parte de renda fixa de longo prazo, com proteção contra a inflação, comprada pelo próprio app do Nubank.

No plano inicial eu tinha escolhido a versão com juros semestrais, mas troquei pelo Tesouro IPCA+ sem cupons. Na versão com juros semestrais, cada cupom paga Imposto de Renda na hora, pela tabela regressiva contada desde a compra (22,5% nos primeiros seis meses, 20% até um ano), o que interrompe os juros compostos. Na versão sem cupons, todo o rendimento fica reinvestido dentro do título, e o imposto só é cobrado no resgate, com alíquota de 15% depois de dois anos. Para quem está acumulando, faz mais sentido.

### 5. Ações

A fatia de renda variável, comprada pela área de bolsa do Nubank. Em vez de escolher empresas uma a uma, a ideia é ficar com dois índices amplos, um do Brasil e um dos Estados Unidos, e definir o percentual de cada um antes de comprar:

| Ativo | O que é | % das ações | Valor |
|---|---|---|---|
| IBOV | Exposição ao Ibovespa via ETF | 45% | R$ 4.500 |
| BIVB39 | BDR do ETF iShares Core S&P 500 | 45% | R$ 4.500 |
| Caixa | CDB de liquidez diária, para oportunidades | 10% | R$ 1.000 |
| **Total** | | **100%** | **R$ 10.000** |

Os R$ 1.000 de caixa não ficam parados na corretora: ficam num CDB de liquidez diária no Nubank, separado da reserva de emergência, rendendo enquanto espero uma oportunidade melhor no mês, como uma queda forte em algum dos ativos.

No começo eu tinha incluído também GOGL34 (Alphabet) e NVDC34 (NVIDIA), mas tirei. O BIVB39 replica o S&P 500, e as duas já estão entre as maiores empresas do índice. Comprar as duas separadamente só aumentaria a concentração em Big Techs americanas. Com os dois índices, já tenho exposição a elas, junto com centenas de outras empresas dos EUA e as principais do Brasil.

## Onde estou hoje

O ponto de partida é do zero: **R$ 0 investidos, 0% da meta**. O primeiro momento começa agora, com os aportes indo todos para a reserva de emergência até ela chegar aos R$ 10 mil.

## Acompanhamento mensal

Cada mês de aporte vira um post aqui no blog (Mês 1, Mês 2, e assim por diante), com:

- quanto consegui aplicar no mês;
- quanto já tenho em cada classe e quanto falta para o próximo marco;
- qualquer ajuste de rota na estratégia.

## Por que dividir assim

- **Simplicidade:** 20% para cada classe é fácil de acompanhar e de rebalancear.
- **Diversificação:** renda fixa, inflação, câmbio, cripto e bolsa reagem de formas diferentes ao mesmo cenário.
- **Disciplina:** a regra decide para onde vai o próximo aporte, e não o humor do mercado naquela semana.
- **Preço médio:** aportar todo mês nas quatro classes, depois da reserva, dilui o risco de entrar num topo de mercado.
- **Segurança primeiro:** completar a reserva antes de tudo garante que um imprevisto não me obrigue a vender algo no pior momento.

## Próximos passos

1. Completar os R$ 10 mil da reserva de emergência no Nubank.
2. A partir daí, dividir cada aporte mensal em quatro partes iguais:
   - dólar: acumular na Binance ou no Nubank, se possível, e converter em espécie numa casa de câmbio;
   - Bitcoin: comprar na Binance e, ao chegar aos R$ 10 mil, migrar tudo para a paper wallet;
   - Tesouro IPCA+: comprar no Nubank;
   - ações: montar a carteira no Nubank, seguindo os percentuais da tabela.
3. Chegar aos R$ 10 mil em cada classe e completar os R$ 50 mil até dezembro de 2027.

No próximo post, o **Mês 1**, o foco vai ser a reserva de emergência: quanto consegui guardar no mês e o que mudou na estratégia desde este planejamento.

## E você, o que acha?

Quero ouvir quem está lendo. O que você mudaria nessa estratégia? Tem sugestão de ativo, de plataforma ou de como organizar os aportes? Também está montando a sua reserva ou uma meta parecida? Me conte por [e-mail](mailto:renkelkennedy@gmail.com): as melhores sugestões e dúvidas podem entrar nos próximos posts.

Nos vemos no Mês 1.
