# Project brief

**Written by:** Lars  
**Project:** StudyHub Ghent  
**Team:** 5 – T05-P266  
**Last updated:** 18 December 2026

## What the site is for

- **The promise:** StudyHub Ghent helps students in Ghent find and secure a suitable place to study, so that the study centre can organise its available spaces efficiently.
- **Who runs it:** A fictional independent study centre developed as a group project by five Business Administration students at Ghent University.
- **What it offers:** Free individual and group study rooms with different capacities and facilities, including Wi-Fi, power outlets, whiteboards and a presentation screen. Students can reserve an available room for one hour.
- **Real or made up:** StudyHub Ghent is a fictional organisation created for the Creating Value with Websites course. It is not an official Ghent University reservation service.

The website offers three study spaces:

- The Quiet Room: up to four students.
- The Group Table: up to eight students.
- The Presentation Room: up to twelve students.

Each room serves a different purpose, from individual concentration to group work and presentations. Each reservation provides exclusive use of the room for one hour.

## Its users

| Kind of user | What they come to do | What they have when it is done |
| --- | --- | --- |
| Individual students | Find and reserve a quiet place to study. | A saved one-hour reservation in a suitable room. |
| Students working in groups | Find a room with sufficient capacity and suitable facilities. | A room that meets their group's needs and can be reserved. |
| Study centre administrators | Manage rooms, equipment, time slots and reservations. | An overview of room availability and recorded reservations. |

The website is written in English so that both Dutch-speaking and international students in Ghent can use it.

| Comparable site (its address) | Date we looked | One thing we learned from it |
| --- | --- | --- |
| [Ghent University – Study and group work spaces](https://www.ugent.be/student/en/study-facilities/study-and-work-spaces.htm) | 15 December 2026 | Availability and opening hours should be easy to find before making a reservation. |
| [KU Leuven Libraries – KURT](https://bib.kuleuven.be/english/facilities/reservations) | 15 December 2026 | Different types of study spaces and their facilities should be clearly distinguished. |


| What we do not know yet | How and when we will find out |
| --- | --- |
| Which room facilities students consider most important. | Review user feedback and future usability observations. |
| Whether all students understand the relationship between room capacity, group size and exclusive room reservations. | Observe additional participants completing the reservation process. |
| Whether the website works equally well for all mobile and assistive-technology users. | Extend the accessibility and usability tests when possible. |

The first user test on 16 December identified a navigation problem: a homepage button sent the participant directly to one specific room.

After the problem was corrected, the second participant successfully reached the complete room overview and completed a reservation without assistance on 18 December 2026.

The final website improvements also introduced consistent ascending room capacity sorting and clearer reservation instructions. These changes were merged in pull request #21.

## The two tasks, ranked

1. **Task 1 (the primary task):** Reserve an available study room for one hour.
   - **Type:** Transactional.
   - **Outcome:** The student selects a suitable room and available time slot, provides made-up reservation details and receives confirmation that the reservation has been saved.
   - **When it fails:** Students cannot secure a place to study, and the study centre cannot reliably manage its reservations.

2. **Task 2:** Find a study room that offers the facilities and capacity needed by the student or group.
   - **Type:** Informational.
   - **Outcome:** The student identifies suitable rooms by filtering facilities and comparing room capacities and equipment.
   - **When it fails:** Students may waste time searching or select a room that does not meet their needs.

**Why task 1 must work first:** The main purpose of StudyHub Ghent is to allow students to secure a suitable place to study. Finding the right room helps students make a good decision, but it does not guarantee that they have a reservation. A reliable booking process is therefore our first priority.

## Constraints

- Test data only: made-up names, email addresses and bookings, never real personal data.
- No payments.
- Free plans only.
- The project is developed by five students within the course deadline.
- Reservations are limited to one-hour time slots.
- Each room has a maximum capacity that must be respected.
- A room cannot be reserved twice for the same time slot.
- The website is in English and supports mobile and desktop users.
- The website must be usable with a keyboard.
- The website clearly communicates that it is a fictional practice project.
- Public contact information uses a fictional email address.
- Sufficient future time slots must remain available for testing and evaluation.

## Not in this version

| Left out | Why | We look at it again when |
| --- | --- | --- |
| Online payments | All reservations are free, and payments are outside the course requirements. | The service becomes a real organisation requiring paid reservations. |
| Automatic reservation emails | An on-screen confirmation is sufficient for the current practice project. | A real email service is available and users need additional confirmation. |
| Waiting lists for fully booked rooms | The project focuses on reliable reservations and room discovery. | User feedback demonstrates a need for waiting lists. |
