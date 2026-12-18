# Test report

**Written by:** Casper and Daan  
**Updated by:** Lars, with integration test results provided by Stan  
**Project:** StudyHub Ghent  
**Team:** 5 – T05-P266  
**Last updated:** 18 December 2026

This document records both rounds of user testing, the changes made following user feedback, the final quality checks, Lighthouse audits and database backup and restore verification.

## What was tested, and how

### First round of user testing

- **Task:** "You and three friends are starting a group project. Use this website to book a free hour in a room where you can plan together."
- **Who took part:** One fellow student from outside our team who had never seen the website before.
- **Success:** The participant finds a suitable study room for four students, books an available one-hour time slot using made-up details and reaches the confirmation screen without assistance.
- **Version of the site:** The live production site after pull request #12.
- **Device and browser:** MacBook Air running macOS with Safari.
- **Place:** In person, using a private browsing window on a laptop.
- **Date of the test:** 16 December 2026.

## What we saw

| # | Behaviour (what you saw) | Interpretation (what you think it means) | Uncertainty (what you are not sure of) |
| --- | --- | --- | --- |
| 1 | On the homepage, the participant immediately selected "Find a study room". The button opened The Presentation Room directly. The participant selected an available hour and completed the booking without comparing other rooms. Afterwards, the participant explained that the booking process was clear but did not know that other rooms existed. | The button suggests that students can explore different study rooms. Sending users directly to one specific room hides the other options and prevents meaningful comparison. | We observed only one participant using a laptop. We do not know whether mobile users or students using the main navigation first would experience the same issue. |

## What we changed, and the retest

- **Finding:** 1.
- **Fixed or not fixed:** Fixed, because students should be able to compare available rooms before making a reservation.
- **What we changed:** In `src/app/(site)/page.tsx`, the primary "Find a study room" button was changed so that it always opens `/rooms` instead of directly opening one specific room.
- **Pull request:** #13.
- **Retest:** On 18 December 2026, a second external participant completed the same task without assistance. The participant reached the full room overview, selected a suitable room and completed a reservation. The original issue was not observed again.

### Second round of user testing

- **Task:** "You and three friends are starting a group project. Use this website to book a free hour in a room where you can plan together."
- **Who took part:** A second fellow student from outside our team who had not previously used the website and had not participated in the first test.
- **Success:** The participant finds a suitable room for four students and completes a reservation using made-up information without assistance.
- **Help given:** None.
- **Version of the site:** Live production website.
- **Device and browser:** Lenovo Legion laptop running Windows 11 with Brave.
- **Place:** In person, using a private browsing window.
- **Date of the test:** 18 December 2026.
- **Tester:** Daan.

| Behaviour | Interpretation | Uncertainty |
| --- | --- | --- |
| The participant selected "Find a study room", reached the complete room overview, selected a suitable room using "See free hours" and successfully completed the reservation. | The updated homepage action supports meaningful comparison between available study rooms. The reservation process was understandable to the participant. | A successful observation with one participant cannot establish that all students will experience the website in the same way. |

**Retest result:** Passed. The navigation problem identified during the first test did not occur again.

## The release check

- **Device and browser:** The second participant used a Lenovo Legion laptop running Windows 11 with Brave. Additional mobile and keyboard checks were performed during the final quality review. The exact device and viewport for the separate keyboard and mobile task checks were not independently recorded.
- **What we found with the keyboard only, and at phone width:** Both user tasks were reported as successfully completed using keyboard-only interaction and at phone width. No horizontal scrolling was reported during these checks.
- **Our decision:** Hold final release sign-off until the remaining practical-information, privacy and complete room-order checks are explicitly recorded. The reported functional tests, mobile performance target and database restore test have passed.

### Final functional checks

**Tester:** Daan  
**Date:** 18 December 2026  
**Environment:** Live production website.

| Test | Expected result | Result |
| --- | --- | --- |
| Reserve an available study room | Reservation is saved and confirmation appears. | Passed |
| Submit an invalid email address or leave the name empty | Validation message appears and no booking is saved. | Passed |
| Reserve a room for more students than its capacity | Reservation is rejected. | Passed |
| Reserve a room at its maximum capacity | Valid reservation is accepted. | Passed |
| Reserve the same time slot twice | Second reservation is rejected. | Passed |
| Attempt to reserve a past time slot | Reservation is unavailable or rejected. | Passed |
| Select Wi-Fi filter | All three study rooms appear. | Passed |
| Select Power outlets filter | The Quiet Room and The Group Table appear. | Passed |
| Select Whiteboard filter | The Group Table and The Presentation Room appear. | Passed |
| Select Presentation screen filter | Only The Presentation Room appears. | Passed |
| Clear the facility filter | The complete overview returns. | Passed |
| Navigate from a room to a facility and back | Both sides of the relationship are accessible. | Passed |
| Open navigation and footer links | Links lead to the intended pages. | Passed |
| Complete both tasks at phone width | Tasks remain usable without horizontal scrolling. | Passed |
| Complete both tasks using only a keyboard | Necessary controls remain accessible. | Passed |
| Open the contact map | Map and alternative link work correctly. | Passed |
| Check website analytics | Expected page views and confirmation tracking are recorded. | Passed |
| Check future booking availability | Sufficient future slots are available. | Passed |

