---
description: "A Redis informou ter sofrido um ataque à sua infraestrutura de desenvolvimento e entrega de software."
---
# Redis sofre invasão na infraestrutura de build e tem chave de assinatura de pacotes roubada

![](https://xakep.ru/wp-content/uploads/2026/12/588410/Redis_Attack-850x491.jpg)

A Redis informou ter sofrido um ataque à sua infraestrutura de desenvolvimento e entrega de software. Segundo a matéria do portal Xakep, que cita o comunicado da empresa e análises da StepSecurity e da Aikido, os invasores roubaram credenciais, a chave privada usada para assinar pacotes do repositório APT e cerca de 8,4 MB de dados de backups de 26 bancos de dados de clientes.

## O que aconteceu

De acordo com a cronologia divulgada:

- **13 de dezembro:** o ataque começou com o acesso a um serviço usado para gerenciar resultados de testes de software. Com uma chave de acesso comprometida, os invasores chegaram a credenciais armazenadas.
- **14 de dezembro:** de posse de tokens do GitHub ligados a contas de engenheiros da empresa, eles usaram o GitHub Actions para executar código próprio nos sistemas de build e teste. Workflows maliciosos foram injetados em vários repositórios internos e em nove públicos, entre eles Redis Search, RedisJSON e Redis Time Series.
- **15 de dezembro:** a Redis desativou o GitHub Actions em 208 repositórios, isolou os sistemas afetados, restringiu a implantação automática de software e revogou os tokens comprometidos.

## Como o ataque funcionou

Os workflows maliciosos tinham como objetivo extrair segredos de CI/CD. Nos repositórios internos, eles imprimiam as credenciais nos logs e, em alguns casos, as gravavam em arquivos. Segundo a StepSecurity, duas contas de engenheiros foram comprometidas: uma foi usada para enviar 27 commits a nove repositórios em apenas 15 minutos; a outra deu acesso ao repositório do plugin Terraform do Redis Cloud. Nesse repositório não foram usados workflows maliciosos, mas a versão 2.21.0, publicada em 14 de dezembro, ainda estava em revisão.

Esse é um padrão conhecido de ataque à cadeia de suprimentos: em vez de invadir o produto, o atacante mira as contas de quem o constrói e o pipeline que o publica. Quem controla a automação de build pode, em tese, alterar o que é distribuído.

## O que foi roubado

- 8,4 MB de dados de backups de 26 bancos de dados de clientes. Segundo o relato, eram clientes que contrataram bases por serviços de terceiros em planos de entrada (starter).
- A chave privada de assinatura de pacotes do repositório APT da Redis.

A empresa afirma que os invasores acessaram o armazenamento que distribui o software, mas não alteraram nem apagaram arquivos. Também diz que as bibliotecas cliente oficiais não foram afetadas. Até o momento, a investigação não encontrou indício de pacotes ou imagens de contêiner adulterados.

## Resposta da empresa

A Redis trocou a chave de assinatura comprometida, passou a usar chaves separadas para APT e RPM e migrou para o AWS Key Management Service (KMS), de modo que as chaves privadas não fiquem mais armazenadas no GitHub Actions.

## Impacto

Como a chave de assinatura vazou, quem a possui poderia, em teoria, assinar pacotes falsos que parecem legítimos para o gerenciador de pacotes. Não há evidência de que isso tenha acontecido, mas a confiança na chave antiga precisa ser encerrada. Para equipes que usam Redis em produção, o risco prático é instalar ou atualizar a partir de repositórios sem trocar a chave.

## O que fazer

- Se você instala ou atualiza o Redis pelos repositórios oficiais APT ou RPM, siga as instruções da Redis para substituir a chave de assinatura.
- A Aikido recomenda pausar atualizações automáticas e usar versões lançadas antes de 14 de dezembro de 2026 enquanto a apuração não termina.
- Se você contratou Redis por um serviço de terceiros em plano starter, verifique se recebeu aviso e avalie rotacionar as credenciais armazenadas nesses bancos.
- Para os seus próprios projetos: restrinja as permissões do GitHub Actions, use tokens de curta duração, proteja contas de mantenedores com MFA resistente a phishing e evite guardar chaves de assinatura em segredos de CI, preferindo um KMS ou HSM.
- Se usa o provider Terraform do Redis Cloud, evite a versão 2.21.0 até a empresa concluir a revisão.

Observação: não foi possível acessar o comunicado original da Redis nem as análises da StepSecurity e da Aikido nesta apuração; os detalhes acima seguem a matéria do Xakep, que as cita.

Fonte: [Xakep](https://xakep.ru/2026/12/18/redis-hack/)
