# ZeroTier admite invasão por suspeita de zero-day e pede que clientes recriem suas redes

A ZeroTier, empresa por trás da popular VPN em malha usada por times de TI, laboratórios e usuários domésticos, revelou que sua infraestrutura foi invadida entre 18 e 22 de dezembro de 2026. O acesso teria ocorrido por meio de uma suspeita vulnerabilidade zero-day na plataforma Legacy Central. Como os invasores podem ter alcançado as chaves das controladoras hospedadas pela empresa, a recomendação é que os clientes recriem suas redes e migrem os dispositivos.

## O que aconteceu

Segundo o The Hacker News, os atacantes entraram em sistemas internos da ZeroTier, incluindo a rede interna, bancos de dados, alguns dados limitados de cobrança e possivelmente repositórios de código. A empresa não detalhou qual é a falha explorada. Uma atualização posterior do comunicado, citada por veículos que acompanharam o caso, afirma que a causa raiz foi um zero-day no código do Legacy Central, já corrigido.

O ponto mais sensível são as chaves das controladoras (controller keys) hospedadas pela ZeroTier. Quem as possui consegue alterar a configuração de uma rede, inclusive autorizar dispositivos novos. A empresa foi cautelosa: disse que não consegue confirmar se as chaves foram acessadas e que não tem evidências de que isso tenha acontecido, mas que não pode descartar a hipótese.

## Por que isso importa

A ZeroTier funciona como um plano de controle: ela decide quais dispositivos fazem parte de cada rede virtual. Se um invasor tivesse as chaves de uma controladora, poderia, em tese, incluir uma máquina própria numa rede privada e, a partir daí, alcançar servidores, câmeras, NAS e outros recursos que o administrador considerava isolados da internet. O tráfego entre os dispositivos continua criptografado, mas isso não ajuda se o próprio invasor passa a ser um membro legítimo da rede.

## O que a ZeroTier diz que não foi afetado

- servidores raiz (root servers) hospedados pela empresa;
- controladoras auto-hospedadas;
- o software ZeroTier One e o protocolo;
- o ZeroTier Quantum;
- o tráfego criptografado que passa pelas redes.

Comentaristas notam, porém, que o aviso não "limpa" explicitamente todos os cenários auto-hospedados; vale auditar a lista de membros mesmo assim.

## Resposta da empresa

A ZeroTier afirma que trocou todas as credenciais e chaves de segurança, corrigiu a vulnerabilidade, colocou novos servidores no ar e reforçou o monitoramento. Os clientes cujos dados possam ter sido afetados estão sendo contatados, mas a empresa não informou quantos são. Redes criadas depois do aviso usam chaves de controladora novas.

## O que fazer

1. **Recrie as redes** hospedadas na ZeroTier criadas antes do aviso e migre todos os dispositivos para elas. Isso invalida as chaves antigas.
2. **Reinicie o MFA**: remova a configuração atual e cadastre de novo.
3. **Audite** a lista de membros, administradores e configurações de cada rede. Procure dispositivos que você não reconhece, regras de roteamento alteradas e novos usuários.
4. **Revise regras de firewall internas**: não deixe que a "estar na VPN" seja a única barreira de acesso a serviços sensíveis. Autenticação por serviço e segmentação reduzem o estrago se uma rede for adulterada.
5. Se você usa a ZeroTier para acessar carteiras, nós de cripto, servidores de validação ou ambientes de produção, trate o assunto com prioridade e confira logs de acesso do período de 18 a 22 de dezembro em diante.
6. Acompanhe a página de status oficial da ZeroTier, onde a empresa publica as atualizações do incidente.

## Observações sobre a apuração

Há pequenas divergências de datas entre veículos (um menciona detecção em 21 de dezembro; o The Hacker News fala em acesso de 18 a 22). Também não há número de clientes afetados nem confirmação de uso efetivo das chaves. Por isso, a postura prudente é recriar as redes, mesmo sem evidência de abuso.

Fonte: [The Hacker News](https://thehackernews.com/2026/12/zerotier-discloses-breach-linked-to.html) · [SC Media](https://www.scworld.com/brief/zerotier-discloses-security-breach-involving-potential-exposure-of-controller-keys)
