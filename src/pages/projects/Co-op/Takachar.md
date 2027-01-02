---
layout: ../../../layouts/ProjectLayout.astro
title: "Takachar Co-op Projects"
date: "May 2025 – August 2025"
experience: "Co-op"
summary: "Projects completed while working with Takachar as Project Engineer Co-op. Main projects include a remote control EV dump truck and an automated VBA Script for data transfer and processing."
heroImage: "/images/Co-op/Takachar/EV Dump Truck Re.png"
heroAlt: "Co-op project preview image"
tags: ["Mechanical", "CAD", "FEA"]
order: 3
---

# Overview

While working at Takachar, which produces small portable bio-reactors to convert excess agricultural waste into biochar for fertilizer or biofuel, my primary role was operating the reactor. This involved performing regular maintenance, writing operation reports, and collecting mass input/output data for carbon credit accounting. Halfway through my work term, the reactor I was operating in Salmon Arm, BC broke down, so I transitioned to working remotely on an independent design project.

Takachar's website: [takachar.com](https://takachar.com/)

## Remote Control EV Dump Truck

![alt text](</images/Co-op/Takachar/EV Dump Truck Re.png> "Figure 1: Render of Completed Project")

### Project Description and Constraints

An engineer proposed developing an in-house biochar collection system with the following requirements:

1. Simplistic, cost-effective design
2. Storage volume of 2 m³
3. Electric actuators for unloading biochar
4. Remote control up to 50 m via a mobile app
5. ATV wheels capable of operating on muddy farmland
6. High maneuverability for tight turns
7. Fully electric with 1 day of backup capacity (50 trips of 100 m with unloading, chargeable from 15 A sockets)

### Design Iteration & Architecture

Working alongside another intern, I started by evaluating 4WD and tracked-vehicle concepts before converging on a simpler, lower-cost **rear-wheel-drive** architecture after design reviews ruled out tracks due to mud buildup and sloped wooden surfaces. Because the prototype was intended for fabrication in India, component sourcing focused on cost-effective off-the-shelf industrial suppliers.

### Vehicle Specifications

#### Biochar Storage & Dumping Mechanism
The storage hopper is designed from 7-gauge (4.55 mm) AISI 1010 mild steel sheet metal with a capacity of **2.22 m³** (~1,192 kg loaded with ~800 kg of biochar). Two 24 V DC electric linear actuators (6,000 N each, meeting the ~9,820 N peak lift load) tilt the bucket up to **45°**—exceeding biochar's 36°–45° angle of repose to ensure complete unloading—paired with a hinged rear tailgate and motorized latch.

![alt text](/images/Co-op/Takachar/bucket.png "Figure 2: Biochar Storage Mechanism")

#### Drivetrain & Differential Steering

![](/images/Co-op/Takachar/takachar-drivetrain.png "Figure 3: Independent Rear Dual-Motor Drivetrain")  

The drivetrain consists of two independent electric drive motors connected to the rear wheels, paired with free-rotating front wheels. Varying the speed or direction of each rear motor provides **differential steering** with a near-zero turn radius, eliminating the cost and complexity of a dedicated steering rack.

Accounting for a ~1,740 kg fully loaded vehicle mass, muddy terrain (rolling resistance coefficient of 0.35), a 15° maximum incline, and a 10 km/h top speed, each drive motor was sized for **~2,000 N·m of torque** and **~16.1 kW (21.6 hp)** peak output, fitted with 27×12-12 ATV mud tires (modeled on Kenda K538 Executioners).

#### Braking, Suspension & Chassis
- **Parking Brake**: Since low-speed electric motors handle normal deceleration, a dedicated front-wheel parking brake was designed using disc rotors and calipers actuated by self-locking 3,000 N linear actuators (sized for a 5° parked grade requiring ~1,488 N of holding force, avoiding cable-tensioning complexity).
- **Suspension**: Leaf springs (~59.7 N/mm per wheel for a 2 Hz ride frequency, paired with an auxiliary coil spring) were selected underneath the axles for heavy-load durability and low cost.
- **Structural Validation**: Preliminary SolidWorks FEA on the square-tube chassis frame showed a minimum factor of safety of 32 under load, identifying room to reduce beam thickness and weight in future iterations.

![](/images/Co-op/Takachar/takachar-braking.png "Figure 4: Disc Brake Rotor and Caliper Assembly")

![](/images/Co-op/Takachar/takachar-suspension.png "Figure 5: Leaf Spring Suspension Assembly") 

![alt text](</images/Co-op/Takachar/Front Wheel.png> "Figure 6: Front Wheel Assembly")

#### Battery Sizing & Control Electronics
To size the battery pack, I wrote a **MATLAB simulation** modeling 50 trips of 100 m across muddy terrain plus 25 bucket dump cycles, doubled to include a full backup day—yielding a total energy requirement of **15.73 kWh**. After comparing lead-acid and lithium options, I selected **50 LiFePO₄ cells (3.2 V, 100 Ah / 320 Wh each)** to deliver \~16 kWh at lower weight and cost (~$2,287 USD).

![](/images/Co-op/Takachar/takachar-battery.png "Figure 7: LiFePO₄ Battery Pack Layout in Chassis")

The planned electrical architecture centers on a microcontroller (e.g., Arduino) controlling:
- **Drive motors** via H-bridges with PWM for bidirectional speed control
- **Bucket and parking-brake linear actuators** via MOSFET switching circuits
- **Tailgate latch** via direct microcontroller output

Project Summary Document: https://docs.google.com/document/d/1PNVpuxrAmGXqGTqv7S9TZosj99mcQZv7L5nV0qIN4sk/edit?tab=t.0 

## Reactor Data Entry Automation (VBA)

### Problem & Motivation
During reactor operations, co-op operators logged live shift data in a shared Google Doc so multiple team members could record measurements, attach photos, and see existing entries without duplicating data. However, at the end of every shift or 24-hour run, all of that information had to be manually transcribed into a multi-sheet Hot Test Excel workbook for SharePoint reporting—a slow, repetitive, and error-prone process.

### Solution & Implementation
To eliminate manual transcription, I redesigned the shared shift-log template and built a Visual Basic for Applications (VBA) macro inside Excel that automatically parses an exported `.docx` copy of the Google Doc and populates the Hot Test spreadsheet.

- **Template Standardization:** Restructured the shared Google Doc into consistently indexed tables (moisture readings, oven drying tests, biomass bucket inputs, biochar bucket outputs, water start/end timestamps, and shift observations) and added daily/weekly operator checklists.
- **Automated Word-to-Excel Parsing:** Using the Microsoft Word Object Library in VBA, the script opens the exported Word document in the background, iterates through fixed and variable-length tables (`While` loops until blank rows), cleans cell strings, converts moisture percentages, and writes each dataset into its corresponding worksheet (`Output and Yield`, `Biochar Moisture Oven`, `Mass Flow Input`, `Mass Flow Output`, and `Datalog`), including copying embedded observation images.
- **User Interface & Handoff:** Built a dedicated `Run VBA Script` tab with a custom VBA `UserForm` prompt so operators can paste the `.docx` file path and run the transfer with two button clicks—no code editing required. I also wrote a step-by-step user and troubleshooting guide for future co-op students and deployed the template onto the operations laptop.

![alt text](</images/Co-op/Takachar/VBA thing.png> "Figure 8: User Interface for Excel and VBA Code")

Source code: [GitHub — Takachar VBA Script](https://github.com/nathany506/Takachar-VBA-Script)