---
layout: ../../layouts/project.astro
title: XRPet
description: 3D printed robot dog with 14 degrees of freedom
image: /assets/images/projects/xrpet/xrpetwdog.png
dateFormatted: SPRING 2026
role: Mechanical design, CAD, prototyping, and fabrication
tools:
  - Autodesk Fusion
  - 3D printing 
order: 4
featured: true
links: []
---

## Overview

XRPet is a 14-servo quadruped robot dog built on the XRP robotics platform, developed by Cornell Cup Robotics in collaboration with Mellon Lab. The project aimed to create a working prototype for demonstration at the FRC World Championship in Houston.

I led the mechanical design and fabrication of the robot's body and head mechanism, iterating on Mellon Lab's initial designs to improve functionality and reliability. I designed, 3D printed, and assembled all mechanical components, and was responsible for the full mechanical integration of the robot. 

All parts of XRPet was printed in PLA, with the exception of TPU for the feet to provide a softer, more flexible contact surface with the ground. 


## Body

The body serves as the central structure of the robot, providing connections for the legs and head. I adapted Mellon Lab's initial body design, modifying the side plates for tighter screw hole tolerances and extending the electrical board layout vertically to create additional space for improved wire management and component organization.

<!-- <div style="display: flex; gap: 10px; flex-wrap: wrap; align-items: flex-start;">
  <img src="/assets/images/projects/xrpet/leg.png" style="height: 220px; width: auto; object-fit: contain;" />
  <img src="/assets/images/projects/xrpet/2legs.png" style="height: 220px; width: auto; object-fit: contain;" />
  <img src="/assets/images/projects/xrpet/body.png" style="height: 220px; width: auto; object-fit: contain;" />
</div> -->


<div style="display: flex; gap: 10px; flex-wrap: wrap; align-items: flex-start;">
  <img src="/assets/images/projects/xrpet/leg.png" style="height: 420px; width: auto; object-fit: contain;" />
  <img src="/assets/images/projects/xrpet/2legs.png" style="height: 420px; width: auto; object-fit: contain;" />
</div>
<img src="/assets/images/projects/xrpet/body.png" />


## Head Mechanism

The head mechanism was designed to give XRPet expressive motion capabilities, enabling it to nod (pitch) and turn (yaw) its head using two servo motors.

<!-- **First Iteration: Ball-and-Socket Design** -->
<h3 class="text-[17px] font-bold mt-6 mb-4">First Iteration: Ball-and-Socket Design</h3>

The initial design used a ball-and-socket mechanism to create two-degree-of-freedom motion. A spherical ball component served as the neck, with a rod extending downward to transfer motion from the motors to the head. Pitch was controlled using a sector gear driven by a servo, while yaw was achieved through a pin-in-slot mechanism. The design successfully combined pitch and yaw motion but took up significant space, motivating a redesign.

<!-- <img src="/assets/images/projects/xrpet/ballinsocket.png" style="width: 80%;" />
<img src="/assets/images/projects/xrpet/balldrawing.jpg" style="width: 80%;" /> -->

<div style="display: flex; gap: 10px; flex-wrap: wrap; align-items: flex-start;">
  <img src="/assets/images/projects/xrpet/ballinsocket.png" style="height: 300px; width: auto; object-fit: contain;" />
  <img src="/assets/images/projects/xrpet/balldrawing.jpg" style="height: 300px; width: auto; object-fit: contain;" />
</div>



<h3 class="text-[17px] font-bold mt-6 mb-4">Second Iteration: Turret Mechanism</h3>

To reduce size and simplify the motion system, I redesigned the head as a compact turret mechanism. One servo mounted below the base plate rotates the head left and right (yaw), while a second servo on the upper section moves the head up and down (pitch). The pitch mechanism uses a servo horn on one side and a ball bearing support on the opposite side for smooth, aligned motion. 



<div style="display: flex; gap: 10px; flex-wrap: wrap;">
  <div style="flex: 1; min-width: 250px;">
    <iframe 
      width="100%" 
      height="400" 
      src="https://www.youtube.com/embed/y3At0-sZLsY" 
      frameborder="0" 
      allowfullscreen>
    </iframe>
  </div>
  <div style="flex: 1; min-width: 250px;">
    <iframe 
      width="100%" 
      height="400" 
      src="https://www.youtube.com/embed/e5qjFLgUdLk" 
      frameborder="0" 
      allowfullscreen>
    </iframe>
  </div>
</div>

The turret mechanism was mounted onto the body using a press-fit rotating interface that allows the bottom plate to twist left and right, supporting the yaw motion of the head while keeping the mechanism integrated with the existing body structure. A servo mount was added directly onto the shoulder plate assembly below the turret plate, actuating the turning motion from underneath.

<div style="display: flex; gap: 10px; flex-wrap: wrap; align-items: flex-start;">
  <img src="/assets/images/projects/xrpet/cad_head1.png" style="height: 250px; width: auto; object-fit: contain;" />
  <img src="/assets/images/projects/xrpet/cad_head2.png" style="height: 250px; width: auto; object-fit: contain;" />
</div>

<iframe 
  width="100%" 
  height="500" 
  src="https://www.youtube.com/embed/YuZuSgWlp7s" 
  frameborder="0" 
  allowfullscreen>
</iframe>


## Outcome

The final XRPet prototype was successfully assembled and demonstrated at the FRC World Championship in Houston. The turret head mechanism allowed for smooth pitch and yaw motion, and the body provided a stable platform for the 14-servo system.

<div style="display: flex; gap: 10px; flex-wrap: wrap; align-items: flex-start;">
  <img src="/assets/images/projects/xrpet/shakehand.png" style="height: 320px; width: auto; object-fit: contain;" />
  <img src="/assets/images/projects/xrpet/sideprofile.png" style="height: 320px; width: auto; object-fit: contain;" />
</div>

<img src="/assets/images/projects/xrpet/professional.png" />