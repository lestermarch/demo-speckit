# Find biscuits in government offices

A server-rendered, fictional GOV.UK-themed training service for finding illustrative biscuit
entries by UK town or city. It is not an official GOV.UK service. Every office, address,
location entry, availability statement, stock listing and date is fictional or illustrative
and cannot be relied on.

The interface uses GOV.UK Frontend components with a local Atkinson Hyperlegible font and
non-GOV.UK branding. Assets are served by this application; the service does not load
third-party scripts, fonts or embeds.

## Requirements

- Node.js 26.14.0 LTS ([release notes](https://nodejs.org/en/blog/release/v26.14.0))
- npm bundled with that Node.js release

The exact runtime is pinned in `.nvmrc` and `package.json`. Install it using a trusted Node.js
version manager or the official Node.js distribution.

## Install and run

```powershell
npm ci
npx playwright install chromium
npm run dev
```

The service listens on port 3000 by default. Set `PORT` to use another port.
`npm start` starts the non-watch server. Sass compiles the local GOV.UK Frontend styles
before either command starts the server.

## Test and lint

```powershell
npm test
npm run test:a11y
npm run lint
npm run check
```

`npm test` runs Node's built-in unit and HTTP integration tests, followed by Playwright browser
journeys. `test:a11y` runs the axe smoke tests. `check` runs linting and the deterministic test
suite, then runs the axe smoke tests separately. Browser tests start a local server and use
Chromium; install it with `npx playwright install chromium`.

Automated tests and axe scans do not prove WCAG conformance. Use and complete the
[manual accessibility checklist](docs/accessibility-checklist.md); no manual test evidence is
claimed by this repository yet.

## Fictional data model

`data/offices.json` is version-controlled illustrative seed data validated before the server
listens. Each record has a stable slug, invented office name and address, real UK town or city,
illustrative biscuit names and an ISO last-checked date. The seed contains six entries across
five towns. Runtime data is read-only; updates are reviewed through version control.

Search values are validated on the server, trimmed and matched against complete town names
case-insensitively. Search terms are not stored or written to application logs. The search
uses a GET query parameter, however, so the submitted town is visible in the browser's address
and history and may appear in hosting or proxy access logs. Do not enter personal information.
Any deployment must review access-log retention and redact query values where applicable.

## Known limitations and assumptions

- The office entries, addresses, availability and last-checked dates are fabricated. Human
  review is still needed to ensure invented addresses do not identify real offices.
- No participant research has been conducted. The assumption that people understand the
  demonstration label and can find an entry remains to be validated.
- No keyboard, screen-reader, 200% zoom, 320 CSS-pixel reflow or supported browser/assistive
  technology manual checks have been completed.
- The error-summary no-JavaScript focus method uses native `autofocus`; cross-browser and
  assistive-technology reliability remains an implementation/release gate.
- npm initially reported three critical findings through ESLint's `cross-spawn` 7.0.6
  dependency path. The [upstream advisory](https://github.com/advisories/GHSA-ghv9-86vm-4v8m)
  identifies 7.1.0 as fixed. The configured npm feed did not contain that release, so
  `package.json` pins the official upstream source archive at commit
  `f7953ab6a30442d84439e2affb614b6c544b220c`; the lockfile records its integrity hash.
  `npm ci` completed with zero reported vulnerabilities after the update. A later standalone
  `npm audit` request was rate-limited (HTTP 429); repeat it before release.
- The service has no live stock, maps, geolocation, accounts, dietary filters, correction
  reporting, analytics, tracking, cookies or third-party services.
- The GOV.UK Frontend footer macro includes a Crown logo. This non-GOV.UK demonstration uses
  the GOV.UK page template and footer component styles but omits that macro output to avoid
  implying government affiliation.

## Applied GOV.UK and GDS guidance

- [GOV.UK Service Standard](https://www.gov.uk/service-manual/service-standard)
- [Technology Code of Practice](https://www.gov.uk/guidance/the-technology-code-of-practice)
- [GOV.UK Design System](https://design-system.service.gov.uk/) and
  [GOV.UK Frontend](https://frontend.design-system.service.gov.uk/)
- [Using GOV.UK Frontend without GOV.UK branding](https://frontend.design-system.service.gov.uk/using-govuk-frontend-without-govuk-branding/)
- [Making your service look like GOV.UK](https://www.gov.uk/service-manual/design/making-your-service-look-like-govuk)
- [Public-sector accessibility requirements](https://www.gov.uk/guidance/accessibility-requirements-for-public-sector-websites-and-apps)
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [Accessibility for developers](https://www.gov.uk/service-manual/technology/accessibility-for-developers-an-introduction)
- [Progressive enhancement](https://www.gov.uk/service-manual/technology/using-progressive-enhancement)
- [Designing for different browsers and devices](https://www.gov.uk/service-manual/technology/designing-for-different-browsers-and-devices)
- [GOV.UK content design guidance](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/plan-manage-content/understand-content-design/)
- [GOV.UK validation pattern](https://design-system.service.gov.uk/patterns/validation/)
- [Accessibility statements and testing](https://www.gov.uk/guidance/make-your-website-or-app-accessible-and-publish-an-accessibility-statement)
- [ICO data minimisation guidance](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/data-minimisation/)

These references inform the engineering approach; they do not imply official status, a formal
Service Standard assessment or verified accessibility compliance.
