# Em maio de 2026, hackers comprometeram 4.300 repositórios internos do GitHub.

Em maio de 2026, hackers comprometeram 4.300 repositórios internos do GitHub. Maria Nefedova, há 38 segundos. Discutir. Especialistas do GitHub concluíram a investigação sobre o ciberataque sofrido pela infraestrutura da empresa em maio. Descobriu-se que os invasores comprometeram aproximadamente 4.300 repositórios internos do GitHub, e não os 3.800 relatados anteriormente. Além disso, os hackers obtiveram dados de alguns clientes corporativos da plataforma.

Segundo o GitHub, especialistas em segurança terceirizados envolvidos na investigação passaram vários meses revisando o conteúdo dos repositórios comprometidos. Alguns deles continham informações previamente fornecidas à empresa por clientes: principalmente dados relacionados à configuração e administração de contas, bem como solicitações de suporte. Alguns dos registros incluíam nomes e informações de contato profissional.

Na semana passada, representantes do GitHub notificaram todas as organizações afetadas sobre a violação de dados, mas não especificaram quantos clientes foram atingidos. No entanto, a empresa enfatizou que a investigação sobre o ataque não encontrou evidências de que hackers tenham acessado as contas, repositórios ou infraestrutura dos próprios clientes.

Para relembrar, a violação de segurança do GitHub foi relatada pela primeira vez em maio de 2026, e o incidente foi associado a um ataque em larga escala à cadeia de suprimentos. Na época, a empresa informou que o ataque foi causado por uma extensão maliciosa do Visual Studio Code instalada no computador de um desenvolvedor. Como se descobriu posteriormente, o ataque começou em 11 de maio, quando invasores injetaram um programa que roubava tokens em 42 pacotes NPM do projeto TanStack e obtiveram o token de um dos desenvolvedores da extensão Nx Console.

Como resultado de uma atualização automática em 18 de maio, uma versão maliciosa da extensão (18.95.0) infiltrou-se no laptop de um funcionário do GitHub e roubou um token OAuth da CLI do GitHub. Usando esse token e credenciais de bot comprometidas, os hackers copiaram milhares de repositórios internos da empresa e executaram fluxos de trabalho do GitHub Actions em 11 repositórios para extrair segredos acessíveis. Os invasores também teriam buscado segredos por meio da API interna do GitHub e do Slack corporativo.

Este ataque também resultou no comprometimento da chave privada usada para assinar as atualizações do GitHub Enterprise Server. A chave foi substituída em maio e não há registros de seu uso por invasores.

Especialistas do GitHub contiveram o incidente em 23 de maio, e uma revisão subsequente do código-fonte comprometido revelou diversas vulnerabilidades, que já foram corrigidas. A empresa enfatiza que nenhuma dessas vulnerabilidades era explorável externamente ou permitia que um invasor não autenticado acessasse diretamente os serviços no ambiente de produção do GitHub.

Para evitar incidentes semelhantes no futuro, o GitHub está trabalhando na criação de uma lista de extensões aprovadas para o Visual Studio Code e na implementação de um mecanismo para revogar automaticamente os tokens usados ​​em atividades suspeitas. Além disso, os desenvolvedores pretendem proteger os registros do GitHub Actions contra exclusão e introduzir restrições adicionais para integrações com o Slack.

Vale ressaltar que o grupo de hackers TeamPCP reivindicou a autoria do ataque de maio, colocando os repositórios roubados à venda por US$ 50.000. Em agosto de 2026, as autoridades australianas prenderam dois suspeitos de pertencerem a esse grupo, envolvidos em uma série de ataques à cadeia de suprimentos.
