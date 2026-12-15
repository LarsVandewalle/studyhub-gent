# Project brief

**Written by:** Lars  
**Project:** StudyHub Ghent  
**Team:** 5 – T05-P266

## What the site is for

- **The promise:** StudyHub Ghent helps students in Ghent find and secure a suitable place to study, so that the study centre can organise its available spaces efficiently.
- **Who runs it:** A fictional independent study centre developed as a student project by five Ghent University students.
- **What it offers:** Free individual and group study rooms with different capacities and facilities, including Wi-Fi, power outlets, whiteboards and presentation screens. Students can reserve an available room for one hour.
- **Real or made up:** StudyHub Ghent is a fictional organisation created for the Creating Value with Websites course. It is not an official Ghent University reservation service.

## Its users

| Kind of user | What they come to do | What they have when it is done |
| --- | --- | --- |
| Individual students | Find and reserve a suitable place to study. | A confirmed one-hour reservation in a suitable room. |
| Students working in groups | Find a room with sufficient capacity and the necessary equipment. | A suitable study room for their group and the opportunity to reserve it. |
| Study centre administrators | Manage rooms, equipment, time slots and reservations. | An overview of available rooms and recorded reservations. |

| Comparable site (its address) | Date we looked | One thing we learned from it |
| --- | --- | --- |
| [Ghent University – Study and group work spaces](https://www.ugent.be/student/en/study-facilities/study-and-work-spaces.htm) | 15 December 2026| Availability and opening hours should be easy to find before making a reservation. |
| [KU Leuven Libraries – KURT](https://bib.kuleuven.be/english/facilities/reservations) | 15 December 2026 | Different types of study spaces and equipment should be clearly distinguished. |

| What we do not know yet | How and when we will find out |
| --- | --- |
| Which room facilities students consider most important. | Ask potential users during the first round of user testing. |
| Whether students can find a suitable room and complete a reservation without assistance. | Observe users completing both tasks once the first functional version is available. |

## The two tasks, ranked

1. **Task 1 (the primary task):** Reserve an available study room for one hour.
   - **Type:** Transactional.
   - **Outcome:** The reservation is saved for an available time slot, and the user receives a clear and honest confirmation.
   - **When it fails:** Students cannot secure a study room, and the study centre cannot reliably manage reservations.

2. **Task 2:** Find a suitable study room based on group size and available equipment.
   - **Type:** Informational.
   - **Outcome:** The user identifies a room that meets their capacity and equipment requirements.
   - **When it fails:** Students may waste time searching or select a room that does not meet their needs.

**Why task 1 must work first:** A reliable reservation process is the main purpose of StudyHub Ghent. Finding a suitable room is valuable, but users must also be able to secure it. The reservation system must therefore prevent unavailable rooms from being booked and only confirm successful reservations.

## Constraints

- Test data only: made-up names, e-mail addresses and bookings, never real personal data.
- No payments.
- Free plans only.
- The project is developed by five students within the course deadline.
- Reservations are limited to one-hour time slots.
- The website is in English and must support both mobile and desktop users.
- The website must clearly communicate that it is a fictional practice project.

## Not in this version

| Left out | Why | We look at it again when |
| --- | --- | --- |
| Online payments | All reservations are free, and payments are outside the course requirements. | The service becomes a real organisation that requires paid reservations. |
| Automatic reservation emails | An on-screen confirmation is sufficient for the current practice project. | A real email service is available and users need email confirmations. |
| Waiting lists for fully booked rooms | The initial version focuses on reliable reservations and room discovery. | User testing demonstrates a need for waiting lists. |
