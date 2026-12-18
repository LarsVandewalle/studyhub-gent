# Design rationale

**Written by:** Casper  
**Updated by:** Lars  
**Project:** StudyHub Ghent  
**Team:** 5 – T05-P266  
**Last updated:** 18 December 2026

This document explains the main design choices behind StudyHub Ghent and how they support the needs of our users.

Our objective is to create a calm, professional and accessible website that allows students to identify a suitable study room and complete a reservation without unnecessary steps.

## Sketches

- **Our sketches:** We did not create or upload separate paper sketches during the initial design process. Instead, we developed the layout directly from our project concept, reference websites and the existing starter.

We used The Master Labs and Splynter as visual quality references, focusing on clear navigation, readable typography, consistent spacing and a professional appearance.

- **What we changed between them:** During development, we adapted the website for both mobile and desktop users. Elements displayed next to each other on larger screens are arranged vertically on smaller screens.

Room information, facilities, available time slots and the booking form remain together on the same page. This allows students to complete a reservation without unnecessary navigation.

The responsive design was reviewed at phone widths of 320 px and 390 px and at laptop width. Further keyboard and phone-width checks were performed on 18 December 2026.

## Palette and type

The visual identity uses forest green, soft sage, off-white and warm sand colours. These colours create a calm atmosphere appropriate for a website focused on studying and concentration.

| Colour (its name and value) | What it is used for |
| --- | --- |
| `--color-ink: #183d30` | Forest green for headings, body text and primary actions |
| `--color-ink-soft: #43564c` | Muted green for secondary information and helper text |
| `--color-canvas: #f9f8f4` | Off-white main background |
| `--color-blue-tint: #e7eee6` | Soft sage for panels, hero sections and highlighted elements |
| `--color-line: #d6dfd5` | Subtle borders and dividers |
| `--color-link: #245b45` | Deep green for text links |
| `--color-focus: #235e92` | Visible blue keyboard focus indicators |
| `--color-mint: #9dc6a5` | Positive states and availability accents |
| `--color-coral: #cc665d` | Warnings and validation errors |
| `--color-yellow: #d6ac57` | Warm sand accents |

### Colour contrast

We use contrast targets of at least 4.5:1 for normal text and 3:1 for large text.

| Text colour | Background colour | Contrast ratio | Measured with |
| --- | --- | --- | --- |
| #183d30 | #f9f8f4 | 11.30:1 | WCAG relative luminance calculation |
| #183d30 | #e7eee6 | 10.16:1 | WCAG relative luminance calculation |
| #43564c | #f9f8f4 | 7.39:1 | WCAG relative luminance calculation |
| #245b45 | #f9f8f4 | 7.44:1 | WCAG relative luminance calculation |
| #f9f8f4 | #183d30 | 11.30:1 | WCAG relative luminance calculation |
| #183d30 | #fff0ed | 10.83:1 | WCAG relative luminance calculation |

These selected combinations meet the stated contrast targets. They do not replace a complete accessibility review of the entire website.

### Typography

- **Our fonts and sizes:** We use Hanken Grotesk for headings and body text. The body text has a base size of approximately 17 px with a line height of 1.65. Supporting information uses smaller text of approximately 14 px. Main headings adapt to the available screen width.

- **Why these colours and fonts fit our users:** Students need to compare information quickly, often while using mobile devices. Readable dark text, a light background and a clear visual hierarchy make important information easier to identify.

We chose a relatively calm visual identity rather than using many bright colours or decorative elements.

## Layout at phone and laptop width

| Page | On a phone (390 px wide) | On a laptop (1100 px wide) |
| --- | --- | --- |
| Home | Content is arranged vertically with clear primary actions. | A wider layout allows the introduction and supporting illustration to appear alongside each other. |
| Study rooms | Room cards are arranged vertically and the filter remains accessible. | Room cards appear in a responsive grid for easier comparison. |
| Room detail | Room information, facilities, time slots and booking form follow a clear vertical structure. | Additional horizontal space makes availability and booking information easier to scan. |
| Facility detail | Facility information and associated rooms are arranged vertically. | Students can compare the related rooms more easily. |
| How it works | Reservation instructions appear in a clear vertical sequence. | A readable content column explains the process. |
| Opening hours | The schedule appears in a single readable column. | The schedule is presented in a centred content area. |
| About | The text follows a single reading column. | The reading width remains limited for comfortable reading. |
| Contact | Contact information and map are arranged vertically. | The map and its explanatory text can appear alongside each other. |

On smaller screens, the navigation uses an expandable Menu button.

The homepage provides a clear main action, study situations and facility links to help students find suitable study rooms.

## The principles we applied

