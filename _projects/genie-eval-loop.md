---
title: Tuning an AI data assistant with an eval loop
subtitle: How an automated benchmark loop took a Databricks Genie space from about 60% to over 95% accuracy.
summary: An automated loop that tunes an AI data assistant against a benchmark of real business questions, from about 60% to over 95% accuracy.
status: Write-up coming
stack: [Databricks Genie, Claude Code, SQL, Evals]
order: 1
description: How an automated benchmark loop took a Databricks Genie space from about 60% to over 95% accuracy.
---

_Draft placeholder. Replace before publishing._

## The problem

Databricks Genie lets people ask questions about data in plain English. Out of the box it only answered about 60% of my benchmark questions correctly, and I didn't have time to tune it by hand.

## What I built

A loop run by Claude Code that:

1. runs a set of benchmark questions with known-correct answers against the Genie space,
2. looks at which questions failed and why,
3. adjusts the space's instructions, example queries and context from a knowledge base,
4. re-runs the benchmark and keeps only changes that improve accuracy.

It ran mostly on its own until accuracy passed 95%.

## Reproducible version

_Planned:_ a public version on Databricks' built-in sample data (TPC-H), with the benchmark questions, every run's results and an accuracy-by-run chart in a public repo.

## What I learned

_To write: where the loop needed a human, what kinds of fixes helped most, what didn't work._