## External integration tests

**Tester:** Stan  
**Date:** 17 December 2026  
**Device and browser:** Windows laptop, Google Chrome and Chrome DevTools at 390 px.

| Test | Observation | Result |
| --- | --- | --- |
| OpenStreetMap integration | Central Ghent is displayed without a misleading location marker. | Passed |
| Responsive map layout | The map and explanatory text fit the mobile viewport. | Passed |
| Alternative map link | The direct OpenStreetMap link works. | Passed |
| Presentation route | The homepage presentation situation links to the relevant filtered room overview. | Passed |
| Mobile reservation | A fictional Group Table reservation was successfully completed at 390 px. | Passed |
| Analytics script | Analytics script returned HTTP status 200. | Passed |
| Analytics page views | Four page view requests returned HTTP status 200. | Passed |
| Booking event | A separate booking_saved event returned HTTP status 200. | Passed |
| Booking event privacy | No name, email address or remarks were present in the inspected event payload. | Passed |
| Analytics dashboard | Three visitors and ten page views were recorded. The booking confirmation page recorded one visitor and one page view. | Passed |
| Custom event reporting | Custom event reporting is unavailable on the free Hobby plan. | Limitation documented |

Booking confirmation page views are used as an indicator of completed reservations, rather than an exact count of saved bookings.

## Final website improvements

**Tester and developer:** Lars  
**Date:** 18 December 2026  
**Pull request:** #21.

The following changes were merged:

- Consistent ascending capacity sorting on the homepage and facility detail pages.
- Correction of the remaining incorrect spelling of StudyHub Gent.
- Clearer instructions explaining that students must include themselves in their group size.
- Clearer instructions explaining that each reservation covers the entire room for one hour.

The following technical checks passed:

| Check | Result |
| --- | --- |
| ESLint | Passed |
| TypeScript | Passed |
| Automated test files | 8 of 8 passed |
| Automated tests | 21 of 21 passed |
| Campus Cycle leftovers | None found |

The production deployment was linked to merged pull request #21.

## Lighthouse audit

**Tester:** Lars  
**Date:** 18 December 2026  
**Device:** MacBook Air  
**Browser:** Google Chrome  
**Environment:** Live production website.

Four Lighthouse audits were performed using mobile and desktop modes.

| Page | Device | Performance | Accessibility | Best Practices | SEO |
| --- | --- | --- | --- | --- | --- |
| Homepage (`/`) | Mobile | 84 | 100 | 96 | 100 |
| Homepage (`/`) | Desktop | 78 | 100 | 96 | 100 |
| Study rooms (`/rooms`) | Mobile | 84 | 100 | 96 | 100 |
| Study rooms (`/rooms`) | Desktop | 78 | 100 | 96 | 100 |

### Interpretation

The mobile Performance scores meet requirement R16, which defines a minimum score of 80 on both tested pages.

All four audits achieved an Accessibility score of 100, a Best Practices score of 96 and an SEO score of 100.

Desktop performance remains a possible area for improvement.

Lighthouse scores are estimates that may vary between measurements. An automated Accessibility score of 100 does not replace manual accessibility tests or screen reader testing.

**R16 result:** Passed.

## Database backup and restore test

**Tester:** Lars  
**Date:** 18 December 2026  
**Production database:** Neon PostgreSQL 18.7  
**Backup and restore software:** PostgreSQL 18.7.

At 14:27 CET, the project owner created a manual backup of the production database using pg_dump.

The archive was saved outside the GitHub repository in a private local backup directory.

- Backup filename: `studyhub-backup-2026-12-18.dump`.
- Backup format: PostgreSQL custom archive.
- Backup size: approximately 82 KiB.
- Archive entries: 222.
- Archive inspection: successful.

The backup was restored using pg_restore into an isolated local PostgreSQL 18.7 database.

The restored database was not connected to the public website or existing development database.

The following record counts were compared:

| Collection | Production database | Restored database | Result |
| --- | --- | --- | --- |
| Study rooms | 3 | 3 | Passed |
| Equipment | 4 | 4 | Passed |
| Bookings | 9 | 9 | Passed |
| CMS pages | 6 | 6 | Passed |
| Time slots | 90 | 90 | Passed |

All five checked record counts matched exactly.

The production database remained unchanged throughout the backup and restore verification.

**Result:** Passed for database archive recovery and record-count verification.

This test does not establish that all hosting services or Vercel Blob media can be recovered. Full application recovery requires separate verification.

## Not tested yet

| Not tested or not fully documented | What could go wrong because of it |
| --- | --- |
| Screen reader navigation on a mobile device | Users relying on assistive technology may miss availability or validation feedback. |
| Recovery after a lost network connection during booking | A student may be uncertain whether a reservation has been saved. |
| Repeated submissions after a lost server response | Existing full-slot tests do not establish every possible retry behaviour. |
| Complete final regression checks for all room lists, practical information and booking guidance | A change could affect sorting, links or user understanding. |
| Final privacy consistency review | Information on the privacy page may not fully reflect every integration or enabled feature. |
| Full application and media recovery | A database backup does not automatically include Vercel Blob media or hosting settings. |

The remaining checks should be documented honestly before final release sign-off.
