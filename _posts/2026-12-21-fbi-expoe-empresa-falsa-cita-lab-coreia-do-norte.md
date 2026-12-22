---
tags: [Segurança, Cripto]
---
# FBI expõe a empresa falsa CITA Lab, usada pela Coreia do Norte para infectar engenheiros DevOps de cripto

O FBI divulgou um alerta sobre uma campanha de engenharia social do grupo norte-coreano TraderTraitor (também chamado de Jade Sleet, Slow Pisces e UNC4899). Para chegar a engenheiros de infraestrutura de empresas blockchain, os atacantes montaram uma firma de fachada, a "CITA Lab", e usaram falsas vagas de emprego para fazer as vítimas executarem malware. Segundo reportagem da Bloomberg citada pelo The Hacker News, um engenheiro de software da Binance foi atraído por essa mesma isca, o que antecedeu o roubo de cerca de US$ 6,3 bilhões da exchange em outubro.

Este post complementa a cobertura anterior do blog sobre o recorde de US$ 7,4 bilhões roubados pela Coreia do Norte em 2026: o fato novo é a explicação detalhada de como o acesso inicial foi obtido.

## O que aconteceu

De acordo com o FBI, a CITA Lab se apresentava como provedora de infraestrutura blockchain e estava ativa pelo menos desde o fim de julho de 2026. A infraestrutura foi derrubada em outubro, e o FBI diz ter notificado empresas afetadas. A norte-coreana nega envolvimento no roubo da Binance.

Recrutadores falsos publicavam vagas no LinkedIn, Job3.co, Medium, X, Facebook e outros sites, e também abordavam engenheiros diretamente no LinkedIn e na rede chinesa MaiMai. Para parecer legítima, a firma usava domínios parecidos com os de empresas reais, e-mails de domínios semelhantes, plataformas de colaboração falsas e até marcou presença na conferência TOKEN2049, em Singapura.

## Como o ataque funcionava

1. O recrutador contata um profissional de DevOps, cloud ou backend com uma proposta de emprego.
2. Como "teste técnico" ou "revisão de código", pede que o candidato clone um repositório de um servidor git da CITA Lab.
3. O repositório contém malware que, ao ser executado, dá acesso ao computador, rouba credenciais, permite escalar privilégios e, por fim, desviar criptoativos.

A Security Alliance observa que o TraderTraitor é mais seletivo que a campanha "Contagious Interview": foca em engenheiros de backend, nuvem e DevOps, especialmente quem usa Terraform, e as intrusões posteriores costumam ser bem mais sofisticadas que a isca inicial.

## Campanhas relacionadas

O mesmo artigo descreve outras variações do golpe do "teste técnico":

- **Filtro "clean" do Git:** um repositório com pasta `.git` preparada registra um filtro que executa um script sempre que o Git lê a árvore de trabalho. Até um simples `git status` pode disparar o código, sem precisar de `npm install` ou build. O resultado é a instalação do OtterCandy, um stealer/RAT em Node.js cujo servidor de comando é obtido de um contrato inteligente na Polygon (técnica EtherHiding). A NTT Security viu a técnica desde setembro.
- **ClickFix:** páginas falsas pedem que a vítima cole um comando no Terminal (macOS) ou PowerShell (Windows). Em pelo menos um caso, a vítima perdeu cerca de US$ 7 mil.
- **UAT-12643:** grupo com suposto alinhamento norte-coreano, segundo a Cisco Talos, que usa o Overlord RAT, o infostealer "Good Game" e um clipboard hijacker que troca endereços de carteira a cada 500 ms.

## Impacto

O caso mostra que o elo mais fraco de uma exchange pode ser o computador de um único funcionário em uma entrevista falsa. O Xakep, que também noticiou o alerta, lembra que a Binance atribuiu o ataque a uma máquina de trabalho comprometida durante uma entrevista e que a Chainalysis contabiliza mais de US$ 10 bilhões roubados em cripto em 2026, com atores ligados à Coreia do Norte responsáveis por quase US$ 8 bilhões.

## O que fazer

- Nunca clone ou execute código de recrutadores em máquina corporativa ou pessoal com acesso a credenciais; use VM descartável, isolada.
- Verifique a empresa e o recrutador por fontes independentes: registros empresariais, contatos do setor e consulta WHOIS do domínio.
- Desconfie de testes técnicos que exigem rodar código de um servidor git desconhecido; inspecione `.git/config` e filtros antes de qualquer comando.
- Bloqueie os indicadores divulgados: citalab[.]com, git.citalab[.]com, citalab[.]net, git.citalab[.]net, bitfit[.]io, oddium[.]io, leadgg[.]com e licensecheckmax[.]com.
- Nunca cole no terminal comandos copiados de páginas de "verificação".
- Use chaves de hardware e segregue acessos de produção de estações de trabalho de uso geral.

Fonte: [The Hacker News](https://thehackernews.com/2026/12/fbi-exposes-north-korea-linked-fake.html) · [Xakep](https://xakep.ru/2026/12/21/cita-labs-hack/)
