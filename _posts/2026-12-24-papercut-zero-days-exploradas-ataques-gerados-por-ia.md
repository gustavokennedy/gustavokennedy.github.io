# PaperCut alerta para zero-days em exploração ativa e manda tirar servidores NG/MF da internet

A PaperCut avisou clientes que invasores estão explorando, neste momento, várias vulnerabilidades ainda sem correção no PaperCut NG/MF, software de gerenciamento de impressão muito usado em empresas, escolas e universidades. A empresa descreve os ataques como "gerados por IA" e em várias etapas, e recomenda tirar da internet os servidores expostos até que o patch saia, previsto para depois do Natal.

## O que aconteceu

Segundo o The Hacker News, a PaperCut afirma que há exploração direcionada de múltiplos zero-days em servidores NG/MF acessíveis pela internet. A empresa diz ter recebido informações de grupos de inteligência de segurança e do laboratório de pesquisa em segurança da Anthropic, que detectou atividade suspeita e usou o modelo Claude para identificar possíveis explorações e reproduzi-las em ambiente de teste.

A PaperCut acredita que o momento foi escolhido de propósito, aproveitando as equipes reduzidas nos feriados de fim de ano. Também alerta que robôs automatizados conseguem fazer engenharia reversa de uma correção e transformá-la em exploit em 24 a 48 horas, o que encurta o tempo para aplicar o patch depois de publicado.

Os identificadores CVE desta onda ainda não foram divulgados, e a nota CVSS também não. Segundo a reportagem, produtos como PaperCut Hive, Pocket, Mobility Print e Print Deploy não são afetados.

## Correção ainda não disponível

De acordo com o The Hacker News, as correções estão previstas nas versões 26.0.8 e 25.0.15. A data citada é 28 de dezembro de 2026, às 23h UTC, mas o aviso da empresa menciona terça-feira, 29 de dezembro, então vale conferir o comunicado oficial. A PaperCut não fará backport para a versão 24 e anteriores: quem estiver nelas precisará migrar primeiro para a versão 26 e depois aplicar a atualização.

## Relação com a campanha anterior

Não é a primeira vez neste ano. Em setembro, a GreyNoise relatou uma campanha, atribuída a um possível ator de língua russa, que usou centenas de agentes de IA para explorar as CVE-2026-81578 e CVE-2026-82078. Pelo menos 440 instâncias em 48 países foram comprometidas. Ainda não está claro se as duas campanhas têm ligação.

## O que fazer

- Bloqueie o acesso público ao servidor PaperCut, inclusive por proxies reversos, até a atualização ser instalada.
- Procure sinais de comprometimento (veja a lista abaixo).
- Deixe a atualização preparada para aplicar assim que for publicada, e planeje a migração para a versão 26 se usa a 24 ou anterior.

Indicadores citados pela PaperCut para investigação:

- contas de administrador ou usuário desconhecidas, ou alterações inesperadas em permissões de admin;
- contas criadas e depois apagadas nos logs;
- ações de Scan, Site Servers ou configurações suspeitas;
- plugins inesperados em `[diretório de instalação]/server/lib-ext/`;
- arquivos `server.log` ausentes, truncados ou editados;
- reinícios de serviço sem explicação;
- conexões de saída do servidor de aplicação para endereços desconhecidos;
- alertas de antivírus/EDR ou de monitoramento de rede envolvendo o servidor.

## Por que importa

Servidores de impressão costumam ter acesso a diretórios de usuários, e-mail e rede interna, e muitas vezes ficam esquecidos. Um servidor exposto e sem patch é um ponto de entrada atraente, ainda mais quando o atacante conta com automação para agir mais rápido que a equipe de TI. A orientação prática é simples: reduza a superfície de exposição agora, sem esperar o patch.

Observação: até a publicação deste texto, a informação vem principalmente do relato do The Hacker News sobre o comunicado da PaperCut; não encontrei, em outros veículos, confirmação independente desta nova onda. Detalhes como datas e versões podem mudar.

Fonte: [The Hacker News](https://thehackernews.com/2026/12/papercut-warns-of-ai-generated-attacks.html)
