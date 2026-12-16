# Test report

Written by Casper (`casperbuyse`) .

What you learned by watching people use your site. It is read by whoever decides whether the site can
go live, and later by whoever improves it.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

In a team, write under the title who wrote this document, by first name or GitHub username.

The report grows in two rounds. In the first round, one person does your primary task, and you fix the
most important problem you saw. In the second round, a person does the same task again after your
change, and you write the release check.

## What was tested, and how

<table width="100%"><tr></tr><tr><td>

**Guidance.** One task and one person are enough for the first round. Read the task to the person
in the same words you write here. Name nobody: write "a fellow learner" or "a family member". With
nobody to ask, do the task yourself in a private window, and write that nobody else was watched. The
person uses made-up details. Write the date with its year, like 6 May 2026.

**Example:** Task: "Reserve one seat for the author talk on Thursday. Use made-up details." Who took
part: one fellow learner, who had never seen our site. Success: she reserves the seat without help.
Version of the site: the live site. Device and browser: her own phone and its browser. Place: the
library. Date of the test: 6 May 2026.

</td></tr></table>

- **Task:** "You and three friends are starting a group project. Use this website to book a free hour in a room where you can plan together."
- **Who took part:** One fellow student from outside our team who had never seen the website before.
- **Success:** The participant finds a suitable study room for four students and books an available one-hour time slot using made-up details without help, reaching the confirmation screen.
- **Version of the site:** The live production site (`https://studyhub-gent.vercel.app`) after pull request #12 (`studyhub-style`).
- **Device and browser:** MacBook Air (macOS) with Safari.
- **Place:** In person on a laptop (private browsing window).
- **Date of the test:** 16 December 2026

## What we saw

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per finding, with at least one row. Keep three things apart: what you
**saw** the person do (behaviour), what you **think** it means (interpretation), and what you are
**not sure** of (uncertainty).

**Example of one row:** Saw: she stopped at "3 places left" and asked whether a child needs a place
of its own. Think: "places" does not say that each person needs one. Not sure: whether other people
would ask; we watched one person.

</td></tr></table>

| # | Behaviour (what you saw) | Interpretation (what you think it means) | Uncertainty (what you are not sure of) |
| --- | --- | --- | --- |
| 1 | On the homepage, the participant immediately clicked the primary button "Find a study room". That link opened the detail page for "The Presentation Room" directly. Without looking at the "Study rooms" menu item or searching for other rooms, he selected an available hour on that page and booked "The Presentation Room". Afterwards, he stated that the booking process itself was clear, but he did not know other study rooms existed because the button sent him straight into "The Presentation Room". | The hero button "Find a study room" signals an overview or choice of rooms; routing visitors directly to one specific room hides the other rooms ("The Quiet Room" and "The Group Table") and prevents students from comparing room capacities and facilities. | We only observed one participant on a laptop; we are not sure whether students on a phone or students who check the top navigation menu first would also miss the room overview, or whether a user looking specifically for a whiteboard would navigate back to find other rooms. |

## What we changed, and the retest

<table width="100%"><tr></tr><tr><td>

**Guidance.** For each finding, say whether you fixed it, and why. For each fix, say what you
changed and name the pull request that made the change by its number, for example #21. That pull
request changes the site's code and is merged after the test. Copy the four lines below for each
further finding.

In the second round, add a line that starts with **Retest:** and gives the date, who tried the same
task again, and what happened.

**Example:** "Places" was unclear. Fixed in pull request #21: each event now says "3 seats left, one
per person". Retest on 13 May 2026 with a second fellow learner: he reserved two seats for himself
and a child without asking.

</td></tr></table>

- **Finding:** 1
- **Fixed or not fixed:** Fixed, because students clicking "Find a study room" on the homepage should see all available rooms to compare capacities and facilities instead of being sent straight to a single room.
- **What we changed:** In `src/app/(site)/page.tsx`, changed the hero button `ButtonLink` target from `href={clinic ? `/rooms/${clinic.slug}` : '/rooms'}` to `href="/rooms"` so it always opens the study rooms overview page.
- **Pull request:** #13
- **Retest:** planned before the final hand-in (scheduled in Chapter 18 with a second participant outside the team).

## The release check

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write the release check before the site goes live. The three lines below are enough.
Do both of your user tasks on one device and browser, then with the keyboard only and at phone
width. The decision is one of three: release, release with a named follow-up, or hold. In the first
round, write "Not run yet" on each line.

**Example:** Device and browser: a laptop with Chrome and a phone with its own browser. Keyboard only
and phone width: both tasks completed; the focus ring on the "Reserve my seat" button was hard to
see, and we fixed it. Decision: release, with one follow-up: a test with a screen reader on a phone.

</td></tr></table>

- **Device and browser:** Not run yet
- **What we found with the keyboard only, and at phone width:** Not run yet
- **Our decision:** Not run yet

## Not tested yet

<table width="100%"><tr></tr><tr><td>

**Guidance.** Say what remains untested, which conditions you did not test, and what could go wrong
because of it. One or two rows are enough.

**Example:** A screen reader on a phone: a user who relies on one may not hear that an event is full.

</td></tr></table>

| Not tested | What could go wrong because of it |
| --- | --- |
| Retest on the live site after pull request #13 | We have not yet watched a second external participant use the updated "Find a study room" button to confirm that they compare rooms on `/rooms` and choose an appropriate room intentionally. |
| Mobile phone width (390 px / 320 px) and secondary facility-filter task with an external user | Mobile visitors might miss room details below the fold, and the facility filter (Chapter 13) is not built yet so students cannot filter rooms by a required facility. |
| Screen reader navigation (e.g. VoiceOver on macOS/iOS) | Students relying on a screen reader could miss visual cues or status updates when selecting a time slot or submitting the booking form. |