# Content and structure

**Written by:** Lars, based on the content model developed by Matties and the informational task developed by Casper.  
**Project:** StudyHub Ghent  
**Team:** 5 – T05-P266  
**Last updated:** 17 December 2026

This document describes the content, database structure, navigation and user tasks of StudyHub Ghent. Its purpose is to keep the website consistent as different team members work on individual parts of the project.

## Content inventory

| Content | User question | Source | Kept up to date by (a role) | Pages | Status |
| --- | --- | --- | --- | --- | --- |
| Study room names and descriptions | Which study rooms can I choose from? | Room records in the CMS and our project guide | Content model and data | Home, Study rooms, Room detail | written |
| Room capacity | Is the room large enough for my group? | Capacity field in the Rooms collection | Content model and data | Study rooms, Room detail | written |
| Room facilities and equipment | Does the room have the equipment I need? | Equipment records and their relationships with rooms | Content model and data | Study rooms, Room detail, Facility detail | written |
| Available dates and time slots | When can I reserve a room? | Time Slots collection in the CMS | Content model and data | Room detail | checked |
| Booking availability | Is the selected time slot still available? | Time Slots and Bookings collections | The transactional task | Room detail | checked |
| Booking form and instructions | What information do I need to provide to reserve a room? | Booking form and reservation requirements | The transactional task | Room detail | written |
| Group size and capacity validation | Can I reserve this room for my entire group? | Room capacity and booking validation rules | The transactional task | Room detail | written |
| Booking confirmation | Was my reservation successfully saved? | Reservation functionality and confirmation message | The transactional task | Confirmation page | written |
| Facility filtering | Which rooms contain the facilities I need? | Equipment collection and room-equipment relationship | The informational task | Study rooms | written |
| Empty filter results | What can I do if no room matches my selected facility? | Filtering functionality and no-results message | The informational task | Study rooms | written |
| Homepage introduction | What is StudyHub Ghent and how can it help me? | Project brief and CMS content | Releases and repository | Home | written |
| Final homepage and room recommendations | Which room is best suited to my situation? | Project brief, room descriptions and facility records | Design and accessibility | Home | written |
| Opening hours | On which days and at what times can I reserve a room? | Planned opening hours and configured time slots | Content model and data | Opening hours | written |
| Reservation instructions | How does the reservation process work? | The primary user task and booking form | The transactional task | How it works | written |
| Information about the organisation | Who runs StudyHub Ghent and is it a real service? | Project brief and team agreement | Releases and repository | About | written |
| Contact information | How can I contact the organisation? | Site facts and Contact page in the CMS | Releases and repository | Contact | written |
| Geographical context | Where is StudyHub Ghent based? | OpenStreetMap integration | Integrations and documentation | Contact | checked |
| Privacy information | What information is collected and how is it used? | Booking fields, course restrictions and selected external services | Releases and repository | Privacy, Room detail | written |

The room descriptions and practical information are based on our fictional study centre. We do not present StudyHub Ghent as a real Ghent University service.

The website content is written in English to make it accessible to both Dutch-speaking and international students.

## Content model

The content model consists of four main collections that belong to our project topic: Rooms, Time Slots, Bookings and Equipment.

The starter's Users, Media and Pages collections are also used, but they are not counted as our four project-specific collections.

The Rooms collection retains the internal collection slug `clinics` from the starter. Its public pages and CMS labels use the term Rooms. Keeping the original internal slug avoids unnecessary changes to the existing booking functionality.

| Collection | Its fields |
| --- | --- |
| Rooms (`clinics`) | Room name or title, slug, summary or description, opening schedule, maximum capacity and relationship with equipment |
| Time Slots | Relationship with a room, starting date and time, number of available booking places |
| Bookings (`bookings`) | Relationship with a time slot, name, e-mail address, group size and optional note |
| Equipment (`equipment`) | Name, slug, description and inverse relationship showing the rooms containing the equipment |

### Study rooms

The website offers three study rooms with different capacities and facilities.

| Room | Slug | Capacity | Facilities |
| --- | --- | --- | --- |
| The Quiet Room | quiet-room | 4 students | Wi-Fi, Power outlets |
| The Group Table | group-table | 8 students | Wi-Fi, Power outlets, Whiteboard |
| The Presentation Room | presentation-room | 12 students | Wi-Fi, Whiteboard, Presentation screen |

