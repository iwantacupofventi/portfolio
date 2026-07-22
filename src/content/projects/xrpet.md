---
layout: ../../layouts/project.astro
title: XRPet
description: 3D printed quadrupedal robot with 3 DOF per leg
dateFormatted: Spring 2025
role: Mechanical design, fabrication, and controls
tools:
  - Fusion 360
  - 3D printing 
order: 4
featured: true
links: []
---

## Overview

XRPet is a low-cost quadruped robot built to explore legged locomotion, modular mechanical design, and embedded control. Each leg uses three degrees of freedom to keep the kinematics tractable while still allowing useful gait patterns on flat ground.

## CAD & mechanical design

The chassis and leg assemblies were designed for printability and easy iteration. Joint layouts prioritize accessible servo mounting, predictable load paths, and enough clearance for wiring through the body. Leg segments were sized to balance reach, stiffness, and print time.

## Fabrication

Parts were printed in PETG for a balance of strength and impact resistance. Fit checks and subassembly tests happened before final integration so tolerances around servo horns and bearing pockets could be adjusted quickly.

## Electronics & controls

Each leg is actuated with hobby servos driven from an embedded controller. Gait logic coordinates leg phasing and foot placement for forward motion. The current focus is stable standing and repeatable stepping before adding sensing or terrain adaptation.

## Results & next steps

The platform validates the leg geometry and assembly workflow. Planned improvements include stiffer hip mounts, cleaner cable routing, IMU feedback for balance, and tuning gaits for smoother locomotion.
