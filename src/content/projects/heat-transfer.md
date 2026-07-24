---
layout: ../../layouts/project.astro
title: Heat Transfer Device Analysis
description: ENGRD 2210, Thermodynamics
dateFormatted: Fall 2025
role: Analysis, modeling, and technical reporting
# tools:
#   - Heat exchanger analysis
#   - Energy balance
#   - Experimental methods
order: 2
featured: true
links: []
---
As part of a Thermodynamics ENGRD 2210 class assignment, we were tasked to analyze a real-world instance of a device or system that we have learned about in this course, explain how it works in detail, and discuss how its performance would change under a change in design or operating conditions.

I chose to analyze a heat exchanger driven by two pumps. Below is a photo showing the internal structure of the heat exchanger:

IMG 7519 in mae2210 projects

The experimental setup consisted of two water reservoirs. The hot reservoir was a bucket fitted with an immersion heater and pump, while the cold reservoir was a Styrofoam-insulated bucket with a second pump. Water from each reservoir was circulated through the heat exchanger. Here is a picture of our setup:

IMG 7524

We set and measure the temperature of these two reservoirs to start at around 40 degrees celsius for the hot reservoir, and about 5 degrees celsius for the cold reservoir. We took 3 trials, one where the heat exchanger operated in counter flow with a slower mass flow rate, one where it operated in counter flow with a faster mass flow rate, and one where we operated the heat exchanger in parallel flow with the same faster mass flow rate. Here are the results that we collected:

Now, for the analysis. I first compared and analyzed the results from the first and second trial which compared slow counter flow to fast counter flow, to analyze the effect of flow rate:

From these results, Trial 2 had slightly lower effectiveness (57.9% vs 59.7%) than Trial 1, which makes sense as the faster flow rate gives the hot and cold water less time to exchange heat as they pass through the heat exchanger. However, the higher flow rate in Trial 2 would result in greater total heat transfer rate (W) despite lower efficiency per unit mass. This shows that despite lower effectiveness, having a higher flow rate may still be better for applications that need maximum total heat transfer rather than maximum efficiency.

Now, I analyze Trial 3, comparing fast counter flow to fast parallel flow, to examine the effect of flow configuration at the same high flow rate:

