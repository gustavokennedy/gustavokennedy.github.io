# Adminer corrige falha crítica de execução remota sem login, mas imagem oficial do Docker segue vulnerável

O Adminer, popular ferramenta web para administrar bancos de dados, recebeu a versão 6.3.4 para corrigir uma vulnerabilidade crítica (CVSS 9.8) que permite executar código no servidor sem precisar de senha. Segundo o The Hacker News, a imagem oficial do Docker ainda apontava para uma versão vulnerável no dia da divulgação, o que amplia o risco para quem sobe o Adminer em contêineres.

## O que aconteceu

A falha foi registrada como GHSA-ppcf-545x-q33p e, até a publicação das matérias, não tinha CVE atribuído. O problema afeta todas as versões do Adminer até a 6.3.3, e o advisory também reporta o ataque reproduzido nas linhas 5.x (5.4.2 e 5.0.6). A correção está na 6.3.4. A descoberta é creditada a um pesquisador identificado como "thecasual", e o advisory inclui uma prova de conceito funcional.

No momento da divulgação, não havia relatos públicos de ataques contra instalações reais. Mesmo assim, com um PoC público e uma ferramenta tão comum em servidores expostos, a janela até as primeiras varreduras tende a ser curta.

## Como a falha funciona

O ponto central é que o Adminer abre a conexão com o servidor de banco informado pelo visitante antes de conferir a senha. Por isso, uma senha forte não protege.

- O parâmetro `db` aceita um byte NUL (fim de string) no driver PostgreSQL via PDO.
- O PHP trunca a string de conexão nesse ponto e perde a aspa de fechamento, de modo que o nome de usuário passa a ser interpretado como opções de conexão.
- Uma dessas opções faz o OpenSSL carregar um arquivo como biblioteca, e o atacante envia esse arquivo na mesma requisição.
- O código roda com a conta do servidor web.

A versão 6.3.1 já havia adicionado uma checagem de NUL ao driver pgsql simples, mas não à variante PDO, que o invasor consegue escolher por parâmetro de requisição. A 6.3.4 move a checagem para o código PDO compartilhado.

Para a exploração funcionar, quatro condições precisam coincidir: driver pdo_pgsql presente no PHP (independe do banco que você usa), servidor com saída para um host controlado pelo atacante, diretório temporário que permita execução e OpenSSL 3.x com suporte a engines.

## O problema da imagem Docker

Pouco depois das 15h30 UTC do dia da publicação, a tag `latest` da imagem oficial ainda apontava para a 6.3.2, e as tags atuais foram publicadas na semana anterior à existência da correção. O Docker Hub registra mais de 100 milhões de downloads da imagem, número que mede pulls, não instâncias em execução.

## Impacto

O código executa como usuário do servidor web, não como root. Na imagem oficial, essa conta é dona do diretório web, então um invasor poderia alterar o próprio Adminer e capturar credenciais de banco digitadas por administradores, chegando a bancos na mesma rede. O advisory diz que não foi demonstrada fuga para o host do Docker.

Um pano de fundo preocupante: o Adminer já teve outras falhas pré-autenticação neste ano (um RCE no driver de SQL Server em julho e dois SSRF em setembro), e uma falha antiga de SSRF, a CVE-2021-21311, consta no catálogo KEV da CISA desde setembro de 2025.

## O que fazer

1. Atualize para a 6.3.4 ou superior e remova cópias antigas do arquivo mantidas com outros nomes.
2. Em Docker, confira a versão dentro do contêiner em execução e recrie o contêiner; apenas baixar a imagem não basta, e a `latest` pode ainda estar desatualizada.
3. Enquanto não atualizar, restrinja o acesso à tela de login na rede ou no servidor web. O plugin `login-ip` não bloqueou o ataque nos testes. Autenticação HTTP na frente e bloqueio de `%00` na query string são mitigações sugeridas, mas não testadas pelo pesquisador.
4. Procure nos logs de acesso requisições com `%00` no parâmetro `db` e `sslkey` no nome de usuário.
5. Se a tela de login esteve exposta, atualizar não desfaz adulterações anteriores: compare os arquivos com cópias confiáveis e troque as credenciais de banco usadas nessa instalação.

A regra geral vale também fora desse caso: ferramentas administrativas de banco nunca deveriam ficar expostas à internet sem VPN ou camada extra de autenticação.

Fonte: [The Hacker News](https://thehackernews.com/2026/12/adminer-fixes-critical-pre-auth-rce.html) · [GitHub Security Advisory GHSA-ppcf-545x-q33p](https://github.com/vrana/adminer/security/advisories/GHSA-ppcf-545x-q33p)
