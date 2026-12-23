# Versão maliciosa do PyMilvus no PyPI foi publicada pelo próprio pipeline de release do projeto

Uma versão adulterada do PyMilvus, o SDK oficial em Python do banco de dados vetorial Milvus (da Zilliz), ficou cerca de 30 minutos no PyPI em 22 de dezembro de 2026. A versão 3.0.6 trazia um ladrão de credenciais voltado a desenvolvedores de nuvem e de IA e foi publicada pela própria automação de release do projeto, o que torna o caso um exemplo claro de ataque à cadeia de suprimentos de software. Segundo o The Hacker News, um defeito no código do malware o fez falhar antes de enviar os dados, mas quem instalou a versão deve tratar o ambiente como exposto.

## O que aconteceu

Pesquisadores de várias empresas (Aikido, Endor Labs, JFrog, OX Security, SafeDep, Socket e StepSecurity) identificaram o pacote adulterado. O ponto de partida foi um único commit feito pela conta de automação do projeto no GitHub, a `sre-ci-robot`. Ele alterou o arquivo `pymilvus/__init__.py`, acrescentando mais de 160 linhas sob o rótulo de "atualização de inicialização do módulo".

Com isso, o atacante aproveitou o workflow de release que já existia e o mecanismo de Trusted Publishing do PyPI para publicar o pacote. Antes da 3.0.6 ir para o PyPI, o mesmo fluxo enviou a versão 3.1.0rc122 ao TestPyPI. A última versão segura é a 3.0.5.

## Como o ataque funcionou

O código malicioso roda automaticamente quando a aplicação executa `import pymilvus`: não é preciso chamar nenhuma função específica. O ladrão procura:

- credenciais de nuvem;
- tokens de controle de versão (como os do GitHub);
- variáveis de ambiente;
- material de autenticação de ferramentas de IA para desenvolvedores, entre elas Claude Code, Gemini CLI, OpenCode e OpenClaw.

Os dados deveriam ser enviados por HTTP sem criptografia ao endereço 131.162.125[.]176:8080. Segundo Kunal Singh, da SafeDep, o ladrão "tem um bug": ele quebra ao coletar os arquivos e nunca chega à parte do código que faz o envio. Ou seja, a versão publicada, em tese, não vazou dados. Isso não elimina o risco, porque uma versão corrigida do mesmo ataque poderia ter funcionado.

## Um caso relacionado

A SafeDep também relatou um ataque a pipelines de CI do projeto Open Interpreter. Uma conta com permissão de escrita, aparentemente a de KillianLucas (possivelmente comprometida), enviou workflows a três repositórios para despejar 22 segredos de CI, incluindo credenciais de release da Apple, do Azure e da AWS. Uma das execuções chegou ao ambiente de produção. Os workflows imprimiam os segredos em hexadecimal para driblar o mascaramento dos logs, e as branches e os logs foram apagados depois, de modo que não se sabe ao certo quais segredos vazaram.

A SafeDep notou que os nomes das branches descartáveis (a letra "i" seguida de um número) lembram um padrão associado ao agente de pentest com IA ARTEX, e que táticas parecidas apareceram em incidentes anteriores, como o do Redis. A própria empresa ressalva que as evidências não provam que haja um mesmo operador nem que um agente de IA tenha sido usado.

## Impacto

O artigo não menciona alvos ligados a criptomoedas. Mesmo assim, o risco para quem trabalha com cripto é concreto: chaves de API de exchanges, frases de recuperação e credenciais de nuvem costumam ficar em variáveis de ambiente e em máquinas de desenvolvimento, exatamente o que esse tipo de malware coleta. O ataque também mostra que um pacote legítimo, publicado pelo canal oficial e com Trusted Publishing, pode estar comprometido.

## O que fazer

- Verifique manifestos de dependências (`requirements.txt`, `poetry.lock`, imagens Docker) e os pacotes instalados em busca da versão 3.0.6.
- Fixe o PyMilvus na versão 3.0.5 e reconstrua os ambientes afetados com o cache de pacotes limpo.
- Se a 3.0.6 foi importada em algum lugar, revogue e troque credenciais de nuvem, tokens do GitHub, chaves de API e segredos de CI que estavam acessíveis.
- Procure em logs de rede conexões ao IP 131.162.125[.]176 e atividade suspeita nas contas.
- Em seus próprios projetos, restrinja quem pode alterar workflows de release, exija revisão em commits de contas de automação e use ambientes protegidos para publicação.

Não consegui confirmar o incidente em uma segunda fonte independente durante esta apuração; as informações acima vêm do The Hacker News, que cita os relatórios dos pesquisadores.

Fonte: [The Hacker News](https://thehackernews.com/2026/12/hackers-abuse-pymilvus-release-pipeline.html)
