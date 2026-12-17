
# Decision: analytics

## The question

- **The question:** Which analytics tool should StudyHub Ghent use to measure website usage and successful study room reservations?
- **The need or requirement behind it:** We want to understand which pages students visit and whether they complete the primary user task: reserving an available study room.

## Options considered

| Option | What it would give | What it would cost |
| --- | --- | --- |
| No analytics | No collection of website usage statistics. | No additional costs or configuration, but no insight into website usage or completed reservations. |
| Vercel Web Analytics | Page view statistics and, on supported plans, custom events such as successful reservations. | The Hobby plan includes 50,000 events per month without an additional analytics fee, but does not support custom events. Pro supports custom events, with analytics usage priced at $3 per 100,000 events. |
| Matomo On-Premise | Independently hosted analytics with greater control over the collected data. | No licence fee for the core software, but requires suitable hosting, server maintenance and additional integration work. An existing Matomo installation would be needed to make this a practical alternative for our project. |

## The decision

- **We chose:** Vercel Web Analytics to measure website usage and successful study room reservations.
- **What we installed, and where its settings are:** We enabled the starter project's existing analytics implementation by adding `NEXT_PUBLIC_ANALYTICS=vercel` to `.env.production`. Web Analytics was also enabled in the Vercel project dashboard. The project owner also confirmed that NEXT_PUBLIC_ANALYTICS is configured as vercel in the Vercel Production environment.
- **How we checked that it does what we expected:** On 17 December 2026, we tested the live website using Chrome DevTools at a viewport width of 390 pixels. The analytics script loaded successfully with HTTP status 200. We completed a fictional reservation for The Group Table on 9 January 2027, from 12:00 to 13:00. The booking confirmation appeared successfully. During the test, four page view requests and one custom event request returned HTTP status 200. The event payload contained the event name `booking_saved`. This confirms that the application sent a dedicated booking event rather than relying solely on confirmation page views. The production Vercel Analytics dashboard confirmed three visitors and ten page views. The project uses the free Hobby plan, which does not support custom event reporting. The booking confirmation page `/rooms/group-table/booked` was recorded with one visitor and one page view. On the Hobby plan, confirmation page views are used as an indicator of completed reservations, rather than a direct count of custom booking events.
- **Who took part in the decision:** The choice was documented in the shared Team 5 project guide. Stan Tack implemented the configuration and tested the live website. Lars Vandewalle enabled Analytics in the Vercel dashboard.

## Why

- **Why we chose it:** Vercel Web Analytics is integrated into the hosting platform already used by StudyHub Ghent. The starter project already supports Vercel Analytics and custom event tracking, reducing the required development and maintenance work. The provider documentation explains its pricing, available features and privacy approach. Our live test confirmed that the `booking_saved` event was sent successfully.
- **What this evidence cannot tell us:** One successful test cannot establish how real users behave, why they abandon reservations or whether every booking is recorded in Analytics. Browser extensions and network restrictions may prevent tracking.

## Consequences

- **Its cost in money and in time:** Vercel offers free page view tracking within the Hobby plan limits. Custom events require a supported paid plan. Standard Pro analytics usage is priced at $3 per 100,000 events, in addition to the applicable hosting subscription. Our project uses the free Hobby plan, so no additional analytics fee applies within the included usage limits.. Implementation time is limited because analytics support already exists in the starter.
- **Who maintains it:** The StudyHub Ghent development team maintains the analytics configuration in GitHub. Lars Vandewalle manages the Vercel project.
- **What we give up:** Analytics results may be incomplete because of ad blockers, network restrictions or subscription limits. Page views alone cannot demonstrate that a reservation was successfully completed. The free Hobby plan does not include custom event reporting.
- **How we could leave the tool later:** We can remove the `NEXT_PUBLIC_ANALYTICS=vercel` setting, disable Web Analytics in the Vercel dashboard and deploy the website again. This does not require changes to the reservation database.
- **The data it collects about our users, and whether it needs a cookie banner:** Vercel may collect page URLs, timestamps, referrers, approximate geographical information, device and browser information, and custom events. The inspected `booking_saved` event did not contain the student's name, email address or remarks. Vercel states that Web Analytics does not use cookies and uses a temporary identifier for visitor statistics. This does not establish that the entire website is exempt from consent requirements. Page view payloads and other integrations must also be checked for sensitive information and non-essential tracking.

## Facts read on

| Page | Its link | Read on |
| --- | --- | --- |
| Vercel Web Analytics | https://vercel.com/docs/analytics | 17 December 2026 |
| Vercel Web Analytics quickstart | https://vercel.com/docs/analytics/quickstart | 17 December 2026 |
| Vercel Web Analytics pricing and limits | https://vercel.com/docs/analytics/limits-and-pricing | 17 December 2026 |
| Vercel custom events | https://vercel.com/docs/analytics/custom-events | 17 December 2026 |
| Vercel privacy and compliance | https://vercel.com/docs/analytics/privacy-policy | 17 December 2026 |
| Vercel redacting sensitive data | https://vercel.com/docs/analytics/redacting-sensitive-data | 17 December 2026 |
| Matomo pricing and requirements | https://matomo.org/faq/log-analytics-tool/is-matomo-truly-free-to-use-what-are-the-costs-or-requirements/ | 17 December 2026 |

## Review when

We will review this decision if Vercel changes its pricing or privacy policies, if booking events are no longer recorded, if usage exceeds the subscription limits, or if the project requires more detailed insights into student behaviour.
