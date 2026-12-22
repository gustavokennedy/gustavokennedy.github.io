---
tags: [Cripto, IA, Segurança]
---
# Ataque gerado por IA contra a criptografia de Bitcoin e Ethereum vira público, mas ainda é impraticável

Um pesquisador da Universidade de Tsinghua publicou um artigo, escrito em grande parte por IA, que afirma ter encontrado um algoritmo clássico (sem computador quântico) para quebrar a matemática que protege as chaves privadas de Bitcoin e Ethereum. Por enquanto, nenhuma carteira corre risco imediato: o método não é mais rápido que os ataques conhecidos e não foi verificado de ponta a ponta. Mesmo assim, o episódio chega em meio a alertas da Fundação Ethereum e acelera a discussão sobre criptografia pós-quântica.

## O que aconteceu

Segundo o The Hacker News, Kaiyi Zhang, pesquisador de pós-doutorado em Tsinghua, divulgou um preprint com um algoritmo para o problema do logaritmo discreto em curvas elípticas (ECDLP), base das assinaturas digitais de Bitcoin e Ethereum. Ele alega um tempo de execução subexponencial, o que cresceria muito mais devagar com o tamanho da chave do que os melhores ataques conhecidos.

O detalhe mais incomum: o artigo credita ao OpenAI Codex grande parte do desenho, da matemática, das provas formais e da redação. A declaração de proveniência diz que, nesta versão, "nenhuma parte do trabalho foi ao mesmo tempo verificada e compreendida por um humano". Zhang afirma que sua conta na OpenAI foi suspensa antes da publicação, sem motivo público.

## Por que ainda não é uma ameaça real

- A estimativa do próprio autor é de cerca de 2^151 operações para uma curva de 256 bits, enquanto o melhor ataque existente exige cerca de 2^128, que já é inviável na prática.
- Os números não vêm de medições em hardware, e nenhuma recuperação real de chave foi demonstrada.
- Uma prova em Lean (verificada por dois verificadores externos) cobre apenas a existência do algoritmo com uma constante não especificada. Para o limite mais forte não há prova formal completa, apenas verificações parciais.
- Um verificador independente checou três seções e achou 18 bugs, todos no código dele. Ele não testou as partes em que o limite alegado se apoia.
- Scott Aaronson classificou o resultado como um avanço importante, mas disse não ter conferido as provas.

## O contexto: alertas da Fundação Ethereum

O artigo chega depois de uma semana movimentada. Em 5 de dezembro, OpenAI e Anthropic disseram que pesquisadores seus encontraram, separadamente, fraquezas em parte da criptografia da internet, descritas como restritas e sem ameaça pública imediata. Em 6 de dezembro, a Fundação Ethereum afirmou que a curva BN254, usada por aplicativos de privacidade como Tornado Cash, RAILGUN e Privacy Pools, deve ser tratada como insegura até contra computadores comuns. A orientação é sacar com calma, com um endereço novo por depósito.

Outros veículos, como a Cointelegraph, noticiaram a saída de dezenas de milhões de dólares do Tornado Cash após o aviso. Justin Drake, pesquisador da Fundação, disse em um webinar que os usuários deveriam sacar em poucos dias, que um ataque "muito mais devastador" ainda não publicado teria sido encontrado por uma equipe interna e que instituições com mais de US$ 1 bilhão em chaves públicas expostas deveriam considerar mover os fundos. Essas afirmações vieram de um evento organizado por uma entidade independente e não foram confirmadas de forma independente. Também não se sabe se os achados das empresas de IA, o ataque não publicado e o artigo de Zhang compartilham alguma matemática.

## Como a migração pós-quântica avança

A Fundação disse estar em "modo de guerra" até que o Ethereum rode criptografia pós-quântica na rede principal. Uma primeira rede de testes conjunta foi lançada nesta semana e uma segunda está prevista para 18 de dezembro. O upgrade Hegotá é o favorito para o primeiro trimestre de 2027, com um Ethereum pós-quântico mirado para a primeira metade do ano; o plano ainda é um rascunho. O NIST declarou que mantém a confiança em seus padrões pós-quânticos.

Um ponto técnico importante: a chave pública de uma conta fica oculta até que uma assinatura a revele. Ao enviar uma transação, ela se torna exposta de forma permanente.

## O que fazer

- **Usuários de Tornado Cash e apps com BN254:** siga o aviso de 6 de dezembro, saque de forma deliberada, use endereço novo por depósito e nunca compartilhe sua nota secreta.
- **Quem apenas guarda cripto:** segundo a orientação oficial, a maioria não precisa agir agora, pois ainda não há caminho de migração disponível.
- **Cuidado com golpes:** nunca entregue chave privada ou frase-semente a quem ofereça tornar sua carteira "à prova de quânticos".
- **Custodiantes e empresas:** mapeie chaves de longa duração que controlam valores altos, priorize carteiras quentes de maior valor e planeje a migração para 2027.
- **Desenvolvedores:** acompanhe o NIST e comece a inventariar onde sua aplicação usa curvas elípticas, para ter agilidade na troca por algoritmos pós-quânticos.

Fonte: [The Hacker News](https://thehackernews.com/2026/12/ai-generated-attack-on-bitcoin-and.html) · [Cointelegraph](https://cointelegraph.com/news/tornado-cash-bleeds-44m-after-ethereums-cryptography-warning)
