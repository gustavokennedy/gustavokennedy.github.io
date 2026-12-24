# Três falhas críticas no Trellix HX estão sendo exploradas, uma delas com CVSS 10.0

Agências europeias alertam que três vulnerabilidades críticas nos appliances Trellix HX, usados para detecção e resposta em endpoints, estão sendo exploradas em ataques reais. Uma delas, a CVE-2026-13403, tem nota máxima (CVSS 10.0) e permite execução de comandos sem autenticação no console do produto. A Trellix já liberou correções, e quem opera o HX deve aplicá-las agora.

## O que aconteceu

Segundo o The Hacker News, o centro de cibersegurança da Holanda (NCSC-NL) afirmou que "é sabido, por fontes confiáveis, que essas vulnerabilidades foram exploradas". As três falhas foram incluídas no catálogo europeu de vulnerabilidades exploradas (EU KEV) em 16 de dezembro de 2026.

De acordo com a reportagem, a Trellix confirmou a exploração de um zero-day em 5 de dezembro, depois de relatos de um pequeno número de clientes do HX. A empresa afirma que a falha permitiria a um usuário não autenticado assumir o controle de um appliance HX exposto à internet. Nas buscas que fiz, a Trellix não diz qual das três CVEs foi o zero-day, e há divergências de grafia do identificador em páginas de terceiros. Trate esses detalhes com cautela até a Trellix esclarecer.

## As três falhas

- **CVE-2026-13403 (CVSS 10.0):** SSRF no console do HX que, segundo o relato, pode permitir a um atacante não autenticado executar comandos arbitrários no console. Uma fonte secundária cita como afetadas as versões até a 10.0.5; não consegui confirmar isso com a Trellix.
- **CVE-2026-107105 (CVSS 9.2):** bypass de autenticação em que dados manipulados permitem contornar a autorização do console e enviar arquivos arbitrários ao diretório de atualizações de conteúdo de segurança.
- **CVE-2026-107101 (CVSS 9.2):** bypass de autenticação por injeção no cabeçalho Host, que pode expor informações protegidas.

## Por que é grave

O HX é uma ferramenta de segurança com privilégios sobre os endpoints da empresa. Um console comprometido pode dar ao atacante visibilidade e alcance sobre as máquinas gerenciadas. A falha que permite enviar arquivos ao diretório de atualizações é especialmente preocupante, porque esse é um canal de confiança entre o console e os agentes. Não há, nas fontes que consultei, análise técnica pública do ataque, nem informações sobre quem está por trás dele ou quantas organizações foram afetadas.

## O que fazer

As recomendações abaixo seguem o que a Trellix e as agências europeias divulgaram:

1. **Aplique as atualizações da Trellix imediatamente.** Para appliances HX-DMZ, desconecte-os e aplique o hotfix HX-DMZ HF1.
2. **Peça à Trellix os indicadores de comprometimento (IOCs)** e procure sinais de exploração no seu ambiente.
3. **Se suspeitar de comprometimento,** troque as chaves PKI e reimplante os agentes.
4. **Reduza a exposição:** limite o acesso direto do controlador à internet, restrinja a interface web e o SSH a faixas de IP confiáveis e limite o acesso à porta de gerenciamento 3000.
5. **Isole o gerenciamento:** o NCSC-NL lembra que manter a interface de gerenciamento em uma rede separada diminui a exposição, e que o risco real depende da arquitetura de rede e das regras de firewall.

Para o leitor brasileiro, o ponto central é inventariar se há consoles HX acessíveis pela internet na sua organização. Equipes de segurança que gerenciam custódia de ativos digitais ou ambientes de desenvolvimento também devem checar isso, já que ferramentas de segurança expostas são alvo frequente de invasores.

Fonte: [The Hacker News](https://thehackernews.com/2026/12/attackers-exploit-3-critical-trellix-hx.html) · [Trellix – Security Advisory](https://www.trellix.com/trust/security-advisory/)
