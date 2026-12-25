# Coinbase diz que atacantes exploraram bug de depósitos para levar caixa da própria empresa

A Coinbase confirmou, no dia de Natal, que invasores aproveitaram uma falha no processamento de depósitos para retirar "uma pequena quantia" do caixa corporativo da empresa. Segundo a exchange, o bug já foi corrigido e nenhum fundo de clientes foi afetado. Analistas on-chain, porém, apontam saques suspeitos na casa dos US$ 80 milhões, e a Coinbase não confirmou a ligação entre os dois fatos.

## O que aconteceu

De acordo com o The Hacker News, o diretor de segurança da Coinbase, Jeff Lunglhofer, afirmou no X que o bug foi detectado na manhã de 25 de dezembro de 2026. A empresa diz que não houve acesso aos seus sistemas ou contas, que já corrigiu o problema e que está atrás dos responsáveis. Também afirmou que trabalha para recuperar o dinheiro, mas até agora nenhuma recuperação foi relatada.

A Coinbase não divulgou o valor perdido. Quem trouxe números foram analistas de blockchain, citados pela mesma reportagem:

- A MLM Onchain falou em cerca de US$ 80 milhões sacados, majoritariamente em USDC, convertidos em aproximadamente 38 mil ETH e 18,7 milhões de DAI.
- A Lookonchain contou inicialmente mais de US$ 86 milhões distribuídos em 40 carteiras e depois ajustou a estimativa para cerca de US$ 85,6 milhões, hoje em 42.454 ETH e 18,68 milhões de DAI.

Esses números vêm de análise externa. A Coinbase não confirmou que os saques sinalizados têm relação com o bug.

## Como a falha teria funcionado

Não se sabe. A empresa não publicou detalhes técnicos. O que se pode dizer, em termos gerais, é que o serviço de depósitos decide quando um pagamento recebido passa a ser creditado na conta de um usuário. Se essa lógica falha, por exemplo creditando antes da confirmação real ou creditando valores indevidos, a plataforma pode perder dinheiro próprio ao permitir saques de saldo que não existe. Trata-se de uma hipótese genérica sobre esse tipo de falha, não de uma explicação confirmada para este caso.

## Impacto

A Coinbase afirma que o dinheiro perdido é caixa corporativo, mantido separado dos recursos de clientes. Em seu relatório trimestral mais recente (posição de 30 de setembro), a empresa informava US$ 8,6 bilhões em caixa e equivalentes, contra US$ 4,46 bilhões em fundos de clientes sob custódia. Mesmo que o valor sugerido pelos analistas se confirme, seria uma fração pequena do caixa, mas ainda assim um incidente relevante para a maior exchange dos EUA.

O caso também reforça um ponto que costuma ficar fora do radar: o risco não está só em carteiras e contratos inteligentes, mas na lógica de negócio das exchanges, como crédito de depósitos, conciliação e limites de saque.

## O que fazer

A Coinbase diz que não há ação necessária para clientes, e a reportagem original não traz recomendações. Ainda assim, algumas boas práticas valem neste momento:

- Acompanhe os comunicados oficiais da Coinbase e desconfie de mensagens que aproveitem o episódio para pedir dados ou "verificação" de conta.
- Ative autenticação em dois fatores com chave física ou app, e não por SMS.
- Não mantenha em nenhuma exchange mais do que você precisa para operar; para valores de longo prazo, considere custódia própria.
- Quem desenvolve sistemas financeiros deve revisar o fluxo de crédito de depósitos: só creditar após confirmação final, com limites e alertas para saques logo após depósitos anormais.

Como a apuração ainda é inicial e baseada em declarações da própria empresa e em estimativas de analistas, os números e a causa podem mudar nas próximas horas.

Fonte: [The Hacker News](https://thehackernews.com/2026/12/hackers-exploit-coinbase-deposit.html)
