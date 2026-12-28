# Apple corrige zero-day do iOS já explorado em ataques direcionados

![](https://xakep.ru/wp-content/uploads/2026/12/588762/iOS0day-850x491.jpg)

A Apple lançou o iOS e o iPadOS 27.3.1 para corrigir a CVE-2026-145459, uma vulnerabilidade no MobileBackup, o componente do sistema responsável por criar e restaurar backups. A própria empresa afirma que a falha pode ter sido usada em um ataque "extremamente sofisticado" contra pessoas específicas. É a terceira falha do iOS explorada ativamente como zero-day em 2026, e quem ainda não atualizou o iPhone ou o iPad deve fazer isso agora.

## O que aconteceu

Segundo o aviso de segurança da Apple, repercutido por veículos como Xakep e BleepingComputer, a falha é uma injeção de SQL no MobileBackup. Ao processar um banco de dados SQLite especialmente montado, o sistema pode acabar executando código arbitrário no aparelho. A pontuação CVSS é 7,0.

A Apple diz que o problema pode ter sido explorado em versões anteriores ao iOS 27.3. Não há detalhes públicos sobre quem foi alvo, quem está por trás dos ataques ou qual foi a cadeia de exploração completa. Também não há confirmação de que a falha tenha sido usada por algum spyware comercial específico. Alguns veículos sugerem isso, mas a informação não é sustentada pelas fontes primárias.

As reportagens divergem sobre a data exata do lançamento do patch (21 ou 22 de dezembro). A CISA incluiu a CVE-2026-145459 no catálogo de vulnerabilidades exploradas conhecidas (KEV) e deu aos órgãos civis federais dos EUA até 25 de dezembro para aplicar a correção.

## Como a falha funciona

O MobileBackup lida com dados em formato SQLite durante backups e restaurações. Ao montar uma consulta com conteúdo controlado pelo atacante, a injeção de SQL permite manipular o processamento do banco e chegar à execução de código. Para corrigir, a Apple restringiu os diretórios dos quais o MobileBackup aceita processar bancos SQLite, reduzindo a superfície em que um arquivo malicioso pode ser aproveitado.

## Outras correções da mesma atualização

O iOS 27.3.1 corrige três vulnerabilidades. Além do zero-day, o Xakep destaca:

- **CVE-2026-145443 (CVSS 6,5, WebKit):** permitia que sites descobrissem o endereço IP do usuário mesmo com o iCloud Private Relay ativo. Segundo a reportagem, o problema havia sido corrigido em agosto e reapareceu no iOS 27.3.
- **CVE-2026-114015 (CVSS 8,1, BoringSSL):** validação inadequada de certificados, que poderia permitir a interceptação de tráfego por um atacante em posição privilegiada na rede. Os patches cobrem todas as plataformas da Apple, incluindo versões mais antigas do iOS, iPadOS e macOS.

## Impacto

Ataques desse tipo costumam ser raros e direcionados a jornalistas, ativistas, executivos e pessoas politicamente expostas. Ainda assim, depois da publicação do patch, analistas conseguem comparar o código antes e depois da correção e reproduzir a falha. Por isso, o risco para o usuário comum tende a crescer com o tempo se o aparelho continuar sem atualização. Para quem guarda carteiras de criptomoedas, autenticadores ou credenciais no celular, um comprometimento do aparelho é especialmente grave.

## O que fazer

- Atualize iPhones e iPads para o iOS/iPadOS 27.3.1 em **Ajustes > Geral > Atualização de Software** e ative as atualizações automáticas.
- Se você faz parte de um grupo de maior risco, considere ativar o **Modo de Bloqueio** (Lockdown Mode).
- Evite restaurar backups de origem desconhecida ou duvidosa.
- Em ambientes corporativos, use a gestão de dispositivos (MDM) para exigir a versão mínima 27.3.1.
- Reinicie o aparelho de tempos em tempos e fique atento a comportamentos estranhos, como bateria drenando ou aquecimento sem motivo.

Fonte: [Xakep](https://xakep.ru/2026/12/25/cve-2026-145459/) · [BleepingComputer](https://bleepingcomputer.com/news/security/apple-patches-mobilebackup-zero-day-flaw-exploited-in-attacks)