The Quiet Room is intended for focused individual study or small groups. The Group Table is suitable for collaborative work. The Presentation Room is intended for larger groups and presentation preparation.

Having different room capacities and facilities allows students to choose a room based on their individual needs instead of reserving a room that may not be suitable for their activity.

### Equipment

| Equipment | Slug | Purpose |
| --- | --- | --- |
| Wi-Fi | wi-fi | Internet access for research and online study activities |
| Power outlets | power-outlets | Charging laptops, phones and other study devices |
| Whiteboard | whiteboard | Planning, brainstorming and working together |
| Presentation screen | presentation-screen | Preparing and presenting group assignments |

Equipment descriptions are stored in their own collection instead of being repeated separately in every room description. This makes the information easier to maintain and allows users to find different rooms offering the same facilities.

The equipment collection also provides the content used by the facility filtering functionality.

### Time slots and bookings

Students can reserve a room for one hour.

The capacity of a room determines how many students it can accommodate. The number of booking places determines how many separate reservations can be accepted for a time slot.

Every time slot has one booking place because a reservation gives the student or group exclusive use of the room during that hour.

For example, a room with a capacity of eight students can be reserved by one group of up to eight students. It cannot be reserved by two separate groups during the same hour.

The planned opening hours are Saturdays from 10:00 until 16:00. Future time slots are maintained in the CMS, including dates after the project submission deadline.

Only made-up reservation details are used.

### Relationships

| Relation between | One-to-many or many-to-many |
| --- | --- |
| Rooms and Time Slots | One-to-many: a room can have several time slots, while each time slot belongs to one room |
| Time Slots and Bookings | One-to-many in the underlying content model: each booking belongs to one time slot. Our booking rule limits this to one active reservation per time slot |
| Rooms and Equipment | Many-to-many: each room can have several facilities, and the same facility can be available in several rooms |

- **Our many-to-many:** The many-to-many relationship connects Rooms and Equipment. On a room detail page (`/rooms/[slug]`), users can see the available facilities and follow links to their detail pages. On a facility detail page (`/equipment/[slug]`), users can see which rooms offer that facility and navigate to those rooms.

This relationship is also used by the informational task. When a student selects a facility on the room overview, the website uses the relationship to display the rooms that offer the selected facility.

- **Our drawing:**

![StudyHub Ghent content model](content-model.png)

### Transactional task configuration

The transactional user task saves reservations in the `bookings` collection.

The field that identifies a reservation for the course checks is `name`.

The expected configuration in `src/course-check.config.ts` therefore refers to:

- Collection: `bookings`
- Record name field: `name`

A test reservation containing the team code T05-P266 allows the course's automated checks to identify a booking belonging to our team.

## Sitemap

The final website is designed to contain eight pages that count towards the course requirements.

A detail page represents a page type that can display different room or equipment records. Each page type is counted once.

| Page | Address | Its job | Leads to | Status |
| --- | --- | --- | --- | --- |
| Home | `/` | Introduces StudyHub Ghent and helps users start their search or reservation | Study rooms, How it works, Opening hours, About, Contact | Implemented |
| Study rooms | `/rooms` | Shows the study rooms, their capacities and facilities, and allows students to filter rooms according to their needs | Room detail, facility filters | Implemented |
| Room detail | `/rooms/[slug]` | Explains a specific room, its capacity, facilities and available time slots | Facility detail, reservation confirmation | Implemented |
| Facility detail | `/equipment/[slug]` | Explains a specific facility and shows which rooms offer it | Room detail, filtered room overview | Implemented |
| How it works | `/how-it-works` | Explains the reservation process in clear steps | Study rooms, Room detail | Implemented |
| Opening hours | `/opening-hours` | Explains when the study rooms are available | Study rooms | Implemented |
| About | `/about` | Introduces the organisation, its purpose and the team behind the project | Home, Contact | Implemented |
| Contact | `/contact` | Provides fictional contact information and geographical context | About, external map link | Implemented |

The following pages do not count towards the eight required pages:

| Page that does not count | Address |
| --- | --- |
| The confirmation page | /rooms/[slug]/booked |
| The privacy page | `/privacy` |
| The not-found page | An invalid address, for example `/page-not-found-test`, displays the website's 404 page |

