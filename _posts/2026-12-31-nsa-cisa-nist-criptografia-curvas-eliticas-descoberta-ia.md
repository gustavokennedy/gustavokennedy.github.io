# NSA, CISA e NIST pedem ação imediata sobre criptografia após descobertas matemáticas de laboratórios de IA

Uma declaração conjunta de NSA, CISA, NIST e outros órgãos dos EUA pede que organizações mitiguem "imediatamente" três grupos de sistemas criptográficos e antecipa em cerca de oito anos o fim de curvas elípticas pequenas, como P-256 e Ed25519. O motivo, segundo as agências, são descobertas matemáticas feitas por laboratórios de IA que ameaçam parte da criptografia de chave pública tradicional. Nenhum ataque contra sistemas em produção foi documentado.

## O que aconteceu

De acordo com o The Hacker News, o comunicado cita avanços de laboratórios americanos de IA de ponta, sem nomear os laboratórios nem as descobertas. A avaliação das agências é que esses resultados criam risco para alguns algoritmos de chave pública. O texto também diz que não há, por ora, um ataque conhecido contra sistemas implantados. Em linha com isso, buscas em outros veículos indicam que o governo afirmou que os avanços "não representam uma ameaça imediata e generalizada".

Os três grupos que devem ser tratados com prioridade, segundo a matéria, são:

- **DSA** (Digital Signature Algorithm), cuja geração de assinaturas já é proibida pelo cronograma;
- **grupos Diffie-Hellman obsoletos**, como os grupos IKE 22, 23 e 24;
- **criptografia de curvas elípticas baseada em emparelhamentos** (pairing-based).

Um quarto grupo ganhou transição acelerada: curvas elípticas de campo primo que não sejam P-384 e P-521. Entre os exemplos citados estão troca de chaves e assinaturas com P-256 e o Ed25519.

## O novo calendário do NIST

O NIST revisou seu cronograma de transição. Pelo relato do The Hacker News:

- **Agora:** curvas com menos de 384 bits, incluindo P-256 e Ed25519, estão depreciadas.
- **Após 31/12/2027:** essas curvas deixam de ser permitidas para novas assinaturas e estabelecimento de chaves. Verificar assinaturas já existentes continua aceito, como uso legado.
- **Após 31/12/2028:** RSA e curvas P-384 e maiores passam a ser depreciados.
- **Após 31/12/2032:** previsão de proibição geral dos algoritmos de chave pública vulneráveis a computadores quânticos.

O plano anterior, de outubro, previa depreciar só depois de 2030 e proibir depois de 2035, ou seja, o prazo encurtou cerca de oito anos. Há ainda um dado prático: o Google Chrome deixará de confiar em chaves de autoridades certificadoras que usem ECDSA P-256 a partir de 15 de março de 2027. Já o NCSC, do Reino Unido, mantém prazo próprio (até 1º de janeiro de 2031 para ações prioritárias) e afirmou que a atualização americana "não muda o cálculo" da migração para criptografia pós-quântica.

Um ponto de cautela: pesquisas em outros veículos mostram que parte da imprensa interpreta o Ed25519 como incluído por dedução do texto das agências, e não por um aviso formal e separado. Vale conferir a tabela oficial do NIST (NIST IR 8547) antes de decisões de conformidade.

## Por que isso importa para cripto

A matéria original não menciona criptomoedas, mas o assunto toca o setor de perto. Assinaturas digitais protegem carteiras, e o Ed25519, por exemplo, é usado por várias redes. Bitcoin e Ethereum usam outra curva (secp256k1), que não aparece na lista, porém a discussão sobre migração pós-quântica nessas redes já estava aquecida. Veja nosso post anterior, [Ataque gerado por IA contra a criptografia de Bitcoin e Ethereum vira público, mas ainda é impraticável](/2026/12/17/ataque-gerado-por-ia-criptografia-bitcoin-ethereum/), sobre um preprint feito em grande parte por IA. A novidade agora é que governos tratam o risco como motivo para acelerar prazos.

## O que fazer

As recomendações resumidas na matéria servem de roteiro para equipes de desenvolvimento e infraestrutura:

1. **Inventarie** onde sua aplicação usa DSA, Diffie-Hellman antigo, emparelhamentos e curvas elípticas pequenas (TLS, VPN/IPsec, SSH, JWT, assinatura de código, carteiras).
2. **Separe** sistemas que geram novas assinaturas ou chaves com curvas pequenas (afetados pelo corte de 2027) dos que só verificam assinaturas existentes.
3. **Planeje a migração** para ML-KEM (troca de chaves) e ML-DSA ou SLH-DSA (assinaturas). Sistemas de segurança nacional dos EUA seguem o CNSA 2.0.
4. **Priorize** ativos de alto valor, dados confidenciais de longa vida, chaves de confiança e autenticação, sistemas expostos à internet e implantações difíceis de trocar.
5. **Use criptografia híbrida** quando disponível e acompanhe o prazo do Chrome para certificados com P-256.

Não há motivo para pânico: nada indica que suas chaves atuais já tenham sido quebradas. Mas o recado é de que o calendário de migração deixou de ser distante.

Fonte: [The Hacker News](https://thehackernews.com/2026/12/nsa-cisa-urge-immediate-action-on-3.html)
