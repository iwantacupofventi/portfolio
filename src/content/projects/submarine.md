---
layout: ../../layouts/project.astro
order: 7
title: Xplorer
description: A dual-thruster submersible for underwater data collection and water sampling
dateFormatted: FALL 2026
role: Mechanical Lead · Structural Design
tools: [Autodesk Fusion, 3D Printing, MATLAB]
image: /assets/images/projects/mae3260-submarine/xplorer.png
---

I worked with Cornell Cup Robotics to build Xplorer. I designed the internal frame to fit a larger ballast system and two levels of electronics inside a smaller hull. The new layout reduced the estimated mass needed for neutral buoyancy by **about 30%**.

<iframe
  src="https://www.youtube.com/embed/0wCrAZsLqsE"
  title="Cornell Cup Robotics Xplorer submarine demo, Fall 2026"
  width="672"
  height="378"
  style="display: block; width: 100%; height: auto; aspect-ratio: 16 / 9; border: 0;"
  allow="encrypted-media; picture-in-picture"
  allowfullscreen>
</iframe>

[Watch the Xplorer demo on YouTube](https://www.youtube.com/watch?v=0wCrAZsLqsE)

## Why we redesigned Xplorer

A displacement test exposed a problem with the size of the hull. The previous Xplorer weighed **4 kg** but displaced enough water to need **about 11 kg** of total mass to stay suspended underwater. We would have had to add roughly 7 kg just to reach neutral buoyancy.

The ballast system could make small adjustments by drawing water into syringes, but its entire adjustment range was smaller than the roughly 400 g uncertainty in our measurements. We needed to bring the vehicle closer to neutral buoyancy before the syringes could reliably control depth.

I chose to tackle the problem through the internal layout. Packing the components more tightly would let us shrink the sealed hull, displace less water, and carry less fixed weight.

## Designing the chassis around the ballast system

I laid out the ballast system, electronics, and sampling hardware inside the hull and defined the mounting surfaces on the frame. My teammates designed the individual component mounts to fit those surfaces.

### Making use of the round hull

The previous chassis carried its electronics on a single level. Inside a cylindrical tube, that left usable space above and below the ballast mechanism. I split the electronics across **two levels**, with the syringes running between them. That let the electronics and ballast share the same length of hull.

The team needed to fit eight electrical components across three plates. I used sliding dovetail joints to guide the plates into the frame and hex clips to lock them in place. Teammates could adapt the mounts for individual boards without changing the main structure.

### Keeping the moving parts aligned

The new ballast system uses two 150 mL syringes for **300 mL of total capacity**. The team replaced the previous gear drive, which sometimes skipped teeth, with a motor-driven lead screw that moves both plungers together.

As the plungers move, the syringe barrels need to stay fixed. I adapted the previous retention mechanism to hold both larger barrels and the smaller water-sampling syringe in place along their axes. That kept the three syringes in one compact assembly while leaving the plungers free to travel.

### Building a removable assembly

A tighter layout made access more important. I attached the frame to the inner end cap so the entire chassis slides out of the PVC hull as one unit. That gives the team access to both levels of electronics and the ballast drive on the bench.

I also designed each structural part with a flat face that could sit directly on the 3D printer bed. This reduced the need for support material and made replacement parts easier to print.

## What we learned in the pool

The smaller hull brought the mass required for neutral buoyancy down by about 30%, but Xplorer still floated too high. The team used external weights to compensate. The redesigned keel also has a cavity for weight below the hull, where it can lower the center of gravity and help the vehicle stay upright.

For the next pool test, I’d tune the fixed weight with the ballast syringes near mid-stroke. Reaching neutral buoyancy there would leave room to take in water to descend and expel it to rise.

---

## System Dynamics study · MAE 3260

In a separate course project, a teammate and I used Xplorer as the basis for a MATLAB study. We wanted to know how quickly the robot could turn **90°** and hold its new heading without overshooting.

I co-derived the force and moment balances and transfer functions, drew the feedback diagrams, and interpreted the controller responses. My teammate ran the simulations and generated the plots and performance metrics.

### Modeling a turn

We assumed fixed depth, symmetric thrusters, and independent forward motion (surge) and rotation about the vertical axis (yaw). The sum of the thruster forces drives surge. Their difference, multiplied by the thruster moment arm, produces a yaw moment. We approximated drag as linear around a reference forward speed and yaw rate to derive transfer functions from the force and moment balances.

A sustained thrust difference makes yaw rate approach a constant while heading keeps changing. To establish an open-loop baseline, we applied differential thrust for a fixed time and let the robot coast toward 90° in the model.

### Comparing feedback controllers

Proportional (P) control commands differential thrust from the heading error. Proportional–derivative (PD) control also subtracts a term proportional to yaw rate, which adds damping and slows the turn as the robot approaches the target.

![PD heading controller block diagram](/assets/images/projects/mae3260-submarine/mae3260-pd-block-diagram.png)

### Simulated heading response

![Simulated heading responses for open-loop, P and PD control](/assets/images/projects/mae3260-submarine/mae3260-heading-response.png)

| Control method | Rise time (s) | Settling time (s) | Overshoot |
| --- | ---: | ---: | ---: |
| Open-loop pulse | 9.76 | 18.4 | 0% |
| P | 1.43 | 32.5 | 63.08% |
| PD | 2.65 | 7.46 | 4.60% |

Proportional control reached the target fastest, but overshot it by 63%. Adding yaw-rate feedback slowed the initial turn and reduced overshoot to **4.6%**. The PD controller settled within 1.8° of the target in **7.46 seconds**, compared with 32.5 seconds for proportional control alone.

These results describe the MATLAB model. Testing the controllers on Xplorer would show how thruster limits and underwater drag affect the turn.

### System Dynamics report

[Open the full report (PDF)](/assets/mae3260-submarine-report.pdf)

<iframe
  src="/assets/mae3260-submarine-report.pdf"
  title="Super Sub Bros final report PDF"
  width="100%"
  height="700"
  style="display: block; border: 0;"
  loading="lazy">
</iframe>
