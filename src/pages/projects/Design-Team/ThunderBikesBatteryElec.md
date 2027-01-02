---
layout: ../../../layouts/ProjectLayout.astro
title: "ThunderBikes Electrical Battery Team"
date: "Sep 2023 – Apr 2025"
experience: "Design Team"
summary: "Designed battery pack architecture for electric motorcycle. Created custom copper busbars, connected cells together in series and parallel to create desired voltage and current, nickel plated busbars, assembled and tested battery."
heroImage: "/images/project-elec.svg"
heroAlt: "Design team electrical project preview image"
tags: ["Electrical", "PCB", "Embedded"]
order: 2
---

# Overview

Worked on designing and creating the battery pack for our electric motorcycle to be used during our competition.

## Battery Pack Creation

![alt text](</images/Design Teams/Tbikes/battery cells 2023-2024.png> "Figure 1: Battery Cell Layout")

The mechanical team gave us some space restraints that we were required to work within, and we needed a required voltage and current output for our bike. Based on these constrains the battery layout in figure 1 above was developed to meet the requirements.  
The cells are lithium iron phosphate (LiFePO4) and are connected in a 32 series and 3 parallel configuration. 
### Busbar Manufacturing
In order to connect the cells we utilized custom waterjet cut copper busbars which were designed by me. In order to minimize waste I placed the busbars in the smallest possible rectangle. A dxf was produced and used to cut the copper busbars on the waterjet. 

![alt text](</images/Design Teams/Tbikes/busbar manufacturing.png> "Figure 2: Bus Bar Manufacturing")

### Module Assembly

Once the busbars were cut the battery modules were assembled together. The cells were held in place by 3D printed cell holders made from PETG and M4 bolts were screwed into each of the cells to connect them to the busbars.  
Cell taps were connected to each unique voltage location and connected to the Orion battery monitoring system to monitor the cell voltage and battery pack health. Additionally all of the cell taps are connected with an inline fuse to prevent accidental shorting of the battery pack.





![Engineering diagram or build photo placeholder](/images/project-detail-diagram.svg)

## Validation & Results

- Bench and field testing metrics
- Reliability improvements for future iterations
