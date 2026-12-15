---
title: "FitCoach"
summary: "Real-time squat form coaching app for Android that scores reps from the phone camera using pose detection."
date: 2026-04-27
tags: ["Coursework", "Master's", "AI", "Mobile App Development"]
contributors: ["Adityawardhan Mishra"]
thumbnail: "/thumbnails/fitcoach.png"
github: "https://github.com/adityawardhanm/FitCoach-public"
pdf: "/pdfs/fitcoach-report.pdf"
featured: false
---

## Overview

FitCoach is a Unity Android app that uses the phone camera and MediaPipe pose detection to coach squat form in real time. It tracks joint angles frame by frame, classifies each rep into phases (standing, descent, hold, ascent), and compares the motion against an expert reference sequence using Dynamic Time Warping (DTW) to generate per-rep coaching cues delivered as audio and on-screen feedback.

## Details

- Built on Unity with the MediaPipe Tasks Unity Plugin for on-device pose landmark detection (`pose_landmarker_full.task`)
- Calibrates to the user's body proportions from standing frames before each session
- Phase detection (`PhaseDetector.cs`) segments each squat rep; `DTWMatcher.cs` scores it against a hardcoded expert angle sequence (`ExpertReference.cs`)

![Phase-detection and per-joint error pipeline driving FitCoach's audio and visual coaching cues](/media/fitcoach/Flowchart.png)

*Phase detector routes the live and reference skeletons to per-phase reference angles, producing the per-joint angular error that drives visual and audio feedback*

- Renders a live skeleton overlay plus a ghost/AR overlay of the ideal reference pose for visual comparison
- On-device text-to-speech delivers coaching cues after each rep; best rep can be replayed on demand
- Records each rep to MP4 via Android MediaCodec, with an on-device logger and triple-tap debug overlay
- Targets Android API 26+, built with IL2CPP / ARM64
- Evaluated on a six-repetition squat session: DTW scores for well-executed reps clustered between 22–26, while a rep with visible forward trunk lean scored 34.3, with the system correctly identifying the hip as the fault joint
