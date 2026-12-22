# Ponte de Dogecoin perde cerca de US$ 5 milhões após atacante criar septilhões de DOGE falsos

Um atacante conseguiu emitir cerca de 1 septilhão de tokens "DOGE" sem lastro em cada uma das redes Ethereum e BNB Chain por meio da ponte doge.gay, vendeu parte deles nos pools de liquidez e ainda resgatou dogecoins reais das reservas. O prejuízo reportado é de aproximadamente US$ 5 milhões (US$ 4,9 milhões, segundo a maior parte dos veículos). A blockchain nativa do Dogecoin não foi afetada.

## O que aconteceu

Segundo o Xakep, que cita o CoinDesk, o ataque ocorreu no domingo, 20 de dezembro de 2026. Pontes (bridges) funcionam travando a moeda original em uma rede e emitindo uma versão "embrulhada" (wrapped) em outra. A emissão deveria depender da autorização de um endereço assinante específico. Nesse caso, todos os pedidos de emissão feitos pelo atacante foram aceitos.

A linha do tempo reportada:

- **14h49 (UTC):** teste — 100 milhões de tokens emitidos na BNB Chain e devolvidos à ponte em cinco partes, em cerca de um minuto.
- **14h50 (UTC):** emissão de cerca de 1 septilhão de tokens na Ethereum e, seis segundos depois, outro septilhão na BNB Chain.
- **Cerca de três minutos de vendas:** 100 bilhões de tokens falsos na Ethereum renderam 1.353 ETH (~US$ 2,1 milhões); 1 trilhão na BNB Chain rendeu 1.847 BNB (~US$ 835 mil). A pouca liquidez limitou o ganho.
- O atacante também teria resgatado cerca de 40 milhões de DOGE reais das reservas da ponte, o que ajuda a explicar a diferença entre as vendas (~US$ 2,9 milhões) e o total de ~US$ 4,9 milhões divulgado.

Depois disso, 11 bilhões de tokens falsos foram devolvidos, mas nenhum dogecoin real. As duas carteiras de reserva ainda guardavam cerca de 8,8 milhões de DOGE (~US$ 437 mil).

## Como a falha provavelmente funcionou

Não está claro como o atacante passou pela verificação de autorização. As hipóteses plausíveis são o vazamento ou roubo da chave do assinante de emissão ou uma falha lógica no contrato que permitiu burlar a checagem. Até onde as fontes consultadas mostram, o projeto não se pronunciou oficialmente nem explicou a causa. Esses detalhes podem mudar conforme houver análises técnicas.

Vale notar: o token afetado compartilha o ticker DOGE, mas **não é** o Dogecoin nativo. A empresa de segurança Blockaid afirmou que a oferta nativa da moeda não foi alterada.

## Um padrão que se repete

O Xakep lembra que é a terceira ponte em cerca de um mês em que um invasor obteve permissão de emissão. Em 22 de novembro, a ponte do Fusionist (token ACE, com apoio da Binance) perdeu cerca de US$ 2 milhões em ACE sem lastro, e traders chegaram a retirar cerca de US$ 3,7 milhões em ACE reais. O ponto fraco comum está na permissão de "mint": quem controla essa chave controla a oferta do token embrulhado.

## Impacto

- Quem forneceu liquidez em pools com o token falso ou tinha DOGE reais depositados na ponte é o principal prejudicado.
- Os valores variam entre as fontes (a Blockaid, por exemplo, cita ~US$ 2,08 milhões só pela venda na Ethereum), então os números ainda podem ser revisados.
- Segundo o Xakep, havia 4.974 endereços com o token da ponte na Ethereum, segundo o Etherscan.

## O que fazer

- **Evite pontes pouco auditadas ou sem operador identificável**, principalmente para valores relevantes. Prefira soluções com auditorias públicas, multiassinatura e limites de emissão.
- **Confira o contrato do token**: um ticker igual ao da moeda original não garante que seja o ativo legítimo.
- **Não compre "DOGE" por ponte ou pool após um incidente**: o preço pode estar distorcido e o token, sem lastro.
- **Se você usa ou desenvolve pontes**, separe chaves de emissão, use multiassinatura/HSM, imponha limites de volume por período e alertas de emissão anormal (aqui, septilhões de tokens em segundos).
- Acompanhe os comunicados do projeto e de empresas de monitoramento on-chain antes de interagir novamente.

Fonte: [Xakep](https://xakep.ru/2026/12/22/dogecoin-bridge-hack/) · [CoinAlert News](https://coinalertnews.com/news/2026/12/20/fake-doge-bridge-exploit-millions) · [PrimeXBT News](https://primexbt.com/news/attacker-mints-fake-doge-on-doge-gay-bridge-and-takes-about-4-9-million/)
