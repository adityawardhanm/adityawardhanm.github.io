---
title: "FEA Surrogate Model"
summary: "ML surrogate models (GPR, MLP, Random Forest, Gradient Boosting) trained to predict soft actuator deformation, replacing expensive FEA simulation."
date: 2025-10-04
tags: ["Coursework", "Master's", "Robotics", "AI", "Simulation", "Database"]
contributors: ["Adityawardhan Mishra"]
thumbnail: "/thumbnails/fea-surrogate-model.jpg"
github: "https://github.com/adityawardhanm/fea-surrogate-model"
featured: false
---

## Overview

Trains machine learning surrogate models to predict the deformation of a soft pneumatic actuator directly from its design parameters (pressure, height, length, thickness), replacing the need to run a full Finite Element Analysis (FEA) simulation for every design variation explored.

## Details

- Dataset: FEA-simulated soft actuator deformation as a function of four input parameters (pressure, height, length, thickness)
- Exploratory data analysis in MATLAB (`EDA.m`) characterizing parameter ranges and the deformation distribution across the dataset
- Compares multiple surrogate model families: Gaussian Process Regression (Matern 5/2 kernel, Bayesian-optimized), MLP with log-sigmoid and other activations, Random Forest, and Gradient Boosting

![FEA-simulated von Mises stress distribution across the pneumatic actuator's bellow segments](/media/fea-surrogate-model/bndU-8x8_c5_w7-SMISES-45kpa.jpg)

*Ground-truth FEA output at 45kPa — the per-parameter deformation and stress field the surrogate models learn to approximate*

- Goal is a fast, accurate stand-in for FEA so downstream design/optimization loops (e.g. inverse kinematics search) don't need to re-run expensive physics simulation for every candidate design


## Review

This was one of the first projects I worked on during my Master's, and also one of the first times I actually got my hands on interesting enough data that I didn't have to scrounge for. I had learned MATLAB during my Bachelor's, but I started utilizing it here after 