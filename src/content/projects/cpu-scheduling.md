---
title: "CPU Scheduling"
summary: "Deep reinforcement learning (Double DQN) for adaptive cache replacement across multi-level memory hierarchies."
date: 2026-05-04
tags: ["Coursework", "Master's", "AI" ,"Simulation", "Systems"] 
contributors: ["Adityawardhan Mishra"]
thumbnail: "/thumbnails/cpu-scheduling.mp4"
pdf: "/pdfs/cpu-scheduling-report.pdf"
featured: true
---

## Overview

A Double DQN agent that learns a cache-line replacement policy for a set-associative L1/L2 memory hierarchy, aiming to beat classical heuristics (LRU, LFU, FIFO, RRIP) on workloads that defeat them — particularly adversarial "thrash" access patterns where the working set slightly exceeds cache capacity, a known failure mode for recency-based policies.

![Illustration of a RISC-V processor chip](/media/cpu-scheduling/risc_v_technology-1024x576.png)

*Illustrative RISC-V processor — representative of the multi-level memory hierarchy this project's cache-replacement policy targets*

## Details

- High-fidelity set-associative cache simulator (16-set, 4-way L1 + 64-set, 8-way L2) exposing a 28-dimensional observation per decision (7 features per way: normalized age, install age, access frequency, reuse gap, dirty flag, valid flag, L2-residency flag)
- Reward differentiates eviction cost by memory level: +1 for an L1 hit, 0 for an L2 hit, −1 for a RAM miss, and a −2 penalty specifically for a dirty eviction that causes a RAM miss, encouraging the agent to reason about write-back cost
- Agent: 3-layer MLP Q-network trained with the Double DQN objective to reduce overestimation bias, 50k-capacity experience replay, target network updates every 500 steps
- Evaluated against Belady's offline-optimal policy (the theoretical ceiling) across three synthetic workloads: adversarial thrash, regular matrix traversal, and a mixed workload
- Single-trace training on the thrash workload captured 93.5% of optimal hit rate (reducing AMAT from 181.77 to 87.74 cycles, a 52% reduction) but specialized poorly to the matrix workload (78.2% of OPT, underperforming even plain LRU there)
- Multi-trace training (round-robin across thrash/matrix/mixed) fixed the generalization gap: matrix performance rose to 94.8% of OPT while thrash performance only dropped slightly (93.5% → 89.7%), improving the cross-workload average from 77.1% to 79.3% of OPT and beating LRU by +17.96 percentage points in average hit rate
