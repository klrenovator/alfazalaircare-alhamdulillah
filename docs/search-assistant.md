# Universal air-cond search and AI assistant

One field in the homepage hero, a results page at `/search`, and an assistant that
answers follow-up questions — in English, Bahasa Malaysia and Simplified Chinese,
from the site's own published content.

Everything here works with **no API key and no paid service**. The optional
language-model layer is off unless an operator deliberately turns it on, and the
cost of doing so is set out below before anyone enables it.

---

## 1. What a visitor gets

| Surface | URL (EN / MS / ZH) | Behaviour |
| --- | --- | --- |
| Hero search | `/`, `/ms`, `/zh` | Long field, live suggestions, recent searches, `/` keyboard shortcut, trilingual placeholder |
| Results | `/search?q=…`, `/ms/search?q=…`, `/zh/search?q=…` | Intent-aware answer card, grouped results, follow-up questions, CTA row, assistant |
| Autocomplete | `/api/search?mode=suggest&q=…` | Four highest-confidence pages plus matching popular queries |
| Assistant | `/api/assistant` | Grounded answer, clarifying question, source links, follow-up chips |
| Insights | `/api/search/insights` | Top and zero-result queries; closed unless a token is configured |

The results page is **noindex, follow** (it is infinite and query-dependent);
every page it links to is indexable and canonical.

## 2. Architecture

```
lib/search/docs.ts       build-time index: ~230 documents × 3 locales
lib/search/engine.ts     tokeniser, inverted index, scoring, intent, answers
lib/search/concepts.ts   cross-language concepts (not cold / tidak sejuk / 不冷)
lib/search/text.ts       normalisation, CJK bigrams, edit distance
lib/search/i18n.ts       all interface copy, popular queries, kind labels
lib/search/types.ts      shared types
lib/search/analytics.ts  structured log line + per-instance counters
lib/ai/assistant.ts      deterministic answer, optional model, clarifying questions
lib/ai/provider.ts       provider adapter, monthly request budget, hard off switch
```

**Index.** `docs.ts` imports the content directory (services, problems, brands,
blog, site FAQs, pricing groups, live tools, published areas, hub pages) and
extracts, per locale: title, one-sentence summary, searchable body, curated
keywords, concept ids, and an `answer` payload copied verbatim from the page —
causes, safe checks, what the technician tests, what the job includes, published
starting rates, two FAQs, the page's own safety notice, and its closing guidance.

Nothing is generated at query time. The search cannot invent a cause, a price or
a service, because the only text it can return is text that already exists on a
page it links to.

**Matching.** Query → normalise (lowercase, strip accents, split `1.5hp` into
`1` `5` `hp`) → tokenise (Latin words, plus CJK characters, bigrams and short
phrases) → drop stopwords → exact, prefix and one-edit-fuzzy matching against an
inverted index of titles, keywords and bodies → phrase bonus → concept expansion
(`tidak sejuk` matches `not cold` and `不冷`) → brand detection → intent
classification → kind boosts (the fault page outranks an article that mentions the
fault; a price question lifts the price pages) → relevance floor at 16 % of the
top score, maximum twelve results.

**Answers.** The first result carries its own answer payload, so the card under
the field always matches the page it links to. Prices are labelled as published
starting rates and are followed by the written-quotation note. Fault queries add
the inspection notice; a query describing burning, smoke, sparks or a hot plug
adds a stop-use warning before anything else.

**Assistant.** `askAssistant` retrieves with the same engine, then composes a
localised answer from that payload. It asks one clarifying question when the
answer genuinely depends on missing detail (brand and horsepower for a fault,
room size and sun for sizing, unit count for a price). The conversation is kept
in `sessionStorage`, so a follow-up survives a navigation; the results page
passes its query as `contextQuery` so a follow-up keeps its thread.

## 3. Accuracy rules enforced in code

- Every hit links to an existing page; hrefs come from `lib/i18n/routes.ts` and
  the tool registry, never from the query.
- Prices come only from `unitPriceTable`; the note that they are starting rates
  confirmed in writing is attached to every price block.
