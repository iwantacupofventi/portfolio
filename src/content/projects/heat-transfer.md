---
layout: ../../layouts/project.astro
title: Heat Transfer Device Analysis
description: Thermodynamics analysis
image: /assets/images/projects/thermodynamics/IMG_7518.jpg
dateFormatted: FALL 2025
role: Analysis, modeling, and technical reporting
# tools:
#   - Heat exchanger analysis
#   - Energy balance
#   - Experimental methods
order: 2
featured: true
links: []
---
## Overview

As part of a Thermodynamics (ENGRD 2210) class assignment, I analyzed a heat exchanger driven by two pumps to understand how flow rate and flow configuration affect heat transfer performance.

The experimental setup consisted of two water reservoirs — a hot bucket with an immersion heater and a cold insulated bucket with ice. Water from each reservoir was circulated through the heat exchanger under three conditions:

1. Slow counter-flow
2. Fast counter-flow
3. Fast parallel-flow

![Experimental setup](/assets/images/projects/thermodynamics/IMG_7524.jpg)

Here is a photo showing the internal structure of the heat exchanger:
<img src="/assets/images/projects/thermodynamics/IMG_7519.jpg" alt="Internal Structure" style="width: 80%;" />
<br>

## Key Findings

**1. Flow Rate Trade-off**

| Condition | Effectiveness | Heat Transfer Rate |
|-----------|---------------|-------------------|
| Slow counter-flow | 59.7% | Lower total heat transfer |
| Fast counter-flow | 57.9% | Higher total heat transfer |

Faster flow reduced effectiveness (59.7% → 57.9%) but increased total heat transfer rate, revealing a trade-off between efficiency per unit mass and total throughput.

<!-- ![Flow rate comparison](/assets/images/projects/thermodynamics/trial1-2.jpeg) -->
<img src="/assets/images/projects/thermodynamics/trial1-2.jpeg" style="width: 67%;" class="grayscale"/>
<br>

**2. Flow Configuration**

| Configuration | Effectiveness |
|---------------|---------------|
| Fast counter-flow | 57.9% |
| Fast parallel-flow | 44.1% |

Counter-flow significantly outperformed parallel flow (57.9% vs 44.1%). In parallel flow, both fluids approach similar temperatures by the exit (hot drops to 20°C, cold rises to 16.5°C), leaving only a 3.5°C difference to drive heat transfer. Counter-flow maintains larger temperature differences along the entire length.

<!-- ![Flow configuration comparison](/assets/images/projects/thermodynamics/trial3.jpeg) -->
<img src="/assets/images/projects/thermodynamics/trial3.jpeg" style="width: 70%;" />
<br>

**3. Heat Loss Analysis**

Energy balance analysis showed that:
- **Trial 1 (slow counter-flow):** Minimal heat loss (near ideal performance)
- **Trial 2 (fast counter-flow):** Increased heat loss (higher flow rate, greater uncertainty)
- **Trial 3 (fast parallel-flow):** Largest heat loss (lower effectiveness left more thermal energy available for dissipation)

<!-- ![Heat loss results](/assets/images/projects/thermodynamics/qloss.jpeg) -->
<img src="/assets/images/projects/thermodynamics/qloss.jpeg" style="width: 70%;" />
<br>

## Overall

Counter-flow consistently outperformed parallel flow, maintaining higher effectiveness and lower heat loss, while higher flow rates reduced effectiveness but increased total heat transfer. Limitations included the lack of direct mass flow rate measurements, steady-state assumptions, and manual temperature readings. The results highlight why counter-flow designs are preferred in real-world HVAC applications.

---
