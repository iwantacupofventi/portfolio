---
layout: ../../layouts/project.astro
title: Bear Hunt
description: Location-based college campus mobile game
image: /assets/images/projects/bear_hunt/bear.png
dateFormatted: FALL 2025
role: Backend development and database design
tools:
  - Python
  - SQLAlchemy
  - GitHub
  - Docker
order: 1
featured: true
links: []
---

## Overview

Bear Hunt is a location-based mobile game where students hunt down a designated "Bear" on campus using photo clues and text hints. Each day, a new player is randomly selected as the Bear, and hunters have 24 hours to find them, enter their secret code, and earn points. The faster they find the Bear, the more points they earn. I worked on backend development, database design, and API architecture in a team of 6 members.


## How It Works

For hunters, each day begins with a new challenge to find the Bear using photo clues and text hints before time runs out. Players earn up to 24 points per day, losing one point every hour they take to find the Bear. 

On the other hand, the Bear uploads a selfie and drops location hints throughout the day. A daily secret code is generated that hunters must retrieve from the Bear to claim their find. Points accumulate across the semester, and seasonal leaderboards determine end-of-semester rankings and prizes.
<br>


## Outcome

We collaborated using GitHub for version control and Docker for containerized deployment, delivering a working product within the hackathon timeline.

---

Here is a demo of the Bear Hunt android app, featuring the UI of both the hunter and bear.

<iframe 
  width="100%" 
  height="500" 
  src="https://www.youtube.com/embed/z6Ip0L0VEno" 
  frameborder="0" 
  allowfullscreen>
</iframe>

<iframe 
  width="100%" 
  height="500" 
  src="https://www.youtube.com/embed/b2kxClhEn_4" 
  frameborder="0" 
  allowfullscreen>
</iframe>

