# Keychron admite que downloads oficiais do Assist e do QMK Toolbox foram adulterados

![](https://xakep.ru/wp-content/uploads/2026/12/588764/Keychrone-850x491.jpg)

A fabricante de teclados Keychron confirmou que, no início de dezembro, links de download de dois utilitários oficiais, o Keychron Assist e o QMK Toolbox, foram trocados por arquivos adulterados. Quem baixou os programas pelo site ou pelo Launcher da empresa entre 5 e 9 de dezembro de 2026 pode ter instalado software malicioso. O caso voltou às manchetes em 25 de dezembro, em reportagem do portal russo Xakep.

## O que aconteceu

Segundo o Xakep, o problema foi confirmado pelo suporte da Keychron em uma conversa no Reddit. Em 6 de dezembro, um usuário relatou no X que a instalação do Keychron Assist 1.1.6 (o arquivo `KeychronAssist-1.1.6.exe`, para Windows) levou a comportamento suspeito. Segundo o relato, o Chrome bloqueou o download, o antivírus Bitdefender detectou atividade de rede maliciosa e um arquivo chamado `twake.exe` apareceu na máquina.

A janela de exposição informada pela empresa vai de 5 a 9 de dezembro (fuso UTC+8). A Keychron diz que os links legítimos já foram restaurados e que a causa raiz ainda estava sob investigação. Também publicou hashes SHA-256 de três arquivos maliciosos e das versões legítimas atuais para Windows e macOS.

## Pontos de incerteza

- **Gravidade:** a cobertura não é uniforme. O Notebookcheck observou que o aviso parecia ficar restrito a uma postagem no Reddit. Uma atualização citada pelo blog SmartScope, que menciona um comunicado da Keychron de 18 de dezembro, diz que a análise da empresa não confirmou trojans ou vírus, e que a investigação do arquivo trocado do QMK Toolbox seguia em andamento. Não consegui confirmar de forma independente o conteúdo exato do payload.
- **Ligação com a G.Skill:** o código observado lembra o usado em um ataque anterior ao site da fabricante de memórias G.Skill, e a imprensa suspeita de relação. Isso não está confirmado.
- **Alcance:** não se sabe quantos usuários baixaram os arquivos nem se o macOS foi afetado.

## Por que isso importa

É um ataque à cadeia de suprimentos de software em pequena escala: em vez de invadir o usuário, o invasor altera o que o fabricante distribui. Utilitários de periféricos são alvos atraentes porque são baixados do site oficial, em geral com privilégios elevados, e muita gente confia neles sem pensar. O Xakep não relata roubo de criptomoedas neste caso, mas malware que roda no PC de um usuário pode, em princípio, mirar carteiras e credenciais. Por isso vale tratar a máquina como possivelmente exposta se houve instalação na janela citada.

## O que fazer

1. Se você baixou o Keychron Assist ou o QMK Toolbox do site ou do Launcher entre 5 e 9 de dezembro, desinstale os dois programas e apague instaladores e arquivos residuais.
2. Rode uma verificação completa com antivírus atualizado e procure o arquivo `twake.exe`.
3. Compare o hash SHA-256 do instalador com os valores publicados pela Keychron antes de executá-lo.
4. Baixe novamente apenas de fontes oficiais restauradas (o Assist 1.1.7 e as versões atuais do QMK Toolbox).
5. Se a máquina guarda carteiras de cripto, senhas ou chaves de desenvolvedor, considere trocar credenciais e mover fundos para uma carteira criada em outro dispositivo. Prefira hardware wallet, e nunca digite a frase de recuperação no computador.
6. Como regra geral, verifique a assinatura digital e o hash de qualquer utilitário baixado, mesmo de sites oficiais.

Fonte: [Xakep](https://xakep.ru/2026/12/25/keychron-malware/) · [Notebookcheck](https://notebookcheck.net/popular-keyboard-brand-issues-malware-warning-over-hijacked-official-download-links.1484078.0.html)
