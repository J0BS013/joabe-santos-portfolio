---
locale: en
slug: hevy-workout-etl-pipeline
order: 7
title: Hevy Workout ETL
eyebrow: Data Product
description: A workout dashboard backed by a tested data pipeline that protects the last complete history when an API request or file update fails.
role: API ingestion · Medallion models · dashboard
year: 2026
dataKind: generated
dataLabel: Versioned personal workout snapshot
question: How can an API-backed personal dataset remain complete, reproducible and useful when extraction fails halfway?
repoUrl: https://github.com/J0BS013/hevy-workout-etl-pipeline
demoUrl: https://hevy-workout-dashboard-j0bs013.streamlit.app/
image: /images/projects/hevy-workout-etl-pipeline.png
socialImage: /social/hevy-workout-etl-pipeline.png
imageAlt: Hevy Workout Analytics dashboard with workout frequency, volume, progression and consistency views.
sourceCommit: 5618eb64288cc15af1accc0203d7cdd1955783ce
evidence:
  - label: Versioned workouts
    value: "510"
  - label: Historical span
    value: "2023–2026"
  - label: Analytical models
    value: "99 exercises"
  - label: Automated tests
    value: "56"
scope:
  - Versioned personal snapshot; the public app requires no private API access.
---

## What this project is

Hevy Workout ETL turns personal workout records into an interactive Streamlit dashboard for frequency, training volume, exercise progression and consistency. A reviewer can select a period and inspect the four views using the published historical snapshot.

ETL means extract, transform and load: retrieve records from Hevy's API, the interface provided by the service; clean and organize them; and save analytical tables for the dashboard. The engineering problem is preserving the last complete history when an update fails halfway through.

The public app reads committed Gold and Analytics outputs. It never needs the private API credential, which keeps deployment safe and makes the demo reproducible.

## The reliability problem

Paginated APIs can fail after several successful pages. Saving that partial response as a new snapshot would silently erase history and produce convincing but wrong charts. The extraction therefore returns success only after every page completes.

Each required page has a 15-second timeout. Only rate limits, server errors and timeouts are retried, with progressively longer pauses; authentication and other non-recoverable errors fail immediately. New Parquet files, which preserve column types, replace the previous files only when the write succeeds. This atomic publication preserves the last trusted snapshot after a failed write.

## Data architecture

The Medallion architecture names successive data-quality layers. Bronze preserves the original records. Silver standardizes field types, checks identifiers and rejects invalid entries. Gold organizes workout, exercise and muscle-group tables with a documented meaning for each row. Analytics derives weekly volume, personal records, exercise trends and consistency measures.

The dashboard consumes only Gold and Analytics. This boundary keeps presentation logic out of ingestion and lets tests verify the same tables the user sees.

## Results and validation

The published snapshot contains 510 workouts from October 2023 through March 2026 and 4.33 million kilograms of recorded training volume. The analytical layer evaluates 99 exercise histories; 49 show a statistically significant time trend under the defined OLS rule.

The UI exposes Overview, Volume, Progression and Analytics tabs. Filters change the review window without changing the source snapshot. Fifty-six automated tests cover API behavior, transformations, data quality and analytics without calling the live service.

## Statistical layer

Progression is estimated per exercise by fitting a straight trend line over time using ordinary least squares (OLS). Each output includes slope, R², p-value and a significance flag at p < 0.05. The slope gives the direction and rate of change; R² describes how much of the observed variation the fitted line explains. The p-value measures compatibility with a zero-slope model under its assumptions, rather than the probability that the trend is true.

The coefficient of variation compares variability with the average, helping describe consistency. Weekly volume trends and personal records provide complementary views. The 49 flagged exercise histories met the project's per-exercise statistical rule; that count does not mean 49 confirmed improvements or establish an overall result adjusted for testing many exercises.

These statistics describe the recorded history. They do not prove that a training program caused a change or that every significant slope is practically meaningful.

## Design choice

I rejected an app that queried the API on every page load. It would couple availability to a third party, risk leaking credentials and make the displayed result change without a versioned data boundary. I also rejected CSV as the pipeline contract because it loses types that matter across layers.

The chosen design makes freshness explicit. A green repository means the tested code and versioned snapshot are healthy; it does not imply that the public app continuously ingests new private workouts.

## How to interpret the dashboard

The dashboard describes one versioned training history; it is an analytical product, not a fitness recommendation. OLS does not attribute changes to a program and may reflect injuries or exercise substitutions. Private scheduled ingestion can refresh the snapshot while deployment continues to publish only anonymized aggregates, keeping raw workouts and credentials outside the public app.
