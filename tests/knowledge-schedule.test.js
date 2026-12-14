import assert from "node:assert/strict";
import test from "node:test";
import {
  editorialArticles,
  getPublishedArticles,
} from "../src/data/articles.js";
import { scheduledArticles } from "../src/data/scheduledArticles.js";

const EXPECTED_SCHEDULE = [
  ["dia-seguinte-primeira-venda", "2026-09-02T09:00:00-03:00"],
  ["ai-native-product-lead-nova-profissao", "2026-09-02T09:23:00-03:00"],
  ["redesenhar-o-valor-que-voce-entrega-com-ia", "2026-09-10T09:00:00-03:00"],
  ["saber-quando-parar-uma-ia", "2026-09-10T13:46:00-03:00"],
  ["faculdade-curso-certificacao-ou-projeto", "2026-09-14T09:00:00-03:00"],
  ["servico-e-o-novo-software", "2026-09-15T13:35:00-03:00"],
  [
    "competencias-que-sobrevivem-a-uma-mudanca-de-carreira",
    "2026-09-18T09:00:00-03:00",
  ],
  [
    "fde-forward-deployed-engineer-carreira-ia",
    "2026-09-20T13:30:00-03:00",
  ],
  [
    "equipes-com-agentes-de-ia-ainda-precisam-de-responsabilidade-humana",
    "2026-09-22T09:00:00-03:00",
  ],
  [
    "liderar-quando-toda-area-pode-criar-software",
    "2026-09-24T09:00:00-03:00",
  ],
  [
    "plano-de-90-dias-para-uma-transicao-profissional-com-ia",
    "2026-09-26T09:00:00-03:00",
  ],
  ["profissional-ti-custo-total-da-ia", "2026-10-04T09:00:00-03:00"],
  [
    "rea-e-a-nova-lideranca-quando-qualquer-pessoa-pode-comecar-um-software",
    "2026-10-14T09:00:00-03:00",
  ],
  ["aprender-com-ia-sem-terceirizar-o-proprio-aprendizado", "2026-10-22T09:00:00-03:00"],
  ["decisoes-com-ia-precisam-de-um-caminho-de-volta", "2026-10-26T09:00:00-03:00"],
  ["um-bom-acordo-vale-mais-que-mais-uma-instrucao-para-a-ia", "2026-10-30T09:00:00-03:00"],
  ["documentar-uma-decisao-e-cuidar-de-quem-vem-depois", "2026-11-03T09:00:00-03:00"],
  ["agilidade-ia-sdlc-fluxo-completo", "2026-11-03T18:10:00-03:00"],
  ["o-que-a-equipe-aprende-quando-so-a-velocidade-e-premiada", "2026-11-07T09:00:00-03:00"],
  [
    "company-brain-quando-a-memoria-da-empresa-comeca-a-decidir",
    "2026-11-08T19:00:00-03:00",
  ],
  ["valor-do-julgamento-com-ia", "2026-11-09T09:00:00-03:00"],
  [
    "produtividade-sem-direcao-acelera-o-desperdicio",
    "2026-11-10T09:00:00-03:00",
  ],
  [
    "mostrar-como-voce-verifica-alem-do-que-produz",
    "2026-11-14T09:00:00-03:00",
  ],
  [
    "conversa-de-carreira-comeca-pelo-problema-nao-pelo-cargo",
    "2026-11-18T09:00:00-03:00",
  ],
  [
    "como-discordar-de-uma-resposta-convincente-da-ia",
    "2026-11-22T09:00:00-03:00",
  ],
  [
    "liderar-transicao-entre-experimentar-e-sustentar",
    "2026-11-26T09:00:00-03:00",
  ],
  [
    "o-valor-de-explicar-uma-decisao-dificil",
    "2026-11-30T09:00:00-03:00",
  ],
  ["o-que-eu-perguntaria-antes-de-investir-na-usina-da-ia", "2026-12-01T22:46:00-03:00"],
  [
    "aprendizagem-de-equipe-precisa-sobreviver-a-troca-de-ferramenta",
    "2026-12-04T09:00:00-03:00",
  ],
  [
    "revisar-metas-quando-a-capacidade-de-execucao-muda",
    "2026-12-08T09:00:00-03:00",
  ],
  [
    "autonomia-profissional-tambem-e-saber-pedir-revisao",
    "2026-12-12T09:00:00-03:00",
  ],
  [
    "o-que-um-erro-bem-discutido-pode-ensinar-a-lideranca",
    "2026-12-16T09:00:00-03:00",
  ],
  [
    "balanco-de-carreira-separar-atividade-entrega-e-contribuicao",
    "2026-12-20T09:00:00-03:00",
  ],
  [
    "trabalho-com-sentido-depois-do-entusiasmo-com-a-ferramenta",
    "2026-12-24T09:00:00-03:00",
  ],
  [
    "preparar-o-proximo-ciclo-sem-transformar-previsao-em-compromisso",
    "2026-12-28T09:00:00-03:00",
  ],
];

