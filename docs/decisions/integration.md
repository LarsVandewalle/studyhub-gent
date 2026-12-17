
# Decision: an integration

## The question

- **The question:** Which external service should StudyHub Gent integrate to improve the student experience?
- **The need or requirement behind it:** Students should understand the geographical context of StudyHub Gent. The integration also fulfils requirement R11. Because StudyHub Gent is a fictional study centre, the website must not suggest that it has a real physical location.

## Options considered

| Option | What it would give | What it would cost |
| --- | --- | --- |
| No integration | A text description of Ghent without an interactive map. | No additional service costs or external map requests, but less geographical context. |
| OpenStreetMap | An interactive map of central Ghent embedded on the contact page. | No direct service fee or API key for this implementation. Development and maintenance time are required. The service has usage restrictions and no guaranteed availability. |
| Resend | Confirmation emails following a successful study room reservation. | The free plan includes up to 3,000 emails per month, limited to 100 per day. A verified domain, an API key and additional development are required. |

## The decision

- **We chose:** OpenStreetMap as an interactive map on the contact page.
- **What we installed, and where its settings are:** We implemented the GhentMap component in `src/components/site/GhentMap.tsx` and integrated it into `src/app/(site)/contact/page.tsx`. The geographical area is configured through the iframe URL. The component includes a descriptive iframe title, source attribution and a direct link to OpenStreetMap.
- **How we checked that it does what we expected:** We tested the map locally on desktop and in a mobile viewport of 390 pixels. The map displayed central Ghent without a misleading location marker. We also verified the Vercel preview and the external OpenStreetMap link before merging. TypeScript, ESLint, all 21 automated tests and all eight GitHub checks passed. Final production verification is part of the release check.
- **Who took part in the decision:** The integration choice was documented in the shared Team 5 project guide. Stan Tack implemented and tested the integration.

## Why

- **Why we chose it:** OpenStreetMap provides an embeddable interactive map without requiring an API key for our implementation. It gives students geographical context without suggesting an actual StudyHub Gent location. Compared with an email integration, it requires less additional configuration and does not require the transfer of reservation details to an email provider. The official integration documentation and pricing information support this assessment.
- **What this evidence cannot tell us:** Our technical tests do not establish how many students will use the map or whether it improves their satisfaction. The availability of the external map service cannot be guaranteed.

## Consequences

- **The accounts it needs, and its cost in money and in time:** No additional account or API key is required. There is no direct service fee for the current implementation. Time is required for implementation, testing and maintenance.
- **Who maintains it:** The StudyHub Gent development team maintains the map component through the shared GitHub repository.
- **What we give up:** We accept dependence on an external map service and limited control over its availability and appearance.
- **How we could leave the service later:** We can remove the GhentMap component from the contact page and replace it with a text description or another map integration. This does not require changes to the reservation database.
- **The personal data that leaves our site, and whether it needs a cookie banner:** OpenStreetMap receives the visitor's IP address and technical request information when the embedded map loads. The map integration does not explicitly send reservation details. Whether non-essential cookies or trackers are used must be verified before concluding that no consent mechanism is required. If such trackers are present, prior consent is required.
- **What happens to our site when the service is down:** The contact information remains available and the reservation functionality is unaffected. The map may fail to load. A direct link is also provided, although it depends on OpenStreetMap's availability.

## Facts read on

| Page | Its link | Read on |
| --- | --- | --- |
| OpenStreetMap embedding documentation | https://wiki.openstreetmap.org/wiki/Export | 17 December 2026 |
| OpenStreetMap Tile Usage Policy | https://operations.osmfoundation.org/policies/tiles/ | 17 December 2026 |
| OpenStreetMap Privacy Policy | https://osmfoundation.org/wiki/Privacy_Policy | 17 December 2026 |
| OpenStreetMap Services and Tile Users Privacy FAQ | https://osmfoundation.org/wiki/Services_and_tile_users_privacy_FAQ | 17 December 2026 |
| Resend pricing | https://resend.com/pricing | 17 December 2026 |
| Resend Next.js documentation | https://resend.com/docs/send-with-nextjs | 17 December 2026 |
| Belgian Data Protection Authority: cookies | https://www.gegevensbeschermingsautoriteit.be/cookies-en-andere-traceringsmiddelen | 17 December 2026 |

## Review when

We will review this decision if the map stops loading, OpenStreetMap changes its usage or privacy policies, website traffic increases significantly or StudyHub Gent needs to display a real physical location.
