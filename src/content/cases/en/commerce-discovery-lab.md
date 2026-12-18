---
locale: en
slug: commerce-discovery-lab
order: 2
title: Commerce Discovery Lab
eyebrow: Search & Decision Science
description: "A synthetic commerce discovery system connecting search data structures, ranking, recommendations and explicit product metrics."
role: "Search engineering · evaluation · analytics"
year: 2026
dataKind: synthetic
dataLabel: "Seeded synthetic commerce catalog"
question: "How do search indexes and ranking strategies change relevance, computational cost and product decisions?"
repoUrl: https://github.com/J0BS013/commerce-discovery-lab
image: /images/projects/commerce-discovery-lab.png
socialImage: /social/commerce-discovery-lab.png
imageAlt: Commerce Discovery Lab interface comparing lexical and hybrid search results.
sourceCommit: 9b6e7dfe5d69f380fb559e6144b2c6a25313bd6b
evidence:
  - label: "Validation"
    value: "76 passing tests"
  - label: "Retrieval"
    value: "Equivalent candidate sets"
  - label: "Experiment"
    value: "User-level simulated A/B"
scope:
  - "Synthetic data and local measurements; the demo runs locally."
---

## Decision and context

Commerce Discovery Lab connects product discovery algorithms with reproducible evaluation and product analytics. I built the system with AI coding assistance, covering the Python engine, API, Streamlit interface, synthetic data, tests and analytical contracts. The repository documents the implementation and its tradeoffs.

## Approach

The core implements a hash-map catalog, inverted index, BM25 scoring, a trie for autocomplete, bounded-heap Top-K selection, an LRU cache and a graph of items purchased together. Exact scan and indexed retrieval share matching semantics and hard stock, category and price filters. Cooccurrence and popularity use complete training orders before the temporal cutoff.

FastAPI serves the snapshot loaded at startup. Search and recommendation exposures receive distinct IDs, and demo clicks reference the served product. An append-only JSONL log enforces idempotence across retries and restarts. DuckDB materializes query, impression, purchase and daily marts with explicit grains and source labels.

## Measured evidence

GitHub Actions passed 76 tests on Ubuntu and 76 on Windows at the source commit below. The tiny test set contained 11 query templates. Lexical and hybrid ranking each measured 0.900 NDCG@10. On the larger demo, recommendation HitRate@10 was zero across 577 eligible sessions.

The local demo benchmark measured warm p95 retrieval latency of 205.274 ms for a catalog scan and 2.089 ms for the inverted index with equivalent outputs. Full sort was faster than the heap on that workload, while the heap allocated less memory. Hardware, inputs and timing protocol are recorded with the runs.

## Experiment and corrections

The optional simulator assigns synthetic users to lexical or hybrid once by a stable hash. Its primary measure is a purchase per assigned user in a fixed window, including inactive users. The demo run measured a +0.17 percentage point difference with a 95% interval from −1.64 to +1.99 points. Neither group reached the planned sample size.

The first remote CI failed while installing uv because the action lacked the pinned version's checksum. Explicit official checksums for Linux and Windows resolved the failure. Optional typo recovery improved the controlled typo slice, but also produced results for queries without judged positives. Category affinity tied the hybrid baseline.

## Limits and local reproduction

The catalog repeats controlled product types, and synthetic exposure choices skew popularity. These measurements establish behavior under the stated protocol. They support no claim about production conversion or real customer relevance.

The repository README provides commands to generate data, run evaluation and benchmarks, refresh analytics and start Docker Compose. The interactive demo remains local. Public reviewers can inspect the code, CI, screenshots and documented outputs.

## Next step

Use a licensed catalog and independently judged queries to test whether the observed relevance and memory tradeoffs hold under a broader workload.
