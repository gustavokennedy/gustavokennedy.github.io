---
description: "O Etherscan, um dos explorers de blockchain mais usados do mundo para Ethereum e redes compatíveis com EVM, confirmou em 14 de dezembro de 2026 que atacantes invadiram parte de seus servidores..."
---
# Etherscan confirma invasão de servidores por falhas recém-reveladas da Microsoft

![](https://xakep.ru/wp-content/uploads/2026/12/588192/Graphite-server-with-an-amber-fissure-850x491.png)

O Etherscan, um dos explorers de blockchain mais usados do mundo para Ethereum e redes compatíveis com EVM, confirmou em 14 de dezembro de 2026 que atacantes invadiram parte de seus servidores explorando duas vulnerabilidades da Microsoft divulgadas poucos dias antes. A investigação ainda está em andamento e vários pontos centrais seguem sem resposta.

## O que aconteceu

Em 8 de dezembro, a Microsoft publicou os detalhes de duas falhas junto com o pacote mensal de atualizações. Ao revisar sua infraestrutura depois da divulgação, a equipe do Etherscan encontrou rastros de intrusão e anunciou o caso em uma publicação no X. Segundo relatos da imprensa especializada em cripto, a empresa aplicou correções, trocou chaves e credenciais e passou a alertar usuários sobre golpes de phishing.

As falhas, conforme a cobertura:

- **NemesIIS (CVE-2026-142748):** afeta o ASP.NET e, de acordo com o alerta do CERT-EU, permite execução remota de código em um servidor vulnerável, sem credenciais válidas.
- **IIS2Bleed (CVE-2026-145705):** afeta o IIS, o servidor web da Microsoft, e leva à divulgação de informações. Está ligada ao HTTP.sys, componente do Windows que trata requisições HTTP.

Pesquisadores citados pelo Xakep afirmam que essas mesmas falhas já vinham sendo usadas em outros ataques para instalar mineradores de criptomoedas. Em outro texto do mesmo portal, uma ferramenta de agentes chamada ARTEX aparece sendo usada para automatizar ataques contra a NemesIIS.

## O que ainda não se sabe

O Etherscan não informou quantos servidores foram comprometidos, quando exatamente os invasores entraram, nem quem está por trás do ataque. Também não está claro se algum malware foi implantado nem se dados de usuários cadastrados foram acessados. O investigador on-chain ZachXBT sugeriu que um ator estatal poderia estar envolvido, mas isso é especulação, sem confirmação.

Há um histórico recente: em novembro de 2026 a empresa já havia investigado uma tentativa de acesso ao seu sistema de suporte via plataforma Freshworks, sem esclarecer publicamente se teve sucesso.

## Qual o risco real

O Etherscan não custodia fundos e não precisa de chaves privadas para funcionar: ele apenas indexa a blockchain e exibe dados públicos. Consultar transações e saldos não exige conta. Por isso, o risco direto a carteiras é baixo.

O ponto de atenção está nos usuários cadastrados, que têm listas de observação, notificações e acesso à API. Se dados dessas contas (e-mails, por exemplo) tiverem vazado, a consequência provável é phishing direcionado. Como o Etherscan é uma ferramenta de confiança para verificar contratos e transações, um site falso imitando o serviço pode ser muito convincente. Há ainda a preocupação com os explorers irmãos de outras redes (BNB Chain, Polygon, Arbitrum, Base, Optimism), embora não haja indicação concreta de risco a eles.

## O que fazer

- **Desconfie de mensagens** que digam vir do Etherscan: o serviço afirma que nunca pede chave privada, seed phrase ou frase de recuperação. Nunca informe esses dados a ninguém.
- **Troque a senha** da sua conta do Etherscan, use um gerenciador de senhas e ative autenticação em dois fatores onde possível; revise e renove chaves de API se você usa.
- **Acesse sempre digitando o endereço** ou por favorito, e não por links recebidos em e-mails, DMs ou anúncios.
- **Se você administra servidores Windows com IIS/ASP.NET:** aplique já as atualizações de dezembro da Microsoft, verifique indícios de comprometimento (processos de mineração, consumo anormal de CPU, arquivos novos em diretórios web) e confira o alerta 2026-024 do CERT-EU.
- **Lição geral:** o intervalo entre a divulgação de uma falha e sua exploração em massa é cada vez menor. Patch rápido e inventário de servidores expostos à internet fazem diferença.

Vale acompanhar o caso: o Etherscan deve divulgar mais detalhes à medida que a investigação avançar.

Fonte: [Xakep](https://xakep.ru/2026/12/15/etherscan-server-hack/) · [Cointelegraph](https://cointelegraph.com/news/etherscan-server-breach-linked-microsoft-vulnerabilities) · [Crypto Briefing](https://cryptobriefing.com/etherscan-security-incident-microsoft-iis-vulnerabilities)
