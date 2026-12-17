# Team agreement

**Project:** StudyHub Ghent  
**Team:** 5  
**Team code:** T05-P266  
**Project owner:** Lars  
**Last updated:** 17 December 2026

## Members, roles and pairs

| Role | Member | Works in a pair with |
| --- | --- | --- |
| Releases and repository | Lars | Alone |
| Content model and data | Matties | Lars (partly) |
| The informational task | Casper | Alone |
| The transactional task | Matties | Lars (partly) |
| Design and accessibility | Casper | Alone |
| Research and testing | Daan | Alone |
| Integrations and documentation | Stan | Lars |

**How we share the roles:** We are a team of five Business Administration students at Ghent University. We divide the project into individual stages rather than working in fixed pairs.

We use a shared project guide that we prepared with AI assistance, based on the course materials and project requirements. Each member is responsible for a specific part of the development process.

Although we mainly work independently, we regularly communicate about our progress, discuss technical problems and assist each other whenever necessary.

Our current distribution of work is as follows:

| Member | Chapters | Main responsibilities | Progress |
| --- | --- | --- | --- |
| Lars | 1–8 and 19 | Project setup, repository management, coordination, documentation review and course submissions | Initial development completed; ongoing coordination |
| Matties | 9–10 | Content model, database collections, equipment relationships and booking functionality | Completed |
| Casper | 11–13 | Visual identity, accessibility, room filtering and documentation | Chapters 11–12 completed; chapter 13 in progress |
| Daan | 14 and 18 | Additional pages, homepage, navigation and final quality checks | Homepage and navigation implemented; final quality checks pending |
| Stan | 15–17 | Map integration, analytics and remaining documentation | Chapters 15 and 16 completed; chapter 17 in progress |

### Lars

Lars is the project owner and coordinates the overall development process. Besides that, he also helps everyone with getting access to our Vercel deployment. His responsibilities include:

- Creating and managing the GitHub repository.
- Configuring Vercel, Neon, storage and preview database cleanup.
- Setting up and testing the local development environment.
- Adding the team code to the website and removing the original example content.
- Introducing the StudyHub Ghent identity and initial website content.
- Configuring the initial CMS content.
- Preparing and maintaining the team agreement, project brief and requirements.
- Distributing tasks among team members and monitoring progress.
- Reviewing the project documentation and updating it where necessary.
- Coordinating communication between team members.
- Managing the course submissions and final hand-in.

As the project owner, Lars handles changes that require access to the project's Vercel and Neon accounts.

### Matties

Matties is responsible for the content model and transactional functionality. His work includes:

- Developing the collections for study rooms, time slots, bookings and equipment.
- Adding room capacities and relationships between rooms and facilities.
- Adapting the reservation process to StudyHub Ghent.
- Implementing group size and capacity validation.
- Managing the necessary database migrations.
- Testing the reservation functionality.
- Providing technical input for the project documentation.

### Casper

Casper is responsible for the website's visual identity and informational functionality. His work includes:

- Developing the colours, typography and visual identity of the website.
- Improving the appearance and usability of the website.
- Checking accessibility and responsive design.
- Working on the first round of user testing and its follow-up.
- Developing the room filtering functionality.
- Writing the design rationale (D4).
- Preparing the initial test report (D6).

### Daan

Daan is responsible for completing the user-facing pages and carrying out the final quality checks. His assigned work includes:

- Creating the additional information pages.
- Developing the final homepage.
- Completing the navigation and footer.
- Checking consistency across the different pages.
- Performing final usability and accessibility checks.
- Completing the second round of user testing with the team.
- Recording the relevant test results in the project documentation.

### Stan

Stan is responsible for the external integrations and coordination of the remaining documentation. His assigned work includes:

- Integrating an interactive map into the contact page.
- Implementing website analytics.
- Preparing the decision records for the selected external services.
- Coordinating the completion of the remaining project documents.
- Checking that the documentation reflects the actual website and its functionality.

Our distribution of responsibilities remains flexible. Team members can assist each other when necessary, but each member remains responsible for their own assigned work.

Every member is expected to contribute to both the code and documentation and complete at least one merged pull request containing a code change.

## How we communicate

- **Where we talk:** We use a shared group chat for project-related questions, progress updates, task distribution and practical arrangements.
- **How quickly we answer a teammate:** We try to respond as quickly as possible, especially when another member needs an answer to continue working.
- **When and how long we meet:** We organise meetings or calls whenever someone encounters a problem or an important decision requires discussion. The duration depends on the issue.
- **Where we write down what we agreed:** We record agreements in the group chat and update the relevant GitHub documentation when necessary.

## How we decide

- **What a role holder decides alone:** Each member can make practical and technical decisions within their assigned tasks, provided they respect the agreed project concept and course requirements.
- **What needs the pair:** As we do not work in fixed pairs, changes that affect another member's work are discussed directly with the relevant team member. Database changes and migrations are handled by Matties in coordination with Lars when necessary.
- **What needs the whole team:** Important changes to the project concept, user tasks, requirements or distribution of responsibilities are discussed with the whole team.
- **How we settle a disagreement, and when we write a decision record:** We discuss the available options. If we cannot reach an agreement, the majority decides. Important choices are recorded in the group chat or the relevant project documentation. Decisions concerning external services are documented in the decision records.

Lars coordinates the working order and monitors the overall progress of the project.

## When a pull request is done

The author of a pull request merges it when all of this is true:

- The author tried the change on its preview, at a narrow width too when something visible changed.
- Its AI note is filled in.
- The starter's checks have finished. The author read what they say, and fixed what a red check found when that was possible.
- A change to the content model has its migration. Only the designated content-model role holder creates migrations.
- The author checked that the pull request contains only the intended changes.
- Screenshots at 390 px and 1100 px are included when something visible changed.
- The user checklist has been completed honestly.
- No passwords, API keys, secrets or private configuration files are included.

We ask another team member for a review when the author is unsure about a change or encounters a technical problem.

Each member informs the team when their assigned part is ready. Members update their local repository before starting new work.

We can work simultaneously when our changes affect different files or independent parts of the project. Documentation changes are committed directly to main, while changes to the website code go through a branch and pull request.

## The AI note

Every pull request has the section *AI note: what I asked AI, and what I checked*, under that exact heading. The note is one or two lines and has two parts: *What I asked AI* and *What I checked*. When no AI tool was used, the note says "No AI used".

- **How we check what an AI tool wrote before we use it:** We use AI to understand course instructions, prepare our project guide, assist with website development and solve technical problems. We compare its suggestions with the course requirements and test the resulting changes locally and on the Vercel preview.

AI suggestions are not automatically considered correct. Every member remains responsible for understanding their changes, checking the results and accurately describing their use of AI.

## When someone stops contributing

- **What counts as stopping for us:** A member repeatedly fails to complete agreed work or becomes unavailable without communicating with the team. This situation has not occurred in our team so far.
- **What the pair does first:** Since we do not work in fixed pairs, Lars or another team member contacts the member directly to understand the situation and offer support.
- **What the whole team does next:** We discuss the situation together and agree on a suitable solution. This may involve adjusting the tasks, working order or deadlines.
- **How we record what happened:** We change this agreement when we share the roles or the work again.

Our flexible approach allows us to adapt to technical problems and differences in workload while keeping each member's responsibilities clear.

## Agreed by

| Member | Date |
| --- | --- |
| Lars | 15 December 2026 |
| Matties | 15 December 2026 |
| Casper | 15 December 2026 |
| Stan | 15 December 2026 |
| Daan | 15 December 2026 |
