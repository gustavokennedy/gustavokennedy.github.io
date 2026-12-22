# Kaspersky: exploits Coruna e DarkSword miram carteiras cripto em iPhones desatualizados

![](https://xakep.ru/wp-content/uploads/2026/12/588572/An-iPhone-s-silent-data-leak-850x491.png)

Pesquisadores da Kaspersky (equipe GReAT) anunciaram em 21 de dezembro a descoberta de uma campanha que usa os kits de exploits para iOS Coruna e DarkSword para roubar criptomoedas de donos de iPhone. Os kits, antes associados a espionagem, agora aparecem em ataques com motivação financeira, e o alvo são aparelhos que não receberam as atualizações mais recentes do sistema.

## O que aconteceu

Segundo a cobertura do portal russo Xakep, que resume o relatório da Kaspersky, a campanha mira usuários de carteiras como Coinbase, MetaMask, imToken, TokenPocket, TronLink e Trust Wallet. Rastros da atividade foram encontrados no Instagram, mas a origem inicial do tráfego é desconhecida: pode envolver anúncios ou links.

Os dois kits têm históricos diferentes:

- **Coruna:** a Kaspersky vê raízes na Operação Triangulation, revelada em junho de 2023. O Google associa o kit a ataques contra iOS 13.0 até 17.2.1, usado por diversos grupos em 2025.
- **DarkSword:** foi criado originalmente para iOS 18.4 a 18.7, e o Google já rastreou seu uso em países como Arábia Saudita, Turquia, Malásia e Ucrânia.

## Como o ataque funciona

O ponto mais preocupante é que não exige ação da vítima além de abrir conteúdo web malicioso: não é preciso instalar nada nem aprovar uma transação. Diferente do phishing cripto clássico, que engana o usuário para entregar a frase-semente, aqui o ataque explora vulnerabilidades do próprio sistema. Enquanto o aparelho não é reiniciado, o malware consegue capturar fotos, áudio, capturas de tela, conteúdo da área de transferência e senhas. Um iPhone com carteiras e frases de recuperação guardadas em fotos ou notas é um alvo valioso.

Yaroslav Kikel, da Kaspersky, atribui a disseminação crescente dessas ferramentas em parte a agentes de programação com IA: spyware vazado dá a criminosos pouco qualificados capacidades que eles não construiriam sozinhos. A tendência não é isolada. O Xakep cita a campanha MoldyRoost, de novembro, com mais de 480 domínios maliciosos em ao menos 47 países (segundo a Confiant), e infecções ligadas a anúncios temáticos da Copa do Mundo no Instagram, descritas em outubro por iVerify e Report URI. Já comentamos como esses kits viraram commodity em o post anterior sobre o golpe GhostBroker/DarkSwordBroker; a novidade agora é o anúncio da Kaspersky ligando-os diretamente ao roubo de carteiras.

## Impacto

Quem usa iPhone com iOS desatualizado e carteira cripto no aparelho está exposto, inclusive no Brasil, onde o iPhone é popular entre investidores e anúncios em redes sociais são um vetor comum de golpes. A Kaspersky também ligou a atividade ao sequestro de contas de Instagram e Telegram. Segundo o Xakep, a Apple liberou correções para modelos antigos em março (iOS 15.8.7 e iOS 16.7.15).

Em paralelo, a Apple publicou nesta semana novas atualizações, que o The Hacker News detalha, corrigindo uma falha de dia zero no componente MobileBackup possivelmente explorada em ataques direcionados. É outro motivo para atualizar sem demora. Não há, nas fontes consultadas, confirmação de ligação entre essa falha e a campanha da Kaspersky.

## O que fazer

- **Atualize o iOS agora** para a versão mais recente disponível ao seu aparelho. Se o modelo não recebe mais atualizações, evite manter carteiras com valores relevantes nele.
- **Reinicie o aparelho** se suspeitar de infecção, mas lembre: apenas reiniciar não impede nova infecção; instale as correções em seguida.
- **Nunca guarde frase-semente** em fotos, notas ou capturas de tela. Prefira carteira de hardware para valores altos.
- **Desconfie de anúncios** e links de Instagram ou Telegram que levam a sites de trading ou de "oportunidades".
- Considere o **Modo de Isolamento (Lockdown Mode)** da Apple se for um alvo de maior risco.

Fonte: [Xakep](https://xakep.ru/2026/12/22/kaspersky-ios-attacks/) · [The Hacker News](https://thehackernews.com/2026/12/apple-patches-iphone-zero-day.html)
