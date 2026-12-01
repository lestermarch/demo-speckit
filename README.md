# Spec Kit example: Find biscuits in government offices

This repository shows how a fictional service was developed using
[GitHub Spec Kit](https://github.com/github/spec-kit). The walkthrough records the prompts
used to create the service, in order, and links to the resulting artifacts. The rest of the
repository is the working result, including the specification, plan, tasks, code and tests.

The service is a server-rendered GOV.UK-themed training demonstration, **not an official
government service**. Office names, addresses, location entries, biscuit availability,
stock information and dates are fictional or illustrative and must not be relied on.

## Set up a new Spec Kit project

The following PowerShell steps show how to prepare a **new, empty directory** for a similar
walkthrough. They are setup guidance, not a record of the exact setup commands used for
this repository. This repository already contains Spec Kit files: do not run `specify init`
here just to view or run the example.

1. Install [Git](https://git-scm.com/install/), [uv](https://docs.astral.sh/uv/getting-started/installation/)
   and a supported GitHub Copilot environment. Ensure `git` and `uv` are available in your
   terminal.
2. Install the Spec Kit CLI:

   ```powershell
   uv tool install specify-cli --from git+https://github.com/github/spec-kit.git
   ```

3. Create a project directory and initialise it as a Git repository:

   ```powershell
   New-Item -ItemType Directory -Path 'biscuit-spec-kit-example'
   Set-Location -LiteralPath 'biscuit-spec-kit-example'
   git init
   ```

4. Initialise Spec Kit for Copilot skills and PowerShell scripts:

   ```powershell
   specify init --here --integration copilot --integration-options="--skills" --script ps
   ```

5. Run `specify check` to check the required tools, then open the project in your Copilot
   environment. The skills should be available as slash commands.

See the [Spec Kit installation guide](https://github.com/github/spec-kit/blob/main/docs/installation.md)
and [Copilot integration guide](https://github.com/github/spec-kit/blob/main/docs/integrations/copilot.md)
for current prerequisites and options. This example used Spec Kit 1.0.4. The installation
command above selects the current version, so generated files and available commands may
differ.

## Follow the walkthrough

The prompt blocks below reproduce the user-authored requests from the conversation. They are
a historical record, not a guarantee that a new run will produce identical results. Spec Kit
commands are provided in this repository under [`.github\skills`](.github/skills/); the
workflow files and templates are under [`.specify`](.specify/). The example began with an
empty application repository that already had the Spec Kit tooling installed.

Some stages involved additional choices in response to questions. Those decisions and
automatic steps are described separately rather than presented as user-authored prompts.
The links point to the current artifacts: later stages may have updated them.

### 1. Establish the constitution

The first prompt asked for authoritative guidance and project-wide engineering principles.

```text
/speckit-constitution Create the engineering constitution for “Find biscuits in government offices”,
a fictional GOV.UK-themed training service.

Before defining the constitution, research the current authoritative GOV.UK
and Government Digital Service guidance relevant to building a public-facing
government service.

Prioritize primary sources covering:

- GOV.UK Service Standard
- GOV.UK Design System and GOV.UK Frontend
- Technology Code of Practice
- accessibility requirements for public-sector websites
- WCAG 2.2 level AA
- semantic HTML and keyboard accessibility
- progressive enhancement
- responsive design and browser compatibility
- content design and plain English
- form validation and accessible error handling
- security, privacy and data minimisation
- accessibility testing and accessibility statements

Translate the applicable guidance into concise, testable engineering principles.
Include links to the authoritative sources in the constitution.

Apply these project-specific principles:

- The service uses fictional government offices and illustrative biscuit data.
- Every page must clearly identify the service as a demonstration.
- Never imply that office, address, stock or dietary information is authoritative.
- Use GOV.UK Frontend and supported GOV.UK Design System components before
  creating custom components or CSS.
- Core journeys must work without client-side JavaScript.
- Treat WCAG 2.2 level AA as the minimum accessibility target.
- Use semantic HTML, visible focus, logical headings, explicit labels and
  accessible error handling.
- Do not rely on colour, position, hover or JavaScript alone to communicate meaning.
- Keep business logic separate from routes and presentation.
- Validate and encode all untrusted input on the server.
- Collect no personal information unless an evidenced user need requires it.
- Do not add analytics, tracking, cookies or third-party embeds.
- Every user-visible behaviour requires automated tests where practical.
- Accessibility verification must combine automated checks with documented
  keyboard, screen-reader, zoom, reflow and no-JavaScript checks.
- Automated accessibility scans must not be presented as proof of compliance.
- Prefer simple, maintainable implementations over unnecessary abstractions.
- Run /speckit-analyze before implementation and /speckit-converge afterward.
```

**Artifact:** [`.specify\memory\constitution.md`](.specify/memory/constitution.md) sets
the governing principles and links to the researched sources. The project was selected
when the assistant asked which repository to update.

### 2. Specify the feature

```text
/speckit-specify Create a feature named “find-offices-by-town”.

User need:

As a person visiting or working in a government office, I need to find
fictional government offices in a town and see which biscuits they report
having, so that I can decide which illustrative office entry to view.

Required journey:

1. The start page explains that the service and all its data are fictional.
2. The user enters a UK town or city.
3. The service shows matching fictional government offices.
4. Each result shows:
   - office name
   - town or city
   - a short biscuit summary
   - when the information was last checked
5. Each result links to a stable office-details URL.
6. The user can start another search.

Search behaviour:

- Search is case-insensitive.
- Ignore leading and trailing whitespace.
- Match complete town or city names rather than arbitrary word fragments.
- Sort matching offices alphabetically by office name.
- A blank search displays an error summary and an inline validation error.
- No matches displays a useful page that repeats the submitted location.
- Reject unsafe or unexpectedly long input.
- The complete journey must work without JavaScript.

Demonstration data:

- Include at least 6 fictional offices across at least 4 real UK towns or cities.
- Use invented office names and addresses.
- Include familiar biscuit names and a last-checked date.
- Clearly label all location, availability and stock information as fictional.
- Do not include personal information.

Accessibility outcomes:

- Each page has one clear main heading.
- The search input has a visible label and useful hint.
- Validation errors are linked to the corresponding input.
- Error-summary links move focus to the relevant field.
- Results are understandable through ordinary server-rendered content.
- Pages remain usable with a keyboard, at 200% zoom and without JavaScript.

Out of scope:

- live stock data
- maps and geolocation
- user accounts
- dietary filters
- correction reports
- analytics, cookies and third-party services

Add measurable acceptance criteria for every required behaviour.
Record research assumptions separately rather than inventing findings.
```

**Artifacts:** [`spec.md`](specs/001-find-offices-by-town/spec.md) defines the user
stories, requirements, acceptance criteria and research assumptions.
[`checklists\requirements.md`](specs/001-find-offices-by-town/checklists/requirements.md)
is the built-in specification-quality checklist. [`.specify\feature.json`](.specify/feature.json)
selects the feature.

### 3. Clarify the specification

```text
/speckit-clarify Focus on search matching, blank and invalid input, result ordering,
no-results behaviour, fictional-data labelling, focus management,
keyboard use and the no-JavaScript journey.

Do not introduce maps, geolocation, live data, accounts, dietary filters
or correction reporting.
```

**Decisions:** In response to clarification questions, the user chose to retain safely
encoded rejected input of up to 100 submitted characters, but clear longer input and
input containing control characters. The decisions are recorded in
[`spec.md`](specs/001-find-offices-by-town/spec.md); the later
[`data-model.md`](specs/001-find-offices-by-town/data-model.md) carries them into the design.

### 4. Plan the implementation

```text
/speckit-plan Extend the empty repository into a production-shaped but explicitly fictional
server-rendered service.

Use the current active or maintenance LTS release of Node.js.

Use:

- Node.js and Express
- Nunjucks templates
- GOV.UK Frontend installed through npm
- GOV.UK Frontend Nunjucks macros and page template
- version-controlled fictional seed data
- Playwright for browser testing
- Axe automated accessibility smoke tests

Record the exact runtime in .nvmrc and package.json engines.
Commit package-lock.json.

Architecture:

- Separate routes, services and repository responsibilities.
- Store fictional seed data in data/offices.json.
- Give each office a stable slug, fictional name, town, illustrative biscuit
  list and ISO last-checked date.
- Validate seed data at startup.
- Implement GET / for the start page.
- Implement GET /offices?town=... for validation and search results.
- Implement GET /offices/:slug as a minimal details page.
- Add accessible 404 and 500 pages.
- Server-render the complete journey.
- Use JavaScript only as progressive enhancement.

Use applicable GOV.UK Design System components for:

- page template
- header and footer
- phase banner
- input
- button
- error summary
- error message
- typography and spacing

Do not create a custom design system, autocomplete or JavaScript-only search.

Testing:

- Add unit tests for search normalization and matching.
- Add integration tests for valid searches, validation, no results, 404s
  and HTML escaping.
- Add browser smoke tests for the complete journey.
- Add Axe checks for the start, error, results, no-results and details pages.
- Create a manual accessibility checklist covering keyboard use, focus order,
  zoom, reflow, headings, labels, errors, screen-reader basics and operation
  without JavaScript.
- Add npm scripts for dev, start, test, test:a11y, lint and check.

Documentation:

- Add setup, running and testing guidance.
- Document the fictional-data model and known limitations.
- Link to the GOV.UK and GDS sources applied by the project constitution.
- Do not claim that automated tests prove WCAG compliance.
```

**Artifacts:** [`plan.md`](specs/001-find-offices-by-town/plan.md),
[`research.md`](specs/001-find-offices-by-town/research.md),
[`data-model.md`](specs/001-find-offices-by-town/data-model.md),
[`contracts\web.md`](specs/001-find-offices-by-town/contracts/web.md) and
[`quickstart.md`](specs/001-find-offices-by-town/quickstart.md). The runtime pin was
updated during implementation; the artifacts show the later value.

### 5. Generate a reviewer-owned checklist

```text
/speckit-checklist Generate a reviewer-owned requirements-quality checklist focused on:

- the user need
- fictional-data labelling
- search semantics
- validation and error handling
- no-results behaviour
- plain English
- WCAG 2.2 AA considerations
- keyboard access and focus management
- responsive reflow
- no-JavaScript operation
- security and privacy
- measurable acceptance criteria

Do not mark any checklist item complete.
```

**Artifact:** [`checklists\requirements-quality.md`](specs/001-find-offices-by-town/checklists/requirements-quality.md)
contains the review questions. It is reviewer-owned and remains unchecked; its markers do
not indicate whether implementation tasks are complete.

### 6. Break the work into tasks

```text
/speckit-tasks Generate dependency-ordered tasks that deliver one working vertical slice.

Include:

- project setup
- fictional seed data and validation
- search domain logic
- server-rendered routes
- GOV.UK templates and components
- validation and error handling
- results and no-results states
- office-details placeholder
- automated tests
- accessibility checks
- documentation

Keep tests alongside the user story they verify.
Mark only genuinely independent tasks as parallel.
```

**Artifact:** [`tasks.md`](specs/001-find-offices-by-town/tasks.md) contains the original
33 implementation tasks, grouped by setup, foundation, user story and polish.
Later convergence tasks appear separately at the end.

### 7. Analyse before implementation

```text
/speckit-analyze Check the Sprint 1 specification, plan and tasks for:

- contradictions
- missing acceptance criteria
- requirements without tests
- tasks without requirements
- unverified accessibility or compliance claims
- accidental collection of personal information
- misleading official-service wording
- unlabelled fictional data
- core journeys that depend on JavaScript

Report issues without editing the artifacts.
```

**Result:** The analysis was reported in the conversation, not saved as a separate
repository artifact. It identified a risk around no-JavaScript error-summary focus across
browsers and assistive technologies, as well as questions about character counting,
GET-query privacy and manual accessibility evidence. It did not establish a constitution
violation. The analysis did not edit the artifacts.

### 8. Implement the first set of tasks

```text
/speckit-implement Implement all approved Sprint 1 tasks.

Remain within the agreed scope.

Run the deterministic test suite and automated accessibility checks before
stopping.

Do not weaken tests, suppress accessibility findings or mark reviewer-owned
checklist items complete.

Report:

- changed files
- commands run
- test results
- remaining manual accessibility checks
- assumptions still requiring evidence
```

**Decision:** The built-in checklist was complete, but the reviewer-owned checklist was
unchecked. The user approved proceeding without changing either checklist.

**Artifacts:** The implementation created the server and views in [`src`](src/),
fictional seed data in [`data\offices.json`](data/offices.json), automated tests in
[`tests`](tests/), and [`docs\accessibility-checklist.md`](docs/accessibility-checklist.md).
It also created the Node configuration, [`package.json`](package.json),
[`package-lock.json`](package-lock.json) and this README. The first 33 tasks in
[`tasks.md`](specs/001-find-offices-by-town/tasks.md) were marked complete.

The recorded implementation run passed lint, 34 unit and integration tests, 8 browser
tests and 5 separate axe smoke checks. These are historical results, not a substitute for
running the checks on a current checkout. Manual accessibility verification and user
research were not claimed as complete.

### 9. Converge and address a dependency advisory

The constitution called for `/speckit-converge` after implementation. The assistant ran it
as a workflow step; it was not a separate user-authored prompt. It appended four tasks
(T034–T037) to [`tasks.md`](specs/001-find-offices-by-town/tasks.md) for manual
accessibility evidence, seed-data review, usability research and dependency advisories.

The user then invoked the implementation skill again without additional prompt text:

```text
/speckit-implement
```

**Decision and result:** The user again approved proceeding while the reviewer-owned
checklist remained unchecked. The dependency task identified a `cross-spawn` advisory and
pinned the fixed upstream version in [`package.json`](package.json) and
[`package-lock.json`](package-lock.json). T037 was marked complete. T034–T036 remain open:
manual accessibility evidence, human review of seed addresses and participant research are
still needed.

### 10. Run a visual preview

```text
Run the app locally in a canvas for visual validation
```

**Result:** No general-purpose website canvas was available, so the assistant used a local
browser preview instead. It inspected the start, results and details pages and corrected the
footer structure in [`src\views\layout.njk`](src/views/layout.njk) after observing a
narrow-screen layout problem. Browser and axe checks passed after the change. This preview
does not replace the remaining manual accessibility work.

## Explore the result

- **Requirements and design:** [`specs\001-find-offices-by-town`](specs/001-find-offices-by-town/)
- **Shared principles and workflow tooling:** [`.specify`](.specify/) and
  [`.github\skills`](.github/skills/)
- **Application:** [`src`](src/) separates routes, services, repositories and Nunjucks views.
- **Demonstration records:** [`data\offices.json`](data/offices.json), validated at startup.
- **Automated tests:** [`tests`](tests/) contains unit, integration, browser and axe checks.
- **Manual evidence to collect:** [`docs\accessibility-checklist.md`](docs/accessibility-checklist.md).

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
