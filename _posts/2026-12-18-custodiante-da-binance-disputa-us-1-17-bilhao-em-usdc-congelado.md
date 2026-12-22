---
tags: [Cripto]
---
# Custodiante da Binance vai à Justiça dos EUA para recuperar US$ 1,17 bilhão em USDC congelado após o hack de outubro

A Nest Clearing and Custody Limited (NCCL), empresa que cuida de compensação, liquidação e custódia de ativos da Binance, entrou com uma ação na Justiça dos Estados Unidos para contestar o confisco de cerca de US$ 1,17 bilhão em USDC congelados depois do ataque de 29 de outubro contra a exchange. O caso é um desdobramento do roubo atribuído à Coreia do Norte, que já comentamos no post sobre o recorde de US$ 7,4 bilhões roubados em 2026.

## O que aconteceu

Segundo o Xakep (que cita os autos), o Departamento de Justiça dos EUA abriu em 23 de novembro um processo de confisco civil sobre todo o USDC mantido em 36 endereços, distribuídos por 18 blockchains. A Circle, emissora do USDC, colocou esses endereços em lista de bloqueio para cumprir ordens judiciais.

Em 2 de dezembro, a NCCL protocolou sua contestação no Tribunal Distrital de Washington, D.C. Ela alega ser a dona dos fundos e pede que a Justiça reconheça seus direitos e devolva os tokens originais, USDC novos no mesmo valor ou o equivalente em dólares. Até agora não há decisão.

A defesa se apoia na figura do "proprietário inocente" da lei americana de confisco civil (18 U.S.C. § 983(d)): a NCCL diz que seus direitos sobre os ativos existiam antes do roubo e que ela não sabia do crime. A Circle já afirmou que só emitirá tokens substitutos depois de uma ordem de confisco.

## Onde está o dinheiro

- **Cerca de US$ 823 milhões** teriam ido para os atacantes. Duas transferências, de aproximadamente US$ 780 milhões e US$ 43 milhões, chegaram a um endereço Ethereum controlado pelos criminosos, mas a Circle congelou o endereço antes de os fundos saírem.
- **US$ 342,31 milhões** são o ponto em disputa. A NCCL diz que esse valor permaneceu em contratos inteligentes e carteiras quentes ligados à Binance, principalmente nas redes Arc, Base e Sonic. Ela admite que alguns contratos foram comprometidos, mas afirma que os invasores não levaram esses ativos. A acusação sustenta que a Binance provavelmente perdeu o controle desses endereços e que parte do dinheiro foi roubada antes da intervenção da Circle.

Pesquisas na imprensa especializada confirmam o quadro geral: a Circle congelou cerca de US$ 1,1 bilhão ligado ao ataque e, em paralelo, um tribunal de Abu Dhabi (ADGM) emitiu uma ordem global de congelamento a pedido da Binance, contra os autores ainda desconhecidos. Não encontramos fonte independente para o número exato de US$ 1,17 bilhão, que vem do Xakep.

## Como foi o ataque

De acordo com a ação, a preparação começou em setembro. Recrutadores abordaram engenheiros da Binance, e um funcionário baixou um teste técnico adulterado. Os atacantes então usaram uma ferramenta de programação com IA comprometida para chegar à infraestrutura de assinatura de transações. Agências americanas, entre elas o FBI e o Serviço Secreto, atribuem a ofensiva aos grupos norte-coreanos Lazarus e APT38.

O prejuízo total é estimado em cerca de US$ 6,28 bilhões. O relatório da Binance de 3 de novembro citava US$ 6,34 bilhões, dos quais cerca de US$ 2,85 bilhões já estavam congelados. A NCCL afirma ter restaurado os saldos de todos os usuários afetados com recursos da própria exchange, e os saques foram totalmente normalizados em 26 de novembro.

## Por que isso importa

O caso mostra um dilema recorrente das stablecoins centralizadas: o emissor consegue congelar fundos roubados com rapidez, o que limita a fuga do dinheiro, mas a questão de quem é o dono legal do que foi congelado acaba nos tribunais, com disputas entre vítima, governo e custodiantes. Também reforça que o vetor inicial foi humano, uma falsa oferta de emprego com um teste técnico malicioso, o mesmo padrão visto no vazamento da 1Password.

## O que fazer

- **Desenvolvedores e engenheiros:** trate testes técnicos e repositórios enviados por recrutadores como código não confiável. Execute-os em máquina virtual ou contêiner isolado, nunca no computador de trabalho.
- **Equipes de segurança:** restrinja o acesso de ferramentas de IA para programação à infraestrutura de assinatura de transações e a segredos de produção.
- **Usuários de exchanges:** desconfie de e-mails de "reembolso" ou "compensação" que citem o incidente, e acesse os canais oficiais apenas digitando o endereço no navegador.
- **Quem guarda valores relevantes:** considere carteiras próprias com autocustódia, sabendo que stablecoins centralizadas podem ser congeladas pelo emissor.

Fonte: [Xakep](https://xakep.ru/2026/12/18/binance-usdc-recovery/)
