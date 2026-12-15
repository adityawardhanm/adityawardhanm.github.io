---
title: "3D PCC Simulation"
summary: "CUDA-accelerated 3D physics simulation of a pneumatic soft-robotic actuator with forward and inverse kinematics."
date: 2025-12-29
tags: ["Coursework", "Master's", "Robotics", "Simulation"]
contributors: ["Adityawardhan Mishra"]
thumbnail: "/thumbnails/3d-pcc-simulation.png"
github: "https://github.com/adityawardhanm/3d-pcc-simulation"
pdf: "/pdfs/3d-pcc-simulation-paper.pdf"
featured: true
theme:
  background: "#0A0A0A"
  surface: "#1C1C1E"
  accent: "#7132CA"
  accentDark: "#471396"
  text: "#F0F0F0"
  muted: "#A0A0A0"
  font: "Cantarell, sans-serif"
  shape: "rounded"
---

## Overview

Course project for a Soft Robotics module (MSc Robotics and Embedded AI, Maynooth University). Simulates a 4-channel pneumatic bellow actuator using the Piecewise Constant Curvature (PCC) model, with a forward/inverse kinematics pipeline and an interactive 3D GUI for exploring actuator behavior under different channel pressures.

## Details

- Forward kinematics: multi-stage physics pipeline simulating the actuator across multiple independent segments (each with its own length, outer radius, and wall thickness), with CUDA-accelerated spline generation for the curvature model running 7× faster than the NumPy baseline
- Supports three hyperelastic material models — Neo-Hookean, Mooney-Rivlin, and Ogden (1-term) — each with its own initial shear modulus formulation, under an assumed incompressible, thin-walled cylindrical geometry
- Structural model derives flexural rigidity per segment from the tangent modulus and second moment of area, so segments with different stiffness bend by different amounts under the same load
- Actuation model maps the differential pressure across the four channels to a resultant bending moment and bending-plane angle, then to curvature and arc angle per segment via the Piecewise Constant Curvature (PCC) assumption
- Inverse kinematics via CMA-ES (Covariance Matrix Adaptation Evolution Strategy), chosen for its ability to handle coupled, derivative-free, noise-robust search over channel pressures to reach a target end-effector position
- Validated via 3D workspace point-cloud sampling and polar reach plots: omnidirectional bending across 12 discrete bending-plane angles (0°–330°) at constant pressure showed under 10% variation in radial reach across all directions, confirming near-isotropic actuator behavior
- Interactive GUI built with PySide6 (Qt for Python) and PyVista for real-time 3D visualization and workspace analysis

![Soft Robot Kinematics Simulator GUI showing a bent 4-channel actuator and simulation output](/media/3d-pcc-simulation/image.png)

*Interactive PySide6/PyVista GUI: real-time actuator bending under channel pressure, with simulation output logged below*

- CUDA kernel (`fk.cu`) compiled as a shared library and called from Python for the performance-critical spline computation
