---
locale: en
slug: retailer-segmentation-rfm-clustering
order: 6
title: Retailer RFM Decisioning
eyebrow: Customer Analytics
description: A customer-analysis pipeline that groups shoppers by purchase history and recommends retention, loyalty or reactivation actions only when the scenario's expected return covers the cost.
role: Segmentation · campaign policy · pipeline
year: 2026
dataKind: public
dataLabel: UCI Online Retail II
question: Which customers deserve retention investment, and when is not targeting the better decision?
repoUrl: https://github.com/J0BS013/retailer-segmentation-rfm-clustering
image: /images/projects/retailer-segmentation-rfm-clustering.png
socialImage: /social/retailer-segmentation-rfm-clustering.png
imageAlt: Customer and revenue share across Champions, Loyal, At Risk, Lost and New RFM segments.
sourceCommit: 4374d4e31555ebf3734a301da98da333de9ced81
evidence:
  - label: Customers
    value: "5,878"
  - label: Transactions
    value: "1.04M"
  - label: Revenue in Champions
    value: "68.2%"
  - label: K-means silhouette
    value: "0.61"
scope:
  - Public transactions paired with explicit campaign-economics scenarios.
---

## What this project is

Retailer RFM Decisioning turns 1.04 million public retail transactions into customer groups and a campaign-action table. Each customer receives a recommended retention, loyalty or reactivation action, or `do_not_target`, with an expected net value based on explicit response, margin and contact-cost assumptions.

RFM stands for recency, frequency and monetary value: how recently a customer bought, how often they ordered and how much they spent. These measures make the groups explainable to a campaign manager. A separate grouping algorithm, k-means, checks whether similar purchase patterns also appear without the hand-defined segment rules.

Segmentation matters only when it changes an action. The practical question is which customers should receive retention, loyalty or reactivation investment, and which should receive no paid contact because expected value does not justify the cost.

The output combines an interpretable RFM policy with a campaign decision layer. Every customer receives a segment, a recommended action or `do_not_target`, and an expected net value under visible assumptions.

## From transactions to customer behavior

The public Online Retail II dataset contains 1,041,670 transactions from December 2009 through December 2011. The pipeline cleans transaction semantics, resolves identified customers and produces Recency, Frequency and Monetary features for 5,878 customers.

RFM quintiles divide customers into five bands for each measure, producing repeatable segment rules. K-means groups customers with similar transformed values. Five clusters produced a local silhouette peak of 0.61 and broadly supported the behavioral structure. Silhouette compares how close a customer is to their own group versus other groups; higher values indicate clearer separation. It measures grouping structure, not campaign profitability or response.

## Findings

Champions are only 22.0% of customers but account for 68.2% of revenue. They average £9,361.66 in spend, 17.1 orders and only 18.7 days since their last purchase. Loyal Customers represent 24.0% of customers and 15.5% of revenue.

The At Risk group is strategically different: 14.0% of customers, 9.2% of revenue and £1,983.10 average spend, but 368.1 days since the last purchase. Lost customers are the largest group at 32.5%, yet contribute only 4.9% of revenue and average 1.3 orders.

Champions are recent, frequent, high-spending customers; Loyal Customers buy regularly. At Risk and Lost identify increasing inactivity under the segment rules. The revenue concentration supports prioritizing different campaign scenarios for these groups, but does not prove which offer will cause a new purchase.

## Campaign decision layer

The campaign policy combines baseline response, assumed additional conversion, margin, contact cost and incentive cost. Expected net value is the probability-weighted benefit after those costs. These are scenario inputs stored explicitly, not response effects inferred from the dataset. A customer is targeted only when the selected action has positive expected net value; otherwise the output is `do_not_target`.

This makes the economic trade-off reviewable. Teams can change assumptions, compare policies and see which decisions change instead of hiding business logic inside a cluster label.

## What I rejected

I rejected treating k-means labels as the final business answer. Cluster numbers have no stable meaning and do not explain an intervention by themselves. The deterministic RFM policy remains the operational layer because it is auditable; clustering tests whether the chosen structure is plausible.

I also rejected targeting every Lost customer. Their size looks attractive, but low order frequency and low revenue share make broad win-back spending difficult to justify. Only the higher-value portion should qualify under positive economics.

## Validation and reproducibility

Pandera validates data contracts, Parquet preserves typed intermediate outputs and DuckDB supports analytical inspection. Automated tests, Docker and CI make the full pipeline reproducible. A versioned metrics artifact connects README claims and portfolio evidence to the same generated results.

## What the recommendation means

RFM describes past behavior and the policy evaluates transparent scenarios; neither is presented as measured incremental response or lifetime value. Before activation, the recommended test randomly retains a control group within each segment. It measures the additional contribution margin caused by contact, after relevant variable costs, while monitoring contact frequency and opt-out rates. That test would determine whether the proposed actions create value.
