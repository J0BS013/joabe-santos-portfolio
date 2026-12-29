---
locale: en
slug: monetization-strategy-lab
order: 8
title: Monetization Strategy Lab
eyebrow: "Pricing Analytics"
description: "A subscription pricing workspace that reconciles payment movements, tests weekly forecasts on held-out periods, and helps plan a renewal-offer experiment."
role: "Financial metrics · forecasting · experiment design"
year: 2026
dataKind: restricted
dataLabel: "Authorized KKBox competition data, analyzed locally"
question: "What moved subscription payments, and which renewal offer is worth testing?"
repoUrl: https://github.com/J0BS013/monetization-strategy-lab
sourceCommit: 51efa816bd86383a99f8b7f0ff107caeabbe0089
evidence:
  - label: "Financial reconciliation"
    value: "Source and dashboard totals reconciled"
  - label: "Forecast evaluation"
    value: "4 weeks held out"
  - label: "Automated validation"
    value: "69 tests passed"
scope:
  - "Local historical analysis. Public evidence covers the methodology, reconciliation, and tests."
---

## What this project is

At month end, a pricing team can see that payments rose and still have a decision to make. Did customers buy more subscription time, shift to a different plan mix, or pay more for comparable service? Each explanation points to a different investigation.

I built Monetization Strategy Lab to connect that month-end review to an experiment proposal. The workspace brings together reconciled payments, a price–volume–mix bridge, weekly forecast evaluation, and a renewal-offer simulator. I ran it locally using authorized historical KKBox competition transactions.

## What counts as subscription volume?

A customer moving from a 30-day plan to a 90-day plan buys more coverage in a single transaction. Counting transactions alone misses this change. I measure purchased exposure as **nominal plan days divided by 30** and express observed unit price as payments per unit of exposure. That makes durations comparable while preserving the meaning of the source records.

The bridge compares complete months using plan-duration bands and payment methods. For segments present in both months, it calculates the change from total volume first, then the shift in segment shares, and finally the change in observed unit price. Segment entries, exits, and payments outside the core pricing scope complete the bridge. The components reconcile to the movement in total recorded payments.

The gap between listed and paid amounts helps identify where to look. Changes in observed unit price may also reflect offers, payment conditions, or differences in who bought. The historical decomposition gives the team a specific hypothesis to investigate.

<figure class="project-figure monetization-preview">
  <a href="/joabe-santos-portfolio/images/projects/monetization-pricing-preview.jpg"><img src="/joabe-santos-portfolio/images/projects/monetization-pricing-preview.jpg" alt="Pricing Intelligence view with volume, mix, and price components and values withheld." width="1280" height="601" loading="lazy" decoding="async" style="display:block; width:100%; height:auto;"></a>
  <figcaption>Pricing Intelligence. The preview shows the bridge components with competition values withheld.</figcaption>
</figure>

## How I evaluated the forecast

I compared three weekly forecasts: repeating the last observed value, averaging the previous four weeks, and fitting a damped Holt trend. At each historical cutoff I used only the weeks already available at that point. I held out the **final four weeks** to evaluate the selected model separately.

A more elaborate model must reduce validation error relative to the simpler alternative. The dashboard shows the typical absolute miss in source currency, the error relative to payment volume, and the direction of the errors. It displays intervals when enough comparable historical errors are available. This gives a finance partner a planning reference and a way to judge how far actuals can stray from it.

## A valid payment can have an uncertain renewal outcome

Two records on the same day can leave the order of changes to a subscription unresolved. The payment may still belong in the financial close. I classify those renewal outcomes as **unknown** and separately track opportunities whose 30-day window is still open. The denominator used for the renewal rate remains visible.

I matched observable cases against official churn labels. The available transactions end in March 2017. A late-March expiry needs observations into April to complete the project’s outcome window. The exact cutoffs used to generate the released labels also remain unverified. The audit records comparison coverage and reasons for exclusion. [Official KKBox data catalog](https://www.kaggle.com/competitions/kkbox-churn-prediction-challenge/data)

## What renewal test would I run?

The simulator uses a complete historical month as a starting point. It varies the proposed price and the assumed response to show how much exposure could be lost before an increase stops paying off. That sensitivity highlights the assumptions the experiment needs to resolve.

I would randomly assign eligible users to the current offer or an alternative before exposure. **Collections per eligible user** would be the primary metric, including people who received an offer and did not buy. Renewal would be the guardrail. Before launch I would agree with Finance and Retention on the minimum worthwhile gain, the largest acceptable loss in renewal, and the follow-up window. The case delivers the experiment design.

<figure class="project-figure monetization-preview">
  <a href="/joabe-santos-portfolio/images/projects/monetization-scenario-preview.jpg"><img src="/joabe-santos-portfolio/images/projects/monetization-scenario-preview.jpg" alt="Scenario Lab with price and elasticity controls and a theoretical sensitivity matrix." width="1280" height="720" loading="lazy" decoding="async" style="display:block; width:100%; height:auto;"></a>
  <figcaption>Scenario Lab. The colors show the formula’s response to hypothetical price and elasticity assumptions with zero additional exposure loss.</figcaption>
</figure>

## Implementation and validation

I built Python ingestion, dbt metrics and checks on DuckDB, the statistical evaluation, and the six-page Streamlit dashboard. Every refresh writes to a separate database. The dashboard adopts it only after the run passes its checks, which preserves the last approved version after a failure.

During a real-data run, a duplicate-key check exceeded available memory. I partitioned the check by key to preserve exact comparison. Two end-to-end updates using the same inputs agreed on the primary financial totals. The **69 automated tests** cover rules such as reconciliation, temporal cutoffs, and renewal maturity. Continuous integration runs on small fictional fixtures.

The public repository provides the implementation, tests, and reproduction steps. Detailed analytical outputs and the competition-based memo are kept in the authorized workspace. [Metric definitions](https://github.com/J0BS013/monetization-strategy-lab/blob/main/docs/metric_dictionary.md) · [Execution evidence](https://github.com/J0BS013/monetization-strategy-lab/blob/main/docs/real_data_execution.md)
