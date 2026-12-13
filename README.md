# jev-extract

**Turn documents into typed records by paying for each document read once and asking many constrained questions in parallel.**

[![Tests](https://github.com/gbesse/jev-extract/actions/workflows/test.yml/badge.svg)](https://github.com/gbesse/jev-extract/actions/workflows/test.yml) ![MIT](https://img.shields.io/badge/license-MIT-blue) ![Node](https://img.shields.io/badge/node-22%2B-green) ![Public alpha](https://img.shields.io/badge/status-public_alpha-orange)

## 30-second offline quick start

```sh
git clone https://github.com/gbesse/jev-extract.git && cd jev-extract
npm install && npm run demo
```

The probabilities are synthetic fixtures.

## Call real Jev

Set `TYPESAFE_API_KEY` for a reviewed adapter sending paid requests to `api.typesafe.ai`. This alpha deliberately leaves the live adapter unwired; `npm run live-smoke` makes zero requests and states that boundary.

## Library and integration

Import `extract`, `estimate`, `candidates`, `packingPlan`, and `aggregate`. The CLI provides `estimate` and a fake-backed `run`; the library result contains a record, provenance for every field, usage, and an exact document/schema cache key.

## How it decides

`enum` becomes choice, `flag` noul, `level` score, and `candidate` a choice over deterministic regex matches. Dates, amounts, emails, identifiers, and references are never generated. `absent` adds a paired presence question. Packs remain below configured request/state limits; long documents are chunked, and `first`, `any`, `all`, `max_probability`, or deterministic `majority` aggregate in code.

## Boundaries

No PDF, OCR, directory/CSV reader, persistent resume store, or live transport ships in this alpha. Convert those inputs upstream. Regex candidate quality bounds extraction quality; chunking can remove context; thresholds and fixture probabilities are illustrative. Jev is sensitive to irrelevant state. No live benchmark is claimed.

## Shareable demo report

Run `npm run demo:report` to capture this repository’s bundled example as one JSON object with the project purpose, version and complete demo output. The command fails if the demo fails, so the report is useful when sharing a reproducible first look or reporting unexpected behavior. The bundled demo’s data and safety boundaries still apply.

## Validation

Run `npm run check && npm run typecheck && npm test && npm run demo`. CI runs them on Node 22 and 24.

## Related projects

[DecisionPacks](https://github.com/gbesse/decisionpacks), [Question Forge](https://github.com/gbesse/question-forge), and [jev-codebook](https://github.com/gbesse/jev-codebook) complement schema and question design.

Independent project; not affiliated with TypeSafe AI. [API documentation](https://docs.typesafe.ai/api) · [Jev 1.13 model notes](https://docs.typesafe.ai/model-jaggedness/jev-1.13/)

## Contrôle d’adoption · Adoption check · Comprobación de adopción

[Français : essayer un cas concret](examples/adoption-check.md) · [English: try a concrete case](examples/adoption-check.md) · [Español: pruebe un caso concreto](examples/adoption-check.md).


## 2026-11-05 — FR / EN / ES

FR : Le découpage UTF-16 conserve les paires de substitution et refuse les tailles invalides (2..1000000). Les candidats exposent désormais les offsets du document entier, vérifiables par slice ; pas de changement de langue des données.

EN: UTF-16 chunking preserves surrogate pairs and rejects invalid sizes (2..1000000). Candidates now expose whole-document offsets verifiable by slice; data language is preserved.

ES: La división UTF-16 conserva pares sustitutos y rechaza tamaños inválidos (2..1000000). Los candidatos exponen posiciones del documento completo verificables con slice; se conserva idioma de datos.


## 2026-11-12 — FR / EN / ES

FR : Conserver les résultats scalaires any/all/majority dans le record final d’extraction.

EN: Preserve scalar any/all/majority aggregation results in the final extraction record.

ES: Conservar resultados escalares any/all/majority en registro final de extracción.


## Mise à jour / Update / Actualización

Réutilise les correspondances candidates dans la compilation et choisit le meilleur score fini en un seul passage. Les égalités conservent le premier résultat.

Reuse candidate matches and scan finite probabilities once. Ties still retain the first answer.

Reutilizar coincidencias de candidatos y recorrer una vez las probabilidades finitas. Los empates conservan la primera respuesta.
