---
layout: ../../layouts/project.astro
title: Removal of Spotted Lanternflies
description: Open design project for Intro to Mechanical Design
image: /assets/images/projects/odp/IMG_1022.jpeg
dateFormatted: SPRING 2026
role: Concept development, mechanical design, and prototyping
tools:
  - Autodesk Fusion
  - 3D Printing
  - Lathe
  - Mill
  - Drill Press
order: 3
featured: true
links: []
---

## Overview

As part of our Open Design Project for MAE 2250: Introduction to Mechanical Design, our team designed a mechanical solution to help reduce the spread of invasive Spotted Lanternflies (SLFs) entering harvesters and contaminating grape batches during grape harvesting.

Our project focuses on removing SLFs before the grapes enter the harvester using a compressed-air mechanism mounted to the front of the harvester. Our final concept uses a compressed air canister, a crank-actuated trigger mechanism, and a two-axis gimbal to aim and stabilize the air stream. 

## Table of Contents

- [Client Pitch](#client-pitch)
- [Functional Prototype](#functional-prototype)
- [Client Report](#client-report)

## Client Pitch

Our client pitch introduced the SLF problem, explained why we focused on the harvesting stage, and proposed an early design direction for removing SLFs before they enter the grape harvester.

Here is our client outline/pitch:

<iframe src="https://docs.google.com/document/d/e/2PACX-1vRhUdqWu9RVjenRHZIrhPu8TpY6T2tYA-HOwbH7CR6nJ0UXd8kRjf_16qlmTsXqfFgEmePHeffpiS8o/pub?embedded=true" width="100%" height="600px"></iframe>

## Functional Prototype

### Purpose

The purpose of our prototype was to test whether our mechanism could reliably actuate a compressed air canister to produce a controlled air stream capable of removing spotted lanternflies during harvesting.

Our design consists of:

- 8 oz. Disposable Any Angle Spray Duster
- 2x 8mm Shaft Steel Flanged Ball Bearing
- Zinc Unthreaded Through-Hole-Mount Crank Handle
- Shaft and Trigger Compressor
- Outer housing for shaft
- Bracket for Mounting the Angle Spray Duster

Here is a drawing of our design and a picture of our prototype:

![Prototype drawing](/assets/images/projects/odp/prototype-drawing.png)

![Functional prototype](/assets/images/projects/odp/IMG_0121.jpg)

### What was tested

We tested three main aspects of the prototype.

1. Evaluated the trigger actuation mechanism to determine whether it could reliably engage and actuate the compressed-air can trigger with sufficient force. 

2. Tested the structural stability of the housing to assess whether the housing and mounting system can securely support the compressed air can and maintain stability during operation. 

3. We tested the effectiveness of the air stream to determine whether it was concentrated and forceful enough to displace SLFs at distances of up to 2.5 ft. We used ~1 g proxy targets placed at varying distances from the nozzle and recorded the maximum effective displacement distance.

### Outcome

Our prototype successfully demonstrated the core functionality of the design: the mechanism was able to actuate the trigger and produce a focused air stream capable of displacing proxy SLF targets. Testing also revealed several limitations in the current iteration. In particular, shaft deflection reduced the efficiency of trigger actuation, and the nozzle orientation limited the effective range of the air stream.

These findings informed the next iteration of our design. For our final prototype, we decided to strengthen the shaft to reduce deflection, improve the housing structure for greater stability, and add a 2-axis gimbal mechanism to provide increased aiming and stabilization.

Here is a more in-depth document describing our functional prototype, the tests we conducted and their respective outcomes:

<iframe src="https://docs.google.com/document/d/e/2PACX-1vS2NqJ4t7ecoCgoWGFFAy-fVEn9Y6wlesh3HlkaAEJi1s5089RL0vjtZFD7dNp6Yxzlsj3Zazw7sxqs/pub?embedded=true" width="100%" height="600px"></iframe>

## Client Report

Our client report summarizes our final proposed solution, prototype performance, conclusions, and recommended next steps.

### Proposed solution

Our final design is a harvester-mounted compressed-air removal system. The mechanism releases a concentrated stream of air to blow SLFs off grape plants before the grapes enter the harvester.

The design has two main subsystems:

- **Trigger Actuation System:** A crank handle rotates a 3D-printed shaft, which presses the compressed air canister trigger to release air.
- **Gimbal System:** A two-axis gimbal allows the canister to aim at SLFs and remain stable while mounted on or near the harvester.

Key features include the 3D-printed trigger shaft, acrylic canister housing, crank handle, bearings, and gimbal rings.

![Final prototype](/assets/images/projects/odp/IMG_1022.jpeg)

### How it works

The compressed air canister is secured inside the acrylic housing. When the user turns the crank handle, the shaft rotates and compresses the canister trigger, releasing a focused air stream. The gimbal allows the canister to rotate and aim toward SLFs on grape vines, helping target the insects before they enter the harvester.

### Testing results

Our main testing results were:

- The prototype blew off modelled SLFs weighing around 1 gram at distances of up to 2.5 ft.
- A small air stream required about 25 N of trigger force.
- Full trigger depression required about 45 N of force.
- The 3D-printed shaft successfully reached the target force of 45 N.
- The average time to displace modelled SLFs was 5.49 seconds, which was below our 10-second target.

### Conclusion and recommendation

Overall, our prototype is promising. It successfully demonstrated that compressed air can remove modelled SLFs and that the mechanism can be compact enough for future harvester integration.

However, the design is not yet ready for field deployment, and we recommend further development before field testing. The next iteration would ideally be able to:

- automate the shaft and gimbal using motors,
- integrate camera or sensor-based SLF detection,
- replace disposable air canisters with a refillable compressed-air system,
- test whether the air stream removes SLFs without also blowing off grapes.

### Full client report

<iframe src="https://docs.google.com/document/d/e/2PACX-1vTN_t1FKzDCe07kXqWNK5rjWPbhUe-iP6KhwJmEwvVDqRvc7b58BFeY-RPgiiWOhybb5NWJZt4iG5BK/pub?embedded=true" width="100%" height="600px"></iframe>

### Final poster

Here is the PDF of our final poster for our MAE 2250 Exhibition:

<iframe src="https://drive.google.com/file/d/1sP-VGIDI-MXFGUlQ92IJGLseOECazd_b/preview" width="640" height="480"></iframe>
