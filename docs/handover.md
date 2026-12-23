# Hand-over

**Written by:** Stan  
**Updated by:** Lars  
**Project:** StudyHub Ghent  
**Team:** 5  
**Team code:** T05-P266  
**Last updated:** 23 December 2026

## Who owns what

- **Live site:** https://studyhub-gent.vercel.app
- **Repository:** https://github.com/LarsVandewalle/studyhub-gent
- **Admin screen:** https://studyhub-gent.vercel.app/admin

| Service | What it holds | Owner (account name, not the password) |
| --- | --- | --- |
| GitHub | Website code, documentation and development history | LarsVandewalle |
| Vercel | Production website, deployments, environment settings and Web Analytics | Lars Vandewalle, original project owner |
| Neon | Production and preview databases | Lars Vandewalle, through his original setup account |
| Vercel Blob | Website images and media storage | Lars Vandewalle, through his original setup account |

| Responsibility | Owner (a role) | Who can log in | Last tested |
| --- | --- | --- | --- |
| Content | Content model and data | Authorised CMS editors | 17 December 2026: production privacy content updated |
| Access | Project owner | Lars and authorised administrators | Existing team access confirmed; creation and removal of a new production editor not separately tested |
| Updates | Releases and repository | Lars and authorised GitHub collaborators | 18 December 2026: final code changes merged in pull request #21 and linked to production |
| Monitoring | Releases and repository, supported by integrations | Lars has Vercel dashboard access; team members can test the public website | 18 December 2026: functional checks, analytics and Lighthouse audits completed |
| Backup and restore | Project owner | Lars Vandewalle | 18 December 2026: production backup successfully restored into an isolated local PostgreSQL database |
| Ownership | Project owner | Lars manages GitHub and hosting services | Existing ownership confirmed; ownership transfer not tested |

- **Who edits which content in `/admin`:** Authorised editors maintain website pages, study room descriptions, facilities, opening information and future time slots.

Booking records are accessed for testing and administration purposes. Only fictional reservation data should be used.

- **How a new editor gets an account:** The project owner approves access and an authorised administrator creates an account through the Users collection in `/admin`. Permissions should be assigned according to the person's responsibilities. Access should be removed when no longer required.

- **What needs a developer:** Changes to the content model, validation rules, booking functionality, filters, navigation, visual design, external integrations and analytics configuration. Database schema changes require a committed migration.

The project owner manages production credentials and hosting access. Passwords, API keys and database connection strings must never be committed to GitHub.

## Project structure and main functionality

StudyHub Ghent offers free, fictional one-hour study room reservations.

The three rooms are:

| Room | Maximum capacity |
| --- | --- |
| The Quiet Room | 4 students |
| The Group Table | 8 students |
| The Presentation Room | 12 students |

The content model contains four project-specific collections: Rooms, Equipment, Time Slots and Bookings.

The primary user task is reserving an available room. The secondary user task is finding a suitable room according to its facilities and capacity.

The internal Rooms collection slug remains `clinics`.

Each reservation covers an entire study room for one hour. Group sizes must respect the room's maximum capacity.

The website uses consistent ascending room-capacity sorting where room lists are displayed. The final sorting and booking instruction improvements were merged in pull request #21.

## Database backup and recovery

### Production database backup

On 18 December 2026, Lars created a manual backup of the Neon production database using PostgreSQL 18.7.

| Item | Result |
| --- | --- |
| Backup date | 18 December 2026 |
| Backup time | 14:27 CET |
| Source database | Neon production database |
| Database version | PostgreSQL 18.7 |
| Backup tool | pg_dump 18.7 |
| Archive filename | studyhub-backup-2026-12-18.dump |
| Archive format | PostgreSQL custom archive |
| File size | Approximately 82 KiB |
| Archive entries | 222 |
| Backup location | Private StudyHub-Backups folder on the project owner's MacBook, outside the GitHub repository |
| Archive inspection | Passed |

The backup contains the PostgreSQL database structure and records.

The archive must be stored privately because it can contain account information, password hashes and reservation records.

### Restore verification

On the same date, the backup was restored using pg_restore into a newly created, isolated local PostgreSQL 18.7 database.

The temporary server used a private local socket and was not connected to the public website, Vercel or the existing development database.

The following record counts were verified:

| Collection | Production database | Restored database | Result |
| --- | --- | --- | --- |
| Study rooms | 3 | 3 | Passed |
| Equipment | 4 | 4 | Passed |
| Bookings | 9 | 9 | Passed |
| CMS pages | 6 | 6 | Passed |
| Time slots | 90 | 90 | Passed |

All five checked record counts matched the production database.

The production database remained unchanged.

The temporary local test server was stopped after verification.

**Backup and restore status:** Successfully completed on 18 December 2026 for database archive restoration and record-count verification.

### Future backup procedure

The project owner should regularly create private database backups, especially before important migrations or major changes.

Use a direct Neon connection and compatible PostgreSQL client tools.

Keep database backups outside the GitHub repository and store a secure independent copy.

Always verify a backup by restoring it into a separate empty environment before relying on it for production recovery.

Production data must never be reset or deleted simply to test whether a backup works.

A PostgreSQL database backup does not automatically include website images stored in Vercel Blob, Vercel environment settings or the complete deployment. Full application recovery and media recovery have not been independently tested.