The confirmation page provides feedback after a successful booking. The privacy page explains the processing of test data and the external services used by the website. The not-found page helps users recover when they open an incorrect address.

## Navigation labels

- **The words in our main menu:** The main navigation consists of Home, Study rooms, How it works, Opening hours, About and Contact, in that order. The main booking action is labelled "Book a room".

- **Why users will understand these words:** We chose short, familiar terms that describe what users can expect from each page. "Study rooms" directly explains what the website offers. "How it works" provides practical instructions without technical language. "Opening hours" helps students find out when they can use the service.

The main booking action gives users a direct route to the study rooms. Keeping the navigation consistent across pages reduces unnecessary searching.

The privacy page is accessible through the footer rather than the main navigation because it supports both user tasks without being a primary task itself.

On smaller screens, the website uses an expandable menu to keep the navigation practical and readable.

## Each user task, step by step

### Task 1: Reserve an available study room for one hour

**Type:** Transactional

**Priority:** Primary task

1. On the homepage, the student selects "Study rooms" in the navigation. The room overview opens.

2. On the room overview, the student compares the names, capacities and available facilities of the different study rooms.

3. The student opens a suitable room, for example The Group Table. The room detail page shows its description, capacity, facilities and available time slots.

4. In the booking form, under "Choose a time", the student selects an available one-hour time slot. Fully booked slots are identified by the label "Full" and cannot be selected.

5. The student enters a made-up name and e-mail address. The student can also specify the number of students and add an optional note.

6. The student submits the booking form. The reservation system checks availability, the entered information and the room's capacity.

7. If the reservation is valid, the confirmation page informs the student that the booking has been saved. The reservation is recorded in the Bookings collection.

8. The reserved time slot becomes unavailable for another reservation.

**Outcome:** The student has successfully reserved a suitable study room for one hour, and the study centre has a record of the reservation.

If the reservation cannot be accepted, the website provides an error message instead of confirming an unsuccessful booking.

The transactional task was developed during chapters 9 and 10 of our project guide.

### Task 2: Find a suitable study room based on available facilities and capacity

**Type:** Informational

**Priority:** Secondary task

The informational task has been implemented through the room overview, facility filters and individual room and equipment detail pages.

1. On the homepage, the student selects "Study rooms" in the navigation.

2. The room overview displays The Quiet Room, The Group Table and The Presentation Room, together with their capacities and available facilities.

3. The student selects a facility that is important for their study activity, for example "Whiteboard".

4. The filtered overview shows only the rooms that offer the selected facility. For the whiteboard filter, these are The Group Table and The Presentation Room.

5. The student compares the capacity and available facilities of the remaining rooms to determine which room best meets their needs.

6. The student opens a room detail page to find more information about the selected room.

7. The student can also select a facility on the room detail page to discover other rooms offering the same facility.

8. If no room matches the selected filter, the website provides a clear message explaining that there are no matching results.

9. The student can clear the filter to return to the complete overview of study rooms.

**Outcome:** The student has identified a study room that meets their facility and capacity requirements and can continue directly to the reservation process if needed.

This functionality allows students to find suitable rooms without having to read every individual room description.

The informational task was completed during chapter 13 of our project guide.

### Expected filtering results

| Selected facility | Matching rooms | Number of rooms |
| --- | --- | --- |
| All facilities | The Quiet Room, The Group Table, The Presentation Room | 3 |
| Wi-Fi | The Quiet Room, The Group Table, The Presentation Room | 3 |
| Power outlets | The Quiet Room, The Group Table | 2 |
| Whiteboard | The Group Table, The Presentation Room | 2 |
| Presentation screen | The Presentation Room | 1 |

The filter results depend on the equipment relationships stored in the CMS. Changes to these relationships should automatically be reflected in the room overview.


### Additional entry points from the final homepage

The homepage provides three ways to start the informational task or proceed towards a reservation:

1. Select "Find a study room" to open the complete room overview at `/rooms`.
2. Select a required facility, such as Whiteboard, in the homepage facilities section to open `/rooms?equipment=whiteboard`. The Group Table and The Presentation Room are the expected results.
3. Select a study situation, such as preparing a presentation, to open the corresponding filtered room overview. For presentations, `/rooms?equipment=presentation-screen` displays The Presentation Room.

These routes help students find suitable study rooms according to their activity and equipment needs.

The presentation route was verified on the live website on 17 December 2026.

