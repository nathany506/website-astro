---
layout: ../../../layouts/ProjectLayout.astro
title: "Dometic Co-op Projects"
date: "Sept 2025 – Dec 2025"
experience: "Co-op"
summary: "Projects completed as a Manufacturing Co-op Engineer in the machining group while at Dometic."
heroImage: "/images/Co-op/Dometic/MAZAK FMC Render2.png"
heroAlt: "Co-op project preview image"
tags: ["Mechanical", "CAD", "FEA", "AutoCAD", "Creo Parametric", "Python", "SQL",]
order: 2
---

# Overview
Here are some of the projects that I worked on during my co-op term at Dometic as a manufacturing co-op in the machining group. Most of the projects listed here are related to making improvments to the facility in order to increase efficiency and quality.

## Rotor Washing Jig 
One of the major projects that I worked on was this rotor washing jig. As part of the manufacturing process for the electric linear actuators, the rotors which have internal threads need to be nitrided to improve hardness after being machined. However, before the rotors can be nitrided they need to be submerged in cleaning solution and cleaned by workers. The workers would hold the rotors in place using hand clamps and use a rotating brush to clean the rotors and since the workers would spend multiple hours doing this there is the risk for repetitive strain injuries. As a result, the purpose of the rotor washing jig would be to create a safe and convenient way to hold the rotors in place while they are being washed.

![Before Jig Rotor Washing](</images/Co-op/Dometic/Current Rotor Washer.jpg> "Figure 1: Rotor Washing Station Before Jig Implementation")

Over the course of the co-op term and through several design iterations and reviews with my supervisor, I was able to go from an initial concept to a completed and implemented project that is in use at the facility. A CAD model and implementation of the jig are shown below:

![Jig CAD](</images/Co-op/Dometic/45 in washer.png> "Figure 2: Rotor Washer Jig Creo Parametric CAD")

![Jig Implementation](</images/Co-op/Dometic/rotor jig in washer.jpg> "Figure 3: Rotor Washer Implemented")

The jig was desinged in Creo Parametric and was made using waterjet cut aluminum, stainless steel hardware from McMasterr Carr and 3D printed parts. The 3D printed parts are made from ASA (acrylonitrile styrene acrylate) to withstand the high temperatures in the cleaning bath without deforming. The jig was assembled and installed by me.

The jig works by having an elevated platform which keeps the rotors positioned half an inch below the waterline for easy cleaning of the rotors. The rotors are held in place by taking advantage of some of the external features. The rotors have a machined keyway and a ledge. On the 3D printed rotor holder there is a nub that slots into they keyway which prevents the rotors from rotating, and a piece is then rotated over the ledge to prevent vertical movement, locking the rotor in position while it is being cleaned. 

I was able to get some feedback from the operators after implementing the jig and they seemed to enjoy the jig and said that it made their work easier.

## CNC Machine Moves

Early on in my co-op term I was tasked with the planning and execution of two CNC machine moves as part of an effort to improve facility operations. The move involved moving 2 CNC grinder machines from one part of the facility to another, since the facility was eventually planning on having 6 CNC grinding machines next to each other which could be managed by a single operator as shown below.

![](</images/Co-op/Dometic/MC 526 and MC 522 Move.png> "Figure 4: MC526 and MC522 Planned Move")

![](</images/Co-op/Dometic/Thread Grinding Poster.png> "Figure 5: Proposed CNC Grinding Machine Setup")

Planning the CNC machine move involved a lot of onsite verification, measurements and planning to ensure that the machines and their auxiliary equipment would be able to fit in their designated spots without any clashes or interference. I had to consider operator access and maitanence points, cable and hose routing and also the pathing for the machines to be moved. 

The move ended up being successful with the CNC machines placed in the correct positions in working order.

![](</images/Co-op/Dometic/Machine Moves.jpg> "Figure 6: Moving the CNC Machines")

## ANDON Annoucement System

In the manufacturing industry, Toyota is by far one of the best manufacturers in the world due to their Toyota production system. As Dometic is always trying to continuously improve they decided to implement a feature from Toyota known as an ANDON system. (ANDON means lantern in Japanese).

