# Ataque fracassado à Curve Finance custa cerca de US$ 63 mil ao próprio invasor

![](https://xakep.ru/wp-content/uploads/2026/12/588926/Ethereum-crystal-shedding-mineral-dust.png)

Um atacante ainda não identificado passou quase quatro horas tentando manipular os preços de dois ativos que representam Bitcoin na Ethereum para tomar crvUSD emprestado na Curve Finance. Não conseguiu: terminou com um prejuízo líquido de cerca de 41,67 ETH, algo em torno de US$ 63 mil, enquanto arbitradores e construtores de blocos ficaram com o lucro.

## O que aconteceu

Segundo a análise da GoPlus Security, citada pela Xakep e pelo Crypto.news, a tentativa ocorreu em 23 de dezembro e mirou o pool cbBTC/WBTC da Curve. Foram 296 transações ao longo de 3 horas e 49 minutos, mas nenhum crvUSD chegou a ser emprestado. O desenvolvedor banteg, que integra o Emergency DAO da Curve, foi o primeiro a reportar a perda, estimada em 41,6 ETH, valor praticamente igual ao da GoPlus.

O episódio veio um dia depois de a Curve pausar, por precaução, novos empréstimos em alguns mercados do LlamaLend.

## Como o ataque funcionaria

A ideia era distorcer o preço entre cbBTC e WBTC, dois "Bitcoins" tokenizados, usando flash loans do protocolo Morpho. Esses empréstimos relâmpago são tomados e devolvidos na mesma transação, então o atacante precisa de pouco capital próprio para mover um mercado. Com os preços desalinhados, a ideia era obter crvUSD (a stablecoin da Curve) em condições vantajosas.

Na prática, o desequilíbrio foi notado rapidamente por arbitradores. Duas operações deles renderam 29,79 ETH, dos quais cerca de 27,58 ETH foram para os construtores de blocos. O atacante ainda gastou 6,49 ETH (cerca de US$ 9,8 mil) só em taxas de rede, e 124 das 296 transações serviram apenas para garantir lugar nos blocos.

## Resposta da Curve

O fundador, Michael Egorov, avaliou que o ataque falhou antes mesmo de o Emergency DAO agir e que apenas os construtores de blocos se beneficiaram. Mesmo assim, houve medidas de contenção:

- alteração dos parâmetros de preço nos pools cbBTC/WBTC e weETH/WETH, para que oscilações bruscas tenham menos impacto econômico;
- teto de dívida zerado nos mercados de cbBTC e weETH;
- sem data definida para a retomada dos empréstimos nesses mercados.

Nenhum fundo de usuário foi reportado como perdido. A Xakep lembra ainda que, em novembro, um incidente separado envolvendo um "burner" do CoWSwap causou cerca de US$ 38,2 mil em perdas ao DAO da Curve por desvio de taxas, também sem atingir os usuários.

## Por que importa

O caso mostra que manipulação de oráculos e de preços em pools continua sendo um vetor tentado em DeFi, e que a combinação de flash loans, leilão de espaço em blocos e arbitragem automática torna esse tipo de ataque caro quando o protocolo reage rápido. Também ilustra o papel de órgãos de resposta como o Emergency DAO.

## O que fazer

- Quem usa empréstimos ou fornece liquidez na Curve deve acompanhar os comunicados oficiais, pois os mercados de cbBTC e weETH seguem com tetos de dívida zerados.
- Evite concentrar posições em pools com pouca liquidez, mais sujeitos à manipulação de preço.
- Desconfie de "recuperações de fundos" e mensagens falsas que surgem após incidentes de DeFi: use apenas os canais oficiais do protocolo.
- Desenvolvedores de protocolos devem revisar a dependência de preços spot de pools e prever limites de dívida e pausas rápidas por governança.

Fonte: [Xakep](https://xakep.ru/2026/12/28/curve-failed-attack/) · [Crypto.news](https://crypto.news/vcurve-finance-attacker-loses-63000-failed-exploit/)
