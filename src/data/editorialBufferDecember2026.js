import { careerContributionReviewArticle } from "./careerContributionReviewArticle.js";
import { leadershipLearningFromErrorArticle } from "./leadershipLearningFromErrorArticle.js";
import { meaningfulWorkAfterNoveltyArticle } from "./meaningfulWorkAfterNoveltyArticle.js";
import { nextCycleForecastArticle } from "./nextCycleForecastArticle.js";

export const editorialBufferDecember2026 = [
  {
    slug: "aprendizagem-de-equipe-precisa-sobreviver-a-troca-de-ferramenta",
    title: "Aprendizagem de equipe precisa sobreviver à troca de ferramenta",
    excerpt:
      "Se a equipe perde contexto, critérios e capacidade de verificar quando troca de ferramenta, ela não construiu aprendizagem: construiu dependência.",
    track: "lideranca-negocios",
    category: "Liderança e transformação",
    format: "Ensaio prático",
    tags: ["aprendizagem organizacional", "IA", "gestão do conhecimento"],
    readingMinutes: 10,
    publishedAt: "2026-12-04",
    updatedAt: "2026-12-04",
    scheduledAt: "2026-12-04T09:00:00-03:00",
    image: "/images/em-cena/fernando-parreiras-palestra-techhuman-1600.webp",
    imageAlt:
      "Fernando Parreiras conduzindo uma conversa sobre aprendizagem, tecnologia e transformação.",
    nature:
      "Reflexão autoral sobre aprendizagem organizacional, documentação e preservação de capacidade durante mudanças de ferramentas de IA.",
    cta: {
      label: "Transformar adoção de IA em capacidade durável",
      href: "/contato/",
    },
    content: [
      {
        heading: "A ferramenta mudou. O que a equipe ainda sabe fazer?",
        paragraphs: [
          "Uma equipe passa meses aperfeiçoando o uso de um modelo, um agente ou uma plataforma. Cria prompts, atalhos e pequenas automações. Então o fornecedor muda, o contrato termina, a interface é substituída ou uma nova ferramenta parece mais adequada. É nesse momento que aparece uma pergunta que o entusiasmo inicial costuma esconder: o que ficou na organização além do acesso ao produto?",
          "Se ninguém consegue explicar as premissas, reconstruir os testes, reconhecer uma resposta inadequada ou transferir o fluxo para outra tecnologia, a equipe conquistou execução temporária, mas não construiu capacidade durável.",
          "Ferramentas importam. Elas ampliam possibilidades e condicionam parte do trabalho. Aprendizagem organizacional, porém, precisa sobreviver à troca delas. Caso contrário, cada mudança reinicia não só a tecnologia, mas também o entendimento do problema.",
        ],
        quote:
          "Quando a ferramenta sai, a aprendizagem deveria continuar capaz de orientar a próxima decisão.",
      },
      {
        heading: "Resultado repetível não é o mesmo que aprendizagem",
        paragraphs: [
          "Uma automação pode repetir um resultado enquanto as mesmas entradas, integrações e versões continuam disponíveis. Isso demonstra que o fluxo funciona sob determinadas condições. Não demonstra, por si só, que a equipe compreende por que ele funciona, onde falha ou como reconstruí-lo.",
          "Aprendizagem aparece quando o grupo consegue usar a experiência anterior diante de uma situação nova. Uma equipe que aprendeu sabe distinguir o essencial do acidental: o objetivo que precisa ser preservado, as restrições que não podem desaparecer, as evidências que sustentaram uma escolha e os comportamentos que exigem interrupção.",
          "Uma biblioteca de prompts pode fazer parte dessa memória. Sozinha, ela é frágil. Sem contexto, exemplos, critérios e resultados esperados, um prompt vira apenas uma sequência de palavras cuja utilidade depende de uma ferramenta que pode mudar.",
        ],
      },
      {
        heading: "Cinco elementos que precisam sobreviver à troca",
        paragraphs: [
          "Antes de preservar toda conversa ou toda configuração, a equipe precisa decidir o que merece continuar disponível. Guardar volume não é o mesmo que preservar aprendizagem. Eu começaria por cinco elementos.",
          "Esses elementos não tornam duas ferramentas equivalentes. Eles permitem que a diferença seja analisada sem perder a história que deu origem ao trabalho.",
        ],
        bullets: [
          "Problema e resultado pretendido: para quem o fluxo existe, que necessidade atende e como o valor será percebido.",
          "Premissas, limites e decisões: o que foi considerado verdadeiro, que restrições orientaram o desenho e por que certas alternativas foram descartadas.",
          "Casos de teste e critérios de aceite: exemplos representativos, resultados inaceitáveis, baseline e evidências que permitem comparar versões.",
          "Exceções, incidentes e correções: o que surpreendeu a equipe, como o impacto foi contido e que mudança reduziu a chance de repetição.",
          "Responsáveis e caminhos de conhecimento: quem decide, quem opera, quem conhece o domínio e onde encontrar os registros originais.",
        ],
      },
      {
        heading: "A equipe precisa de mais de um tipo de memória",
        paragraphs: [
          "Tratar memória como um único repositório cria outra dependência. Parte do conhecimento está em documentos; parte está em exemplos, decisões, rotinas e relações entre pessoas. Para tornar essa diversidade administrável, ajuda separar quatro memórias complementares.",
          "Nenhuma dessas memórias precisa virar um documento longo. Elas precisam ser encontráveis, confiáveis, atualizadas e ligadas ao trabalho real. O DORA usa atributos como clareza, encontrabilidade e confiabilidade ao discutir qualidade de documentação. A associação encontrada em seu programa de pesquisa não prova que documentar qualquer coisa causará melhor desempenho, mas reforça que a utilidade do registro depende de servir quem precisa agir.",
        ],
        bullets: [
          "Memória decisória: explica por que uma escolha foi feita e quais condições poderiam justificar sua revisão.",
          "Memória operacional: mostra como executar, observar, interromper, recuperar e manter o fluxo.",
          "Memória avaliativa: conserva casos, medidas e critérios capazes de distinguir melhora, regressão e comportamento inaceitável.",
          "Memória transativa: torna visível quem sabe o quê, quem possui autoridade e quem consegue explicar uma exceção do domínio.",
        ],
      },
      {
        heading: "A troca de ferramenta é um teste de capacidade organizacional",
        paragraphs: [
          "Imagine que a equipe precise migrar amanhã um agente de atendimento. O novo produto usa outra forma de configurar instruções, recuperar conhecimento e aplicar controles. Copiar o prompt anterior é apenas o começo.",
          "A migração precisa confrontar os mesmos tipos de solicitação, limites de acesso, respostas proibidas, critérios de encaminhamento e sinais de qualidade. Se esses elementos existem apenas na memória de uma pessoa ou nos históricos da ferramenta antiga, a organização não controla a própria capacidade.",
          "O mesmo vale para um assistente de código, uma análise financeira ou um fluxo de pesquisa. Outra equipe deveria conseguir reconstruir o propósito e avaliar o comportamento usando ativos versionados, evidências e pessoas identificadas — mesmo que a implementação final seja diferente.",
        ],
      },
      {
        heading: "Um ciclo mínimo para transformar execução em aprendizagem",
        paragraphs: [
          "A aprendizagem não precisa esperar uma grande migração. Ela pode ser incorporada ao ciclo de trabalho com quatro movimentos simples, proporcionais ao impacto do fluxo.",
          "O NIST AI RMF Generative AI Profile recomenda documentação, monitoramento, gestão de mudanças, avaliação e aprendizagem a partir de incidentes ao longo do ciclo de vida. É uma orientação voluntária de gestão de risco, não uma validação deste ciclo nem uma obrigação universal. A aplicação precisa acompanhar a consequência do sistema e as responsabilidades do setor.",
        ],
        bullets: [
          "Antes: registre intenção, baseline, hipótese, risco relevante e evidência de sucesso.",
          "Durante: preserve decisões, divergências, exceções e testes que realmente mudaram o desenho.",
          "Depois: compare resultado e expectativa, atualize o ativo durável e remova orientação que ficou obsoleta.",
          "Na troca: repita os casos de teste, investigue diferenças e explique por que qualquer regressão ou novo compromisso foi aceito.",
        ],
      },
      {
        heading: "Um registro de aprendizagem em uma página",
        paragraphs: [
          "Para um fluxo relevante, uma página curta pode conectar as quatro memórias sem tentar substituir documentação técnica, registros de risco ou procedimentos obrigatórios. Ela serve como porta de entrada para quem precisa compreender a capacidade.",
          "Esse registro é uma síntese prática, não um método cientificamente validado. Seu valor está em encaminhar a equipe aos artefatos originais e tornar visível o que precisa ser revisto, não em criar mais uma página esquecida.",
        ],
        bullets: [
          "Problema: que situação motivou o trabalho e quem é afetado?",
          "Contexto: que dados, restrições e dependências moldam a solução?",
          "Decisão: o que foi escolhido, por quê e quais alternativas foram consideradas?",
          "Evidência: que casos, medidas e observações sustentam o uso atual?",
          "Limites: onde o fluxo não deve operar ou precisa voltar para uma pessoa?",
          "Responsabilidade: quem mantém, decide, revisa e comunica incidentes?",
          "Próxima revisão: que data ou mudança relevante exige novo olhar?",
        ],
      },
      {
        heading: "A IA pode preservar a memória — e também distorcê-la",
        paragraphs: [
          "A IA pode resumir discussões, agrupar incidentes, localizar inconsistências e sugerir trechos que precisam de atualização. Também pode omitir uma ressalva, combinar decisões de momentos diferentes ou produzir uma síntese convincente que ninguém conferiu.",
          "Por isso, a síntese não deveria ser a única fonte. Ela precisa apontar para registros originais, versão, responsável e evidência. Quando uma pessoa aprova a atualização, a equipe deve saber o que mudou e qual informação deixou de valer.",
          "O objetivo não é congelar todo o conhecimento. É preservar rastreabilidade suficiente para que uma mudança de ferramenta não reescreva silenciosamente a história do trabalho.",
        ],
      },
      {
        heading: "O papel da liderança é criar condições para aprender",
        paragraphs: [
          "Equipes não transformam experiência em aprendizagem apenas porque receberam um repositório. Precisam de tempo para revisar, permissão para expor incerteza, responsáveis por manter ativos e reconhecimento de que explicar o trabalho também é trabalho.",
          "A pesquisa de Amy Edmondson com 51 equipes de uma empresa de manufatura encontrou associação entre segurança psicológica e comportamentos de aprendizagem. O estudo não mede equipes atuais de IA, não prova um efeito universal e não autoriza tratar conforto como ausência de cobrança. Ele ajuda a lembrar que pessoas precisam conseguir admitir erro, pedir ajuda e questionar uma prática para que a equipe aprenda com o que aconteceu.",
          "O DORA também trata cultura de aprendizagem como uma capacidade organizacional e recomenda espaço para exploração, compartilhamento e postmortems sem culpabilização. O Google SRE descreve postmortems como registros destinados a transformar incidentes em ações e aprendizagem futura. As duas referências nasceram de contextos tecnológicos específicos; não substituem julgamento sobre o que documentar, quem pode acessar e como proteger informações sensíveis.",
        ],
      },
      {
        heading: "A medida não é quantas pessoas usam a ferramenta",
        paragraphs: [
          "Adoção pode ser medida por acessos, automações e tarefas concluídas. Capacidade exige outras perguntas: a equipe consegue explicar o problema, verificar o resultado, formar outra pessoa, trocar um componente e continuar respondendo pelo fluxo?",
          "Uma organização não precisa evitar dependências. Toda escolha tecnológica cria algumas. Precisa conhecer quais dependências aceitou e impedir que elas levem embora também seus critérios, sua história e sua capacidade de decidir.",
          "Se a principal ferramenta da sua equipe fosse retirada amanhã, vocês conservariam a capacidade — ou apenas lembrariam que um dia ela funcionou? Se você quer transformar adoção de IA em aprendizagem e capacidade organizacional durável, [converse comigo sobre advisory, formação, palestras ou uma jornada com sua liderança](https://fernandoparreiras.com.br/contato/).",
        ],
      },
      {
        heading: "Fontes e natureza do texto",
        paragraphs: [
          "1. [DORA — Documentation quality](https://dora.dev/capabilities/documentation-quality/). O programa descreve clareza, encontrabilidade, confiabilidade e atualização como atributos de documentação de qualidade e relata relações com capacidades técnicas e desempenho organizacional. Seus modelos e amostras não provam causalidade universal nem a eficácia de um registro específico.",
          "2. [DORA — Learning culture](https://dora.dev/capabilities/learning-culture/). A referência reúne achados e práticas sobre investimento em aprendizagem, compartilhamento e segurança para experimentar. As associações do programa DORA não demonstram que uma prática isolada produzirá o mesmo efeito em toda organização.",
          "3. [Google SRE — Postmortem Culture: Learning from Failure](https://sre.google/workbook/postmortem-culture/). O capítulo descreve a experiência operacional do Google com escrita, revisão, compartilhamento e acompanhamento de postmortems. Não é experimento causal nem receita universal para todo tipo de trabalho ou incidente.",
          "4. [NIST — Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence). O perfil voluntário reúne ações de documentação, avaliação, monitoramento, gestão de mudanças e incidentes para riscos de IA generativa. Não certifica sistemas, não cria obrigação universal e não valida o modelo proposto neste artigo.",
          "5. [Amy Edmondson — Psychological Safety and Learning Behavior in Work Teams](https://journals.sagepub.com/doi/10.2307/2666999). Estudo multimétodo publicado em 1999 com 51 equipes de uma empresa de manufatura; encontrou associação entre segurança psicológica, comportamento de aprendizagem e desempenho no recorte observado. Não permite generalizar causalmente para toda equipe, setor ou adoção de IA.",
          "6. [Kyle Lewis, Donald Lange e Lynette Gillis — Transactive Memory Systems, Learning, and Learning Transfer](https://doi.org/10.1287/orsc.1050.0143). O estudo encontrou melhor transferência e compreensão abstrata quando grupos tinham um sistema prévio de memória transativa e experiência com duas tarefas do mesmo domínio; não encontrou suporte forte após apenas uma tarefa. O desenho e as tarefas do estudo não demonstram o mesmo efeito em toda equipe ou adoção de IA.",
          "A estrutura das quatro memórias, os cinco elementos, o ciclo mínimo e o registro de uma página são síntese autoral de Fernando Parreiras para reflexão e prática profissional; o conceito de memória transativa é atribuído à literatura citada. As propostas não constituem metodologia cientificamente validada, arquitetura obrigatória ou promessa de continuidade, desempenho ou redução de risco.",
        ],
      },
      {
        heading: "Nota editorial e de responsabilidade",
        paragraphs: [
          "Este artigo é conteúdo informativo sobre liderança, aprendizagem organizacional, documentação e adoção de inteligência artificial. Não constitui aconselhamento jurídico, regulatório, trabalhista, de segurança, privacidade, gestão, continuidade ou investimento para um contexto específico. As práticas propostas precisam ser adaptadas ao impacto, ao setor e às responsabilidades de cada organização.",
          "Pesquisa, triagem, estrutura e redação tiveram assistência de IA. Fernando Parreiras responde pela orientação editorial publicada e mantém interesse profissional e comercial em estratégia, liderança, produtos, arquitetura, formação, palestras e transformação com IA. Corte das fontes e revisão factual assistida: 20/11/2026. Versão preparada sob autorização editorial antes da primeira publicação pública, preservando a agenda de 04/12/2026 e sem revisão humana independente adicional.",
        ],
      },
    ],
  },
  {
    slug: "revisar-metas-quando-a-capacidade-de-execucao-muda",
    title: "Revisar metas quando a capacidade de execução muda",
    excerpt:
      "Quando IA, automação ou um novo desenho de trabalho altera a capacidade de executar, a meta não deveria apenas crescer. Ela precisa ser revisada com novas evidências sobre valor, qualidade, risco e sustentabilidade.",
    track: "lideranca-negocios",
    category: "Estratégia e liderança",
    format: "Ensaio prático",
    tags: ["metas", "capacidade organizacional", "liderança com IA"],
    readingMinutes: 11,
    publishedAt: "2026-12-08",
    updatedAt: "2026-12-08",
    scheduledAt: "2026-12-08T09:00:00-03:00",
    image: "/images/em-cena/fernando-parreiras-palestra-principal-1122.webp",
    imageAlt:
      "Fernando Parreiras conduzindo uma reflexão sobre estratégia, capacidade e liderança.",
    nature:
      "Reflexão autoral sobre revisão de metas quando inteligência artificial, automação ou mudanças de processo alteram a capacidade de execução de uma equipe.",
    cta: {
      label: "Revisar metas e capacidade com sua liderança",
      href: "/contato/",
    },
    content: [
      {
        heading: "Toda meta carrega uma hipótese de capacidade",
        paragraphs: [
          "Uma meta não descreve apenas um resultado desejado. Ela também contém uma hipótese sobre o que a organização consegue fazer com as pessoas, o tempo, os processos, as ferramentas e as restrições disponíveis naquele momento.",
          "Quando a inteligência artificial reduz o esforço de uma etapa, uma automação elimina uma fila ou uma equipe aprende a trabalhar de outro modo, essa hipótese muda. A reação mais rápida costuma ser aumentar o número: mais entregas, mais campanhas, mais funcionalidades, mais clientes atendidos.",
          "Mas capacidade adicional não vem acompanhada de uma instrução sobre como utilizá-la. Ela abre uma decisão. A organização pode produzir mais do mesmo, melhorar a qualidade, resolver um problema antes inviável, reduzir sobrecarga ou devolver tempo para aprendizagem. Revisar a meta é escolher conscientemente entre esses destinos.",
        ],
        quote:
          "Quando a capacidade muda, repetir a meta anterior com um número maior não é estratégia. É apenas escalar uma suposição antiga.",
      },
      {
        heading: "Velocidade local não é capacidade do sistema",
        paragraphs: [
          "Um time pode gerar uma primeira versão em minutos e continuar levando semanas para colocá-la em uso. A restrição pode estar na definição do problema, na revisão jurídica, na integração, na segurança, na decisão do cliente, na operação ou na capacidade de verificar o resultado.",
          "Por isso, medir apenas a etapa acelerada produz uma leitura incompleta. Se o volume de artefatos cresce mais rápido do que a organização consegue avaliar, priorizar e sustentar, o ganho aparente vira fila em outro ponto. Código, apresentações, análises e propostas podem chegar antes; valor aceito pelo usuário pode continuar no mesmo ritmo.",
          "O DORA recomenda tornar visível o fluxo inteiro e limitar trabalho em andamento de acordo com a capacidade real, incluindo suporte, reuniões e dívida técnica. A orientação vem de pesquisa e prática em entrega de software; não prova que um limite específico funcionará em toda empresa. Ela oferece um princípio útil: capacidade precisa ser observada do início ao resultado, não apenas na estação que recebeu uma nova ferramenta.",
        ],
      },
      {
        heading: "A evidência disponível não autoriza uma regra universal",
        paragraphs: [
          "Os estudos sobre produtividade com IA mostram resultados relevantes e, ao mesmo tempo, heterogêneos. Em atendimento ao cliente, Brynjolfsson, Li e Raymond estudaram 5.179 agentes e encontraram aumento médio de 14% em problemas resolvidos por hora, com ganho maior entre profissionais menos experientes e efeito pequeno entre os mais experientes no recorte analisado.",
          "Em outro experimento, com 7.137 trabalhadores do conhecimento em 66 empresas, o acesso a uma ferramenta generativa reduziu em cerca de duas horas semanais o tempo de e-mail entre usuários ativos na segunda metade do estudo. Os pesquisadores não detectaram, porém, mudança correspondente na quantidade ou composição das tarefas. Tempo economizado por uma pessoa não se converte automaticamente em capacidade organizacional realocada.",
          "Na engenharia de software, a METR encontrou em 2025 que 16 desenvolvedores experientes levaram 19% mais tempo em 246 tarefas quando puderam usar ferramentas de IA daquele período. Em uma atualização de fevereiro de 2026, a própria organização considerou provável que ferramentas mais novas já acelerassem mais o trabalho, mas classificou os dados disponíveis como evidência muito fraca para estimar o tamanho do efeito por causa de seleção de participantes e tarefas, trabalho paralelo e dificuldades de medição.",
          "Esses recortes não se anulam e não permitem transportar uma porcentagem para qualquer equipe. Eles reforçam a mesma disciplina: medir a mudança no trabalho real antes de transformar uma expectativa de capacidade em compromisso permanente.",
        ],
      },
      {
        heading: "Não cobre antecipadamente um ganho que ainda não foi demonstrado",
        paragraphs: [
          "Quando a liderança anuncia uma meta maior no momento em que libera uma ferramenta, o benefício futuro vira dívida imediata da equipe. As pessoas passam a precisar provar um ganho antes de compreender onde ele existe, para quem existe e que novos custos trouxe.",
          "Isso pode produzir três distorções. A primeira é esconder o período de aprendizagem e integração. A segunda é premiar volume mesmo quando revisão, retrabalho ou risco crescem. A terceira é impedir que o tempo liberado seja usado para corrigir causas estruturais, porque toda folga já foi convertida em nova demanda.",
          "A prudência não exige manter metas antigas para sempre. Exige separar hipótese, observação e decisão. Primeiro se define o que deveria melhorar. Depois se mede o fluxo em condições comparáveis. Só então se revisa o compromisso, deixando explícito o que sustentaria uma nova revisão.",
        ],
      },
      {
        heading: "Quatro escolhas para alocar a nova capacidade",
        paragraphs: [
          "Capacidade não precisa terminar sempre em quantidade. Ao revisar metas, a liderança pode combinar quatro destinos. O equilíbrio dependerá da estratégia, do estágio do negócio e das consequências de errar.",
        ],
        bullets: [
          "Mais valor: enfrentar uma necessidade importante que antes ficava fora do alcance por custo, prazo ou falta de especialização.",
          "Mais qualidade: ampliar pesquisa, testes, clareza, acessibilidade, segurança e acompanhamento depois da entrega.",
          "Mais resiliência: reduzir dívida, fragilidade, dependência de pessoas, incidentes e tempo de recuperação.",
          "Mais capacidade humana: devolver foco para aprendizagem, relacionamento, julgamento, descanso sustentável e trabalho que exige presença.",
        ],
        quote:
          "Essas opções competem pelo mesmo recurso. Uma revisão séria de metas torna visível quanto do ganho irá para volume, qualidade, resiliência, aprendizagem e capacidade humana.",
      },
      {
        heading: "Rebase a meta em seis campos",
        paragraphs: [
          "Uma revisão de capacidade pode caber em uma página. Ela não precisa reabrir toda a estratégia, mas deve registrar as premissas que mudaram e impedir que uma demonstração seja tratada como novo padrão operacional.",
          "O NIST AI RMF recomenda definir contexto, objetivos, benefícios, custos, métricas e limites, além de reavaliar valor e risco durante o ciclo de vida. É um framework voluntário de gestão de risco, não uma metodologia de metas nem validação desta página. A contribuição relevante aqui é lembrar que capacidade, contexto e impacto evoluem — e a decisão precisa evoluir com eles.",
        ],
        bullets: [
          "Resultado: que mudança para cliente, equipe ou negócio a meta pretende produzir?",
          "Baseline: qual era o tempo, a qualidade, o custo, o retrabalho e o risco antes da mudança?",
          "Mudança de capacidade: que etapa ficou diferente, para quais pessoas, tarefas e condições?",
          "Restrição seguinte: onde o fluxo agora espera, acumula revisão ou perde qualidade?",
          "Alocação: quanto do ganho irá para valor, qualidade, resiliência e capacidade humana?",
          "Condição de revisão: que evidência, data, incidente ou mudança de ferramenta fará a meta ser examinada novamente?",
        ],
        quote:
          "Capacidade, contexto e impacto evoluem — e a decisão precisa evoluir com eles.",
      },
      {
        heading: "Troque contagem de artefatos por um conjunto de evidências",
        paragraphs: [
          "Uma meta revisada pode continuar contendo quantidade. O problema é deixar que ela represente sozinha o progresso. Eu acompanharia um pequeno conjunto de sinais que obrigue a liderança a olhar para o sistema.",
        ],
        bullets: [
          "Outcome aceito: o que clientes ou áreas usuárias conseguiram fazer melhor depois da entrega?",
          "Fluxo: quanto tempo vai da necessidade reconhecida ao resultado em uso, e qual é a variabilidade?",
          "Qualidade: quanto retrabalho, correção, rejeição ou intervenção humana a entrega exige?",
          "Risco e confiabilidade: que incidentes, exceções, acessos indevidos ou falhas de recuperação apareceram?",
          "Aprendizagem: a equipe consegue explicar, verificar, transferir e revisar o novo modo de trabalhar?",
          "Sustentabilidade: o ganho reduziu sobrecarga ou apenas permitiu que mais trabalho fosse iniciado ao mesmo tempo?",
        ],
        quote:
          "Nenhum indicador é neutro. Métricas mudam comportamento e podem ser manipuladas ou perder significado. O objetivo não é construir um painel perfeito, mas impedir que um aumento visível de produção esconda deterioração em outra dimensão importante.",
      },
      {
        heading: "Proteja parte da capacidade para confiabilidade e aprendizagem",
        paragraphs: [
          "Equipes costumam prometer todo o tempo disponível para novas entregas e depois tratar estabilidade, documentação e aprendizagem como desvios. Quando a capacidade aumenta, existe a oportunidade de corrigir essa lógica antes de preencher novamente a agenda.",
          "A prática de error budgets do Google SRE oferece um exemplo específico: velocidade de mudança e confiabilidade disputam recursos, e uma política prévia determina quando evidência de instabilidade precisa deslocar atenção de funcionalidades para confiabilidade. A política publicada é um exemplo operacional do Google, não uma regra universal nem uma recomendação para copiar seus números.",
          "O princípio pode ser traduzido para outros fluxos: reservar capacidade explícita para verificar, recuperar, reduzir fragilidade e aprender. Essa reserva não é improdutividade. É parte do custo de transformar velocidade transitória em uma capacidade que a organização consegue sustentar.",
        ],
      },
      {
        heading: "Faça a revisão em um ciclo de 30 dias",
        paragraphs: [
          "Para uma mudança relevante de IA ou automação, eu começaria com um ciclo curto, sem transformar o primeiro resultado em meta anual.",
        ],
        bullets: [
          "Semana 1 — hipótese: escolha um fluxo, registre baseline, usuários, limites e o ganho esperado.",
          "Semana 2 — observação: acompanhe o trabalho completo, incluindo revisão, espera, exceções e suporte.",
          "Semana 3 — realocação: decida qual parte da capacidade aparente merece virar valor, qualidade, resiliência ou tempo humano.",
          "Semana 4 — compromisso: revise a meta, identifique responsável, evidência mínima e data da próxima revisão.",
        ],
        quote:
          "O ciclo não prova causalidade nem elimina sazonalidade, seleção de tarefas ou efeito de novidade. Ele cria uma conversa melhor do que assumir que o ganho de uma demonstração já representa a capacidade estável do sistema.",
      },
      {
        heading: "A liderança decide o que a organização fará com o ganho",
        paragraphs: [
          "Ferramentas podem reduzir esforço. Processos podem remover espera. Pessoas podem aprender e ampliar o que conseguem realizar. Nenhuma dessas mudanças escolhe sozinha a próxima ambição da empresa.",
          "Essa escolha pertence à liderança: que problema merece a nova capacidade, que qualidade não será negociada, que risco precisa de recursos e quanto espaço a equipe conservará para aprender. Uma meta revisada torna essa escolha explícita e permite que ela seja discutida antes de virar pressão distribuída.",
          "Na sua organização, quando uma equipe passa a executar mais, quem decide se o ganho vira volume, valor, qualidade, resiliência ou capacidade humana? Se você quer conduzir essa revisão com sua liderança, conselho ou equipe, [converse comigo sobre advisory, palestras ou uma jornada de transformação com IA](https://fernandoparreiras.com.br/contato/).",
        ],
      },
      {
        heading: "Fontes e natureza do texto",
        paragraphs: [
          "1. [DORA — State of AI-assisted Software Development 2025](https://dora.dev/research/2025/dora-report/). O relatório apresenta a IA como amplificadora das forças e fragilidades do sistema organizacional. Resultados são baseados no desenho e nas amostras do programa DORA; não demonstram ganho causal universal para toda ferramenta, equipe ou empresa.",
          "2. [DORA — Work in process limits](https://dora.dev/capabilities/wip-limits/). A referência orienta visibilidade do fluxo, limites coerentes com capacidade e medição de lead time e variabilidade. É orientação de entrega de software baseada no programa DORA, não um estudo específico desta proposta de revisão de metas.",
          "3. [Erik Brynjolfsson, Danielle Li e Lindsey R. Raymond — Generative AI at Work](https://www.nber.org/papers/w31161). Estudo com 5.179 agentes de atendimento, publicado posteriormente no Quarterly Journal of Economics. O ganho médio de 14% e a heterogeneidade observada pertencem ao contexto, à tecnologia, ao período e à medida de problemas resolvidos por hora; não devem ser projetados para outras funções sem validação.",
          "4. [Eleanor W. Dillon, Sonia Jaffe, Nicole Immorlica e Christopher T. Stanton — Shifting Work Patterns with Generative AI](https://www.nber.org/papers/w33795). Experimento com 7.137 trabalhadores em 66 empresas; entre usuários ativos, encontrou redução de tempo de e-mail, sem detectar mudança correspondente na quantidade ou composição das tarefas. É working paper e inclui autores vinculados à Microsoft durante o estudo, conforme divulgação dos próprios autores.",
          "5. [METR — Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/). Ensaio randomizado com 16 desenvolvedores e 246 tarefas encontrou aumento de 19% no tempo com as ferramentas avaliadas. Amostra, projetos, tarefas, participantes e ferramentas limitam a generalização.",
          "6. [METR — We are Changing our Developer Productivity Experiment Design](https://metr.org/blog/2026-02-24-uplift-update/). Atualização de fevereiro de 2026 sobre um experimento posterior com 57 desenvolvedores e mais de 800 tarefas. A METR considera provável que a aceleração tenha aumentado, mas classifica a evidência sobre seu tamanho como muito fraca por seleção de participantes e tarefas, mudança de remuneração e imprecisão na medição de trabalho paralelo com agentes.",
          "7. [METR — Measuring the Self-Reported Impact of Early-2026 AI on Technical Worker Productivity](https://metr.org/blog/2026-05-11-ai-usage-survey/). Pesquisa com 349 trabalhadores técnicos discute a diferença entre velocidade percebida e valor criado e registra limitações de seleção, autorrelato e comparabilidade. Não substitui medição causal de uma equipe específica.",
          "8. [NIST — AI Risk Management Framework Core](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/). Framework voluntário para governar, mapear, medir e gerenciar riscos de IA, incluindo objetivos, benefícios, custos, benchmarks, monitoramento e reavaliação. Não certifica sistemas nem valida o modelo proposto neste artigo.",
          "9. [Google SRE — Example Error Budget Policy](https://sre.google/workbook/error-budget-policy/). Exemplo publicado de política que equilibra confiabilidade e velocidade de mudança. Reflete um contexto operacional específico e não constitui padrão obrigatório para outros setores.",
          "A estrutura das quatro escolhas de alocação, os seis campos de revisão, o conjunto de evidências e o ciclo de 30 dias são síntese autoral de Fernando Parreiras para reflexão e prática profissional. Não constituem metodologia cientificamente validada, promessa de produtividade, recomendação trabalhista ou garantia de resultado comercial.",
        ],
      },
      {
        heading: "Nota editorial e de responsabilidade",
        paragraphs: [
          "Este artigo é conteúdo informativo sobre estratégia, liderança, metas, capacidade organizacional e adoção de inteligência artificial. Não constitui aconselhamento jurídico, regulatório, trabalhista, financeiro, de segurança, gestão ou investimento para um contexto específico. Metas e métricas precisam ser adaptadas à estratégia, às pessoas afetadas, ao setor e às responsabilidades de cada organização.",
          "Pesquisa, triagem, estrutura e redação tiveram assistência de IA. Fernando Parreiras responde pela orientação editorial publicada e mantém interesse profissional e comercial em estratégia, liderança, produtos, arquitetura, advisory, formação, palestras e transformação com IA. Corte das fontes e revisão factual assistida: 24/11/2026. Versão preparada sob autorização editorial antes da primeira publicação pública, preservando a agenda de 08/12/2026 e sem revisão humana independente adicional.",
        ],
      },
    ],
  },
  {
    slug: "autonomia-profissional-tambem-e-saber-pedir-revisao",
    title: "Autonomia profissional também é saber pedir revisão",
    excerpt:
      "Quem ganha autonomia aprende a reconhecer quando uma decisão precisa de outro olhar. O pedido de revisão funciona melhor quando chega antes do compromisso, aponta a dúvida e diz quem pode decidir.",
    track: "carreira-ia",
    category: "Carreira com IA",
    format: "Ensaio prático",
    tags: ["autonomia profissional", "revisão entre pares", "julgamento com IA"],
    readingMinutes: 8,
    publishedAt: "2026-12-12",
    updatedAt: "2026-12-12",
    scheduledAt: "2026-12-12T09:00:00-03:00",
    image: "/images/em-cena/fernando-parreiras-palestra-microfone-1600.webp",
    imageAlt: "Fernando Parreiras falando ao microfone.",
    nature:
      "Reflexão autoral sobre autonomia profissional, revisão entre pares e responsabilidade por decisões em equipes que trabalham com IA.",
    cta: {
      label: "Levar esta conversa à sua equipe",
      href: "/contato/",
    },
    content: [
      {
        heading: "O melhor momento para pedir revisão é quando ela ainda pode mudar a decisão",
        paragraphs: [
          "Imagine que você esteja terminando uma proposta para um cliente. A solução está bem explicada e a IA ajudou a organizar o cronograma. Sobrou uma dúvida: o prazo apresentado pressupõe que o cliente libere acesso aos dados na primeira semana. Ninguém confirmou essa condição. Você pode passar mais uma hora melhorando os slides ou usar dez minutos para descobrir quem consegue validar a premissa.",
          "Quando a dúvida aparece, o resultado ainda parece perto de ficar pronto. A tentação é resolver tudo primeiro, enviar para alguém dar uma olhada e interpretar o silêncio como concordância. Nesse ponto, a revisão chega tarde. Às vezes, a proposta já ganhou um prazo no calendário e o cliente já ouviu uma promessa.",
          "Autonomia profissional inclui saber interromper esse caminho no momento em que ainda há escolha. Quem pede uma revisão específica continua conduzindo o trabalho e dá à outra pessoa condições de contribuir.",
        ],
        quote: "Um bom pedido de revisão chega enquanto ainda dá tempo de mudar a decisão.",
      },
      {
        heading: "Descubra qual ajuda você precisa",
        paragraphs: [
          "Liu e colegas estudaram diferentes formas de buscar ajuda no trabalho. Em um estudo de campo e três experimentos com cenários, distinguiram o pedido de orientação para resolver um problema do pedido para que alguém entregue a solução. No estudo de campo, cada forma se relacionou de modo diferente com a percepção de competência e com avaliações de desempenho. Em outro estudo, Geller e Bamberger acompanharam 110 profissionais recém-contratados de atendimento e não encontraram um efeito geral de pedir ajuda sobre o desempenho. As associações variaram conforme a lógica do pedido.",
          "Se a decisão está no seu mandato e falta um método, peça um critério e aplique-o. Se falta uma informação que só outra área tem, peça a verificação daquela premissa. Se a autorização pertence a outra pessoa, leve a decisão a ela com a melhor recomendação que você consegue formular. Em uma urgência, peça ajuda imediatamente pelo canal indicado, mesmo que ainda faltem detalhes.",
          "Essa distinção ajuda quem está começando ou mudou de área. Uma dúvida sobre critério pode virar aprendizado para a próxima entrega. Uma autoridade que você não possui precisa ser identificada mesmo quando você já sabe qual alternativa recomendaria.",
        ],
      },
      {
        heading: "Use o impacto da decisão para escolher o momento",
        paragraphs: [
          "Um rascunho interno que pode ser corrigido em minutos permite experimentar e voltar com algo concreto. Uma recomendação que outras áreas usarão para organizar seu trabalho pede revisão enquanto método e premissas ainda podem mudar. Uma entrega que envolve dados sensíveis, dinheiro ou um compromisso externo exige os responsáveis definidos para o contexto antes de qualquer ação.",
          "Para escolher a hora, imagine a correção depois da entrega. Quem teria de refazer seu trabalho? Quem receberia a informação ou arcaria com o erro? Se o custo cair sobre outras pessoas, dê a elas ou às pessoas encarregadas de protegê-las uma oportunidade real de participar. Combine o prazo da revisão antes de prometer o prazo da entrega.",
          "A IA pode apontar perguntas, simular objeções e comparar alternativas. Ela não conhece necessariamente as condições de um acordo nem tem autoridade para liberar uma proposta. Quando a dúvida está em uma fonte interna, num limite de acesso ou numa responsabilidade formal, procure a pessoa ou o registro competente pelo canal permitido.",
        ],
      },
      {
        heading: "Escreva o pedido em quatro linhas",
        paragraphs: [
          "Um pedido curto dá ao revisor uma maneira de começar. Se o documento for longo, indique a página, a célula, a decisão ou o trecho que merece atenção.",
        ],
        bullets: [
          "Decisão que preciso tomar. Diga o que será enviado, alterado ou escolhido e até quando.",
          "Minha recomendação. Explique a opção preferida e compartilhe uma evidência acessível ao revisor.",
          "Dúvida que muda o resultado. Diga exatamente o que merece contestação ou confirmação e por quê.",
          "O que preciso de você. Especifique se procura orientação, checagem técnica ou aprovação formal e combine o retorno.",
        ],
      },
      {
        heading: "A proposta fica melhor antes de ganhar mais slides",
        paragraphs: [
          "No exemplo da proposta, o pedido poderia ser: “Quero fechar o prazo até amanhã às 11h. Minha recomendação é manter a data apenas se os acessos forem liberados na primeira semana. O plano de implantação está na página quatro. Você consegue confirmar com o cliente se essa premissa é realista ou sugerir um prazo condicionado?”",
          "A pessoa que conhece a implantação pode avaliar a dependência. Quem tem autoridade comercial decide se a proposta pode incluir a condição e como comunicá-la. Se o acesso ainda não tiver sido confirmado, uma alternativa é propor duas etapas: uma data para o diagnóstico e uma estimativa de implementação condicionada ao que o diagnóstico mostrar.",
          "O trabalho de quem pediu revisão continua depois da resposta. Vale registrar a premissa corrigida, atualizar a recomendação, procurar o responsável pela aprovação quando necessário e avisar quem depende da versão final. Na próxima proposta, a dependência passa a ser uma pergunta de início de projeto.",
        ],
      },
      {
        heading: "Lideranças também precisam mostrar o que a revisão mudou",
        paragraphs: [
          "Pedir revisão tem um custo social quando as dúvidas são recebidas com impaciência ou usadas para avaliar a pessoa inteira. Em um estudo de campo de 51 equipes de uma empresa industrial, Amy Edmondson encontrou uma associação entre segurança psicológica e comportamentos de aprendizagem. O recorte ajuda a entender por que dar permissão para perguntar no papel pode ser insuficiente.",
          "Em um experimento de campo longitudinal, Coutifaris e Grant encontraram maior segurança psicológica depois de um ano em equipes cujos líderes foram designados aleatoriamente a compartilhar críticas que haviam recebido sobre o próprio trabalho. Pedir feedback, por si só, não produziu o mesmo efeito naquele estudo.",
          "Uma aplicação simples é mostrar uma decisão recente que mudou depois de uma boa pergunta e dizer o que a equipe fará de modo diferente. Em equipes que usam IA, vale também tornar explícito quem orienta, quem revisa e quem autoriza as decisões com consequências relevantes. Assim, alguém que acabou de entrar pode procurar a pessoa certa sem depender de conhecer a hierarquia inteira.",
        ],
      },
      {
        heading: "O que você aprende depois do retorno",
        paragraphs: [
          "Escolha uma entrega desta semana que ainda possa mudar. Antes de enviá-la, identifique a premissa mais importante que você não consegue validar sozinho. Peça uma revisão delimitada, escute o motivo da observação e escolha o que ajustar. Ao fechar a entrega, anote a pergunta que faria mais cedo da próxima vez.",
          "Em qual decisão do seu time uma pergunta antecipada evitaria a próxima rodada de retrabalho? Se quiser levar o tema para uma formação, uma palestra ou uma conversa de liderança sobre autonomia e adoção de IA, [fale comigo pelo site](https://fernandoparreiras.com.br/contato/).",
        ],
      },
      {
        heading: "Fontes e natureza do texto",
        paragraphs: [
          "1. [Yihao Liu e colegas — Asking how to fish vs. asking for fish](https://onlinelibrary.wiley.com/doi/10.1111/peps.12479). Estudo de campo e três experimentos com cenários sobre tipos de pedido de ajuda no trabalho, percepções de competência e avaliações de desempenho. A pesquisa não estabelece que um tipo de pedido seja sempre preferível em qualquer contexto.",
          "2. [Dvora Geller e Peter A. Bamberger — The impact of help seeking on individual task performance](https://pubmed.ncbi.nlm.nih.gov/22082458/). Estudo prospectivo com 110 profissionais recém-contratados de atendimento ao cliente, com resultados que variaram conforme a lógica de busca de ajuda. O recorte limita a extrapolação para outras funções.",
          "3. [Amy Edmondson — Psychological Safety and Learning Behavior in Work Teams](https://web.mit.edu/curhan/www/docs/Articles/15341_Readings/Group_Performance/Edmondson%20Psychological%20safety.pdf). Estudo de campo de 51 equipes em uma empresa industrial. A associação observada entre segurança psicológica e aprendizagem não estima o efeito de um modelo específico de revisão em outras organizações.",
          "4. [Constantinos G. V. Coutifaris e Adam M. Grant — Taking Your Team Behind the Curtain](https://pubsonline.informs.org/doi/10.1287/orsc.2021.1498). Pesquisa sobre comportamentos de liderança, com experimento de campo longitudinal que distingue compartilhar críticas recebidas de apenas solicitar feedback. O efeito avaliado foi a segurança psicológica no contexto do estudo.",
          "5. [NIST — AI Risk Management Framework 1.0, Core](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/). Os itens Govern 3.2 e Map 3.5 orientam a diferenciação de papéis e a definição de processos de supervisão humana em sistemas de IA. A referência é um framework voluntário, e sua aplicação a pedidos de revisão neste artigo é uma leitura prática.",
          "A proposta em quatro linhas, os critérios de impacto e o caso comercial são uma síntese editorial para uso prático. O caso é hipotético.",
        ],
      },
      {
        heading: "Nota editorial e de responsabilidade",
        paragraphs: [
          "Este ensaio tem finalidade informativa. Pedidos de revisão e decisões devem seguir as responsabilidades e as regras da organização, especialmente quando envolvem dados, clientes ou compromissos formais.",
          "Pesquisa, estrutura, redação e checagem factual em 28/11/2026 tiveram assistência de IA, sem revisão humana independente adicional. Fernando Parreiras mantém interesse profissional e comercial em liderança, formação, palestras, advisory e adoção de IA. A versão integra a reserva editorial autorizada para publicação em 12/12/2026.",
        ],
      },
    ],
  },
  leadershipLearningFromErrorArticle,
  careerContributionReviewArticle,
  meaningfulWorkAfterNoveltyArticle,
  nextCycleForecastArticle,
];
