# Instruções para agentes

Site pessoal de Fernando Parreiras: React, Vite e Netlify, sem CMS. O repositório é **público**. Leia o [README.md](README.md) para stack, rotas e estrutura; este arquivo traz só o que muda a forma de trabalhar.

## Antes de começar

- `main` é produção. Trabalhe em branch `codex/<assunto>` e integre por PR.
- Confira worktrees e PRs abertos do mesmo assunto ou slug antes de produzir, para não duplicar a fila editorial.
- Não versione segredos nem dados de leads. `.env.example` lista só os nomes das variáveis.

## Conteúdo e agendamento

- O site é estático e só conhece a data do build: um artigo agendado aparece apenas quando há um build depois do `scheduledAt`.
- O workflow `publicacao-editorial-diaria.yml` dispara esse build. O cron do GitHub pode atrasar horas, então ausência logo após o horário não prova falha.
- A fila aprovada fica em `src/data/scheduledArticles.js`. Contrato, critérios e agenda: [docs/knowledge/editorial-calendar.md](docs/knowledge/editorial-calendar.md).
- Texto novo, mudança de data e publicação exigem aprovação de Fernando. Integrar no código não equivale a publicar.
- Para testar uma data futura, use `KNOWLEDGE_BUILD_AT` no build; não altere as datas da fila.

## Áreas sensíveis

- `netlify.toml`: a CSP das rotas é restritiva e a exceção vale só para `/presentations/*`. Não a amplie para resolver um erro pontual.
- `netlify/functions/`: captação com consentimento, idempotência e retenção. Leia [docs/docks-lead-capture.md](docs/docks-lead-capture.md) antes de mudar.

## Validação

```bash
npm ci
npm test
npm run lint
npm run build
```

O workflow `validate.yml` roda os mesmos comandos em todo PR. Em mudança visual, confira também desktop, celular e navegação por teclado.
