---
locale: en
slug: commerce-discovery-lab
order: 2
title: Commerce Discovery Lab
eyebrow: Search & Decision Science
description: "A product search and recommendation demo that compares relevance, response time and simulated purchase outcomes using reproducible synthetic data."
role: "Search engineering · evaluation · analytics"
year: 2026
dataKind: synthetic
dataLabel: "Seeded synthetic commerce catalog"
question: "How can a store help people find relevant products, and how can we measure whether a search change helps?"
repoUrl: https://github.com/J0BS013/commerce-discovery-lab
image: /images/projects/commerce-discovery-lab.png
socialImage: /social/commerce-discovery-lab.png
imageAlt: Commerce Discovery Lab interface comparing lexical and hybrid search results.
sourceCommit: 9b6e7dfe5d69f380fb559e6144b2c6a25313bd6b
evidence:
  - label: "Validation"
    value: "76 passing tests"
  - label: "Retrieval"
    value: "Same matching products"
  - label: "Experiment"
    value: "User-level simulated A/B"
scope:
  - "Synthetic data and local measurements; the demo runs locally."
---

## What this project is

Commerce Discovery Lab is a product search and recommendation demo built around a synthetic store catalog. People can search, filter by category, price and stock, compare two ways of ordering results, open a product and follow related recommendations.

The project connects that experience to a practical question: does a search change make matching products faster to retrieve, more relevant to the query or more likely to lead to a purchase? It evaluates those questions separately using reproducible data, local performance measurements and a simulated experiment.

## The product problem

A store needs to decide which products to show first. Matching the words in a query is one signal; previous purchases are another. Adding purchase history may change the order without improving relevance. A faster search engine may also return the same products without changing purchase behavior.

I built the lab to make those differences inspectable. The catalog, activity and purchase outcomes are synthetic, so the results describe this controlled environment.

## What I built

With AI coding assistance, I built the Python search engine, a FastAPI service, a Streamlit interface, the synthetic data generator, automated tests and a DuckDB analytical layer. The interface compares lexical search, based on the query's words, with hybrid search, which combines that score with purchase popularity.

The system also suggests search terms and recommends products using a graph of items bought together. Evaluation reports and benchmarks connect the working interface to saved, reproducible measurements. The interactive demo runs locally with Docker Compose.

## How the system works

An inverted index maps words to matching products so a query can avoid scanning the entire catalog. BM25 scores how well each product's text matches the query. The hybrid strategy adds a purchase-popularity signal. Both apply the same stock, category and price filters.

Supporting structures include a hash map for catalog lookup, a trie for completing search prefixes, a bounded heap for selecting the best K results and an LRU cache that retains recently used results. Purchase popularity and relationships between products use only complete training orders before a fixed time cutoff, keeping future purchases out of those signals.

The API loads a verified data snapshot at startup. Displayed results receive identifiers so clicks can be linked to what was actually shown. An append-only JSONL event log prevents retries and restarts from counting the same event twice. DuckDB organizes queries, displayed products and purchases into analytical tables with explicit definitions for what each row represents and where it came from.

## Results and validation

At the referenced source commit, GitHub Actions passed 76 tests on Ubuntu and 76 on Windows. These checks validate implementation behavior; relevance and performance come from separate saved runs.

The small `tiny` test contained 11 distinct query templates. Lexical and hybrid search both scored **0.900 NDCG@10**. This metric measures how closely the first ten results follow the ideal relevance order, giving more weight to useful products near the top; 1 is ideal. Queries without relevant products are excluded from its average and reported separately. The equal scores show no measured relevance advantage for hybrid on this small test.

On the larger `demo` test, recommendation **HitRate@10 was zero across 577 eligible sessions**. This measures the share of sessions in which at least one eligible later purchase appeared among the first ten recommendations. No session met that condition. The result does not establish useful recommendation quality under this protocol and requires further investigation before any rollout.

The local `demo` benchmark measured warm **p95 retrieval latency of 205.274 ms for a catalog scan and 2.089 ms for the inverted index**, with equivalent outputs. p95 is the time at or below which 95% of measured requests completed; warm means the measurement followed a warmup. This covers product retrieval on the documented host and workload, rather than the complete page load. Full sorting was faster than heap selection on that workload, while the heap allocated less memory. The saved reports record hardware, inputs and the measurement protocol.

## What the simulated experiment showed

An optional A/B simulator assigns each synthetic user consistently to lexical or hybrid search. Its primary metric is the share of assigned users who make at least one purchase in a fixed window. Inactive users remain in the denominator, so a group cannot look better simply by excluding people who never searched.

The measured difference was **+0.17 percentage points**, with a **95% confidence interval from −1.64 to +1.99 points**. The interval includes both a decrease and an increase, and neither group reached the planned sample size. The experiment therefore provides no clear evidence that hybrid improves purchase conversion. These outcomes are simulated, not observed customer impact.

## Design choices and corrections

I kept result equivalence checks before timing comparisons, so an apparent speed improvement could not come from silently returning a different answer. I also retained the baseline strategies when adding optional extensions. Typo recovery improved the controlled misspelling set, but also returned products for queries without judged relevant items. Category affinity, which uses a user's previous purchase categories, tied the hybrid baseline.

The first remote continuous-integration run failed while installing uv, the dependency tool, because the pinned version lacked its required checksum. Adding the official Linux and Windows checksums corrected the installation. This was a build correction; the evaluation results remain separate evidence.

## How to interpret the results

The catalog repeats controlled product types, only a small query vocabulary is evaluated, and simulated exposure choices influence popularity. A faster index, passing tests and a working interface do not establish real customer relevance or commercial gains. The next step is a licensed catalog and independently judged queries, followed by validation with real users before making deployment decisions.

## Explore the project

The public repository includes the code, CI history, screenshots and documented results. Its README explains how to generate data, repeat evaluations and benchmarks, refresh analytics and start the local demo with Docker Compose. The demo itself remains local.
