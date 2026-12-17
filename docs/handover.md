
# Hand-over

**Written by:** Stan  
**Project:** StudyHub Ghent  
**Team:** 5  
**Team code:** T05-P266  
**Last updated:** 17 December 2026

## Who owns what

- **Live site:** https://studyhub-gent.vercel.app
- **Repository:** https://github.com/LarsVandewalle/studyhub-gent
- **Admin screen:** https://studyhub-gent.vercel.app/admin

| Service | What it holds | Owner (account name, not the password) |
| --- | --- | --- |
| GitHub | Website code, documentation and development history | LarsVandewalle |
| Vercel | Production website, deployments, environment settings and Web Analytics | Creating Value with Websites Group 5, managed by Lars |
| Neon | Production and preview databases | Connected through the Vercel project and managed by Lars; exact account ownership must be confirmed |
| Vercel Blob | Website images and media storage | Managed through the Vercel team by Lars; exact store ownership must be confirmed |

| Responsibility | Owner (a role) | Who can log in | Last tested |
| --- | --- | --- | --- |
| Content | Content model and data | Authorised CMS editors, including Lars and Stan | 17 December 2026: privacy information updated on the live website |
| Access | Project owner | Lars and authorised administrators | Existing team access confirmed; removal and creation of a new production editor not yet tested |
| Updates | Releases and repository | Lars and authorised GitHub collaborators | 17 December 2026: code changes, automated checks and deployments verified |
| Monitoring | Releases and repository, supported by the integrations role | Lars has Vercel dashboard access; team members can test the public website | 17 December 2026: production analytics and a successful reservation verified |
| Backup and restore | Project owner | Lars manages the database services | No production backup and restore test recorded |
| Ownership | Project owner | Lars manages the repository and hosting services | Current repository and production website verified on 17 December 2026; ownership transfer not tested |

- **Who edits which content in `/admin`:** Authorised team members maintain the website pages, study room descriptions, facilities, opening hours and future time slots. Booking records are accessed for testing and administration purposes. Only fictional reservation data should be used.

- **How a new editor gets an account:** The project owner approves access and an authorised administrator creates an account through the Users collection in `/admin`. The necessary permissions should be assigned according to the person's responsibilities. Access should be removed when it is no longer required.

- **What needs a developer:** Changes to the content model, validation rules, booking functionality, filters, navigation, visual design, external integrations and analytics configuration require a developer. Database schema changes require a migration.

The project owner manages production credentials and hosting access. Secrets must be stored securely in the appropriate service settings and in local environment files. Passwords, API keys and database connection strings must never be committed to GitHub.

## Left out, and in which order

1. Final functional and accessibility verification: complete the remaining checks for navigation, opening hours, keyboard navigation, mobile usability, privacy and future booking availability. Without these checks, problems could remain undiscovered before evaluation.

2. Second external user test: observe a new participant completing the primary user task after the changes made in pull request #13. Without this retest, the team cannot confirm that the original navigation problem has been resolved for independent users.

3. Security and dependency review: investigate the dependency vulnerabilities reported during installation and apply appropriate compatible updates through tested pull requests.

4. Production database backup and restore verification: confirm that recoverable backups exist and test restoration in a separate environment.

5. Performance optimisation: measure the live homepage and room overview using Lighthouse and investigate performance results below the requirement of 80.

6. Screen reader testing: verify that students using assistive technology can understand room information, select a time slot and receive appropriate booking feedback.

7. Automated reservation emails: students currently receive an on-screen confirmation only. An email service could provide an additional confirmation in a future version.

8. Waiting lists: students cannot join a waiting list for a fully booked room. This could be considered if user feedback demonstrates a need for it.

9. Payments: intentionally excluded because all reservations in the fictional study centre are free. This would only be reconsidered if the project became a real service with paid reservations.

- **What does not work yet, or could break:** The complete final release review and second external user test have not yet been documented as completed. External map availability, browser tracking restrictions, expired time slots, dependency updates and database migration errors could affect website functionality. Vercel's Hobby plan does not support custom analytics event reporting.

- **What to do about it:** Complete chapter 18, follow the test report, resolve confirmed issues through pull requests, verify backup recovery and maintain sufficient future time slots. Use booking confirmation page views as an analytics indicator rather than treating them as an exact count of reservations. If additional reporting becomes necessary, review the analytics decision record.

## How you will know it works

- **Booking functionality:** Perform one controlled test reservation and check the confirmation page and the Bookings collection in `/admin`. If the number of successfully saved reservations from one valid test is 0, investigate the booking process and production logs.

- **Room availability:** Review the available future time slots for each study room in `/admin` before an evaluation or demonstration. If any room has 0 future available time slots, add suitable new slots.

- **Website performance:** Run Lighthouse in mobile mode on the production homepage and study room overview during release checks. If the performance score falls below 80, investigate and address the main performance problems.

How to run, change and deploy the site safely:

- On your own computer: follow `docs/guides/local-setup.md`. Use Node.js version 22 and personal local environment settings. Update the local repository before starting new work and run the required committed migrations.

- **Project-specific setup:** Use a local database for development, not the production database. On Windows PowerShell, `npm.cmd` can be used if the npm PowerShell script is blocked. Run the required lint, TypeScript and automated test checks before submitting changes.

- **Content changes:** Authorised editors update pages and records through `/admin`. New study room time slots should correspond to the existing one-hour booking model and contain one available booking place per slot. Check that the changes are visible on the public production website.

- A change reaches the live site through `main`. Never use Vercel's "Promote to Production": use Redeploy, and check that the build log shows `MIGRATIONS: verified committed migrations`.

- **How a change goes live:** Create a separate branch for each code change. Test the change locally, run the automated checks, create a pull request with an AI note and verify the Vercel preview. After successful checks, merge the pull request into `main`. Confirm that the production deployment is Ready and verify the change on the live website. Documentation changes may be committed directly to `main`.

- **How we go back:** Use Revert on the merged pull request on GitHub. Review and merge the new revert pull request so that the corrected version is built and deployed. After deployment, verify the live website again. A code revert does not automatically undo database migrations or CMS content changes. Database recovery must be planned separately, and production data must never be deleted or reset without a verified recovery process.
