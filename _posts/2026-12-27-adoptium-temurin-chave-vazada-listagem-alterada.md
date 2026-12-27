# Chave vazada da Adoptium assina listagem alterada do Temurin 17 e derruba a API de downloads

Uma chave de assinatura da Eclipse Adoptium, vazada em logs públicos de CI, foi usada para assinar uma listagem adulterada do Temurin 17 no marketplace do projeto. O link de download do build para Linux x64 apontou por cerca de quatro minutos para um servidor externo. A Adoptium confirmou o incidente, trocou os segredos afetados e tirou a API de downloads do ar enquanto verifica seus sistemas de build. Segundo as matérias, nenhum arquivo de release do Temurin foi alterado. O Temurin é uma das distribuições OpenJDK mais usadas do mundo, então vale conferir se você baixou o Java por esse caminho.

## O que aconteceu

De acordo com o The Hacker News, que se baseia em análises da SafeDep e da StepSecurity, a atividade ocorreu em 24 de dezembro de 2026 (UTC). Workflows executados sob duas contas de bot, `eclipse-temurin-bot` e `adoptium-bot`, converteram segredos de CI em listas de números decimais e os imprimiram em logs públicos do GitHub Actions. O mascaramento automático de segredos da plataforma não reconhece esse formato, e o vazamento passou despercebido.

Entre os segredos expostos estão:

- a chave de assinatura do marketplace;
- credenciais de Artifactory, Docker Hub e Jenkins;
- tokens de Slack e Codecov;
- três tokens de contas de bot.

Pouco depois, às 15h26 UTC, a conta `adoptium-bot` abriu e aprovou sozinha o PR nº 336 no repositório `marketplace-data`. A alteração trocou o link do Temurin JDK 17.0.21.1+2 (Linux x64) da release oficial no GitHub por um endereço HTTP em um domínio `dnslog.cn`, e substituiu os dois arquivos de assinatura. Como a chave vazada era a verdadeira, a listagem forjada passou na verificação. A mesma conta reverteu a mudança às 15h31. A Adoptium confirmou o caso no X às 19h10.

## Por que o estrago parece limitado, por enquanto

- O nome do arquivo e o hash SHA-256 da listagem foram mantidos. Quem comparou o arquivo baixado com o checksum oficial teria rejeitado o pacote trocado.
- A chave do marketplace assina listagens, não releases. As releases do Temurin têm uma assinatura GPG separada, e os pesquisadores não viram alterações em arquivos de release depois de 8 de dezembro nos builds que checaram.
- Não está provado que o marketplace chegou a servir o link adulterado.

Há pontos em aberto. Não se sabe como as contas de bot foram tomadas. Houve também pushes diretos em `ci-jenkins-pipelines`, que tentavam ler credenciais do Jenkins, e um commit rotulado como "authorized pentest", sem nenhuma autorização confirmada. Além disso, uma identidade do Azure com permissão ampla imprimiu tokens de acesso nos logs. As tentativas de ler cofres de chaves e de mexer no cluster Kubernetes foram negadas.

## Impacto

O Temurin aparece em cerca de 35% dos serviços Java de produção na amostra de junho da Datadog, citada pelo The Hacker News. Com a API fora do ar, pipelines de CI sofrem de imediato. O projeto Trino, por exemplo, desativou um job de CI que dependia do Temurin porque a API respondeu 403. Quem usa a action `setup-java` do GitHub também é afetado, já que ela resolve o Temurin por essa API. O incidente lembra outros ataques recentes a contas de bot e a logs públicos do GitHub Actions, como o relatado no caso do Redis, que já cobrimos aqui: o elo fraco costuma ser a automação, não o código.

## O que fazer

- **Verifique downloads.** Confira todo arquivo do Temurin 17 obtido pelo marketplace ou pela API contra o SHA-256 e a assinatura GPG da release oficial no GitHub.
- **Procure indicadores.** Busque em logs de DNS, proxy e CI pelo domínio `93ymtz.dnslog[.]cn` e bloqueie `*.dnslog.cn` em runners e máquinas de desenvolvedores.
- **Pause o apt.** Segure instalações e atualizações a partir de `packages.adoptium.net` até a revisão terminar. Segundo a matéria, os pacotes Debian de lá não são assinados individualmente.
- **Mantenha a checagem de assinatura.** Em RPM, deixe `gpgcheck=1`; em SUSE, use `pkg_gpgcheck=1`.
- **GitHub Actions.** Na `setup-java` v6, ative `verify-signature: true` e use `force-download: true` quando a API voltar, pois um JDK em cache é usado sem nova checagem.
- **Contêineres.** Fixe imagens legadas do `adoptopenjdk` por digest anterior ao incidente. A imagem oficial `eclipse-temurin` é construída pelo Docker e ficou fora do alcance do login vazado.
- **Revise seus próprios workflows.** Evite imprimir segredos em logs, mesmo transformados, e não confie só no mascaramento automático.

## Ressalva

Os relatos divergem em alguns detalhes, e a própria Adoptium ainda não deu prazo para o retorno da API nem um parecer final. Acompanhe os comunicados oficiais do projeto antes de tirar conclusões.

Fonte: [The Hacker News](https://thehackernews.com/2026/12/leaked-adoptium-key-used-to-sign.html) · [StepSecurity](https://www.stepsecurity.io/blog/adoptium-ci-compromise-bot-accounts-release-secrets-azure-temurin)
