---
title: "My Clock"
summary: "A simple, ad-free Flutter bedside clock app for Android standby mode."
date: 2025-12-26
tags: ["Individual work","Mobile App Development"]
contributors: ["Adityawardhan Mishra"]
thumbnail: "/thumbnails/my_clock.mp4"
github: "https://github.com/adityawardhanm/my_clock"
featured: false
---

## Overview

Built after being unable to find an ad-free Android app for using a phone as a bedside "standby clock." My Clock is a lightweight Flutter app that displays the time and date in landscape mode, keeps the screen awake via a wakelock, and themes itself from the device's Android theme color.

## Details

- Flutter app (with Kotlin platform code) targeting Android
- Landscape clock face with 24-hour time, day, and date; theme color follows the system Android theme

![My Clock app showing 23:30, Thu 25 in a green blackletter font on a black background](/media/my_clock/sample0.png)
![My Clock app with the font-switcher, add-font, and buy-me-a-coffee buttons visible below the clock face](/media/my_clock/sample1.png)

*Landscape standby clock face, with in-app font switching and custom font support*
- Wakelock keeps the screen on continuously while the app is in use
- In-app font switching, plus support for adding custom fonts (`.otf`/`.ttf`)
- Distributed as a downloadable APK via GitHub Releases
