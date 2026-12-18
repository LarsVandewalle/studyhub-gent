# Test report

**Written by:** Casper  
**Updated by:** Lars  
**Project:** StudyHub Ghent  
**Team:** 5 – T05-P266  
**Last updated:** 17 December 2026

This document describes what we learned from observing a user completing the primary task on StudyHub Ghent. It also records the improvements made after the first test and outlines the remaining checks before the final hand-in.

## What was tested, and how

### First round of user testing

- **Task:** "You and three friends are starting a group project. Use this website to book a free hour in a room where you can plan together."
- **Who took part:** One fellow student from outside our team who had never used the website before.
- **Success:** The participant finds a suitable study room for four students, reserves an available one-hour time slot using made-up information and reaches the booking confirmation page without assistance.
- **Version of the site:** The live production website at https://studyhub-gent.vercel.app after pull request #12 (`studyhub-style`).
- **Device and browser:** MacBook Air running macOS with Safari.
- **Place:** In person, using a private browsing window on a laptop.
- **Date of the test:** 16 December 2026.

The purpose of the test was to observe whether a student could complete the reservation process independently and understand the information presented on the website.

The task was deliberately formulated without mentioning a specific study room or navigation button. This allowed us to observe whether the website itself provided enough guidance.

## What we saw

| # | Behaviour (what you saw) | Interpretation (what you think it means) | Uncertainty (what you are not sure of) |
| --- | --- | --- | --- |
| 1 | On the homepage, the participant immediately selected the primary button labelled "Find a study room". The button opened the detail page of The Presentation Room directly. The participant selected an available hour and completed the reservation without first comparing the other rooms. Afterwards, the participant explained that the reservation process was clear but that they were unaware of the other available study rooms. | The label "Find a study room" suggests that users will be able to explore different options. Sending users directly to one room limits their ability to compare capacities and facilities. The booking process itself was understandable, but the route towards selecting a suitable room could be improved. | We observed only one participant using a laptop. We do not know whether mobile users or students who use the main navigation first would experience the same issue. |

### Main conclusion

The participant successfully completed a reservation, which shows that the primary user task was achievable during the test.

However, completing a reservation does not necessarily mean that the user selected the most suitable room.

The main issue was that the homepage directed the participant immediately to one specific room. This prevented a meaningful comparison between the three available study rooms.

We therefore identified the navigation from the homepage to the room overview as the most important improvement.

## What we changed, and the retest

- **Finding:** 1 – The homepage directed the user to a specific study room instead of the room overview.

- **Fixed or not fixed:** Fixed. We decided that students should be able to compare room capacities and available facilities before completing a reservation.

- **What we changed:** We changed the destination of the primary homepage button in `src/app/(site)/page.tsx`. Instead of opening the detail page of one specific room, the "Find a study room" button now opens the complete room overview at `/rooms`.

- **Pull request:** #13.

- **Retest:** Planned before the final hand-in. A second participant from outside the team will complete the same task after the final homepage and navigation have been implemented.

The improvement allows students to start their reservation process by comparing the available rooms instead of being directed immediately towards one particular option.

### Further development after the first test

After the first round of testing, the team completed additional development of the informational task in chapter 13.

The room overview now includes facility filtering. Students can select facilities such as Wi-Fi, power outlets, a whiteboard or a presentation screen to identify suitable study rooms.

This functionality complements the improvement made in pull request #13. The room overview is no longer only a list of study rooms; it also allows students to narrow down the available options.

The relationship between this improvement and the actual user experience will be assessed during the second round of testing.

The completion of a feature or a technical check by a team member is not considered a substitute for observing a new participant.

### Second round of user testing

The second round will be carried out during chapter 18, after the remaining pages and external integrations have been completed.

The participant will receive the same task as in the first round:

- **Task:** "You and three friends are starting a group project. Use this website to book a free hour in a room where you can plan together."
- **Who took part:** One student from outside our team who had not used the website before and had not taken part in the first test.
- **Success:** The participant finds a suitable study room for four students, reserves an available one-hour time slot using made-up information and reaches the booking confirmation page without assistance.
- **Help given:** None.
- **Version of the site:** The final live production website at https://studyhub-gent.vercel.app .
- **Device and browser:** Lenovo legion running Windows 11, Brave browser
- **Place:** In person, using a private browsing window on a laptop.
- **Date of the test:** 18 December 2026.

#### What we saw

| # | Behaviour (what you saw) | Interpretation (what you think it means) | Uncertainty (what you are not sure of) |
| --- | --- | --- | --- |
| 1 | On the homepage, the participant immediately selected the primary button labelled "Find a study room". The button opened the detail page of the different study rooms. The participant selected the preferred study room by clicking on the "See free hours" button. The participant then selected an available hour and completed the reservation. Afterwards, the participant explained that the reservation process was clear, and the different rooms were well displayed. | The label "Find a study room" suggests that users will be able to explore different options. The button does what it is supposed to do, you get an overview of different study rooms. The booking process itself was understandable and clear. | We observed only one participant using a laptop. We do not know whether mobile users or students who use the main navigation first would experience the same issue. |

