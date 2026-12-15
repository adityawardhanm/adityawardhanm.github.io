---
title: "Maxima"
summary: "A from-scratch Rust desktop shell for Hyprland, reskinning an entire Linux desktop into a strict cyberpunk corporate brand."
date: 2026-11-01
tags: ["Individual work", "Systems"]
contributors: ["Adityawardhan Mishra"]
featured: true
theme:
  background: "#0A0A0A"
  surface: "#1C1C1E"
  accent: "#D4001A"
  accentDark: "#8B0A14"
  text: "#F2F2F2"
  muted: "#6B6B6F"
  font: "Rajdhani"
  shape: "chamfer"
---

## Overview

Maxima is a Hyprland rice taken past the point of theming into actual systems engineering: a from-scratch Rust desktop shell replacing the usual Python/GTK rice stack, reskinned into a strict cyberpunk "Maxima corp" brand enforced across every surface — desktop, lockscreen, terminal, editor, and browser. A fixed, disciplined palette is held constant across every surface, with no exceptions.

**Status: in active development, alpha release coming soon.** The repository is currently private while the component kit stabilizes; it'll go public alongside a proper write-up.

## Details

- **`maxima-bar`**: a native Rust status bar built on a shared Wayland layer-shell harness, permanently replacing `waybar` — workspaces, clock, network, bluetooth, pulseaudio, battery, backlight, window title, and media widgets, each a plain Rust `Draw` implementation with no GTK or CSS involved
- **`maxima-components`**: the shared `maxima_ui` widget kit every bar widget and popup is built on — a chamfered-rectangle house style with its own text/animation/input primitives, built from scratch rather than wrapping an existing toolkit
- **`maxima-popups`**: every quick-settings popup (audio mixer, wifi/bluetooth managers, power menu, calendar, task manager, media player, screenshot menu) rebuilt as a native Rust binary on `maxima_ui`, replacing the original Python/GTK3 versions entirely
- **`maxima-greeter` / `maxima-wallpaper` / `maxima-tray`**: a themed SDDM greeter and Plymouth boot splash carrying the real Maxima logo lockup, a generated static wallpaper (replacing a video wallpaper that idled at ~85% CPU), and tray integration
- Window manager: Hyprland configured for a flat HUD look — zero corner rounding, crimson active border, no blur or shadow
- Typography: Rajdhani system-wide as the only UI font, applied consistently across the bar, popups, terminal, and themed apps (VS Code, Brave, GTK4/libadwaita apps, Obsidian)
- Release profile tuned for small, fast native binaries: `strip` + `lto` + `codegen-units = 1` across the whole Rust workspace
