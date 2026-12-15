---
title: "Sem Robot"
summary: "A Smart Energy Management robot that patrols a simulated house, inspects room occupancy, and manages lighting to minimize wasted energy."
date: 2026-05-14
tags: ["Coursework","Master's", "Robotics", "Simulation"]
contributors: ["Adityawardhan Mishra"]
thumbnail: "/thumbnails/sem-robot.png"
github: "https://github.com/adityawardhanm/SEM-ROBOT"
featured: false
---

## Overview

An EE650 assignment project demonstrating acting-and-planning robotics paradigms: a TurtleBot3 (burger) in a ROS 2 Humble + Gazebo house simulation patrols rooms, checks occupancy, and turns lights on or off accordingly, tracking cumulative wasted energy across patrol sweeps and re-planning in a loop.

## Details

- PDDL domain solved by PlanSys2 + POPF to generate a priority-aware patrol plan (critical → high → normal waypoints)
- Plan executed via a py_trees behavior tree (Navigate → Inspect → Act) at each waypoint
- Occupancy simulator publishes per-room occupancy and accumulates wasted energy (60W/120W/240W for normal/high/critical rooms) whenever a light is left on in an empty room
- Nav2 stack (AMCL + Regulated Pure Pursuit) tuned for the TurtleBot3 burger footprint for reliable navigation through tight doorways

<video controls src="/media/sem-robot/Video_submission.mp4"></video>

*TurtleBot3 patrolling the simulated house, inspecting room occupancy, and acting on lights per the generated plan*
