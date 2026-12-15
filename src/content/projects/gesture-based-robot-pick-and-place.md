---
title: "Gesture-Based Robot Pick-and-Place"
summary: "Gesture-controlled pick-and-place robot simulation using emblem-based (thumbs-up) hand gesture recognition."
date: 2026-04-27
tags: ["Coursework", "Master's", "Robotics", "Simulation"]
contributors: ["Adityawardhan Mishra"]
thumbnail: "/thumbnails/gesture-based-robot-pick-and-place.png"
pdf: "/pdfs/human-robot-interaction-report.pdf"
featured: false
---

## Overview

An interactive gesture-control system for a simulated pick-and-place robot: a UR10e arm (MuJoCo physics engine) picks up colored cubes and stacks them according to hand gestures detected via webcam. The interaction is based on emblems — culturally recognized gestures that require no training — using a thumbs-up as the universal confirmation signal, split into a hand-region selection phase and a confirmation phase.

## Details

- Gesture recognition via MediaPipe HandLandmarker (21 normalized hand landmarks); thumbs-up and "fingers folded" detected with simple geometric criteria on landmark coordinates rather than a trained classifier, so it needs no labelled training data and has interpretable failure modes
- Temporal stability gate requires a gesture to persist for ~130ms (4 consecutive frames at 30fps) before triggering, filtering out landmark jitter and partial occlusion
- Region classification splits the frame into three vertical stripes (red/green/blue) mapped to block positions on the table, following Norman's natural-mapping principle
- Inverse kinematics via iterative Jacobian IK using MuJoCo's built-in `mj_jacSite`, achieving sub-2mm end-effector accuracy at all six waypoint configurations without any external optimization library
- Four-state finite-state machine (HOME → TO_PICK → TO_PLACE → TO_HOME) drives waypoint-queue execution, with a two-waypoint strategy (hover-then-descend) to avoid disturbing neighboring blocks
- Automatic re-snapping of placed blocks compensates for positional drift (up to 50mm per pick-and-place cycle) caused by contact forces during the return trip

<video controls src="/media/gesture-based-robot-pick-and-place/pick-and-place-demo.webm"></video>

*Thumbs-up confirms region selection and triggers the UR10e's pick-and-place motion in MuJoCo*

- Result: reliable, false-positive-free gesture-to-action mapping across three stacked blocks in user-defined order
- Noted limitations: gesture recognition is sensitive to lighting/background clutter, and the IK solver's fixed per-color seed can occasionally produce an unnatural elbow-up pose