#### Comparison with the first test

In the first test, the participant was sent straight to The Presentation Room and did not know that other rooms existed. In the second test, the participant saw all rooms when trying to find a study room. The participant has a clear understanding of the navigation and know where the info he needs is displayed. The booking process went smooth without any errors.

#### Result

The participant completed the task without assistance and without difficulties. The finding from the first test (the homepage directing users to one specific room) did not occur again. This is one observation with one participant, so it shows that the change helped in this case, not that the problem is gone for every student.

**Retest status:** Run on 18 December 2026. Passed.

## The release check

The final release check will take place after the completion of the homepage, additional information pages, map integration and analytics.

The purpose of this check is to verify that both user tasks work on the final production version of the website under normal usage conditions.

- **Device and browser:** Not run yet.
- **What we found with the keyboard only, and at phone width:** Not run yet.
- **Our decision:** Not run yet.

### Quality control on the live site

**Tester:** Daan De Bonte

**Date:** 18 December 2026

**Environment:** Production website at https://studyhub-gent.vercel.app.

| Test | Expected result | Status |
| --- | --- | --- |
| Reserve an available study room | The reservation is saved and a confirmation appears | Passed |
| Submit an invalid e-mail address or leave the name empty | The form displays a clear validation message and no reservation is saved | Passed |
| Reserve a room for more students than its capacity | The reservation is refused | Passed |
| Reserve a room at its maximum capacity | A valid reservation is accepted | Passed |
| Reserve the same time slot twice | The second reservation is refused | Passed |
| Attempt to reserve a time slot in the past | The reservation is unavailable or refused | Passed |
| Select the Wi-Fi filter | All three study rooms are displayed | Passed |
| Select the Power outlets filter | The Quiet Room and The Group Table are displayed | Passed |
| Select the Whiteboard filter | The Group Table and The Presentation Room are displayed | Passed |
| Select the Presentation screen filter | Only The Presentation Room is displayed | Passed |
| Clear the selected facility filter | The complete overview of three study rooms returns | Passed |
| Navigate from a room to a facility and back to a room | The relationship is accessible from both directions | Passed |
| Open all navigation and footer links | All links lead to the intended pages | Passed |
| Complete both tasks at phone width | Both tasks remain usable without horizontal scrolling | Passed |
| Complete both tasks using only a keyboard | All necessary controls can be reached and operated | Passed |
| Open the contact map | The map and its alternative link work correctly | Passed - 18 December 2026: map and external link verified on desktop and at 390 px |
| Check website analytics | The selected service records the expected website activity | Passed - 18 December 2026: page views and booking confirmation recorded |
| Check future booking availability | Each room has sufficient available time slots after the submission date | Passed |

These checks will be performed on the final production website. Results will be recorded based on actual observations rather than expected behaviour.

### Additional functional and integration tests

**Tester:** Stan Tack

**Date:** 17 December 2026

**Device and browser:** Windows laptop, Google Chrome and Chrome DevTools responsive mode at 390 px. Network throttling was disabled; the connection type was not recorded.

**Environment:** Local development website, Vercel previews and production website at https://studyhub-gent.vercel.app.

| Test | Observation | Result |
| --- | --- | --- |
| OpenStreetMap integration | The map displayed central Ghent without a misleading location marker. The external link and source attribution were present. | Passed |
| Responsive map layout | At 390 px, the map and its explanatory text were displayed vertically and fitted within the viewport. | Passed |
| English map content | The map component's headings, instructions, links and privacy information were translated into English. OpenStreetMap's own interface may still be localised. | Passed |
| Presentation route | The homepage presentation situation linked to the filtered room overview containing The Presentation Room. | Passed |
| Mobile reservation | A fictional reservation for The Group Table on 9 January 2027, from 12:00 to 13:00, was completed and the "Booking saved" confirmation appeared. | Passed |
| Analytics script | The analytics script loaded with HTTP status 200. | Passed |
| Analytics page views | Four page view requests returned HTTP status 200 during the booking test. | Passed |
| Booking event | A separate event request named `booking_saved` returned HTTP status 200. The inspected payload did not contain the student's name, email address or remarks. | Passed |
| Analytics dashboard | The production dashboard displayed three visitors and ten page views. The booking confirmation page `/rooms/group-table/booked` showed one visitor and one page view. | Passed |
| Custom event reporting | Vercel's Hobby plan does not support custom event reporting. Booking confirmation page views are used as an indicator of completed reservations. | Limitation documented |
| Privacy content | The live privacy page was updated with information about group size, OpenStreetMap and Vercel Web Analytics. | Updated; full privacy review pending |
| Automated map checks | ESLint and TypeScript checks passed. All 21 automated tests across eight test files passed. | Passed |


Any important issue discovered during these checks will be investigated and, where necessary, corrected before the final hand-in.
