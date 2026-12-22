---
tags: [Segurança, Desenvolvimento]
---
# Falha crítica no JSON.parse do Node.js 26 permite derrubar servidores e, em certos cenários, executar código

Uma vulnerabilidade de corrupção de memória no `JSON.parse()` afeta todas as versões do Node.js 26 anteriores à 26.15.1. Catalogada como CVE-2026-143945 e com nota CVSS 9.8, ela pode ser disparada por um atacante remoto, sem autenticação, bastando enviar um JSON malformado e muito aninhado a uma aplicação. Não há indício público de exploração, mas quem roda o Node.js 26 deve atualizar e reiniciar os processos.

## O que aconteceu

O problema não está em um pacote do npm nem no código das aplicações: ele vive no V8, o motor JavaScript embutido no Node.js. Segundo o aviso do projeto e a cobertura do The Hacker News, o parser, ao rejeitar certos documentos JSON profundamente aninhados, sai por caminhos de erro sem limpar corretamente seu estado interno. O resultado é um uso de memória após a liberação (use-after-free).

O detalhe mais traiçoeiro: o `JSON.parse()` lança normalmente o `SyntaxError` esperado, mas o processo continua rodando com a memória corrompida. Capturar o erro com `try/catch` não desfaz o dano, e o parser de corpo JSON padrão dos frameworks não bloqueia esse tipo de entrada.

## Quem é afetado

- **Node.js 26 (LTS):** todas as versões anteriores à 26.15.1, incluindo a 26.15.0.
- **Node.js 27 (alpha):** builds até a 27.0.0-alpha.0.3.0; a correção está na 27.0.0-alpha.0.4.0.
- **Node.js 22 e 24:** não são afetados.

## Qual o risco real

Qualquer aplicação exposta que receba JSON de fora pode ser derrubada (negação de serviço) sem login. A execução de código é mais restrita: um exploit enviado de forma privada ao projeto e reproduzido pela equipe de segurança do Node.js rodou código no servidor, mas exigiu condições específicas, como um endpoint que devolve os dados recebidos, o binário oficial 26.15.0 e acesso direto à aplicação, sem proxy reverso. Nos testes da equipe, um nginx na frente bloqueou o ataque. Mesmo assim, não dá para contar com isso como defesa: o travamento do processo continua possível.

O aviso credita a descoberta ao pesquisador Tyler Nighswander, em trabalho conjunto com o Claude e a Anthropic Research, sem detalhar o que coube a cada parte. Segundo o The Hacker News, é o segundo problema do trimestre em código embutido no Node.js com potencial de execução remota; o anterior foi uma falha no decodificador Brotli, corrigida em outubro.

## Linha do tempo (e uma inconsistência)

A equipe do V8 corrigiu o bug no código-fonte em 1º de outubro, e a 26.15.1 traz o backport. Um relato público (issue 67287 no GitHub) já descrevia o travamento em 6 de novembro, mas foi encerrado quando saíram as versões corrigidas. As fontes divergem sobre a data da versão 26.15.1: o aviso fala em 12 de dezembro, enquanto as notas de release apontam para um dia antes da publicação do aviso, em 17 de dezembro. Vale conferir o aviso oficial.

## O que fazer

1. Descubra onde o Node.js 26 roda: `node --version` nos servidores e nas imagens de contêiner.
2. Atualize para a 26.15.1 ou superior (27.0.0-alpha.0.4.0 na linha alpha).
3. **Reinicie todos os processos**, inclusive contêineres baseados em imagens base antigas. Atualizar sem reiniciar não corrige nada em execução.
4. Reconstrua imagens Docker com a base atualizada.
5. Se não puder atualizar de imediato, não há contorno oficial. Uma sugestão não aprovada pelo projeto é limitar a profundidade de aninhamento antes de chamar `JSON.parse()`, mas isso só cobre o gatilho já conhecido.
6. Mantenha proxies reversos e limites de tamanho de requisição como camada extra, sabendo que não substituem a atualização.

Para quem está no Node.js 22 ou 24, nada muda por ora, mas o episódio reforça a importância de acompanhar os avisos do projeto, já que falhas em componentes embutidos como o V8 não aparecem em ferramentas como `npm audit`.

Fonte: [The Hacker News](https://thehackernews.com/2026/12/critical-nodejs-26-jsonparse-flaw-could.html) · [Node.js (aviso oficial)](https://nodejs.org/en/blog/vulnerability/december-2026-json-parse-vulnerability)
