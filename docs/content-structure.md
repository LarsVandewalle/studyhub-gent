# Content and structure

**Written by:** Lars, based on the content model developed by Matties and the informational task developed by Casper.  
**Project:** StudyHub Ghent  
**Team:** 5 – T05-P266  
**Last updated:** 18 December 2026

This document describes the website's content, database structure, navigation and user tasks.

## Content inventory

| Content | User question | Source | Kept up to date by (a role) | Pages | Status |
| --- | --- | --- | --- | --- | --- |
| Room names and descriptions | Which study rooms can I choose from? | Room records in the CMS | Content model and data | Home, Study rooms, Room detail | checked |
| Room capacity | Is the room large enough for my group? | Capacity field in the Rooms collection | Content model and data | Study rooms, Room detail | checked |
| Room facilities | Does the room have the equipment I need? | Equipment records and room relationships | Content model and data | Study rooms, Room detail, Facility detail | checked |
| Available dates and time slots | When can I reserve a room? | Time Slots collection | Content model and data | Room detail | checked |
| Booking availability | Is the selected time slot available? | Time Slots and Bookings collections | Transactional task | Room detail | checked |
| Booking form and instructions | What information must I provide? | Reservation requirements and booking form | Transactional task | Room detail | written |
| Group size validation | Can I reserve a room for my entire group? | Maximum room capacity and booking validation | Transactional task | Room detail | checked |
| Booking confirmation | Was my reservation saved? | Booking functionality and database | Transactional task | Confirmation page | checked |
| Facility filtering | Which rooms contain the facilities I need? | Equipment collection and room relationships | Informational task | Study rooms | checked |
| Empty filter results | What can I do when no rooms match? | Filtering functionality | Informational task | Study rooms | checked |
| Homepage introduction | What is StudyHub Ghent? | Project brief and CMS content | Releases and repository | Home | written |
| Opening hours | When can I reserve a study room? | Demonstration schedule and configured time slots | Content model and data | Opening hours | written |
| Reservation instructions | How does booking work? | Primary user task | Transactional task | How it works | written |
| Organisation information | Who runs StudyHub Ghent? | Project brief and team agreement | Releases and repository | About | written |
| Contact information | How can I contact the organisation? | Site facts and Contact page | Releases and repository | Contact | written |
| Geographical context | Where is StudyHub Ghent based? | OpenStreetMap integration | Integrations | Contact | checked |
| Privacy information | What information is collected and why? | Booking fields, course constraints and external services | Releases and repository | Privacy, Room detail | written |

The website's content is written in English and reflects the fictional nature of the organisation.

## Content model

The content model contains four project-specific collections: Rooms, Time Slots, Bookings and Equipment.

The starter's Users, Media and Pages collections are also used, but do not count as project-specific collections.

The Rooms collection retains its internal collection slug `clinics`. Its public-facing terminology refers to study rooms, avoiding unnecessary changes to the underlying booking functionality.

| Collection | Its fields |
| --- | --- |
| Rooms (`clinics`) | Room name, slug, description, opening schedule, maximum capacity and relationship with equipment |
| Time Slots (`time-slots`) | Room relationship, starting date and time, and number of available booking places |
| Bookings (`bookings`) | Time slot relationship, name, email address, group size and optional remarks |
| Equipment (`equipment`) | Name, slug, description and inverse relationship showing the rooms containing the equipment |

### Study rooms

| Room | Slug | Capacity | Facilities |
| --- | --- | --- | --- |
| The Quiet Room | quiet-room | 4 students | Wi-Fi, Power outlets |
| The Group Table | group-table | 8 students | Wi-Fi, Power outlets, Whiteboard |
| The Presentation Room | presentation-room | 12 students | Wi-Fi, Whiteboard, Presentation screen |

The Quiet Room is intended for focused individual study and small groups. The Group Table is suitable for collaborative work. The Presentation Room is intended for larger groups and presentation preparation.

### Equipment

| Equipment | Purpose |
| --- | --- |
| Wi-Fi | Internet access for research and online study activities |
| Power outlets | Charging laptops, phones and other study devices |
| Whiteboard | Planning, brainstorming and collaborative work |
| Presentation screen | Preparing and presenting group assignments |

Equipment descriptions are stored separately rather than repeated in each room description. This makes information easier to maintain and allows facilities to be linked to several different rooms.

### Time slots and bookings

Students can reserve a room for one hour.

The maximum capacity determines how many students a room can accommodate. The number of booking places determines how many separate reservations can be accepted during a time slot.

Each time slot allows one reservation because the entire room is reserved exclusively for the student or group.

For example, a room with a capacity of eight students can be reserved by one group of up to eight students, but it cannot be reserved by two separate groups during the same hour.

The demonstration opening schedule is Saturday from 10:00 to 16:00. Actual available dates and times are determined by the CMS. Future time slots are maintained by authorised editors.

Only made-up reservation details may be used.

### Relationships

