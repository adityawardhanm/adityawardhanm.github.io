---
title: "File Locking Mechanism with OpenCV Facial Recognition"
summary: "A Tkinter app that unlocks a PDF file only after recognizing the user's face via webcam."
date: 2023-11-01
tags: ["Coursework", "Bachelor's", "Computer Vision"]
contributors: ["Adityawardhan Mishra"]
thumbnail: "/thumbnails/app-lock-facial-recognition.png"
pdf: "/pdfs/app-lock-facial-recognition-report.pdf"
featured: false
---

## Overview

Coursework project for "Industrial Elective-2 (Collaborative)," supervised by Mr. Palwinder Singh and Mr. Arvind Singh. A biometric file-access control system: instead of a password, a PDF file only opens once the webcam recognizes a registered face, replacing traditional authentication with facial recognition.

## Details

- Built around a custom `SimpleFaceRec` module wrapping the `face_recognition` library (dlib-based) and OpenCV
- Reference faces are loaded from an `images/` folder at startup: each image is read, converted to RGB, and encoded once via `face_recognition.face_encodings`, with the encoding keyed to the filename
- On each webcam frame, the frame is downscaled (0.25×) for speed, converted to RGB, and checked for faces; each detected face's encoding is compared against the known encodings using the closest-distance match (`face_recognition.face_distance` + `argmin`), falling back to "Unknown" if no match is close enough
- A single-button Tkinter GUI ("Unlock File with Face") triggers the check; a recognized face opens a target PDF via `webbrowser.open()`, while a failed match or camera error shows a Tkinter `messagebox` error instead
- Noted limitations: accuracy depends heavily on the lighting conditions and quality/variety of the reference images, and on the host camera's resolution

## Review

This project is fairly tame in terms of what it does and what it achieves, and while I ain't particularly proud of it because of its simplicity, at the end of the day it was a course project where I didn't have enough time to turn something in — so I built a simple system that gets the job done.

But in retrospect, this project pushed me to explore OpenCV a lot more. The reason I wasn't able to work on it more extensively is that I was committed to a lot of other things at that time, primarily the [Plant Village Disease Detection](/projects/plant-village-disease-detection) project. 

An interesting thing that ended up happening after this project was that Sandipan and I collaborated again on the [Face-Gated Gesture LED Controller](/projects/face-gated-gesture-led-controller), using the code from this project's report as the basis.