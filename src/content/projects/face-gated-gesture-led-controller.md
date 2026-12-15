---
title: "Face-Gated Gesture LED Controller"
summary: "Facial authentication gates a hand-gesture-controlled Arduino LED dimmer, driven by a pinch-distance brightness mapping."
date: 2024-02-28
tags: ["Coursework", "Bachelor's", "Computer Vision", "Robotics"]
contributors: ["Adityawardhan Mishra", "Sandipan Saha", "Vedant Dwivedi"]
thumbnail: "/thumbnails/face-gated-gesture-led-controller.png"
featured: false
---

## Overview

Coursework project for "Industry Elective 3." An expansion of the earlier [File Locking Mechanism](/projects/app-lock-facial-recognition) project: facial recognition now acts as an access gate for a second application — a hand-gesture-controlled Arduino LED dimmer, where pinching your thumb and index finger together or apart adjusts brightness in real time.

## Details

- Reuses and extends the original `SimpleFacerec` module (`face_recognition` + OpenCV), adding an `authenticate_face()` check against the known-faces list
- On a successful face match, the Tkinter "Unlock" GUI launches the gesture-control script as a subprocess rather than opening a static file
- Hand tracking via MediaPipe (wrapped in a reusable `handDetector` class) locates 21 hand landmarks per frame and computes the distance between the thumb tip and index fingertip
- That pinch distance is mapped (via `numpy.interp`) to both an on-screen brightness bar/percentage overlay and a 0–255 LED brightness value
- The brightness value is streamed to an Arduino over serial using `cvzone`'s `SerialObject`, physically dimming an LED in real time as you pinch
- A visual on-screen gate (based on which finger is raised) decides when brightness updates are actually sent, avoiding sending data on every single frame

<video controls src="/media/face-gated-gesture-led-controller/SAP.mp4"></video>

*Pinch-distance gesture mapped in real time to Arduino LED brightness, gated behind facial authentication*


## Review
 
This project was basically a duct-tape-class project, where Sandipan and I combined our own individual projects to build this system. I ended up learning a lot more about MediaPipe and their suite of real-time models, which is something I used again in a later project, [FitCoach](/projects/fitcoach). Unfortunately, I couldn't find the report or the codebase for this project, but if I ever do, I'll add a link here or on GitHub.

