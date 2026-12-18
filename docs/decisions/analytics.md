# Decision: analytics

**Written by:** Stan  
**Updated by:** Lars  
**Project:** StudyHub Ghent  
**Last updated:** 18 December 2026

## The question

- **The question:** Which analytics tool should StudyHub Ghent use to measure website usage and successful study room reservations?
- **The need or requirement behind it:** We want to understand which pages students visit and whether they reach important stages of the primary user task: reserving an available study room.

This decision supports requirement R18.

## Options considered

| Option | What it would give | What it would cost |
| --- | --- | --- |
| No analytics | No collection of website usage statistics. | No additional cost or configuration, but no insight into website usage. |
| Vercel Web Analytics | Page view statistics and custom event reporting on supported plans. | Free page view tracking within the Hobby plan limits. Custom event reporting requires a supported paid plan. |
| Matomo On-Premise | Independently hosted analytics with greater control over the collected data. | No licence fee for the core software, but requires suitable hosting, maintenance and additional integration work. |

## The decision

- **We chose:** Vercel Web Analytics to measure website usage and use booking confirmation page views as an indicator of completed reservations.

- **What we installed, and where its settings are:** We enabled the starter project's existing analytics implementation. The environment variable `NEXT_PUBLIC_ANALYTICS` is configured with the value `vercel` in the Vercel Production environment. Web Analytics was also enabled in the Vercel dashboard by the project owner.

- **How we checked that it does what we expected:** On 17 December 2026, we tested the live website using Chrome DevTools at a viewport width of 390 pixels.

The analytics script loaded successfully with HTTP status 200.

We completed a fictional reservation for The Group Table on 9 January 2027, from 12:00 to 13:00. The booking confirmation appeared successfully.

During the test, four page view requests and one custom event request returned HTTP status 200. The event payload contained the event name `booking_saved`. The inspected booking event payload did not contain the student's name, email address or remarks.

The production Vercel Analytics dashboard displayed three visitors and ten page views. The booking confirmation page `/rooms/group-table/booked` was recorded with one visitor and one page view.

The project uses the free Hobby plan, which does not support custom event reporting. The successful event request demonstrates that the application sent the event, not that custom event reporting is available.

On 18 December 2026, website analytics and booking confirmation tracking were checked again. The project owner also confirmed the Production environment variable configuration.

- **Who took part in the decision:** The choice was documented in the shared Team 5 project guide. Stan implemented and tested the analytics configuration. Lars enabled the hosting settings and Web Analytics in the Vercel dashboard.

## Why

- **Why we chose it:** Vercel Web Analytics is integrated into the hosting platform already used by StudyHub Ghent. The starter project already supports Vercel Analytics, reducing development and maintenance requirements.

The free Hobby plan provides sufficient page view information for the fictional practice project.

- **What this evidence cannot tell us:** One successful booking test cannot establish how real users behave, why they abandon reservations or whether every completed booking is represented in Analytics.

Browser extensions and network restrictions may prevent tracking. Confirmation page views are an indicator of successful reservations, not an exact count of saved bookings.

## Consequences

- **Its cost in money and in time:** Vercel offers free page view tracking within the Hobby plan limits. Custom event reporting requires a supported paid plan. Our project uses the free Hobby plan, so no additional fee applies within the included usage limits.

- **Who maintains it:** The development team maintains the analytics implementation in GitHub. Lars manages the Vercel project and environment settings.

- **What we give up:** Analytics results may be incomplete because of browser restrictions, network failures or subscription limitations. The free Hobby plan does not include custom event reporting. The Bookings collection remains the authoritative source for saved reservations.

- **How we could leave the tool later:** Remove the `NEXT_PUBLIC_ANALYTICS=vercel` setting, disable Web Analytics in Vercel and deploy the website again. This does not require changes to the reservation database.

- **The data it collects about our users, and whether it needs a cookie banner:** Vercel may collect page URLs, timestamps, referrers, approximate geographical information, device and browser information, and custom events.

The inspected booking event did not contain the student's name, email address or remarks.

Vercel states that Web Analytics does not use cookies and uses a temporary identifier for visitor statistics. This does not establish that the entire website is exempt from consent requirements. Page view payloads, sensitive URL parameters and other integrations must also be considered.

The website's privacy page describes the selected analytics service.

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

We will review this decision if Vercel changes its pricing or privacy policies, if analytics requests are no longer recorded, if usage exceeds the free subscription limits, or if the project requires more detailed insights into student behaviour.
