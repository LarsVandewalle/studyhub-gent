For teams; a learner working alone can delete this file.

# Design rationale

Written by Casper (`casperbuyse`), pair: Daan.

Why your site looks and behaves the way it does. It is read by whoever changes the design later, so
they know what each choice protects.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

Write under the title who wrote this document, by first name or GitHub username.

## Sketches

<table width="100%"><tr></tr><tr><td>

**Guidance.** Show your first sketches of the main pages, at phone width and at laptop width, and
say in a few lines what you changed between them. Photos of paper sketches are fine.

Upload each picture to the `docs/` folder on GitHub (**Add file**, then **Upload files**), and show
it with a line such as `![Home page sketched at phone width](sketch-home-phone.jpg)`. Give the file
a name without spaces, and write that name with the same capitals. Keep faces and names out of the
photos.

**Example:** In the first sketch the reservation form was on a page of its own. In the second it is
on the event's page, under the seats left, so that the user sees both at once.

</td></tr></table>

- **Our sketches:** No separate paper sketch images were uploaded to `docs/`; instead, we derived our layout structure and visual hierarchy directly from our reference analysis of `themasterlabs.com` and `splynter.be` (see `docs/brief.md`) and verified the live layouts at phone (`390 px` and `320 px`) and laptop (`1100 px`+) widths.
- **What we changed between them:** Between phone (`390 px`) and laptop (`1100 px`+) widths, multi-column room cards and side-by-side layout elements collapse into a single vertical column with full-width buttons and form inputs on mobile, while keeping the booking form directly below the free time slots on the room detail page so students do not have to switch pages.

## Palette and type

<table width="100%"><tr></tr><tr><td>

**Guidance.** Define each colour once, as a custom property (a CSS variable) in
`src/app/(site)/globals.css`, and write one row per colour. Then write one row per pair of text
colour and background colour, with the contrast ratio you measured. Normal text needs at least 4.5:1,
and large text at least 3:1. Add rows as you need them.

**Example:** Text `#1d3557` on the page background `#f8f5ee`: 11.35:1, measured with WebAIM's
Contrast Checker. We chose a warm background because the library's own posters use one.

</td></tr></table>

| Colour (its name and value) | What it is used for |
| --- | --- |
| `--color-ink: #183d30` (Forest green) | Primary body text, headings, primary buttons, and footer background |
| `--color-ink-soft: #43564c` (Muted forest) | Secondary labels, helper text, and metadata |
| `--color-canvas: #f9f8f4` (Off-white) | Main page background and light text on dark forest green buttons/footer |
| `--color-blue-tint: #e7eee6` (Soft sage) | Hero/panel surfaces, subtle badges, and active navigation states |
| `--color-line: #d6dfd5` (Sage grey) | Subtle `1px` card borders and horizontal dividers (`--frame-width: 1px`) |
| `--color-link: #245b45` (Deep green) | Inline text links and navigation actions |
| `--color-focus: #235e92` (Focus blue) | `3px` visible focus outline for keyboard navigation (`Tab` / `Shift+Tab`) |
| `--color-mint: #9dc6a5` / `--color-mint-tint: #d1e4d1` / `--color-mint-wash: #e7eee6` | Available slot indicators and positive status highlights |
| `--color-coral: #cc665d` / `--color-coral-tint: #f2c5bd` / `--color-coral-wash: #fff0ed` | Form validation error borders, error message boxes, and full-slot notices |
| `--color-yellow: #d6ac57` / `--color-yellow-tint: #efe2c4` / `--color-yellow-wash: #f7f0e2` | Warm sand accents and warning highlights |

