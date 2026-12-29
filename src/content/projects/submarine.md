---
layout: ../../layouts/project.astro
order: 7
title: Xplorer
description: A dual-thruster submersible for underwater data collection and water sampling
dateFormatted: FALL 2026
role: Mechanical Lead · Structural Design · Control Systems Analysis
tools: [Autodesk Fusion, 3D Printing, MATLAB]
image: /assets/images/projects/submarine/xplorer.PNG
---


<iframe
  src="https://www.youtube.com/embed/0wCrAZsLqsE"
  title="Cornell Cup Robotics Xplorer submarine demo, Fall 2026"
  width="672"
  height="378"
  style="display: block; width: 100%; height: auto; aspect-ratio: 16 / 9; border: 0;"
  allow="encrypted-media; picture-in-picture"
  allowfullscreen>
</iframe>

<!-- [Watch the Xplorer demo on YouTube](https://www.youtube.com/watch?v=0wCrAZsLqsE) -->

## Redesigning Xplorer

Cornell Cup Robotics has been working on Xplorer since Fall 2025. I joined the project as a mechanical engineer in Fall 2026, leading the mechanical subteam and redesigning Xplorer’s internal structure. At the start of the semester, Xplorer was too buoyant to sink and wasn’t waterproof.

The first thing I did was a water displacement test to find out how much mass Xplorer needed to stay suspended underwater. The previous prototype weighed **4 kg** without electronics, but its hull displaced enough water to require **about 11 kg** of total mass for neutral buoyancy.

The two ballast syringes could adjust Xplorer’s mass by only 120 g in fresh water. However, our estimated uncertainty in mass was larger, at roughly 200-300 g. With the results from the water displacement test, I identified 3 main tasks that needed to be changed for Xplorer. I needed to make the hull smaller so it would displace less water and require less mass, increase the ballast capacity with larger syringes, and make Xplorer waterproof.

<figure>
  <img src="/assets/images/projects/submarine/water-displacement-test.png" alt="Two team members beside Xplorer floating in a tub during the water displacement test" />
  <figcaption>Figure 1. My teammate and I conducting a water displacement test on Xplorer.</figcaption>
</figure>


## Structural redesign

The previous frame held the electronics on a single level. I split the mounting plates across **two levels**, one above and one below the ballast system. This gave us more surface area for electronics while still decreasing the length of the hull.

I designed the frame with sliding dovetail joints so the electronics plates could slide into place and lock in position with hex clips. The plates are a lot more well secured and the parts are modular, allowing my teammates to concurrently work on their part without having to modify the frame.

I attached the frame to the inner end cap so the entire assembly could be easily inserted into and removed from the PVC hull. I also designed each structural component with a flat surface to minimize support material during 3D printing.

<figure>
  <img src="/assets/images/projects/submarine/structure.png" alt="CAD model of the internal frame, ballast system, and electronics plates" />
  <figcaption>Figure 2. CAD model of Xplorer’s internal assembly.</figcaption>
</figure>

<figure>
  <div class="comparison not-prose grid sm:grid-cols-2 gap-5 text-center text-sm">
    <div>
      <img class="w-full aspect-[8/5] object-contain" src="/assets/images/projects/submarine/old_structure.png" alt="Original Xplorer frame with one level of electronics" />
      <div class="mt-2"><strong>Spring 2026</strong> · Original frame</div>
    </div>
    <div>
      <img class="w-full aspect-[8/5] object-contain" src="/assets/images/projects/submarine/new_structure.jpeg" alt="Redesigned Xplorer frame with electronics above and below the ballast system" />
      <div class="mt-2"><strong>Fall 2026</strong> · Redesigned frame</div>
    </div>
  </div>
  <figcaption>Figure 3. The original single-level frame and the redesigned two-level frame.</figcaption>
</figure>

I rolled Xplorer across the floor to check for its structural integrity, confirming that the new structure was much more secure. The propeller mounts were also redesigned to have shorter arms and triangular cutouts to reduce volume of material to further decrease mass required.

<figure>
  <div class="not-prose mx-auto grid max-w-lg items-center gap-4 sm:grid-cols-[1.39fr_1fr]">
    <img class="w-full rounded-lg" src="/assets/images/projects/submarine/vol_decrease.png" width="682" height="872" alt="Original teal hull beside the shorter red and black Xplorer chassis" />
    <iframe class="mx-auto w-full max-w-xs aspect-[9/16] rounded-lg"
      src="https://www.youtube.com/embed/YbL0v5Hll3w"
      title="Xplorer frame roll test" loading="lazy"
      allow="encrypted-media; picture-in-picture" allowfullscreen></iframe>
  </div>
  <figcaption>Figure 4. The original hull beside the shorter structure to show the decrease in volume of the new Xplorer design, and a video illustrating the structural integrity of the new design</figcaption>
</figure>


## Ballast system redesign

The previous ballast system used a worm gear and rack-and-pinion mechanism to actuate the syringe plungers. However, it was overcomplicated and slow. I simplified the drive by switching to a single motor-driven lead screw that moves both plungers together, creating a more simple and reliable way of moving the plungers.

We replaced the two 60 mL syringes with two 150 mL syringes, increasing nominal ballast capacity **from 120 mL to 300 mL**. A smaller syringe for water sampling is mounted separately and has its own lead screw so we can collect a sample independently of the ballast system.

<figure>
  <div class="comparison not-prose grid gap-5 sm:grid-cols-2 text-center text-sm">
    <div>
      <img class="w-full sm:aspect-square object-contain" src="/assets/images/projects/submarine/old_ballast.png" width="966" height="770" alt="Spring ballast mechanism with a worm gear driving the rack-and-pinion system" />
      <div class="mt-3"><strong>Spring 2026 · 120 mL</strong><br>Worm gear and rack-and-pinion drive</div>
    </div>
    <div>
      <img class="w-full sm:aspect-square object-contain" src="/assets/images/projects/submarine/ballast.jpeg" width="620" height="853" alt="Redesigned ballast mechanism with one lead screw driving both syringe plungers" />
      <div class="mt-3"><strong>Fall 2026 · 300 mL</strong><br>Lead screw drive</div>
    </div>
  </div>
  <figcaption>Figure 5. The redesigned ballast system has 250% of the original capacity.</figcaption>
</figure>

## Waterproofing the outer cap

We originally machined holes in a store-bought cap for the Ethernet cable and ballast tubes. Even a small error in the size or position of a hole made it difficult to get a watertight seal. Once we machined the holes, we had little room to adjust them, which made it hard to iterate.

This led to the decision to switch to a 3D-printed outer cap so we could adjust the openings directly in CAD. This kept prototyping costs low and let us quickly print and test several versions as we worked on sealing each opening and the joint between the two caps.

<!-- The trade-off is how well the printed cap holds a seal as water pressure increases. Our target maximum depth is **10 meters**. For this prototype, we prioritized being able to test and refine the seals quickly. Before operating at that depth, I’d pressure-test the assembled cap and use the results to decide whether to machine a future version from solid stock. -->

<figure>
  <div class="not-prose grid sm:grid-cols-2 items-center gap-5 sm:gap-6">
    <img class="w-full rounded-lg" src="/assets/images/projects/submarine/waterproof_cap.png" width="824" height="708" alt="Xplorer’s outer cap with five numbered callouts for the fastener, cable seals, tubing, and rim notches" />
    <ol class="grid gap-3 text-sm leading-snug [&>li]:flex [&>li]:gap-3 [&_span]:grid [&_span]:size-6 [&_span]:shrink-0 [&_span]:place-items-center [&_span]:rounded-full [&_span]:bg-[#c91c29] [&_span]:text-white [&_span]:font-semibold">
      <li><span>1</span><div><strong>Center bolt and wing nut</strong><br>Clamp the caps together against a silicone pad to form a seal.</div></li>
      <li><span>2</span><div><strong>Ethernet cable seal</strong><br>Sealed with silicone.</div></li>
      <li><span>3</span><div><strong>WetLink penetrator</strong><br>Silicone between each wire.</div></li>
      <li><span>4</span><div><strong>Ballast and sampling tubes</strong><br>Sealed with silicone.</div></li>
      <li><span>5</span><div><strong>Rim notches</strong><br>Clip and hold the tubes and cable in place.</div></li>
    </ol>
  </div>
  <figcaption>Figure 6. Waterproofing and cable routing on Xplorer’s outer cap.</figcaption>
</figure>

## Testing and results

During pool testing, Xplorer stayed watertight and its mechanical systems worked as intended. The redesigned frame allowed us to fit a larger ballast system inside a smaller hull. 

- The smaller hull reduced the estimated mass needed for neutral buoyancy by **about 30%**.
- Ballast capacity reached **250% of the original capacity**, rising from 120 mL to 300 mL.

<figure>
  <img src="/assets/images/projects/submarine/xplorer.PNG" alt="Overhead view of Xplorer in the pool with a thruster on each side of the hull" />
  <figcaption>Figure 7. Overhead view of Xplorer during pool testing.</figcaption>
</figure>

<figure>
  <img src="/assets/images/projects/submarine/xplorer_dynamic.jpg" alt="Angled view of Xplorer in the pool showing the end cap, tether, and thruster mounts" />
  <figcaption>Figure 8. Oblique view of Xplorer during pool testing.</figcaption>
</figure>

<!-- <figure>
  <div class="not-prose grid grid-cols-1 gap-4">
    <img class="w-full" src="/assets/images/projects/submarine/xplorer.PNG" width="1525" height="930" alt="Xplorer during pool testing" />
    <img class="w-full" src="/assets/images/projects/submarine/xplorer_dynamic.jpg" width="586" height="546" alt="Second view of Xplorer during the pool test" />
  </div>
  <figcaption>Figure 7. Xplorer during pool testing.</figcaption>
</figure> -->

<!-- <figure>
  <img src="/assets/images/projects/submarine/team.png" alt="CAD model of the internal frame, ballast system, and electronics plates" />
  <figcaption>Figure 3. CAD model of Xplorer’s internal assembly.</figcaption>
</figure> -->

---

## System Dynamics Study 

For our System Dynamics (MAE 3260) final project, a teammate and I modeled Xplorer’s motion in MATLAB to investigate how it could execute a controlled 90° turn. We compared an open-loop thrust command with proportional (P) and proportional–derivative (PD) feedback controllers. 

I co-derived the governing equations and transfer functions, developed the feedback block diagrams, and analyzed the controller responses.

### Modeling a turn

We assumed fixed depth, symmetric thrusters, and independent forward motion (surge) and rotation about the vertical axis (yaw). The sum of the thruster forces drives surge. Their difference, multiplied by the thruster moment arm, produces a yaw moment. We approximated drag as linear around a reference forward speed and yaw rate to derive transfer functions from the force and moment balances.

A sustained thrust difference makes yaw rate approach a constant while heading keeps changing. For our open-loop baseline, we applied differential thrust for a fixed time and let Xplorer coast toward 90° in the model.

### Comparing feedback controllers

Proportional (P) control commands differential thrust from the heading error. Proportional–derivative (PD) control also subtracts a term proportional to yaw rate, which adds damping and slows the turn as the robot approaches the target.

<figure>
  <img src="/assets/images/projects/submarine/mae3260-pd-block-diagram.png" alt="PD heading controller block diagram" />
  <figcaption>Figure 9. Block diagram of Xplorer’s proportional–derivative (PD) heading controller.</figcaption>
</figure>

### Simulated heading response

<figure>
  <img src="/assets/images/projects/submarine/mae3260-heading-response.png" alt="Simulated heading responses for open-loop, P and PD control" />
  <figcaption>Figure 10. Simulated heading responses during a 90° turn with open-loop, P, and PD control.</figcaption>
</figure>

| Control method | Rise time (s) | Settling time (s) | Overshoot |
| --- | ---: | ---: | ---: |
| Open-loop pulse | 9.76 | 18.4 | 0% |
| P | 1.43 | 32.5 | 63.08% |
| PD | 2.65 | 7.46 | 4.60% |

Proportional control reached the target fastest, but overshot it by 63%. Adding yaw-rate feedback slowed the initial turn and reduced overshoot to **4.6%**. The PD controller settled within 1.8° of the target in **7.46 seconds**, compared with 32.5 seconds for proportional control alone.

These results describe the MATLAB model. Testing the controllers on Xplorer would show how thruster limits and underwater drag affect the turn.

### System Dynamics Report

<iframe
  src="/assets/mae3260-submarine-report.pdf"
  title="Super Sub Bros final report PDF"
  width="100%"
  height="700"
  style="display: block; border: 0;"
  loading="lazy">
</iframe>

[Open the full report (PDF)](/assets/mae3260-submarine-report.pdf)
