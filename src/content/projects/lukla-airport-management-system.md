---
title: "Lukla Airport Management System"
summary: "A single-file Python + MySQL CLI system for managing flights, passengers, and staff"
date: 2021-03-01
tags: ["Individual work", "Database"]
contributors: ["Adityawardhan Mishra"]
thumbnail: "/thumbnails/lukla-airport-management-system.mp4"
github: "https://github.com/adityawardhanm/Lukla-Airport-Management-System"
pdf: "/pdfs/lukla-airport-management-report.pdf"
featured: false
---

## Overview

While I had been programming for a long time before this, it had mostly been simple coursework projects in different languages such as BASIC, Java, and eventually Python. I built this project as part of a series of investigatory projects for Physics, Chemistry, and Computer Science, in my final year of high school.

As evident in the report and the codebase, it's a single Python file that connects itself to a local MySQL database.
Lukla is an actual airport in Nepal, but I definitely know they wouldn't want a project like this running their entire airport management. It supports two user types — staff (further split into roles like manager and security) and passengers — each routed through their own menu of actions.

The splash screen printed to the terminal on launch:

```
+--------------------------------------------------------------------------------------------------------------------+
|                                                                                                                    |
|    |      |    |  | _/   |      /----\                                                                             |
|    |      |    |  |<_    |      |____|                                   -------                 ------            |
|    |      |    |  |  \   |      |    |                        -------                                              |
|    +----  +----+  +   +  +----  +    +                          ----           /\    ------                        |
|                                                           ------   -------    /-_\           --------              |
|    /----\  -----  |---\  |---\  -----  |---\  -----              ---- /\     /_  -\  -----                         |
|    |____|    |    |___/  |___/  |   |  |___/    |                    /- \   /__----\              --------         |
|    |    |    |    |  \   |      |   |  |  \     |   -------       /\/  --\ /   _____\  /\                          |
|    +    +  -----  +   +  +      +---+  +   +    +                /- \/\   /-----     \/  \__-_        ---------    |
|                                                           ___-__/   / -\ /__  -------/   -\   \___                 |
|----------------------------------------------------------/_____/________/____________/____________\----------------|
|                                                                                                                    |
+--------------------------------------------------------------------------------------------------------------------+
```

## Details

- Single Python file driving flight, passenger, and staff records (add/update/delete/view) against a MySQL backend via `mysql.connector`
- Role-based menu tree: different logins (staff vs. passenger, and staff sub-roles) branch into different sets of available actions
- Lets passengers pull live boarding information, and lets managers relay messages down to other staff

## Review

When I built this project, I was genuinely impressed by the work I had done, and today it sits as a reminder of how far I've come along as a programmer. Many aspects of this project are pure brute force — extensively deep loops instead of reusable code blocks — and a lot of other logic structures that could've been improved are missing from it entirely, not because I ignored them, but because I simply didn't know those paradigms existed yet. I know I definitely won't ever rebuild it, but this project gives me a lot of humility about how far I've come, both as a programmer and as a software engineer.

Also, it's fun to realise that even that early on, I was interested in decision trees and behaviour trees.