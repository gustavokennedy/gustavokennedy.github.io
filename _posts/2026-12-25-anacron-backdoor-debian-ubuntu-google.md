# Backdoor no anacron, pacote de agendamento do Debian e do Ubuntu, dá acesso root a quem conhece o segredo

Um pesquisador do Google encontrou um backdoor escondido no anacron, utilitário que roda tarefas agendadas em muitas distribuições Linux. O código malicioso estava em versões distribuídas pelo Debian e pelo Ubuntu e permite executar um comando como root, desde que o invasor já tenha acesso local à máquina. A falha recebeu o identificador CVE-2026-159651 e foi revertida em uma versão corrigida.

## O que aconteceu

Segundo o The Hacker News, o pesquisador de segurança do Google Charlie Schaezlein descobriu o problema durante uma auditoria de pacotes Debian e o relatou na lista de e-mails oss-security em 24 de dezembro de 2026. As versões afetadas do anacron vão da 2.3-46 à 2.3-53. A descrição do CVE cita também a versão 2.3-50ubuntu1, presente no Ubuntu 26.10, e a classifica com CVSS 7.0.

O código foi introduzido em um commit de 16 de dezembro de 2025, apresentado como correção de um bug relatado cerca de um mês antes. Na aparência, o commit apenas adicionava uma verificação de hash em arquivos do anacron.

## Como o backdoor funciona

De acordo com a análise publicada, o mecanismo é discreto:

- Um trecho de `readtab.c` verifica se existe um arquivo `/tmp/anacron-XXXXXXX` com exatamente 4 KB.
- Um hash SHA-256 fica escondido em uma mensagem de erro, codificado em Base64, e serve como "senha" do backdoor.
- Uma alteração em `main.c` esconde o job do backdoor da saída de logs.
- Na função `launch_job`, se o conteúdo do arquivo temporário bater com o hash, ele passa a ser tratado como um "comando de e-mail" e é executado com privilégios de root.

O conteúdo que gera esse hash provavelmente só é conhecido por quem criou o backdoor, o que torna improvável que terceiros o explorem sem conhecer o segredo. A carga final (payload) ainda é desconhecida. A suspeita é que seja um stager para executar código arbitrário como root. O hash esperado é d7f2db3b224f3a5fe4365534d3c64bbf893f5329beabd698d3c65fb93964d01d.

## Quem está por trás?

Ninguém sabe, e não há confirmação de que o backdoor tenha sido usado em ataques. O pesquisador Lukasz Olejnik, citado pela publicação, afirmou que a autoria e o uso real permanecem desconhecidos. O caso lembra o backdoor do XZ Utils, descoberto em março de 2024: mais uma vez, um componente confiável, entregue por canais oficiais, serviu de porta de entrada para um ataque à cadeia de suprimentos.

Importante: até a redação deste post, a informação vem de uma única fonte (The Hacker News); não encontrei confirmação independente em outro veículo. Vale conferir o aviso original na oss-security e os avisos de segurança do Debian e do Ubuntu.

## Impacto

O risco imediato é limitado, porque a exploração exige acesso local, mas o episódio é grave pelo que revela: um código malicioso ficou cerca de um ano em pacotes de distribuições populares, disfarçado de correção de segurança. Servidores e desktops que usam as versões citadas carregam esse código ativo por padrão. Em ambientes com vários usuários, contêineres compartilhados ou servidores já parcialmente comprometidos, um caminho oculto para root pode ser decisivo.

## O que fazer

- Verifique a versão instalada: `dpkg -l anacron` ou `apt policy anacron`.
- Atualize para a 2.3-53.1 ou superior, que reverte a alteração: `sudo apt update && sudo apt upgrade`.
- Se usou as versões afetadas em máquinas sensíveis, procure arquivos suspeitos de 4 KB em `/tmp` com o padrão `anacron-*` e revise logs e jobs agendados.
- Acompanhe os comunicados de Debian e Ubuntu e as análises sobre o histórico do commit, que devem esclarecer como o código entrou.

Fonte: [The Hacker News](https://thehackernews.com/2026/12/google-uncovers-linux-backdoor-hidden.html)