| Text colour | Background colour | Contrast ratio | Measured with |
| --- | --- | --- | --- |
| `#183d30` (`--color-ink`) | `#f9f8f4` (`--color-canvas`) | 11.29:1 | Calculated via WCAG 2.1 relative luminance formula; verified in Safari |
| `#183d30` (`--color-ink`) | `#e7eee6` (`--color-blue-tint`, soft sage) | 10.15:1 | Calculated via WCAG 2.1 relative luminance formula; verified in Safari |
| `#43564c` (`--color-ink-soft`) | `#f9f8f4` (`--color-canvas`) | 7.38:1 | Calculated via WCAG 2.1 relative luminance formula; verified in Safari |
| `#245b45` (`--color-link`) | `#f9f8f4` (`--color-canvas`) | 7.42:1 | Calculated via WCAG 2.1 relative luminance formula; verified in Safari |
| `#f9f8f4` (`--color-canvas`) | `#183d30` (`--color-ink`, buttons/footer) | 11.29:1 | Calculated via WCAG 2.1 relative luminance formula; verified in Safari |
| `#183d30` (`--color-ink`) | `#fff0ed` (`--color-coral-wash`, error box) | 10.81:1 | Calculated via WCAG 2.1 relative luminance formula; verified in Safari |

- **Our fonts and sizes:** We use a single sans-serif typeface, `Hanken Grotesk` (`--font-hanken-grotesk`, self-hosted via `next/font/google`), across all headings and body text (`--font-heading`, `--font-body`). Body text is `1.0625rem` (`17 px`, line-height `1.65`), small metadata is `0.875rem` (`14 px`), and headings scale smoothly from `1.25rem` (`20 px`) up to `clamp(2.625rem, 1.7rem + 3.9vw, 4.5rem)` for the main title.
- **Why these colours and fonts fit our users:** Students at UGent often check room availability on their phone between lectures. Off-white (`#f9f8f4`) reduces screen glare compared to pure white, while high-contrast forest green (`#183d30`) and `17 px` `Hanken Grotesk` keep room capacities, facilities, and available hours easy to scan quickly without visual clutter.

## Layout at phone and laptop width

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per main page: how it is laid out at each width. The starter's checks
look at both widths.

**Example:** On a phone, the events are one column of cards and the filters open from a button. On a
laptop, the cards are three in a row and the filters stay visible on the left.

</td></tr></table>

| Page | On a phone (390 px wide) | On a laptop (1100 px wide) |
| --- | --- | --- |
| Home (`/`) | Single-column stacked layout with wrapped header links, full-width hero banner, and stacked content blocks with no horizontal scrolling (also checked at `320 px`). | Top navigation bar with the `BookOpen` logo icon and `StudyHub Gent` title, centred container (`74rem` max width), and multi-column overview layout. |
| Study rooms (`/rooms`) | Room cards stack vertically in one full-width column, showing each room's title, capacity, and facility tags clearly. | Room cards sit side-by-side in a responsive grid with generous spacing (`--spacing-block: 2rem`) and clear links to each room. |
| Room detail & booking (`/rooms/[slug]`) | Room description, capacity, facilities list, free time slots, and the booking form stack vertically in one column so all inputs and buttons span full width. | Wider structured layout separating room facts and facilities from the available one-hour slots and booking form. |
| Info pages (`/about`, `/contact`, `/privacy`) | Single-column reading flow (`68ch` max width) with generous vertical rhythm so paragraphs are comfortable to read on narrow screens. | Centred single-column reading container with wide side margins and calm whitespace. |

## The principles we applied

<table width="100%"><tr></tr><tr><td>

