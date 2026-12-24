---
layout: ../../layouts/project.astro
title: Two-Stroke Engine Teardown
description: Airflow and fuel delivery in a string trimmer carburetor
image: /assets/images/projects/fluid-mechanical-dissection/exploded_FMD.png
dateFormatted: FALL 2026
role: Intake Flow Modeling and Analysis
order: 6
---

For our MAE 3230 Fluid-Mechanical Dissection, my team took apart an ECHO two-stroke trimmer and traced the flow of air, fuel, and exhaust.

I used Bernoulli’s equation to estimate how much the air pressure drops as air speeds up through the carburetor. At 10,000 rpm, the model predicted a throat velocity of **42 m/s** and a pressure drop of **1.07 kPa**.

![Exploded view of the two-stroke string trimmer](/assets/images/projects/fluid-mechanical-dissection/exploded_FMD.png)

## How the carburetor delivers fuel

The teardown revealed two features that work together. A flexible diaphragm regulates the fuel supply as the operator changes the trimmer’s orientation. Inside the air passage, a constriction called the Venturi accelerates the incoming air and lowers its static pressure. The resulting pressure difference drives fuel through the jet into the moving air.

## Estimating the pressure drop

I started with the volume of air the engine draws in. A two-stroke engine has one intake event per revolution, so I could estimate average airflow from displacement, engine speed, and volumetric efficiency.

1. **Air demand.** For a 21.2 cm³ engine at an assumed 10,000 rpm and 60% volumetric efficiency, I estimated an intake flow of **2.12 L/s**.
2. **Throat velocity.** I modeled the throat as an 8 mm circular opening. Dividing the flow rate by its cross-sectional area gave **42 m/s**, or about Mach 0.12. At that speed, I treated air density as constant.
3. **Pressure drop.** Taking the surrounding air as nearly still and using an air density of 1.2 kg/m³, I applied Bernoulli’s equation, Δp ≈ ½ρv², to estimate the pressure difference between the surroundings and the throat.

These estimates assume steady flow and neglect losses. In practice, airflow pulses with each stroke of the piston.

## Teardown video

Here’s the teardown video of our team taking apart the two-stroke string trimmer.

<iframe
  src="https://www.youtube.com/embed/0DgDw1A1JnY"
  title="Two-stroke string trimmer teardown"
  width="560"
  height="315"
  style="display: block; width: 100%; height: auto; aspect-ratio: 16 / 9; border: 0;"
  loading="lazy"
  allowfullscreen>
</iframe>

[Watch the teardown on YouTube](https://www.youtube.com/watch?v=0DgDw1A1JnY)

## Fluid mechanics analysis video

We analyzed how air enters the carburetor, how the crankcase compresses the air–fuel mixture, and how exhaust gases leave the cylinder.

<iframe
  src="https://www.youtube.com/embed/4IgqqM_ml7s"
  title="Fluid-mechanical analysis of a two-stroke string trimmer"
  width="560"
  height="315"
  style="display: block; width: 100%; height: auto; aspect-ratio: 16 / 9; border: 0;"
  loading="lazy"
  allowfullscreen>
</iframe>

[Watch the fluid-mechanical dissection on YouTube](https://www.youtube.com/watch?v=4IgqqM_ml7s)