## Left out, and in which order

1. Final targeted checks of practical information, privacy consistency and complete room ordering after the final production deployment.

2. Final release sign-off and verification that all course submission requirements have been completed.

3. Security and dependency review: investigate dependency warnings and apply compatible updates through tested pull requests.

4. Extended accessibility testing: verify the website using a screen reader on mobile devices.

5. Interrupted booking recovery: test what happens when the connection is lost during or immediately after a booking request.

6. Further performance optimisation: investigate the desktop Lighthouse Performance scores of 78/100 when practical.

7. Regular independent backups and full application recovery testing, including media storage and hosting configuration.

8. Automatic reservation emails: the current version provides an on-screen confirmation only.

9. Waiting lists: students cannot join a waiting list for fully booked rooms.

10. Payments: intentionally excluded because all reservations in the fictional study centre are free.

- **What does not work yet, or could break:** External map availability, browser tracking restrictions, expired time slots, dependency updates and database migration errors may affect website functionality.

Vercel's Hobby plan does not support custom analytics event reporting.

The database archive has been successfully restored, but full application recovery has not been tested.

- **What to do about it:** Follow the project documentation, investigate confirmed issues through pull requests, monitor future time slot availability and maintain secure database backups.

Use booking confirmation page views as an indicator of completed reservations rather than treating them as an exact booking count.

## How you will know it works

### Booking functionality

Perform one controlled test reservation using made-up details.

Verify that the confirmation page appears and that the reservation is recorded in the Bookings collection in `/admin`.

If no reservation is saved following a valid booking, investigate the booking process and production logs.

### Room availability

Review future time slots for each study room before an evaluation or demonstration.

If any room has no future available time slots, add suitable new one-hour slots with one available booking place per slot.

### Website performance

Run Lighthouse on the production homepage and study rooms overview.

On 18 December 2026, the following results were obtained:

| Page | Device | Performance | Accessibility | Best Practices | SEO |
| --- | --- | --- | --- | --- | --- |
| Homepage | Mobile | 84 | 100 | 96 | 100 |
| Homepage | Desktop | 78 | 100 | 96 | 100 |
| Study rooms | Mobile | 84 | 100 | 96 | 100 |
| Study rooms | Desktop | 78 | 100 | 96 | 100 |

The mobile performance target of at least 80 was achieved on both tested pages.

Investigate the cause if future mobile scores fall below the required target.

### Analytics and external services

Verify that Vercel records page views and that the booking confirmation page can be observed in the dashboard.

Vercel Web Analytics is enabled in the Vercel project. The Production environment includes the following configuration:

`NEXT_PUBLIC_ANALYTICS=vercel`

The free Hobby plan does not include custom event reporting.

Verify that the OpenStreetMap integration and its alternative link remain available on the Contact page.

### Automated checks

The final website changes in pull request #21 passed all required automated checks on 18 December 2026.

The following measurable results were achieved:

- **ESLint:** 0 errors.
- **TypeScript:** 0 type errors.
- **Automated tests:** 8 test files executed successfully.
- **Test results:** All 21 automated tests passed (21/21).
- **Example leftovers check:** 0 example content items found in the checked code.

Before every future production release, the responsible developer must:

1. Run `npm run lint` and resolve all errors until the result is 0 errors.
2. Run `npm run typecheck` and resolve all type errors until the result is 0 errors.
3. Run `npm test` and verify that all automated tests pass.
4. Run `node scripts/ci/leftovers.mjs` and verify that 0 example content items remain.

The developer responsible for the release must confirm that all four checks pass before merging the pull request into the main branch.

## How to run, change and deploy the site safely

### Local development

Follow `docs/guides/local-setup.md` and the starter's setup instructions.

Use Node.js version 22 and personal local environment settings.

Update the local repository before starting new work.

Use a local database for development, not the production database.

Typical commands:

- `git switch main`
- `git pull`
- `npm ci`
- `npm run migrate`
- `npm run dev`

On Windows PowerShell, `npm.cmd` can be used if the npm script is blocked.

### Content changes

Authorised editors update website pages and records through `/admin`.

New study room time slots should correspond to the one-hour reservation model and contain one available booking place per slot.

After saving changes, verify that the updated content appears on the public production website.

### Code changes

Create a separate Git branch for each code change.

Before submitting a pull request, run:

- `npm run lint`
- `npm run typecheck`
- `npm test`
- `node scripts/ci/leftovers.mjs`

Create a pull request containing an AI note, the relevant preview link and screenshots when visible content changed.

Verify the preview and wait for the automated checks before merging.

### How a change goes live

A change reaches the production website through the `main` branch.

After merging a pull request, confirm that the production deployment is Ready and that the changes are visible on the live website.

Do not use Vercel's "Promote to Production" as a substitute for the agreed production deployment workflow.

Use Redeploy when appropriate and verify that the build log reports:

`MIGRATIONS: verified committed migrations`

Documentation changes may be committed directly to main.

### How we go back

Use Revert on the merged GitHub pull request.

Review and merge the new revert pull request so that the corrected version is built and deployed.

Verify the production website again after deployment.

A code revert does not automatically undo database migrations or CMS content changes.

Database recovery requires a separate verified procedure using an appropriate backup. Production data must never be deleted or reset without a verified recovery plan.