- No diagnosis is stated as certain: fault pages carry `next: INSPECTION_NOTE`
  ("the technical team confirms the actual fault on site… no booking or arrival
  time is agreed until they contact you").
- Safety: the smoking/burning/sparking/hot-plug query class gets a stop-use
  notice in all three languages, and pages with a `safety` field surface it.
- Search never books anything and collects no personal data. The assistant
  points to the contact form or WhatsApp, where photos and details are handled by
  the existing quote flow.

## 4. The optional model layer

Default state: **off**. With no environment variables the assistant answers from
the deterministic layer, and `/api/assistant` reports `engine.enabled: false`.

To enable it, set the variables documented in `.env.example`:

```
ASSISTANT_PROVIDER=openai | gemini
ASSISTANT_MODEL=<exact model id>
ASSISTANT_API_KEY=<server-side key>
ASSISTANT_MONTHLY_REQUEST_CAP=500
ASSISTANT_MONTHLY_CAP_USD=5
```

Behaviour when enabled:

1. The system prompt contains the retrieved pages as its **only** material and a
   list of prohibitions (no invented prices, warranties, certifications, phone
   numbers, arrival times; no certain diagnosis; no booking confirmation).
2. The model's reply is paired with the same real links the deterministic answer
   would have used.
3. Any error, timeout (12 s) or budget stop silently falls back to the
   deterministic answer — the visitor never sees a failure.

### Cost, before you switch it on

The model reads roughly 1,200–1,600 input tokens (retrieved material plus rules)
and writes at most 420 output tokens per question. Multiply by your provider's
current per-million-token prices:

```
cost per question ≈ (input tokens / 1,000,000 × input price)
                  + (output tokens / 1,000,000 × output price)
```

*Example only — confirm the provider's live prices before relying on this:* at
\$0.40 per million input tokens and \$1.60 per million output tokens, a question
costing 1,500 in / 300 out is about **\$0.0011**. A thousand questions in a month
is about **\$1.10**.

Guardrails:

- `ASSISTANT_MONTHLY_REQUEST_CAP` is a hard stop in code: at the cap the
  assistant reverts to the deterministic answer. It counts per server instance,
  so treat it as a belt; the provider-side spend limit is the braces — set one.
- `ASSISTANT_MONTHLY_CAP_USD` is documentation for the operator and is reported
  in `/api/assistant` responses; it does not itself stop calls.
- Remove `ASSISTANT_API_KEY` to disable the layer instantly, with no deploy.

**We have not enabled this, and no key is configured.** The feature ships fully
working without it.

## 5. Analytics

Every full search writes one structured line to the server log:

```json
{"type":"search.query","q":"aircon not cold","locale":"en","intent":"problem","results":9,"mode":"page"}
```

Vercel → Project → Logs can filter on `search.query`. `/api/search/insights`
returns the top and zero-result queries for the current server instance when
`SEARCH_INSIGHTS_TOKEN` is set and the request sends
`authorization: Bearer <token>`; with the variable unset it returns 404.

Zero-result queries are the useful signal: they name what the site still has to
answer. There is no third-party analytics dependency and no cookie.

## 6. Verification

```bash
./node_modules/.bin/tsc --noEmit
./node_modules/.bin/eslint .
./node_modules/.bin/next build

curl 'http://127.0.0.1:3310/api/search?locale=en&q=aircon+not+cold'
curl 'http://127.0.0.1:3310/api/search?locale=zh&q=%E7%A9%BA%E8%B0%83%E4%B8%8D%E5%86%B7'
curl -X POST http://127.0.0.1:3310/api/assistant \
  -H 'content-type: application/json' \
  -d '{"question":"why is my indoor unit dripping at night?","locale":"en","contextQuery":"aircon leaking water"}'

node .qa/audit-full.mjs     # expect 0 issues
node .qa/a11y.mjs           # includes /search in three locales
```

## 7. Known limits

- **Lexical, not vector.** Cross-language recall comes from the concept table, so
  a synonym that is not in `lib/search/concepts.ts` will not match across
  languages. Adding a concept is a two-line change.
- **Per-instance counters.** Serverless recycling resets the analytics counters
  and the assistant request budget; the log line is the durable record.
- **No file upload in the assistant.** Photos go through the existing contact
  form and WhatsApp, where the team already handles them.
- **Search pages are noindex.** They are a utility, not a landing page; the
  topics they surface are already covered by indexable pages.
