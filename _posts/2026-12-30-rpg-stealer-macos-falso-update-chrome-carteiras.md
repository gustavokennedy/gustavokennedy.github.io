# Novo RPG Stealer para macOS finge ser atualização do Chrome e mira carteiras de cripto

Pesquisadores da Jamf Threat Labs descreveram um novo malware para macOS, chamado "RPG Stealer", que se disfarça de atualização do Google Chrome para roubar senhas, sessões de navegador, carteiras de criptomoedas e até credenciais de ferramentas de programação com IA. Além de roubar dados, o programa dá ao operador acesso remoto completo ao Mac infectado.

## O que aconteceu

Segundo o The Hacker News, que resumiu a pesquisa da Jamf, a infecção começa com uma isca do tipo ClickFix: a vítima é convencida a copiar e colar um comando `curl` no Terminal. O comando baixa um instalador de um servidor que também hospeda a API de controle e o painel do operador (IP 196.251.107[.]17, porta 8443). A autoria é desconhecida; o painel, porém, tem interface em russo.

O instalador era assinado com um certificado válido de desenvolvedor da Apple, em nome de "DRASA STUDIO LTD". O certificado passou a valer em 7 de dezembro de 2026, 11 dias antes de o arquivo aparecer no VirusTotal. Após a divulgação responsável, a Apple revogou a assinatura.

## Como o ataque funciona

- **Instalação:** o instalador já carrega o payload criptografado e extrai dois aplicativos: `Chrome.Updater.app` (o agente) e `System Services.app` (um vigia que reinicia o agente se ele for encerrado).
- **Persistência:** um LaunchAgent com o nome `com.apple.systemservices.launcher`, escolhido para parecer um serviço da Apple.
- **Acesso total ao disco:** como o macOS não permite que um app conceda essa permissão a si mesmo, o malware exibe uma janela "Google Chrome needs a security update" para induzir o usuário a liberá-la.
- **Pedidos falsos:** o malware também exibe telas pedindo a senha de login do Mac e as frases de recuperação de carteiras Ledger e Trezor.
- **Sessões escondidas (HVNC):** o operador pode clonar o perfil do Chrome ou do Firefox, injetar os cookies roubados e controlar o navegador sem que nada apareça na tela da vítima. Isso permite entrar em contas sem precisar da senha.

Outros recursos do painel incluem shell interativo, navegação e download de arquivos (até 256 MB), proxy SOCKS5, registro de teclas e atualização ou remoção do agente.

## O que ele rouba

- Cookies e senhas de navegadores baseados em Chromium, do Firefox e dados do Safari, além do Keychain do macOS.
- Carteiras em extensões (MetaMask, Phantom, Coinbase Wallet) e desktop (Exodus, Ledger Live, Trezor Suite, Electrum).
- Gerenciadores de senhas: 1Password, Bitwarden e KeePassXC.
- Mensageiros: Telegram, Signal, WhatsApp, Discord, Slack e iMessage.
- Segredos de desenvolvimento e nuvem: `~/.ssh`, `~/.aws`, configurações de Azure, Google Cloud, Docker e Kubernetes, arquivos `.env` e histórico do shell.
- Credenciais de ferramentas de IA para código, como Claude Code, Codex, Gemini, Cursor e GitHub Copilot.
- Apple Notes, códigos de backup de 2FA e arquivos de Desktop, Documentos e Downloads.

## Impacto

Quem lida com cripto e desenvolve software é o alvo ideal: uma única infecção pode entregar carteiras, chaves de nuvem, tokens de repositórios e sessões já autenticadas. A comunicação com o servidor usa um certificado fixo, o que dificulta a inspeção do tráfego. A reportagem também menciona, no mesmo texto, o AmcaStealer, um ladrão para Windows distribuído via loader em JavaScript, que envia dados a um webhook do Discord.

## O que fazer

1. Nunca cole no Terminal comandos copiados de páginas da web ou de pop-ups, mesmo que digam que é uma "correção" ou "atualização".
2. Atualize o Chrome apenas pelo menu do próprio navegador.
3. Desconfie de qualquer janela que peça a senha do Mac ou a frase de recuperação de uma carteira. Frases de recuperação nunca devem ser digitadas fora do dispositivo de hardware ou do app oficial.
4. Procure entradas desconhecidas em `~/Library/LaunchAgents` e `/Library/LaunchAgents` e verifique os indicadores acima.
5. Se suspeitar de infecção, use outro dispositivo limpo para trocar senhas, revogar sessões, girar chaves SSH, de nuvem e tokens de ferramentas de IA, e transferir fundos para novas carteiras com novas frases de recuperação.

Observação: a Jamf não atribui o malware a um grupo conhecido, e a informação aqui vem do relato do The Hacker News; não encontrei, até a publicação, segunda cobertura independente.

Fonte: [The Hacker News](https://thehackernews.com/2026/12/new-macos-rpg-stealer-poses-as-chrome.html)
