---
tags: [Segurança, Cripto]
---
# GhostBroker e DarkSwordBroker: golpe de investimento falso espalha malware para Android e iPhone contra carteiras cripto

Pesquisadores da ESET descobriram duas famílias de malware móvel até então desconhecidas, o GhostBroker (Android) e o DarkSwordBroker (iOS), distribuídas por uma plataforma de investimentos fraudulenta chamada AuroraEx. A campanha é avaliada como um golpe do tipo "pig butchering" (romance baiting), em que a vítima é atraída a investir e depois não consegue sacar o dinheiro. No iPhone, o alvo são dados de mais de 150 aplicativos de carteira de criptomoedas.

## O que aconteceu

Segundo a ESET, o domínio da AuroraEx foi registrado em abril de 2025 e a plataforma já operava em maio do mesmo ano. No fim de outubro de 2026, os operadores desativaram a versão web, alegando "segurança dos fundos da plataforma", e passaram a empurrar os usuários para um aplicativo, lançado em 29 de outubro. É nesse app que o malware entra em cena.

O cadastro exige um código promocional, o que sugere um modelo de acesso por convite. Depois de instalar o app, a vítima é orientada a falar com o suporte e fornecer informações para "recuperar" os dados da conta. A ESET diz ter visto poucas infecções, o que associa justamente ao modelo fechado.

## Como o malware funciona

**GhostBroker (Android)**
- Traz 133 perfis de exploit para aparelhos de Google, Samsung, vivo/iQOO, OPPO, Xiaomi, Redmi e OnePlus.
- Explora falhas do kernel Linux (segundo o The Hacker News, CVE-2026-43499, "GhostLock", e CVE-2026-43284, "Dirty Frag") para obter root temporário, que dura até o aparelho reiniciar.
- É descrito como o primeiro malware Android documentado publicamente, usado em ataques reais, com exploit para GhostLock.
- Com root, concede a si mesmo permissões de acessibilidade, captura de tela, administrador do dispositivo e isenção de economia de bateria.
- Transmite a tela ao vivo e permite controle remoto (toques, gestos e digitação), o que abre caminho para operar apps financeiros no aparelho da vítima.

**DarkSwordBroker (iOS)**
- Disfarçado de um VPN gratuito chamado AuraTunnel.
- Usa um exploit de kernel ligado ao kit DarkSword (CVE-2025-43520) e um componente modificado para decifrar o keychain.
- Coleta dados do keychain, do Apple Notes e dos contêineres de dados de mais de 150 apps de carteira, entre eles Trust Wallet, MetaMask, Coinbase, Phantom, Rabby, Cake Wallet e imToken.
- Segundo a ESET, o malware não consegue decifrar os dados de apps que coleta; isso seria feito depois pelos criminosos.
- Elementos de interface em chinês indicam que o público principal pode ser falante de chinês. A escala real e o número de comprometimentos bem-sucedidos não estão claros.

## Contexto: kits de exploit para iOS em expansão

O The Hacker News lembra que os kits Coruna e DarkSword circulam por outras vias. Entre setembro e dezembro de 2026 foram entregues por sites legítimos comprometidos, e a iVerify registrou, entre outubro e novembro, alta de 167% nas infecções por Coruna e de 17% nas por DarkSword entre dispositivos vulneráveis analisados. Isso mostra que exploits antes raros estão se tornando commodity.

## Por que importa

- Quem mantém criptomoedas em carteiras de software no celular concentra no mesmo aparelho a chave e a ferramenta de ataque em potencial.
- O golpe combina engenharia social (a "plataforma" e o suporte) com exploits sofisticados, algo que antes era mais comum em espionagem.
- Golpes de investimento em cripto são frequentes no Brasil; o padrão de convite, código promocional e app fora da loja oficial deve acender o alerta.

## O que fazer

- Não instale apps recebidos por link, convite ou "suporte" de plataformas de investimento; o GhostBroker nunca esteve no Google Play.
- Mantenha Android e iOS atualizados. Os exploits dependem de falhas conhecidas, e patches de kernel e de sistema reduzem a superfície.
- Desconfie de VPNs gratuitas fora das lojas oficiais ou de desenvolvedores desconhecidos.
- Prefira carteira de hardware para valores relevantes e nunca guarde frase de recuperação em notas ou prints no celular.
- Se instalou algo suspeito: desconecte o aparelho, transfira os fundos para uma carteira nova a partir de outro dispositivo limpo, troque senhas e restaure o aparelho de fábrica.
- Plataformas que bloqueiam saques e pedem mais depósitos "para liberar" são sinal clássico de fraude.

Fonte: [The Hacker News](https://thehackernews.com/2026/12/investment-scam-spreads-android-rooting.html) · [BleepingComputer](https://bleepingcomputer.com/news/security/new-ghostbroker-android-malware-uses-133-exploits-to-root-devices) · [Crypto Briefing](https://cryptobriefing.com/eset-ghostbroker-darkswordbroker-auroraex-malware/)