| Relation between | One-to-many or many-to-many |
| --- | --- |
| Rooms and Time Slots | One-to-many: a room has several time slots, while each time slot belongs to one room. |
| Time Slots and Bookings | One-to-many in the underlying model, with the booking rules limiting each time slot to one active reservation. |
| Rooms and Equipment | Many-to-many: a room can contain several facilities, and a facility can be available in several rooms. |

- **Our many-to-many:** Rooms and Equipment. The room detail page (`/rooms/[slug]`) displays the associated facilities. The facility detail page (`/equipment/[slug]`) displays the rooms offering that facility.

The many-to-many relationship also supports the facility filtering functionality.

- **Our drawing:**

![StudyHub Ghent content model](content-model.png)

### Transactional task configuration

The primary user task saves reservations in the `bookings` collection.

The field identifying a reservation for the course checks is `name`.

- Collection: `bookings`
- Record name field: `name`

A test reservation containing the team code T05-P266 allows the course's automated checks to identify a booking belonging to our team.

## Sitemap

The implemented sitemap contains eight public page types. Dynamic detail pages count once per page type.

| Page | Address | Its job | Leads to |
| --- | --- | --- | --- |
| Home | `/` | Introduces the service and helps students start their search or reservation | Study rooms, How it works, Opening hours, About, Contact |
| Study rooms | `/rooms` | Shows available room options and supports facility filtering | Room detail, Facility detail |
| Room detail | `/rooms/[slug]` | Explains room capacity, facilities, time slots and booking | Facility detail, Booking confirmation |
| Facility detail | `/equipment/[slug]` | Describes a facility and shows the rooms offering it | Room detail, Room overview |
| How it works | `/how-it-works` | Explains the reservation process | Study rooms |
| Opening hours | `/opening-hours` | Explains the demonstration schedule and how to find available dates | Study rooms |
| About | `/about` | Introduces the fictional organisation and project team | Home, Contact |
| Contact | `/contact` | Provides fictional contact information and geographical context | About, OpenStreetMap |

| Page that does not count | Address |
| --- | --- |
| The confirmation page | `/rooms/[slug]/booked` |
| The privacy page | `/privacy` |
| The not-found page | An invalid address, for example `/page-not-found-test`, displays the website's 404 page. |

The Contact page includes an interactive OpenStreetMap displaying central Ghent without suggesting that the fictional study centre has a physical address.

## Navigation labels

- **The words in our main menu:** Home, Study rooms, How it works, Opening hours, About and Contact.

- **Primary booking action:** Book a room.

- **Why users will understand these words:** The labels are short, familiar and describe what users can expect from each page. The main booking action provides a direct route to the study rooms.

The Privacy page is accessible through the footer because it supports both user tasks without being a primary task itself.

## Each user task, step by step

### Task 1: Reserve an available study room

1. On the homepage, the student selects "Find a study room".
2. The complete Study rooms overview appears.
3. The student compares room capacities and facilities.
4. The student selects "See free hours" on a suitable room.
5. The room detail page displays its description, capacity, facilities and available time slots.
6. Under "Choose a time", the student selects an available one-hour time slot.
7. The student enters a made-up name, email address and optional group size and remarks.
8. The student includes themselves in the group size and respects the maximum room capacity.
9. The student selects "Book this slot".
10. The booking system validates the supplied information and availability.
11. If the reservation is valid, the student reaches the booking confirmation page.
12. The reservation is saved in the Bookings collection, and the selected time slot becomes unavailable for another reservation.

**Outcome:** The student has a saved one-hour reservation and receives clear confirmation.

### Task 2: Find a suitable study room

1. On the homepage, the student selects "Find a study room" or opens Study rooms through the navigation.
2. The complete room overview displays the available room options.
3. The student selects a facility under "Which facility do you need?".
4. The student selects "Show rooms".
5. The overview displays the rooms that offer the selected facility.
6. The student compares their capacities and equipment.
7. The student can open a room detail page or a facility detail page to obtain additional information.
8. The student identifies a suitable room and can continue to the reservation process.

**Outcome:** The student finds a study room that meets the group's capacity and facility requirements.

## Final content consistency

On 18 December 2026, pull request #21 introduced consistent ascending room capacity sorting on the homepage and facility detail pages, complementing the existing sorting on the room overview.

The intended order wherever all three rooms are displayed is:

1. The Quiet Room – 4 students.
2. The Group Table – 8 students.
3. The Presentation Room – 12 students.

Filtered results preserve this ascending order for matching rooms.

The booking form also explains that students must include themselves in the group size and that each reservation covers the entire room for one hour rather than an individual seat.

Time slots remain ordered chronologically.

Final verification of the practical information and all room lists is recorded through requirements R12 and R20.

## Content recovery verification

On 18 December 2026, the production database was successfully backed up and restored into an isolated local database.

The restored database contained three rooms, four equipment records, nine bookings, six CMS pages and ninety time slots. All five checked counts matched the production database.
