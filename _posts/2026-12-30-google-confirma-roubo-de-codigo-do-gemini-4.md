# Google confirma roubo de código de dois modelos Gemini 4 em ataque no Natal

![](https://xakep.ru/wp-content/uploads/2026/12/589059/GeminiLeak-850x491.jpg)

A Google confirmou que um invasor ainda não identificado entrou em um ambiente de testes na nuvem e copiou código de dois de seus modelos de inteligência artificial, o Gemini 4 Hydrogen e o Gemini 4 Carbon. A invasão aconteceu em 24 e 25 de dezembro de 2026, e a empresa diz que já bloqueou o acesso e acionou as autoridades.

## O que aconteceu

Segundo o The Hacker News, a Google informou que o atacante explorou "uma vulnerabilidade envolvendo uma credencial de funcionário" para acessar um ambiente de testes isolado, que hospedava modelos Gemini. A empresa não explicou qual foi a falha nem como a credencial foi usada. A Xakep, que cita um comunicado da Alphabet à SEC, traz as mesmas datas e o mesmo quadro geral.

Dois pontos seguem em aberto:

- **O que foi levado:** a Google não detalhou o que foi copiado nem em que volume. Não está claro se são apenas trechos de código-fonte ou também pesos dos modelos.
- **Quem está por trás:** não há atribuição a nenhum grupo, e nenhuma reivindicação, pedido de resgate ou vazamento foi relatado até agora.

Para contexto, o Gemini 4 Carbon foi lançado no fim de outubro de 2026, e o Hydrogen veio cerca de duas semanas depois, segundo a Xakep.

## O que a Google diz

De acordo com os dois veículos, a empresa afirma que:

- bloqueou o acesso do invasor ao ambiente de testes;
- não encontrou sinais de adulteração dos modelos nem de participação de alguém de dentro da empresa;
- não há evidência de acesso a dados de clientes, de usuários ou aos conjuntos de treinamento do Gemini;
- outros modelos, incluindo os ainda não lançados, não foram alcançados;
- trabalha com autoridades para identificar o responsável. A Xakep menciona que, segundo o Financial Times, o FBI participa da apuração.

A Google também descreveu o caso como parte de um padrão mais amplo de tentativas de acessar, destilar ou extrair código de modelos de IA, dela e de outras empresas. Entre as defesas citadas estão detecção automatizada de ameaças, bloqueio rápido de contas, técnicas que dificultam a destilação (clonar um modelo a partir de suas respostas) e as camadas de controle do Secure AI Framework (SAIF).

## Por que isso importa

Código e pesos de modelos de ponta são ativos de enorme valor. Se pesos tivessem sido levados, o material poderia ajudar a construir ou melhorar modelos concorrentes e até a remover parte das proteções de segurança embutidas. Como a Google não detalhou o que foi copiado, esse risco não está nem confirmado nem descartado.

O caso também mostra um padrão conhecido: um ambiente de testes isolado, longe dos sistemas de produção, ainda foi o ponto de entrada, e a porta foi uma credencial de funcionário. Ambientes de desenvolvimento e teste costumam ter controles mais frouxos que os de produção, mas muitas vezes guardam ativos igualmente sensíveis.

## O que fazer

A Google não publicou orientação para clientes, e ela afirma que dados de usuários não foram afetados. Para equipes que mantêm modelos, código proprietário ou ambientes de teste na nuvem, o episódio sugere algumas revisões práticas:

- exigir autenticação resistente a phishing (chaves FIDO2) e acesso condicional também em ambientes de teste;
- aplicar privilégio mínimo e credenciais de curta duração a funcionários e pipelines;
- monitorar downloads e cópias volumosas de repositórios e de artefatos de modelos;
- limitar consultas em massa a APIs de modelos para dificultar a destilação;
- revisar periodicamente quais ambientes "secundários" guardam código ou pesos valiosos.

Os detalhes técnicos ainda podem mudar conforme a investigação avançar. Vale acompanhar novos comunicados da Google.

Fonte: [The Hacker News](https://thehackernews.com/2026/12/google-confirms-hackers-stole-gemini-4.html) · [Xakep.ru](https://xakep.ru/2026/12/30/gemini-4-leak/)
