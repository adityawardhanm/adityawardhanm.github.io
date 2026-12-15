---
title: "Portfolio Website"
summary: "This site — a static Astro + Tailwind portfolio with content-collection-driven projects and research pages, deployed to GitHub Pages."
date: 2026-12-04
tags: ["Individual work", "Web Development"]
contributors: ["Adityawardhan Mishra"]
github: "https://github.com/adityawardhanm/adityawardhanm.github.io"
featured: false
---

## Overview

The portfolio site you're currently looking at. Built with Astro and Tailwind CSS, with projects and research work managed as Markdown content collections rather than hardcoded pages, so adding a new project is just adding a new file.

## Details

- Static site generated with Astro, styled with Tailwind CSS — a single dark, chamfered cyberpunk theme (shared with [Maxima](/projects/maxima)'s) applied site-wide, with Rajdhani as the display font
- Projects and research entries are Astro content collections defined by a shared schema (title, summary, date, tags, contributors, optional GitHub/PDF/thumbnail links), each rendered through shared list and detail page templates
- Thumbnails support both images and videos — video thumbnails only load metadata up front and play on hover, keeping the project grid light
- Deployed to GitHub Pages via a GitHub Actions workflow that builds with `astro build` and publishes via `actions/deploy-pages`
