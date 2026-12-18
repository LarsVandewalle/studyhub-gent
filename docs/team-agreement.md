# Team agreement

**Project:** StudyHub Ghent  
**Team:** 5  
**Team code:** T05-P266  
**Project owner:** Lars  
**Last updated:** 18 December 2026

## Members, roles and pairs

| Role | Member |
| --- | --- |
| Releases, repository and project coordination | Lars |
| Content model and data | Matties |
| Transactional task | Matties |
| Informational task | Casper |
| Design and accessibility | Casper |
| Homepage, navigation and final quality checks | Daan |
| Research and user testing | Daan and Casper |
| External integrations and documentation | Stan |

**How we share the roles:** We divide the project into individual stages rather than working in fixed pairs.

We use a shared project guide prepared with AI assistance, based on the course materials and project requirements. Each member is responsible for a specific part of the development process. Although we mainly work independently, we regularly communicate about our progress, discuss technical problems and assist each other whenever necessary.

## Distribution of responsibilities

| Member | Chapters | Main responsibilities | Progress |
| --- | --- | --- | --- |
| Lars | 1–8 and 19 | Project setup, repository management, coordination, documentation review, final website improvements and course submissions | Chapters 1–8 and final website improvements completed; chapter 19 and final submission remain |
| Matties | 9–10 | Content model, database collections, equipment relationships, migrations and booking functionality | Completed |
| Casper | 11–13 | Visual identity, accessibility, room filtering and first user test documentation | Completed |
| Daan | 14 and 18 | Additional pages, homepage, navigation, second user test and final quality checks | Completed |
| Stan | 15–17 | Map integration, analytics, decision records and handover documentation | Completed |

### Lars

Lars is the project owner and coordinates the overall development process. His responsibilities and contributions include:

- Creating and managing the GitHub repository.
- Configuring Vercel, Neon, Vercel Blob and preview database cleanup.
- Setting up and testing the local development environment.
- Adding the team code to the website.
- Removing the original Campus Cycle example content.
- Introducing the StudyHub Ghent identity and initial website content.
- Configuring the initial CMS content.
- Preparing and maintaining D0, D1, D2 and D3.
- Reviewing and updating the remaining project documentation.
- Distributing tasks and monitoring the progress of the team.
- Helping team members obtain the necessary project access.
- Implementing consistent ascending room capacity sorting.
- Improving booking instructions and remaining website text.
- Enabling Vercel Web Analytics and configuring its Production environment variable.
- Performing Lighthouse performance and quality audits.
- Creating a manual production database backup and successfully restoring it into an isolated local database.
- Coordinating the course submissions and final hand-in.

The final website improvements were merged in pull request #21 on 18 December 2026.

### Matties

Matties is responsible for the content model and transactional functionality. His contributions include:

- Developing the project-specific content collections.
- Adding room capacities and equipment relationships.
- Adapting the reservation functionality to StudyHub Ghent.
- Managing the necessary database migrations.
- Testing the reservation functionality.
- Providing technical input for the project documentation.

Individual authorship of subsequent changes, including group size validation, is recorded in GitHub.

### Casper

Casper is responsible for the website's visual identity and informational functionality. His contributions include:

- Developing the website's colours, typography and visual identity.
- Improving the appearance and usability of the website.
- Checking accessibility and responsive design.
- Developing the room filtering functionality.
- Conducting the first round of user testing.
- Preparing the design rationale (D4).
- Preparing the initial test report (D6).

The navigation problem identified during the first user test was addressed through pull request #13.

### Daan

Daan is responsible for completing the user-facing pages and performing final quality checks. His contributions include:

- Developing additional information pages.
- Creating the final homepage.
- Completing the navigation and footer.
- Checking consistency across public pages.
- Performing functional and accessibility checks.
- Completing the second round of user testing.
- Recording the relevant results in D6.

### Stan

Stan is responsible for the external integrations and remaining documentation. His contributions include:

- Integrating OpenStreetMap into the contact page.
- Implementing and testing website analytics.
- Preparing the decision records (D5).
- Preparing the handover documentation (D7).
- Testing external integrations and responsive behaviour.

Our distribution of responsibilities remains flexible. Team members can assist each other when necessary, but each member remains responsible for their own assigned work.

Every member is expected to contribute to the code and documentation and have at least one merged pull request containing a code change. Actual individual contributions are documented in the GitHub commit and pull request history.

## How we communicate

- **Where we talk:** We use a shared group chat for project questions, progress updates, task distribution and practical arrangements.
- **How quickly we answer a teammate:** We respond as quickly as possible, especially when another member needs an answer to continue working.
- **When and how long we meet:** We organise meetings or calls whenever someone encounters a problem or an important decision requires discussion.
- **Where we write down what we agreed:** We record agreements in the group chat and update the relevant GitHub documentation when necessary.

## How we decide

- **What a role holder decides alone:** Each member can make practical and technical decisions within their assigned tasks, provided they respect the project concept and course requirements.
- **What needs the pair:** We do not work in fixed pairs. Changes affecting another member's work are coordinated with that member. Database migrations are managed by the designated content-model role holder in coordination with Lars when necessary.
- **What needs the whole team:** Important changes to the project concept, user tasks, requirements and distribution of responsibilities.
- **How we settle a disagreement, and when we write a decision record:** We discuss the options. If no agreement can be reached, the majority decides. Important choices are recorded in the project documentation.

## When a pull request is done

The author of a pull request merges it when all of the following conditions are met:

- The change has been tested on its preview, including at a narrow width when something visible changed.
- The AI note is completed.
- The starter's automated checks have finished and identified problems have been investigated.
- Content model changes include the necessary committed migration.
- The pull request contains only the intended changes.
- Screenshots at 390 px and 1100 px are included when something visible changed.
- The user checklist has been completed honestly.
- No passwords, API keys, secrets or private configuration files are included.

We ask another team member for a review when the author is unsure about a change.

Members update their local repository before starting new work. Independent changes can be developed simultaneously. Documentation changes may be committed directly to main, while website code changes go through a separate branch and pull request.

## The AI note

Every pull request has the section *AI note: what I asked AI, and what I checked*, under that exact heading.

The note contains two parts: *What I asked AI* and *What I checked*. When no AI tool was used, the note says "No AI used".

- **How we check what an AI tool wrote before we use it:** We compare AI suggestions with the course requirements, review code changes and test the results locally and on the Vercel preview.

AI suggestions are not automatically considered correct. Every member remains responsible for understanding their changes, checking the results and accurately describing their use of AI.

## When someone stops contributing

- **What counts as stopping for us:** A member repeatedly fails to complete agreed work or becomes unavailable without communicating with the team.
- **What the pair does first:** Since we do not work in fixed pairs, Lars or another team member contacts the person directly to understand the situation and offer support.
- **What the whole team does next:** We discuss the situation and agree on a suitable solution, which may involve adjusting tasks, deadlines or the working order.
- **How we record what happened:** We update this agreement when responsibilities change.

## Agreed by

| Member | Date |
| --- | --- |
| Lars | 15 December 2026 |
| Matties | 15 December 2026 |
| Casper | 15 December 2026 |
| Stan | 15 December 2026 |
| Daan | 15 December 2026 |