| Principle | What we did | Where it shows on our site |
| --- | --- | --- |
| Visibility of system status | Availability indicators, fully booked states and booking confirmation provide clear feedback. | Room detail and booking form |
| Error prevention | Required fields, group size validation and availability validation reduce unsuitable reservations. | Booking form |
| Fitts's Law | Buttons and form controls use generous spacing and clear clickable areas. | Homepage, room overview and booking form |
| Signifiers | Buttons and links are visually recognisable. | All public pages |
| Accessible focus | Keyboard focus indicators help users understand which control is selected. | Navigation, links and forms |
| Consistency | Room information, facilities, colours and navigation use consistent terminology and styling. | All public pages |
| Recognition rather than recall | Room cards show capacity and facilities directly, rather than expecting users to remember information from other pages. | Homepage and Study rooms |

Facility filtering supports efficient decision-making because students can select their required equipment without opening every room individually.

For example, students preparing a presentation can select the presentation screen filter and identify the relevant room.

### Room ordering and booking wording

Students compare study rooms primarily according to capacity and facilities.

On 18 December 2026, pull request #21 introduced consistent ascending room-capacity sorting on the homepage and facility detail pages, complementing the existing room overview.

The order is:

1. The Quiet Room – 4 students.
2. The Group Table – 8 students.
3. The Presentation Room – 12 students.

Filtered room lists retain the same ascending order for matching rooms.

The final booking instructions also clarify that:

- Each reservation covers the entire study room for one hour.
- Availability refers to room reservations rather than individual seats.
- Students must include themselves when entering their group size.
- The group must respect the room's maximum capacity.

These choices improve consistency and clarify the reservation model. They do not change the underlying reservation rules.

## Forms and feedback

### Form: Study room reservation

| State | What the user sees |
| --- | --- |
| Initial | Clearly labelled fields, available time slots and instructions explaining the reservation process. |
| Invalid | A clear validation message when required information is missing or invalid. |
| Pending | The booking button enters a busy or disabled state while the request is processed. |
| Unavailable | Fully booked slots are identified by the word "Full" and cannot be selected. |
| Capacity exceeded | A validation message explains that the group is too large for the selected room. |
| Saved | The confirmation page informs the student that the reservation has been saved. |
| Repeated | The system prevents a second reservation for an already fully booked slot. |

Required and optional fields are clearly distinguished. Validation feedback uses written messages rather than colour alone.

The booking form communicates that only made-up details should be submitted.

### Form: Facility filtering

| State | What the user sees |
| --- | --- |
| Initial | The complete room overview and the available facility choices. |
| Filter selected | The selected facility is clearly displayed. |
| Results | Only the rooms providing the selected facility are shown. |
| Empty results | An explanation that no matching rooms were found, with a way to return to the complete overview. |
| Reset | All three rooms are displayed again. |

## Accessibility and performance verification

On 17 December 2026, the OpenStreetMap integration and a complete reservation were tested at a mobile viewport of 390 px.

On 18 December, both user tasks were successfully tested with keyboard-only interaction and at phone width, as reported in D6.

Four Lighthouse audits were subsequently performed on the production website.

| Page | Device | Performance | Accessibility | Best Practices | SEO |
| --- | --- | --- | --- | --- | --- |
| Homepage | Mobile | 84 | 100 | 96 | 100 |
| Homepage | Desktop | 78 | 100 | 96 | 100 |
| Study rooms | Mobile | 84 | 100 | 96 | 100 |
| Study rooms | Desktop | 78 | 100 | 96 | 100 |

Both mobile Performance scores exceeded the required minimum of 80.

The Accessibility scores of 100 provide useful automated evidence, but do not establish that the website is fully accessible to every user. Additional screen reader testing remains a possible improvement.

Desktop performance also remains a potential area for optimisation.

## What makes it our own

- **What differs from the starter:** We replaced the bicycle repair concept with a study room reservation service specifically aimed at students. We developed a project-specific content model containing study rooms, capacities, facilities, time slots and reservations.

The visual identity uses a forest green and sage palette, softer borders, clearer room cards and a book icon instead of the original bicycle icon.

The room overview is organised around the information students need: room capacity, facilities and reservation availability.

The homepage, additional information pages, facility filtering, booking improvements and OpenStreetMap integration further distinguish the website from the original starter.

- **What we kept from the starter, and why it fits our users:** We retained the Hanken Grotesk typeface, accessible keyboard focus indicators, the skip-to-content link and useful parts of the existing booking structure.

Keeping the room information and booking form together reduces unnecessary navigation. Reusing the starter's useful accessibility and transactional features allowed us to focus on adapting the website to our own concept rather than unnecessarily rebuilding existing functionality.
