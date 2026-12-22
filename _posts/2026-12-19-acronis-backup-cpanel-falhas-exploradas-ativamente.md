---
tags: [Segurança]
---
# Falhas no plugin Acronis Backup para cPanel e WHM estão sendo exploradas em ataques

Duas vulnerabilidades de escalonamento de privilégios no plugin Acronis Backup para cPanel e WHM passaram a ser exploradas na prática. A CISA, agência de segurança cibernética dos EUA, incluiu as falhas no catálogo de vulnerabilidades exploradas (KEV), e a própria Acronis confirmou "ataques limitados e direcionados". Quem administra servidores de hospedagem Linux com esse plugin precisa atualizar já.

## O que aconteceu

As falhas afetam o plugin de backup da Acronis para servidores Linux com cPanel/WHM, nas versões anteriores ao build 1.9.3.1039:

- **CVE-2026-152070**: autorização inadequada no componente de coleta de logs do sistema (CVSS 8,8);
- **CVE-2026-152079**: injeção de comandos do sistema operacional (CVSS 8,8).

Ambas são locais: o invasor precisa já ter uma conta com poucos privilégios no servidor. Os registros não detalham que tipo de conta basta, o que é preocupante em hospedagem compartilhada, onde vários clientes dividem a mesma máquina. Com a exploração bem-sucedida, o atacante pode subir de privilégio e assumir o controle do host.

Segundo o The Hacker News, a Acronis não divulgou número de vítimas, datas dos ataques nem a identidade dos responsáveis. O Canadian Centre for Cyber Security também publicou um alerta pedindo a aplicação das correções.

## Não é a primeira vez

Este é o quarto problema do plugin a entrar no KEV desde setembro de 2026. Antes foram incluídas a CVE-2026-87886 (escalonamento de privilégios por permissões incorretas de arquivo, em 16 de setembro) e a CVE-2026-87887 (exposição de informação sensível, em 3 de dezembro). Nada nos comunicados liga as quatro falhas a um mesmo atacante ou campanha, mas o histórico mostra que o plugin virou alvo recorrente.

A atualização também corrige outras falhas no mesmo produto, entre elas a CVE-2026-155513 e a CVE-2026-152080 (ambas CVSS 8,8) e a CVE-2026-155514 (CVSS 3,3), sem exploração reportada até agora.

## Impacto

O risco maior está em provedores de hospedagem, agências e revendedores que usam cPanel/WHM com o plugin de backup, algo comum também no mercado brasileiro. Um invasor que consiga uma conta limitada, por exemplo por credenciais vazadas ou por um site WordPress comprometido, pode usar essas falhas para chegar ao root e, dali, acessar dados de todos os clientes do servidor e dos backups.

## O que fazer

1. **Atualize o plugin** para o build 1.9.3.1039 (1.9.3 HF5) ou superior. Segundo a Acronis, é preciso que o serviço Acronis Cyber Cloud e o agente de proteção estejam na versão C26.11.
2. **Usuários da versão 1.9.4**: ainda não há build corrigido; a orientação é voltar para a 1.9.3, que já inclui a correção. Confirme no boletim oficial antes de agir, pois as informações divulgadas variam entre as matérias.
3. **Procure sinais de comprometimento**: revise os planos de proteção em busca de mudanças inesperadas e verifique em *Backup Options* se existem comandos de pré ou pós-execução desconhecidos.
4. **Em caso de suspeita**, apague o cliente de API local do plugin e registre um novo, com novo client ID e secret. O boletim não esclarece se a atualização remove um acesso que o invasor já tenha obtido, então a atualização sozinha pode não bastar.
5. **Quem usa Plesk**: a extensão de backup da Acronis para Plesk tem quatro falhas de severidade alta próprias, sem exploração conhecida. Atualize para o build 1.8.13.666.

Agências federais americanas têm até 1º de janeiro de 2027 para aplicar as correções, segundo a diretiva BOD 26-04 citada pela publicação. Para quem administra servidores, vale não esperar esse prazo.

Fonte: [The Hacker News](https://thehackernews.com/2026/12/hackers-exploit-two-acronis-backup.html) · [The Hacker News](https://thehackernews.com/2026/12/hackers-exploit-two-more-acronis-backup.html)
