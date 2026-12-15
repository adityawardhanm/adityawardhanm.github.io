---
title: "Med-Axis"
summary: "Robotic Automation for Pharmacy Medication Sorting"
date: 2026-01-31
tags: ["Coursework", "Master's", "Robotics"]
contributors: ["Adityawardhan Mishra"]
thumbnail: "/thumbnails/med-axis.jpg"
pdf: "/pdfs/medaxis-report.pdf"
# github: "https://github.com/adityawardhanm/sample-project-two"
featured: false
---

## Overview

MEDAXIS is a prototype automated medication sorting station built to address medication dispensing errors, which remain one of the most critical preventable risks in community pharmacies. An Interbotix RX-100 robotic arm, fitted with an eye-on-arm Intel RealSense D415 camera, detects, localizes, and sorts color-coded medication blocks (red, blue, yellow — standing in for restricted, refrigerated, and general medication categories) into separate baskets.

## Details

- Two-stage detection pipeline: a coarse object-localization scan stage followed by a precision analysis stage that extracts dense point clouds (10,000+ points per object) to compute each block's centroid and orientation via OpenCV's `minAreaRect`
- Camera-to-gripper geometric transformation compensates for the offset between the RealSense camera's optical center and the gripper position, including yaw-angle correction
- Built on ROS2 with a modular node architecture: MoveIt for inverse kinematics and motion planning, a point-cloud filter node, an RViz2 visualization node, and a command-queue system that sequences pick-and-sort operations

<video controls src="/media/med-axis/MEDAXIS.mp4"></video>

*MEDAXIS detecting, localizing, and sorting color-coded medication blocks into their baskets*

- Successfully detects and sorts all three medication categories under controlled lab conditions, with a GUI that logs each sorting cycle for auditability
- Limitations identified during testing: performance degrades under poor ambient lighting, the camera's reliable depth range (0.5–3m) constrains arm reach, and the RX-100's payload capacity limits it to lightweight medication (excludes vials and refrigerated items)
- Future work: replacing color-coded identification with barcode/RFID recognition, adaptive lighting compensation, and a higher-payload arm for broader medication support
