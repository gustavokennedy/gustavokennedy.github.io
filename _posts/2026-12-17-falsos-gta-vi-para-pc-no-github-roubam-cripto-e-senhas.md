---
tags: [Segurança, Cripto]
---
# Falsos GTA VI para PC no GitHub espalham malware que rouba cripto e senhas

Pesquisadores da Huntress identificaram três campanhas distintas que usam o hype em torno do GTA VI para infectar jogadores. Repositórios no GitHub prometem uma versão para PC, instaladores ou "ports" do jogo, mas entregam malware. Um dos payloads, o infostealer REVSTEALER, mira carteiras de criptomoedas e usa a blockchain para esconder seu servidor de comando.

## O que aconteceu

O GTA VI foi lançado para consoles em 19 de novembro, e a Rockstar não anunciou nenhuma versão para PC. Mesmo assim, poucos dias depois começaram a surgir repositórios e sites oferecendo supostas versões do jogo para computador, algumas empacotadas com um emulador de PS5.

Os criminosos caprichavam na embalagem: descrições profissionais, estrelas infladas artificialmente e nomes que lembram projetos de comunidade. O terreno era fértil. Em 23 de novembro, um vazador conhecido como Cyberleek publicou o executável principal de uma build do Xbox que teria sido roubada. A Take-Two respondeu com pedidos de remoção por DMCA, e o GitHub derrubou 3.007 repositórios em 24 de novembro, mas novos portes não oficiais continuaram aparecendo.

## Como as campanhas funcionam

Segundo a Huntress, as três campanhas parecem independentes: compartilham a isca, mas não o código nem a infraestrutura. A empresa suspeita que ferramentas de IA ajudem a produzir esses chamarizes em escala. Entre as técnicas observadas:

- **ClickFix:** uma página disfarçada de GitHub orienta a vítima a desativar o Microsoft Defender e colar um comando no PowerShell. O usuário executa o malware com as próprias mãos.
- **Execução em etapas:** cadeias com loader em AutoIt carregado por uma cópia legítima do gVim, um crypter em Rust que solta um backdoor modular e um MSI que executa o REVSTEALER dentro de um programa legítimo e assinado, o que dificulta a detecção.
- **Infraestrutura na blockchain:** o REVSTEALER obtém o endereço do servidor de comando pela rede Polygon e pela plataforma de blogs Telegraph. Registros em blockchains públicas não podem ser apagados, o que complica a derrubada. Um segundo stealer, escondido em um falso emulador, consulta um contrato inteligente na Ethereum.
- **Cliente "streaming":** a Bitdefender relatou ainda um falso "cliente GTA VI para PC" apresentado como forma de jogar a partir do console.

## O que o REVSTEALER rouba

O foco é cripto, mas o alcance é amplo: dados de carteiras, credenciais salvas, cookies de navegador, arquivos de gerenciadores de senhas, documentos e sessões de mensageiros e plataformas de jogos. Com cookies e sessões, o atacante pode entrar em contas mesmo com senha trocada, se as sessões não forem encerradas.

O golpe não é novidade no universo gamer. Segundo o Xakep, em julho um homem na Flórida foi preso por distribuir jogos infectados na Steam, com cerca de 8 mil afetados e perdas de pelo menos US$ 220 mil em cripto.

## Impacto

Quem tem carteira de cripto no mesmo computador em que joga está no grupo de maior risco, já que a chave privada ou a frase de recuperação pode estar em arquivos ou extensões acessíveis ao malware. Para desenvolvedores, há um segundo alerta: o GitHub, usado como vitrine, dá aparência de confiança a repositórios que não passam por nenhuma verificação.

## O que fazer

- Considere **qualquer** download "oficial" do GTA VI para PC como malicioso até a Rockstar anunciar a versão. Estrelas no GitHub não indicam segurança.
- Nunca desative o antivírus nem cole comandos de uma página no PowerShell ou no terminal.
- Se executou algo suspeito, desconecte o computador da rede imediatamente.
- A partir de outro dispositivo limpo, troque senhas e encerre sessões ativas de e-mail, Discord, Steam e bancos.
- Mova os fundos das carteiras usadas na máquina para novas carteiras, geradas em um dispositivo limpo.
- Reinstale o sistema operacional.
- Mantenha cripto relevante em carteira de hardware, separada do computador de jogos.

Fonte: [Xakep](https://xakep.ru/2026/12/17/gta-vi-malware/) · [Huntress](https://huntress.com/blog/gta-vi-malware) · [Bitdefender](https://bitdefender.com/en-us/blog/labs/fake-gta-vi-pc-client-malware-clickfix) · [Decrypt](https://decrypt.co/385044/fake-gta-6-pc-ports-are-spreading-crypto-stealing-malware)
