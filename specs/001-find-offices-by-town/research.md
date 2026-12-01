# Research: Find offices by town

Research date: 2026-12-01. These are engineering decisions based on published documentation,
not findings from user research.

## Runtime and dependencies

**Decision**: Use Node.js 26.14.0 LTS exactly in `.nvmrc` and `package.json` engines; install
supported compatible Express, Nunjucks, GOV.UK Frontend, Playwright and axe dependencies and
commit the npm lockfile during implementation.

**Rationale**: The [Node.js release list](https://nodejs.org/en/about/previous-releases)
identifies Node 26 as an LTS line and
[26.14.0 as the current LTS release](https://nodejs.org/en/blog/release/v26.14.0), published
on 2026-11-30. Re-check patch status before deployment rather than assuming it remains current.

**Alternatives considered**: Node 24 maintenance LTS is supported but older; current/alpha
Node releases are not an LTS production choice.

## Server rendering and security

**Decision**: Use Express for request handling, Nunjucks with `autoescape: true` for
server-rendered HTML, pure services for validation and matching, and a startup-validated
read-only JSON repository. Treat query parameters as untrusted; reject repeated values,
encode output for its context, and never evaluate user-supplied templates.

**Rationale**: Separation meets the constitution and supports unit testing. The
[Nunjucks API](https://mozilla.github.io/nunjucks/api.html) describes escaping and warns
against untrusted templates; [Express security guidance](https://expressjs.com/en/advanced/best-practice-security.html)
recommends treating input as untrusted. GOV.UK macro `text` options are preferable for
untrusted content; never place it unescaped in `html` options.

**Alternatives considered**: Browser-only search fails the no-JavaScript requirement.
A database or external search API adds infrastructure and privacy risks for static demo data.

## GOV.UK Frontend without GOV.UK branding

**Decision**: Use GOV.UK Frontend 6.3.0 or later, the page template and macros, the generic
header, local assets and the official non-GOV.UK branding configuration; compile Sass with
a supported Sass dependency and configure a non-GDS font, functional colours and theme
colour, and replace branded favicons and sharing images.

**Rationale**: [Frontend Nunjucks guidance](https://frontend.design-system.service.gov.uk/use-nunjucks/)
documents the `dist` template path and macros.
[Using GOV.UK Frontend without GOV.UK branding](https://frontend.design-system.service.gov.uk/using-govuk-frontend-without-govuk-branding/)
explains the generic header and asset, typeface and colour changes.
[Service Manual guidance](https://www.gov.uk/service-manual/design/making-your-service-look-like-govuk)
prohibits unofficial services from presenting GOV.UK identity as their own.

**Alternatives considered**: The default GOV.UK branded header, typeface and assets would
mislead users and breach the constitution. A custom design system duplicates tested patterns.

## Accessible errors and no-JavaScript focus

**Decision**: Use the error-summary macro and linked inline errors. Add `tabindex="-1"` and
native `autofocus` through the summary container's supported attributes and link to the input
by its ID; test both focus transitions with JavaScript disabled across the documented support
matrix, plus relevant screen readers. Enable Frontend JavaScript only as an enhancement.
Do not silently relax the requirement if a supported combination fails.

**Rationale**: The [error-summary guidance](https://design-system.service.gov.uk/components/error-summary/)
requires moving focus and states that Frontend JavaScript normally does so.
[HTML autofocus](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/autofocus)
also applies to non-form elements; it is a candidate no-JavaScript mechanism, not a proven
cross-browser outcome for this service. A URL fragment can override autofocus, and screen
reader effects require manual verification. Avoid fragments in validation requests.

**Alternatives considered**: Using only the Frontend JavaScript fails the explicit
no-JavaScript focus requirement. Merely positioning the summary first does not satisfy the
specified focus-on-load acceptance criterion.

## Search and unsafe input

**Decision**: Use whole-name comparison after trimming, Unicode NFC normalization and
locale-independent lowercase mapping; do not strip accents or collapse internal spaces.
Apply the exact input and retention rules in [data-model.md](data-model.md), including the
user-confirmed clearing of control-character values. Use case-insensitive `en-GB` ordering
with a stable slug tie-breaker.

**Rationale**: Explicit normalization and deterministic sorting produce repeatable tests and
avoid accidental fragment matches; server validation and contextual escaping provide security
without treating harmless punctuation as executable.

**Alternatives considered**: Substring search, fuzzy matching, live autocomplete and
client-side-only validation would change the agreed behaviour.

## Accessibility evidence and test strategy

**Decision**: Use Node unit/integration tests, Playwright journey tests and
`@axe-core/playwright` scans of the start, error, results, no-results and details pages.
Add a manual checklist and record browser, device, assistive-technology versions, findings
and rechecks; prepare an evidence-based accessibility statement before public release.

**Rationale**: [Playwright accessibility guidance](https://playwright.dev/docs/accessibility-testing)
explicitly states automated testing finds only some accessibility barriers and recommends
manual and inclusive testing. The
[GOV.UK browser guidance](https://www.gov.uk/service-manual/technology/designing-for-different-browsers-and-devices)
provides a current browser/device baseline; do not add analytics to discover the audience.

**Alternatives considered**: Axe-only checking cannot prove WCAG conformance; a single browser
cannot establish the required focus and assistive-technology behaviour.

No unapproved product or architecture decisions remain. Browser/assistive-technology
verification and usability research remain implementation and release gates, not research
findings.