**Guidance.** Name three to five design principles, each with the place on your site where it shows.
Four principles to start from:
- **Visibility of system status** (Nielsen's first heuristic): the site shows what is happening.
- **Error prevention** (also one of Nielsen's ten heuristics): the design stops the most common
  mistake before a user makes it.
- **Fitts's Law:** a large target close to the finger or the pointer is easy to hit.
- **Signifiers:** a button looks like a button, and colour is never the only signal.

The course's module on user experience teaches more: visual perception, the other heuristics of
Nielsen's ten, and UX patterns with their trade-offs.

**Example:** Visibility of system status: each event says how many seats are left. It shows on the
events list and on each event's page.

</td></tr></table>

| Principle | What we did | Where it shows on our site |
| --- | --- | --- |
| Visibility of system status | Each time slot clearly displays whether it is free or `Full`, and the booking form communicates pending submission, validation errors, and confirmation clearly. | Study room detail page (`/rooms/[slug]`) in the slot list and `BookingForm.tsx` |
| Error prevention | Optional fields are explicitly marked `(optional)`, numeric group size uses `inputMode="numeric"` (`min={1}`, `max={40}`), and server-side capacity validation rejects groups larger than the room's capacity before saving. | Booking form on `/rooms/[slug]` (`BookingForm.tsx` and `createBooking.ts`) |
| Fitts's Law | Primary action buttons and form controls have generous padding, rounded corners (`--radius-control: 0.625rem`), and full-width tap targets at phone width (`390 px` / `320 px`). | Home (`/`), Study rooms (`/rooms`), and the booking form (`/rooms/[slug]`) |
| Signifiers & accessible focus | Primary buttons use solid forest green fills with off-white text, errors combine coral styling with explicit text messages (never colour alone), and keyboard focus shows a `3px` blue outline (`#235e92`). | Site-wide (`Header.tsx` skip link, `globals.css`, and `studyhub.css`) |

## Forms and feedback

<table width="100%"><tr></tr><tr><td>

**Guidance.** For each form, write what the user sees in each of the seven states. Where a state
cannot happen on a form, say so. Copy the two parts below for each further form. The states:
- **Empty:** what is required and what is optional.
- **Pending:** the request is on its way.
- **Invalid:** an answer is missing or wrong.
- **Full:** a rule refused the request, for example because the last seat was taken.
- **Failed:** the request did not get through, or no answer came back.
- **Repeated:** the same request was sent twice.
- **Saved:** the confirmation, which says honestly what happened.

**Example:** Full: the last seat was taken while the user was typing. The message says that the
event is full, the event now shows "Full", and the name and e-mail address stay in the form.

</td></tr></table>

**Form:** Booking form (`BookingForm.tsx`) on the study room detail page (`/rooms/[slug]`)

| State | What the user sees |
| --- | --- |
| Empty | Shows the selected room and one-hour time slot, empty inputs for `Name` and `Email` (required), `Number of students (optional)` and `Note` (optional), and the submit button. |
| Pending | While the booking request is being sent to the server, the submit button enters a busy/disabled state so the student sees it is working and cannot accidentally submit twice. |
| Invalid | If `Name` is empty, `Email` is invalid, or `Number of students` is not a whole number within the room's capacity (e.g. `5` in a room for `4`), an inline coral `FieldError` message explains how to fix it while keeping all typed values intact. |
| Full | Because each room slot has `Places = 1` (one group books the whole room), if another student books that hour first, the request is refused with a clear message that the time slot is full, while keeping the user's entered details in the form. |
| Failed | If a network or server problem prevents saving the booking, an error banner informs the student that the booking could not be completed and lets them retry without losing their input. |
| Repeated | Double-clicking the submit button is prevented by the pending state; if the same slot is submitted a second time after a successful booking, the single-place database lock rejects the duplicate and reports the slot as `Full`. |
| Saved | Shows the booking confirmation page with the reserved study room, the exact one-hour time slot, and the honest notice that this is a student project using made-up data. |

## What makes it our own

<table width="100%"><tr></tr><tr><td>

**Guidance.** Say what differs from the starter beyond its colours: layout, fonts, images, words.
For a choice you kept from the starter, say why it fits your users.

**Example:** Every event card starts with its date in large type, because users look for a day
first. We kept the starter's form layout, because most of our users reserve on a phone.

</td></tr></table>

- **What differs from the starter:** Beyond changing the palette to forest green, soft sage, off-white, and sand (`globals.css` and `studyhub.css`), we softened the visual framing by setting `--frame-width: 1px` and `--offset-size: 0px` (removing the starter's thick `2px` borders and `6px` hard drop shadows) to match the calm visual quality of `themasterlabs.com` and `splynter.be`. We replaced the `Bike` icon in `Header.tsx` with `BookOpen`, rewrote all public copy in British English with consistent study room terminology (*study room*, *booking*, *facility*, *free hour*, *full*), and structured rooms around capacities and facilities rather than bicycle repairs.
- **What we kept from the starter, and why it fits our users:** We kept the `Hanken Grotesk` font family with a `17 px` (`1.0625rem`) base font size, the `Skip to main content` link (`#main`), high-contrast `3px` keyboard focus rings, and the inline single-column booking form on the room detail page. Most students visit StudyHub Gent on their phone between lectures, so keeping the slot picker and booking form together with large, readable typography lets them finish a booking quickly without extra page loads.