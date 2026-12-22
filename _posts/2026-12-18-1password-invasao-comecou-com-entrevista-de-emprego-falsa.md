---
tags: [Segurança]
---
# Invasão à 1Password começou com uma entrevista de emprego falsa

A 1Password divulgou os relatórios de causa raiz do incidente de novembro, e o caminho do ataque chama atenção. Segundo o The Hacker News, tudo começou com um recrutador falso no LinkedIn que enviou um desafio de código a um desenvolvedor da empresa. A partir desse desafio, o invasor roubou um token do GitHub, publicou código sem revisão num serviço de backend de produção e exportou registros de contas de clientes. A empresa afirma que os cofres criptografados e as chaves que os protegem não foram acessados.

## O que aconteceu

O incidente foi divulgado pela 1Password em 25 de novembro de 2026. Agora os relatórios técnicos explicam a sequência, de acordo com o resumo do The Hacker News:

- **Isca:** um falso recrutador ofereceu a um desenvolvedor uma vaga de backend em uma grande fintech europeia e enviou um exercício de programação.
- **14 de novembro:** o desenvolvedor executou o exercício em um computador pessoal. O código era malicioso.
- **Movimento lateral:** desse computador, o invasor aproveitou uma conexão SSH já existente para chegar a uma máquina Linux corporativa do desenvolvedor. Ela rodava só parte das ferramentas de segurança exigidas. Dali saiu um token do GitHub com acesso aos repositórios internos.
- **17 de novembro:** o token foi usado pela primeira vez, para listar e copiar repositórios privados.
- **19 de novembro:** o invasor marcou um commit sem revisão como release. O pipeline compilou e publicou o código. Foram cinco pushes e três deploys em 21 minutos, todos no mesmo serviço de backend.
- **Resposta:** a equipe fez o rollback às 14h11 UTC, 24 minutos depois de o código malicioso entrar no ar.

Revogar o token não encerrou a intrusão. O invasor havia alterado workflows em branches sem proteção, de modo que execuções de CI registraram segredos dos repositórios nos logs. Isso expôs três chaves privadas de GitHub Apps com permissão de escrita em código e releases. Ele ainda tentou 11 vezes, em dois minutos, reativar um desses Apps. Nenhuma release posterior chegou à produção, e o último rastro de atividade é de 26 de novembro.

## Que dados foram levados

Foram exportadas linhas de duas tabelas, `users` e `file_references`, apenas do ambiente de hospedagem dos Estados Unidos. Regiões como Canadá e Europa não foram afetadas, e nem todos os usuários foram incluídos.

- **Tabela de usuários:** nomes, e-mails, idioma, identificadores de conta e metadados como permissões e preferências. Também havia material de autenticação, como chaves públicas, parâmetros SRP e tokens usados em e-mails de verificação.
- **Referências de arquivos:** apenas identificadores de itens e cofres, sem nomes nem conteúdo.

A 1Password concluiu que os cofres criptografados não foram levados, com base nos logs de acesso, na atividade do invasor e no próprio código malicioso. A CrowdStrike valida a investigação e, até agora, não encontrou nada que a contradiga. A empresa também diz que não houve adulteração de aplicativos, extensões, CLI ou atualizações, e que chaves de assinatura de código não foram expostas. Quantos usuários foram afetados não foi informado.

Segundo o resumo, um verificador SRP sozinho não permite entrar numa conta nem ler um cofre, porque nem a senha nem a Secret Key ficam nos servidores.

## Quem estava por trás

O atacante não foi identificado. A empresa diz que a velocidade da operação, as mensagens de commit detalhadas e user agents ligados à ferramenta de IA OpenCode tornam plausível o uso de IA, mas isso não está provado. Falsos testes de código enviados por falsos recrutadores já apareceram em campanhas anteriores, mas a 1Password não atribuiu este ataque a nenhum grupo.

## As falhas no pipeline

O caso mostra um problema comum em empresas de software. Para fazer merge era preciso uma segunda pessoa, mas para publicar não. As regras de tags e releases eram configuradas repositório por repositório, com lacunas, e o pipeline presumia que toda tag de release apontava para código aprovado.

A 1Password diz que agora:

- só a automação de release aprovada pode criar tags;
- toda mudança exige aprovação de pull request;
- as credenciais de publicação são emitidas por job, ligadas a código revisado e a um único repositório;
- o acesso remoto de entrada a dispositivos corporativos é bloqueado tecnicamente, e máquinas Linux precisam rodar todo o conjunto de segurança.

## O que fazer

**Se você usa a 1Password:** segundo a empresa, não é preciso trocar nada. Desconfie de e-mails inesperados de convite ou recuperação e abra o aplicativo ou o site oficial diretamente.

**Se você é desenvolvedor:**

- Não rode desafios de código de recrutadores em máquinas que se conectam a sistemas da empresa. Use uma VM descartável ou um container.
- Separe o computador pessoal do corporativo e evite sessões SSH persistentes entre eles.

**Se você cuida de engenharia:**

- Verifique se todo caminho até a produção confirma que o commit exato foi revisado.
- Proteja todas as branches e tags, não só as principais.
- Evite que workflows de CI imprimam segredos, e restrinja a edição de workflows.
- Prefira credenciais de curta duração e com escopo mínimo.

Fonte: [The Hacker News](https://thehackernews.com/2026/12/1password-hack-began-with-fake-job.html) · [BleepingComputer](https://bleepingcomputer.com/news/security/1password-customer-data-stolen-after-employee-github-account-breach)
