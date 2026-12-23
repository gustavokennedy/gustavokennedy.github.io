# Invasão da Ivanti: atacantes criaram os próprios segredos em tenants da Microsoft e trocar a senha roubada não basta

Criminosos que obtiveram credenciais do serviço de help desk em nuvem da Ivanti usaram esse acesso para entrar em ambientes Microsoft de clientes. Lá dentro, cadastraram segredos e certificados novos em outros aplicativos. Com isso, mesmo quem trocou as credenciais roubadas pode continuar exposto. Segundo o The Hacker News, a Microsoft publicou em 22 de dezembro de 2026 um relatório sobre o caso e rastreia o grupo como Storm-3429.

## O que aconteceu

A Ivanti informou que encontrou acesso indevido a um banco de dados que guardava credenciais de integração fornecidas por clientes. Na segunda-feira, a empresa tirou do ar seus ambientes de nuvem de ITSM e de gestão de ativos de TI. Até a manhã de 23 de dezembro (05h00 UTC), eles continuavam suspensos. Um ambiente separado, voltado ao FedRAMP, seguiu no ar e, segundo a empresa, sem impacto observado.

Centenas de clientes relataram tentativas de uso das credenciais roubadas. A Ivanti diz que elas foram usadas em um número limitado de ambientes, mas não informou quantos. A empresa afirma ainda que não acredita ter havido exploração de uma falha zero-day e que a investigação continua.

## Como o ataque funcionou

De acordo com a Microsoft e com análises da Nomios e da Obsidian Security, resumidas pelo The Hacker News, o roteiro foi este:

1. Com as credenciais roubadas da Ivanti, os invasores obtiveram tokens de aplicativo nos tenants dos clientes.
2. Usando esses tokens, adicionaram novos segredos de cliente e certificados a outros aplicativos e service principals do mesmo tenant. Isso aconteceu entre 18 e 21 de dezembro; a primeira atividade registrada pela Ivanti é de 17 de dezembro.
3. Entraram com essas credenciais novas, que funcionam de forma independente das originais.
4. Pesquisaram caixas de e-mail via Microsoft Graph por termos como "password", "secret", "VPN" e "API key" e leram o corpo de mensagens selecionadas.

Parte dos segredos foi configurada para expirar só em dezembro de 2028, e os certificados valem até janeiro de 2027. Em alguns ambientes em que os aplicativos tinham acesso ao Azure, o grupo obteve chaves de contas de armazenamento e credenciais de administrador de clusters AKS; o relatório não diz que elas tenham sido usadas.

A Microsoft avalia que a atividade foi automatizada por um framework ofensivo "agêntico", sem citar a ferramenta. A Ivanti, por sua vez, mencionou o ARTEX, uma ferramenta de ataque com IA, entre as envolvidas. A Obsidian registrou 4 logins bem-sucedidos em 3 organizações em cerca de um minuto; quando as tentativas voltaram, cerca de 17 horas depois, as três já tinham desativado o aplicativo e tudo falhou.

## Impacto

Há dois pontos de atenção. O primeiro é que o roubo de uma credencial de integração vira persistência: como o segredo de aplicativo autentica o próprio app, não há login de usuário nem desafio de MFA no caminho. O segundo é que e-mails com senhas e chaves viram um segundo vazamento: girar as credenciais do aplicativo não protege segredos que já foram lidos em caixas de correio.

O caso é de ITSM, mas serve de alerta a qualquer equipe, inclusive as que guardam chaves de exchanges, carteiras ou APIs de cripto em e-mail ou em integrações de terceiros. Um segredo lido por um invasor deve ser tratado como comprometido.

## O que fazer

- **Preserve os logs agora.** Guarde os logs de login e auditoria do Entra ID, os registros de atividade do Microsoft Graph e a auditoria de caixas de e-mail desde 17 de dezembro. Segundo a reportagem, o nível gratuito do Entra retém 7 dias e os pagos, 30.
- **Audite aplicativos e service principals.** Procure segredos, certificados, proprietários ou permissões adicionados desde 17 de dezembro e logins com credenciais que você não criou.
- **Gire as credenciais de integração** entregues à Ivanti em cada sistema conectado, começando por e-mail e identidade, e depois remova as antigas. O aviso da Ivanti lista cerca de 30 categorias de credenciais.
- **Gire os segredos que estavam em caixas de e-mail** pesquisadas, como senhas, chaves de API e dados de VPN.
- **Não confie só na troca da credencial original**: confirme que não restou nenhum segredo criado pelo invasor.

A investigação segue em andamento e novos detalhes, como o número exato de clientes afetados, podem surgir. Outros veículos, como o Crypto Briefing e o WindowsForum, também relataram a suspensão do serviço e a orientação de girar credenciais, embora com menos detalhes técnicos.

Fonte: [The Hacker News](https://thehackernews.com/2026/12/hackers-behind-ivanti-breach-signed-in.html) · [The Hacker News (suspensão do ITSM)](https://thehackernews.com/2026/12/ivanti-takes-cloud-itsm-offline-after.html) · [Crypto Briefing](https://cryptobriefing.com/ivanti-suspends-cloud-itsm-credential-theft/)
