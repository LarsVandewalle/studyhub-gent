# Design rationale

**Written by:** Casper  
**Updated by:** Lars  
**Project:** StudyHub Ghent  
**Team:** 5 – T05-P266  
**Last updated:** 17 December 2026

This document explains the main design choices behind StudyHub Ghent and how they support the needs of our users.

Our objective is to create a calm, professional and accessible website that allows students to find a suitable study room and complete a reservation without unnecessary steps.

## Sketches

- **Our sketches:** We did not create or upload separate paper sketches during the initial design process. Instead, we developed the layout directly from our project concept, reference websites and the existing starter. We compared the visual structure of our website with The Master Labs and Splynter, focusing on clear navigation, readable typography, consistent spacing and a professional appearance.

- **What we changed between them:** During development, we adapted the layout for both mobile and desktop users. Elements that can appear next to each other on larger screens are arranged vertically on smaller screens. Room information, available time slots and the booking form remain together on the same page. This allows students to complete a reservation without having to navigate through several separate pages.

The initial responsive design was reviewed at phone widths of 320 px and 390 px and at laptop width. The final homepage, navigation and responsive layout will be checked again after the remaining pages have been completed.

## Palette and type

The visual identity of StudyHub Ghent uses forest green, soft sage, off-white and warm sand colours. These colours help create a calm atmosphere that is appropriate for a website focused on studying and concentration.

The main colours are defined as CSS variables in the website's stylesheets to maintain consistency across different pages.

| Colour (its name and value) | What it is used for |
| --- | --- |
| `--color-ink: #183d30` | Forest green used for headings, body text and dark primary actions |
| `--color-ink-soft: #43564c` | Muted forest green used for secondary information, descriptions and helper text |
| `--color-canvas: #f9f8f4` | Off-white used as the main background and for light text on dark buttons |
| `--color-blue-tint: #e7eee6` | Soft sage used for hero sections, panels and highlighted navigation elements |
| `--color-line: #d6dfd5` | Sage grey used for subtle borders and dividers |
| `--color-link: #245b45` | Deep green used for text links and navigation actions |
| `--color-focus: #235e92` | Blue used for visible keyboard focus indicators |
| `--color-mint: #9dc6a5`, `--color-mint-tint: #d1e4d1`, `--color-mint-wash: #e7eee6` | Green shades used for positive states and availability indicators |
| `--color-coral: #cc665d`, `--color-coral-tint: #f2c5bd`, `--color-coral-wash: #fff0ed` | Coral shades used for validation errors and warning messages |
| `--color-yellow: #d6ac57`, `--color-yellow-tint: #efe2c4`, `--color-yellow-wash: #f7f0e2` | Warm sand colours used for accents and visual highlights |

### Colour contrast

Readable text is important because students need to compare room capacities, facilities and available time slots before completing a reservation.

We use the WCAG contrast targets of at least 4.5:1 for normal text and 3:1 for large text.

| Text colour | Background colour | Contrast ratio | Measured with |
| --- | --- | --- | --- |
| #183d30 | #f9f8f4 | 11.30:1 | WCAG relative luminance calculation |
| #183d30 | #e7eee6 | 10.16:1 | WCAG relative luminance calculation |
| #43564c | #f9f8f4 | 7.39:1 | WCAG relative luminance calculation |
| #245b45 | #f9f8f4 | 7.44:1 | WCAG relative luminance calculation |
| #f9f8f4 | #183d30 | 11.30:1 | WCAG relative luminance calculation |
| #183d30 | #fff0ed | 10.83:1 | WCAG relative luminance calculation |

The selected text and background combinations meet the contrast targets above. These calculations are based on the defined colour values and do not replace a complete accessibility review of the final website.

### Typography

- **Our fonts and sizes:** We use Hanken Grotesk as the main typeface for headings and body text. The font has a clean and readable appearance and is served through the website using Next.js font functionality.

The body text has a base size of 17 px with a line height of 1.65. Supporting information uses a smaller size of approximately 14 px. Main headings are larger and scale according to the screen width.

- **Why these colours and fonts fit our users:** Our users are mainly students who want to find information quickly, often while using a mobile device. A light background, readable dark green text and a clear visual hierarchy make important information easier to scan.

We chose a relatively quiet visual identity rather than using many bright colours or decorative elements. The purpose of the website is to help students make a decision and complete a reservation, not to distract them from their task.

## Layout at phone and laptop width

The website is designed to work on both mobile and desktop devices. These layouts describe the current responsive design and the planned additions to the final website.

| Page | On a phone (390 px wide) | On a laptop (1100 px wide) |
| --- | --- | --- |
| Home (`/`) | The main content is arranged vertically, with a clear headline and accessible action buttons | A wider content container provides more space for the main introduction and supporting information |
| Study rooms (`/rooms`) | Room cards are arranged vertically, and the filter controls remain accessible | Room cards can be displayed in a responsive grid, allowing students to compare different rooms more easily |
| Room detail (`/rooms/[slug]`) | Room information, capacity, facilities, time slots and the booking form follow a clear vertical order | More horizontal space improves the readability of room information and the presentation of available time slots |
| Facility detail (`/equipment/[slug]`) | Facility information and related rooms can be read in a single vertical flow | The wider layout allows users to compare the rooms offering the selected facility |
| About (`/about`) | A single reading column presents the information in a clear order | A centred content container keeps paragraphs at a comfortable reading width |
| Contact (`/contact`) | Contact information and the interactive map are arranged vertically. The map fits within the 390 px viewport. | The map and its explanatory text appear next to each other without suggesting a real physical location. |
| How it works (`/how-it-works`) | Planned: short reservation steps arranged vertically | Planned: clear instructions with sufficient spacing and links to the room overview |
| Opening hours (`/opening-hours`) | Planned: opening hours displayed in a compact, readable format | Planned: a structured presentation of available days and opening hours |