test("coleção editorial possui quarenta e um artigos com especiais AI-native, FDE, REA, SDLC, Company Brain e democratização da IA", () => {
  assert.equal(editorialArticles.length, 41);

  const countsByTrack = editorialArticles.reduce(
    (counts, article) => ({
      ...counts,
      [article.track]: (counts[article.track] || 0) + 1,
    }),
    {},
  );
  assert.deepEqual(countsByTrack, {
    "carreira-ia": 13,
    "jovens-futuro": 3,
    "lideranca-negocios": 21,
    "mudanca-carreira": 4,
  });
});

test("fila inclui o especial de SDLC sem deslocar a agenda reconciliada", () => {
  const chronological = [...scheduledArticles].sort(
    (left, right) => new Date(left.scheduledAt) - new Date(right.scheduledAt),
  );

  assert.deepEqual(
    chronological.map((article) => [article.slug, article.scheduledAt]),
    EXPECTED_SCHEDULE,
  );

  assert.equal(
    new Set(chronological.map((article) => article.scheduledAt)).size,
    chronological.length,
  );
});

test("artigos futuros permanecem fora do acervo até o horário agendado", () => {
  const immediatelyBeforeFirstRelease = getPublishedArticles(
    "2026-09-02T11:59:59Z",
  );
  const firstRelease = getPublishedArticles("2026-09-02T12:00:00Z");
  const septemberRelease = getPublishedArticles("2026-09-26T12:00:00Z");
  const octoberRelease = getPublishedArticles("2026-10-04T12:00:00Z");
  const immediatelyBeforeAgilityRelease = getPublishedArticles(
    "2026-11-03T21:09:59Z",
  );
  const agilityRelease = getPublishedArticles("2026-11-03T21:10:00Z");
  const immediatelyBeforeCompanyBrainRelease = getPublishedArticles(
    "2026-11-08T21:59:59Z",
  );
  const companyBrainRelease = getPublishedArticles("2026-11-08T22:00:00Z");
  const completeRelease = getPublishedArticles("2026-11-14T12:00:00Z");
  const nextCycleRelease = getPublishedArticles("2026-11-18T12:00:00Z");
  const immediatelyBeforeNovemberBufferRelease = getPublishedArticles(
    "2026-11-22T11:59:59Z",
  );
  const novemberBufferRelease = getPublishedArticles("2026-11-22T12:00:00Z");
  const immediatelyBeforeLeadershipTransitionRelease = getPublishedArticles(
    "2026-11-26T11:59:59Z",
  );
  const leadershipTransitionRelease = getPublishedArticles(
    "2026-11-26T12:00:00Z",
  );
  const immediatelyBeforeDifficultDecisionRelease = getPublishedArticles(
    "2026-11-30T11:59:59Z",
  );
  const difficultDecisionRelease = getPublishedArticles(
    "2026-11-30T12:00:00Z",
  );
  const immediatelyBeforeDecemberBufferRelease = getPublishedArticles(
    "2026-12-04T11:59:59Z",
  );
  const decemberBufferRelease = getPublishedArticles(
    "2026-12-04T12:00:00Z",
  );
  const immediatelyBeforeGoalsReviewRelease = getPublishedArticles(
    "2026-12-08T11:59:59Z",
  );
  const goalsReviewRelease = getPublishedArticles("2026-12-08T12:00:00Z");
  const immediatelyBeforeAutonomyRelease = getPublishedArticles(
    "2026-12-12T11:59:59.999Z",
  );
  const autonomyRelease = getPublishedArticles("2026-12-12T12:00:00Z");
  const immediatelyBeforeLearningFromErrorRelease = getPublishedArticles(
    "2026-12-16T11:59:59.999Z",
  );
  const learningFromErrorRelease = getPublishedArticles("2026-12-16T12:00:00Z");
  const immediatelyBeforeCareerReviewRelease = getPublishedArticles("2026-12-20T11:59:59.999Z");
  const careerReviewRelease = getPublishedArticles("2026-12-20T12:00:00Z");
  const beforeMeaningfulWorkRelease = getPublishedArticles("2026-12-24T11:59:59.999Z");
  const meaningfulWorkRelease = getPublishedArticles("2026-12-24T12:00:00Z");
  const beforeNextCycleRelease = getPublishedArticles("2026-12-28T11:59:59.999Z");
  const nextCycleForecastRelease = getPublishedArticles("2026-12-28T12:00:00Z");

  assert.equal(immediatelyBeforeFirstRelease.length, 6);
  assert.equal(firstRelease.length, 7);
  assert.equal(firstRelease[0].slug, "dia-seguinte-primeira-venda");
  assert.equal(septemberRelease.length, 17);
  assert.equal(octoberRelease.length, 18);
  assert.equal(immediatelyBeforeAgilityRelease.length, 23);
  assert.equal(agilityRelease.length, 24);
  assert.equal(agilityRelease[0].slug, "agilidade-ia-sdlc-fluxo-completo");
  assert.equal(immediatelyBeforeCompanyBrainRelease.length, 25);
  assert.equal(companyBrainRelease.length, 26);
  assert.equal(
    companyBrainRelease[0].slug,
    "company-brain-quando-a-memoria-da-empresa-comeca-a-decidir",
  );
  assert.equal(completeRelease.length, 29);
  assert.equal(
    completeRelease[0].slug,
    "mostrar-como-voce-verifica-alem-do-que-produz",
  );
  assert.equal(nextCycleRelease.length, 30);
  assert.equal(
    nextCycleRelease[0].slug,
    "conversa-de-carreira-comeca-pelo-problema-nao-pelo-cargo",
  );
  assert.equal(immediatelyBeforeNovemberBufferRelease.length, 30);
  assert.equal(novemberBufferRelease.length, 31);
  assert.equal(
    novemberBufferRelease[0].slug,
    "como-discordar-de-uma-resposta-convincente-da-ia",
  );
  assert.equal(immediatelyBeforeLeadershipTransitionRelease.length, 31);
  assert.equal(leadershipTransitionRelease.length, 32);
  assert.equal(
    leadershipTransitionRelease[0].slug,
    "liderar-transicao-entre-experimentar-e-sustentar",
  );
  assert.equal(immediatelyBeforeDifficultDecisionRelease.length, 32);
  assert.equal(difficultDecisionRelease.length, 33);
  assert.equal(
    difficultDecisionRelease[0].slug,
    "o-valor-de-explicar-uma-decisao-dificil",
  );
  assert.equal(getPublishedArticles("2026-12-01T22:45:59-03:00").length, 33);
  assert.equal(
    getPublishedArticles("2026-12-01T22:46:00-03:00")[0].slug,
    "o-que-eu-perguntaria-antes-de-investir-na-usina-da-ia",
  );
  assert.equal(immediatelyBeforeDecemberBufferRelease.length, 34);
  assert.equal(decemberBufferRelease.length, 35);
  assert.equal(
    decemberBufferRelease[0].slug,
    "aprendizagem-de-equipe-precisa-sobreviver-a-troca-de-ferramenta",
  );
  assert.equal(immediatelyBeforeGoalsReviewRelease.length, 35);
  assert.equal(goalsReviewRelease.length, 36);
  assert.equal(
    goalsReviewRelease[0].slug,
    "revisar-metas-quando-a-capacidade-de-execucao-muda",
  );
  assert.deepEqual(immediatelyBeforeAutonomyRelease, goalsReviewRelease);
  assert.equal(autonomyRelease.length, 37);
  assert.equal(
    autonomyRelease[0].slug,
    "autonomia-profissional-tambem-e-saber-pedir-revisao",
  );
  assert.deepEqual(immediatelyBeforeLearningFromErrorRelease, autonomyRelease);
  assert.equal(learningFromErrorRelease.length, 38);
  assert.equal(
    learningFromErrorRelease[0].slug,
    "o-que-um-erro-bem-discutido-pode-ensinar-a-lideranca",
  );
  assert.deepEqual(immediatelyBeforeCareerReviewRelease, learningFromErrorRelease);
  assert.equal(careerReviewRelease.length, 39);
  assert.equal(careerReviewRelease[0].slug, "balanco-de-carreira-separar-atividade-entrega-e-contribuicao");
  assert.deepEqual(beforeMeaningfulWorkRelease, careerReviewRelease);
  assert.equal(meaningfulWorkRelease.length, 40);
  assert.equal(meaningfulWorkRelease[0].slug, "trabalho-com-sentido-depois-do-entusiasmo-com-a-ferramenta");
  assert.deepEqual(beforeNextCycleRelease, meaningfulWorkRelease);
  assert.equal(nextCycleForecastRelease.length, 41);
  assert.equal(nextCycleForecastRelease[0].slug, "preparar-o-proximo-ciclo-sem-transformar-previsao-em-compromisso");
});

test("ativação usa o dia editorial e atualizações não antecedem a publicação", () => {
  for (const article of scheduledArticles) {
    assert.equal(article.scheduledAt.slice(0, 10), article.publishedAt);
    assert.ok(article.updatedAt >= article.publishedAt);
    assert.match(article.scheduledAt, /T(?:09:(?:00|23)|13:(?:30|35|46)|18:10|19:00|22:46):00-03:00$/);
  }
});
