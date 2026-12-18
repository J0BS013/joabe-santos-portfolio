---
locale: en
slug: starbucks-promo-effectiveness-analysis
order: 5
title: Starbucks Promo Effectiveness
eyebrow: Decision Analytics
description: An analysis of repeated promotional offers that compares customer responses and reward costs, then recommends which campaign to test in a randomized experiment.
role: Attribution · economics · experiment design
year: 2026
dataKind: public
dataLabel: Simulated Starbucks behavior dataset
question: Which offer deserves the next controlled test, and what can the historical behavior actually prove?
repoUrl: https://github.com/J0BS013/starbucks-promo-effectiveness-analysis
image: /images/projects/starbucks-promo-effectiveness-analysis.png
socialImage: /social/starbucks-promo-effectiveness-analysis.png
imageAlt: Observed revenue and reward-cost comparison for discount, BOGO and informational Starbucks offers.
sourceCommit: 652ff04cc5c8787233b9addbe5ee433e127f03ae
evidence:
  - label: Valid customers
    value: "14,825"
  - label: Offer exposures
    value: "115,609"
  - label: Discount completion association
    value: "+84.6%"
  - label: Automated tests
    value: "22"
scope:
  - Observed customer behavior used to prioritize a controlled experiment.
---

## What this project is

Starbucks Promo Effectiveness analyzes a public dataset of simulated customer behavior to decide which promotion deserves a controlled test. It reconstructs which offer each view, transaction and completion belongs to, compares discount, BOGO and informational campaigns, and produces figures and a decision memo. BOGO means buy one, get one; informational messages carry no completion reward.

An exposure is one offer received by one customer, even if that customer receives it again later. Completion means meeting the offer's requirements within its validity window. These definitions keep repeated sends from being mistaken for independent customers or extra purchases.

The useful question is not simply which offer had the highest completion rate. It is which promotion should advance to a controlled test, under what economic guardrails, and how much confidence the historical event stream supports.

The recommendation is to prioritize discount offers as the next test, retain BOGO as a challenger with stricter economics, and avoid treating informational messages as conversion-generating promotions. This is a test prioritization decision, not a rollout claim.

## The attribution problem

Customers can receive the same offer more than once. Views, transactions and completions may overlap across active windows. A customer-level join would multiply outcomes and make a popular offer appear more effective simply because it was sent repeatedly.

I modeled one row per received offer, created a unique exposure identifier and assigned each downstream event to the most recent eligible exposure inside its validity window. Each event can be attributed only once. Missing offer duration fails the pipeline instead of silently creating an unlimited window.

## Findings

After demographic quality checks, the analysis covers 14,825 customers, 115,609 offer exposures and 10 offers. Viewing was associated with completion increasing from 35.4% to 62.2%, but a view is post-exposure behavior and cannot be used as a randomized treatment.

Discount offers had the strongest observed completion association: +84.6% between customers who viewed an offer and those who did not. This is a relative rate difference, not a percentage-point change or a measured treatment effect. Under the documented scenario, discounts produced approximately $87,670 after subtracting rewards from the revenue proxy, with an 89% scenario return relative to reward cost. BOGO showed a +33.9% completion association but approximately -$138,480 under the same proxy, with a -59% scenario return.

The revenue proxy combines the observed completion-rate difference, the number of viewers and an assumed average ticket. The scenario return is that proxy minus reward cost, divided by reward cost. It is not accounting profit: other business costs and purchases that would have happened anyway are not established by this calculation.

Those numbers describe observed behavior and scenario economics. They do not estimate incremental causal value.

## Experiment design

The decision memo translates the analysis into a test plan. Eligible customers should be randomly assigned before exposure and analyzed in their original assigned groups, including those who never view the offer. This is intention-to-treat analysis. The primary metric is incremental contribution margin per eligible customer: the additional revenue after relevant variable costs compared with the control group. Completion, purchase conversion, order value and offer take-up are secondary metrics.

Reward cost, contact frequency, unsubscribe behavior and adverse segment concentration act as guardrails. Scaling requires the lower confidence bound for incremental contribution margin to remain positive without breaching those limits.

## What I rejected

I rejected a simple viewed-versus-not-viewed causal story. People who open an offer may already be more likely to buy, so that comparison cannot isolate the offer's effect. Attributed revenue also cannot establish return on investment (ROI) caused by the campaign. Measuring additional, or incremental, purchases requires a valid control group representing what would have happened without the offer.

A separate synthetic experiment module demonstrates balanced assignment, treatment-effect estimation and power planning. Simulated causal outputs are never mixed with the Starbucks observations.

## Validation and reproducibility

The pipeline is reproducible from source events through exposure-grain outputs, figures and the decision memo. Twenty-two tests cover attribution invariants, economic calculations and causal helpers. Analytical claims, assumptions and evidence boundaries stay adjacent to the outputs they qualify.

## What the recommendation means

The analysis supports prioritizing a pre-registered discount experiment, not declaring a full rollout winner. A valid decision uses randomized holdout, a complete contribution-margin definition, balance checks, confidence intervals and guardrail monitoring at the planned sample size.