In Toyota's Production System, the ANDON system is a real time alert and visual signalling system which alerts workers of quality, equipment or safety issues so that they could be fixed immediately. For our facility implementation we had several ANDON boxes throughout the facility that had lights that signalled to operators problems with the machines and also annouced break, lunch and shift end times. 

![alt text](/images/Co-op/Dometic/AndonBox1.jpg "Figure 7: ANDON Box Internals")

![alt text](</images/Co-op/Dometic/ANDON Box2.jpg> "Figure 8: ANDON Box Implemented in Facility")

To implement the ANDON boxes there was a considerable amount of electrical work to correctly wire up the light, megaphone and power correctly to the PLC. In addition me and the other machining co-op had to create the custom annoucement messages, install all the hardware for the boxes such as the cable bulkheads and other components. In the end we were able to succesfully build and implement 5 ANDON boxes throughout the facility.

## SCADA System Improvements

The Dometic facility uses a Supervisory Control and Data Acquisition System (SCADA) to monitor the facility CNC machines. Each machine is connected to the system and sends usage data to show the time spend machining, idling or being off which is then displayed on screens throughout the facility. The number and type of parts produced by the machines are also recorded.

However one of the machines the MAZAK FMC or Flexible Machining Center had an error in its machine usage tracking and was consistently displaying incorrect information.

![alt text](</images/Co-op/Dometic/MAZAK FMC Render2.png> "Figure 9: Render of MAZAK FMC")

Through some troubleshooting of the machine by monitoring the machine operations I was able to fix the tracking of this machine so that it was able to be displayed correctly.

![alt text](</images/Co-op/Dometic/MAZAK FMC Improvement.png> "Figure 10: MAZAK FMC Time Tracking Improvement")

In addition I was able to implement part tracking on this machine where we were able to see how many of each part the machine produced, and started work on implementing quality inspection reports onto the SCADA system.

## Work Standards

In an effort to improve the quality and consistency of manufactured parts various work standards are implemented and used. During my co-op term I created 2 work standards to be used by the operators.

The first work standard that I created was for ensuring that the operator used rapid tap correctly and in the right locations when using a tapping tool to tap a hole. 

![alt text](/images/Co-op/Dometic/workStandard2.png "Figure 11: Rapid Tap Work Standard")

The second work standard that I created was for ensuring proper jigging and alignment of a part. There had been a string of quality issues with one of the parts that was being machined where the tolerances were out of spec. It was determined that the operators had not been correctly aligning and clamping the part in the jig before machining so I was tasked with developing a work standard for the operators. 

![alt text](/images/Co-op/Dometic/workStandard1.png "Figure 12: MAZAK FMC Work Standard")

I was able to create and implement the work standard which resulted in substantially less scrap parts being produced due to the correct procedures being followed.

## Facility Floor Plan Updates and Posters

Another one of my responsibilities as a co-op was ensuring that the facility had up to date floor plans. I utilized the AutoDesk Factory Suite which includes an integrated package of AutoCAD, Inventor and Navisworks to create assets and update the floor plans. The AutoDesk factory allows for creating the whole facility in 3D by implementing Inventor assets which can be accurately positioned using AutoCAD and then rendered in Navisworks. 

Throughout my co-op term I spent time walking around the facilities and updating the previous floor plans to reflect the current status of the facility. Here are some parts of the facility floor plans that I updated.

![alt text](</images/Co-op/Dometic/b1 AutoCAD.png> "Figure 13: B1 AutoCAD Snippet")

![alt text](</images/Co-op/Dometic/b1 render.png> "Figure 14: Corresponding B1 NavisWorks Render")

![alt text](</images/Co-op/Dometic/b2 AutoCAD.png> "Figure 15: B2 AutoCAD Snippet")

![alt text](</images/Co-op/Dometic/b2 Render.png> "Figure 16: Corresponding B2 NavisWorks Render")

Additionally, the updated facilty floor plan proved useful when I had to make some promotional posters. The CEO of Dometic Group Juan Vargues was visiting our facility and I was tasked with making the posters. I created some NavisWorks and Creo Parametric renders which were used in the posters shown below. Microsoft Publisher was used to make the posters.

![alt text](/images/Co-op/Dometic/poster1.png "Figure 17: Electric Actuator Poster")

![alt text](/images/Co-op/Dometic/poster2.png "Figure 18: Thread Grinding Poster")