The final homepage and navigation have been implemented. On smaller screens, the navigation uses an expandable "Menu" button. On larger screens, the main navigation provides direct access to the website's pages and the "Book a room" action.

The homepage provides a clear main action, facility filters and study situation cards. These elements help students find a suitable room without unnecessary navigation.

On 17 December 2026, the map integration was tested on desktop and at 390 px. A complete reservation was also successfully performed at 390 px. The final keyboard and accessibility review remains part of chapter 18.


## The principles we applied

| Principle | What we did | Where it shows on our site |
| --- | --- | --- |
| Visibility of system status | Available time slots show their availability, and fully booked slots are identified by the word "Full". The booking process provides feedback about errors and successful reservations. | Room detail and booking form |
| Error prevention | Required and optional fields are clearly distinguished. The reservation system checks group size, room capacity and time slot availability before accepting a booking. | Booking form and server-side validation |
| Fitts's Law | Buttons and form controls use generous spacing and clear clickable areas, making them easier to use on mobile devices. | Homepage, room overview and booking form |
| Signifiers and accessible focus | Buttons are visually recognisable. Error states use written messages rather than colour alone, and keyboard focus is indicated by a visible outline. | Navigation, links, forms and buttons |
| Consistency and recognition | Room capacities, facility names, availability indicators and navigation labels use consistent terminology throughout the website. | All public pages |

The facility filtering functionality also supports efficient decision-making. Students can select the equipment they require instead of opening every individual room page.

For example, someone preparing a presentation can select the presentation screen filter and immediately identify the relevant room.

The website uses the same British English terminology throughout the interface, including study room, booking, facility, free hour and full.

## Forms and feedback

### Form: Study room reservation

The booking form is located on the room detail page (`/rooms/[slug]`).

| State | What the user sees |
| --- | --- |
| Empty | The form displays available time slots, required name and e-mail fields, an optional number of students field, an optional note and the booking button. |
| Pending | The booking button enters a busy or disabled state while the request is being processed, reducing the risk of accidental repeated submissions. |
| Invalid | A clear validation message explains what is missing or incorrect. Examples include an invalid e-mail address or a group size that exceeds the room's capacity. |
| Full | A fully booked time slot is displayed as unavailable. If the slot becomes unavailable before the booking is saved, the reservation is refused and the student receives an appropriate message. |
| Failed | If a technical problem prevents the reservation from being saved, the form provides error feedback instead of showing an incorrect confirmation. |
| Repeated | The pending state reduces accidental double submissions. The booking system is designed to prevent a second reservation for a time slot that is already full. |
| Saved | The student receives a confirmation indicating that the reservation was successfully saved. The confirmation also reminds the student that this is a practice project using made-up information. |

The purpose of these states is to prevent uncertainty. Students should understand whether a reservation has been saved, refused or interrupted by a technical problem.

The behaviour of these states will be verified again during the final quality checks.

### Form: Facility filter

The facility filter is located on the study room overview (`/rooms`). It is part of the informational task and does not create or save a reservation.

| State | What the user sees |
| --- | --- |
| Empty | The complete room overview displays all three study rooms before a facility is selected. |
| Pending | No separate pending confirmation is required for a normal filter selection; the overview shows the resulting room list. |
| Invalid | An unsupported facility selection should lead to an understandable message rather than misleading room results. |
| Full | Not applicable, because filtering does not reserve a room. |
| Failed | If the room information cannot be loaded, the website should not present an error as a valid empty result. |
| Repeated | Selecting the same facility again does not create a duplicate record because filtering only changes the displayed results. |
| Saved | Not applicable as a database operation. The result is a filtered overview showing the rooms that match the selected facility. |

When no room matches the selected facility, the website explains that there are no matching results and offers a way to return to the complete overview.

### Verification of booking feedback

On 17 December 2026, a test reservation was completed on the live website using a mobile viewport of 390 px. The "Booking saved" confirmation clearly displayed the selected study room, date, time and fictional location.

## What makes it our own

- **What differs from the starter:** We replaced the bicycle repair concept with a study room reservation service specifically aimed at students. We developed a separate content model containing study rooms, their capacities, facilities and reservations.

The visual identity uses softer borders, reduced visual framing, a forest green and sage colour palette and a book icon instead of the original bicycle icon.

The room overview is organised around the information students need before making a decision: room capacity, available facilities and reservation availability. We also added filtering functionality, allowing students to identify suitable rooms based on their equipment requirements.

Our public content uses consistent English terminology and reflects the specific purpose of StudyHub Ghent.

The final homepage, additional information pages, navigation and OpenStreetMap integration further distinguish the website from the original starter.

- **What we kept from the starter, and why it fits our users:** We retained the Hanken Grotesk typeface, accessible keyboard focus indicators, the skip-to-content link and the existing structure of the reservation form.

Keeping the room information and booking form together reduces unnecessary navigation. The starter already provided useful accessibility and booking features, so retaining these elements allowed us to focus on adapting the website to our own concept rather than rebuilding functionality that was already suitable.

The final design aims to combine a professional appearance with practical functionality, so students can find and reserve a study room without being distracted by unnecessary visual elements.
