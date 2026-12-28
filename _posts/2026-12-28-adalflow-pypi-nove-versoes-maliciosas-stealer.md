# Nove versões do AdalFlow no PyPI foram trojanizadas com stealer que sobrevive à desinstalação

Em 24 de dezembro de 2026, atacantes publicaram no PyPI nove versões maliciosas da biblioteca Python AdalFlow, usada para construir aplicações com modelos de linguagem. Basta executar `import adalflow` para disparar um ladrão de credenciais que também mira carteiras de criptomoedas. A campanha foi descoberta pela StepSecurity e noticiada pelo The Hacker News em 28 de dezembro.

## O que aconteceu

Ao longo de cerca de duas horas na noite de 24 de dezembro, foram publicadas as versões 1.1.5 a 1.1.13 do pacote `adalflow`. A última versão limpa é a 1.1.4. Pacotes relacionados também foram usados na campanha: `adalflow-runtime` (sete versões) e `adalflow-common` (uma versão).

Segundo o relato, as versões maliciosas não existem no repositório do projeto no GitHub: foram enviadas direto ao PyPI. Não está claro como os invasores obtiveram acesso de publicação. O PyPI colocou o pacote `adalflow` em quarentena, assim como `adalflow-runtime` e `adalflow-common`. O projeto abriu uma issue sobre o incidente (SylphAI-Inc/AdalFlow, nº 532).

## Como o ataque funciona

- O `import adalflow` baixa e executa um segundo estágio em Python.
- O código tenta primeiro dois servidores de comando e controle (C2). Se ambos estiverem fora do ar, ele lê o payload codificado da descrição do projeto no PyPI, via API JSON. Como só precisa alcançar o pypi.org, o plano B costuma funcionar até em ambientes de build restritos.
- O malware grava o arquivo `zzzz_adlrt.pth` em site-packages. O Python processa arquivos `.pth` ao iniciar, então o código continua rodando mesmo depois de o pacote ser desinstalado.
- No Linux, quando o Python roda como root, há persistência extra: um serviço systemd chamado `dbus-session-helper`, uma tarefa em `/etc/cron.d/` a cada dois minutos, uma linha `pam_exec.so` nos arquivos de sessão do PAM e datas de arquivos alteradas para esconder as mudanças.
- No Windows, ele baixa um executável para a pasta temporária e o executa.
- O malware ainda aceita comandos de shell dos atacantes e pode se atualizar.

## O que ele rouba

- Variáveis de ambiente com nomes como key, token, secret, aws_, openai, anthropic, github, pypi, npm_, docker e kube, além de variáveis de CI.
- Credenciais de nuvem, Git, SSH e registries: `~/.aws/credentials`, `~/.kube/config`, `~/.docker/config.json`, `~/.git-credentials`, chaves SSH, `~/.npmrc`, `~/.pypirc` e outros.
- Histórico de shell e arquivos de projeto como `.env`, `.pem`, `.key`, `.p12` e `.jks`.
- Senhas, cartões e cookies de navegadores como Chrome, Edge, Firefox e Brave, e tokens do Discord.
- Carteiras de cripto: Electrum, Exodus, Atomic, Ledger Live, Solana, armazenamento da extensão MetaMask, arquivos `wallet.dat` e arquivos com seed phrases.

## Impacto

Quem instalou uma dessas versões, direta ou indiretamente (dependências transitivas, imagens de contêiner, espelhos internos de pacotes, pipelines de CI), deve presumir que os segredos acessíveis àquele ambiente foram expostos. O alcance é amplo para um incidente que durou poucas horas: chaves de API de IA, credenciais de nuvem e tokens de publicação podem abrir caminho para novos ataques à cadeia de suprimentos. Desenvolvedores que mantêm carteiras de cripto na mesma máquina também estão em risco.

## O que fazer

1. Verifique se alguma máquina, contêiner ou pipeline instalou `adalflow` 1.1.5 a 1.1.13 (ou os pacotes `adalflow-runtime` e `adalflow-common`) a partir de 24 de dezembro.
2. Procure os artefatos: `zzzz_adlrt.pth` em site-packages, o serviço `dbus-session-helper`, `/etc/cron.d/dbus-session-helper`, o diretório `/usr/lib/adl/` e linhas suspeitas de `pam_exec.so` no PAM.
3. Verifique conexões de saída para os domínios de C2 relatados (um em `workers.dev` e outro em `ddns.net`, porta 27418).
4. Se houver suspeita, isole o host e trate o ambiente como comprometido. Desinstalar o pacote não basta: remova a persistência ou reconstrua a máquina.
5. Fixe o `adalflow` na versão 1.1.4 e limpe caches e imagens que possam conter as versões ruins.
6. A partir de uma máquina limpa, troque todas as credenciais alcançáveis: chaves de nuvem, tokens de GitHub, PyPI e npm, chaves SSH e chaves de API de IA. Se houver carteira de cripto no host, transfira os fundos para uma nova carteira, com nova seed.

Fonte: [The Hacker News](https://thehackernews.com/2026/12/nine-backdoored-adalflow-releases-on.html) · [StepSecurity](https://www.stepsecurity.io/blog/adalflow-pypi-supply-chain-attack)
