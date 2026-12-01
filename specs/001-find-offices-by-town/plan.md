# Implementation Plan: Find offices by town

**Branch**: `main` (actual Git branch; setup reported feature identifier `001-find-offices-by-town`) | **Date**: 2026-11-30 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs\001-find-offices-by-town\spec.md`.

## Summary

Create a clearly fictional, server-rendered office search with exact town matching, accessible
validation and a minimal stable details page. Express routes delegate to services and a
validated read-only JSON repository. Nunjucks and GOV.UK Frontend provide the page template
and components, with non-GOV.UK branding and a complete no-JavaScript journey.

## Technical Context

**Language/Version**: JavaScript on Node.js 26.14.0 LTS, the current LTS patch verified on
2026-12-01. Pin `26.14.0` in `.nvmrc` and `package.json` `engines.node`; re-check LTS/security status
before implementation and update both together if adopting a newer patch.

**Primary Dependencies**: Express, Nunjucks, GOV.UK Frontend installed through npm; Sass,
Playwright, `@axe-core/playwright`, an npm-compatible linter and an HTTP integration-test library as
development dependencies. Resolve compatible supported versions during implementation and
commit `package-lock.json`; do not commit generated dependencies.

**Storage**: Version-controlled `data/offices.json`, validated before the server listens;
read-only in process, no database, accounts, cookies or external data services.

**Testing**: Node's built-in test runner for unit/integration tests; HTTP integration tests;
Playwright browser journeys with JavaScript enabled and disabled; axe smoke scans; documented
manual keyboard, focus, screen-reader, 200% zoom and reflow checks.

**Target Platform**: Node server and browsers/devices in a documented support matrix based on
current GOV.UK guidance. Local development on Windows or other Node-supported platforms.

**Project Type**: Server-rendered, public-facing demonstration web service.

**Performance Goals**: No numerical throughput or latency target was requested; check that
the small seed dataset supports the full interactive journey without loading or network
dependencies beyond the service itself. Deployment capacity and measurements belong to a
separate operational plan.

**Constraints**: All pages disclaim official authority and fictional data. No client-side
JavaScript dependency, live stock, maps, geolocation, user accounts, dietary filters,
correction reports, analytics, tracking, cookies, personal-data collection or third-party
services. WCAG 2.2 AA is the minimum target; automated scans alone cannot establish compliance.

**Scale/Scope**: At least 6 fictional offices across at least 4 real UK towns or cities;
start, search/error, results/no-results, office details, 404 and 500 pages. No unsupported
load or availability claims.

## Constitution Check

| Gate | Pre-research and post-design assessment |
|------|-----------------------------------------|
| Demonstration and content | Pass by design: every page includes a clear demo and fictional-data warning; plain English; no official affiliation. |
| GOV.UK reuse and brand | Pass by design: use Frontend template, macros, styles and generic header; do not use the Crown, GOV.UK logotype, GDS Transport or GOV.UK brand colours. Configure assets and colours accordingly and verify rendered output. |
| Accessibility and progressive enhancement | Pass conditional on verification: WCAG 2.2 AA, semantic structure, keyboard, labels, focus, 200% zoom and reflow; native focus strategy must be tested with JavaScript disabled on the support matrix. Failure blocks completion; do not represent scans as compliance. |
| Security and privacy | Pass by design: validate input and seed at the boundary, escape output, minimise logs, no tracking, cookies, personal data or third-party embeds. Handle bad requests and server failures explicitly. |
| Architecture and simplicity | Pass by design: separate routes, business services and data access; use one small service and read-only file without speculative layers. |
| Verification and release | Pass conditional on implementation: automated behaviour and axe checks plus documented manual testing. Before public release publish an evidence-based accessibility statement and establish a feedback route that does not require adding a correction-report feature. |
| Workflow | Pass conditional on execution: generate tasks, run `/speckit-analyze` before implementation, resolve critical issues, and run `/speckit-converge` afterward. |

No unjustified exception is proposed. The exact no-JavaScript focus behaviour is a
cross-browser implementation risk, not a waived requirement: test the native approach and
stop for a constitution/spec decision if it cannot be met.

## Project Structure

### Documentation (this feature)

```text
specs\001-find-offices-by-town\
  plan.md
  research.md
  data-model.md
  quickstart.md
  contracts\web.md
  tasks.md                     # later /speckit-tasks output
```

### Source Code (repository root)

```text
data\offices.json
src\app.js                     # app configuration, middleware and error handling
src\server.js                  # startup and validated seed loading
src\routes\                    # HTTP handling and view selection
src\services\                  # normalization, validation, matching, ordering
src\repositories\              # seed loading, validation and read-only lookups
src\views\                     # Nunjucks base, pages and shared fragments
src\public\                    # locally served compiled assets
tests\unit\
tests\integration\
tests\browser\                 # journeys and axe smoke checks
docs\accessibility-checklist.md
README.md
.nvmrc
package.json
package-lock.json
```

**Structure Decision**: One Express application, with route, service and repository
boundaries and one shared server-rendered view layer. Names are planning-level paths; keep
the finished structure small. Configure Nunjucks with the GOV.UK Frontend `dist` path and
local views; compile and serve local assets without linking third-party resources.

## Design and Verification Decisions

1. Validate seed schema and identity/date/count invariants before accepting traffic; use
   explicit startup failure. Real-town and fictional-address claims receive human review.
2. Implement the [data model](data-model.md) and [web contract](contracts\web.md), including
   exact location comparison, deterministic sorting and safe error-value retention.
3. Use GOV.UK page template, generic header, footer, phase banner, input, button, error
   summary and error message macros with locally served styles. Configure a non-GOV.UK
   visual identity and avoid prohibited assets and colours.
4. On errors use the summary macro's container attributes to request native focus using
   `tabindex="-1"` and `autofocus`; link to the input by fragment. Test focus on load and
   link activation with JavaScript disabled, and screen readers; standard Frontend JavaScript
   may enhance focus only. Prevent duplicate or disruptive focus changes. If an identified
   supported browser or assistive technology combination fails, treat it as a blocking
   accessibility issue rather than asserting the technique is universally reliable.
5. Add unit tests for normalization, boundary validation, matching and ordering; integration
   tests for all HTTP states, invalid/repeated input, escaping, 404/500 and startup validation;
   browser tests for the entire journey and native focus; axe smoke checks for the start,
   validation, results, no-results and details pages.
6. Provide `dev`, `start`, `test`, `test:a11y`, `lint` and `check` npm scripts, with `check`
   running lint and all automated tests. Document installation, runtime, commands, seed
   model, limitations, manual checklist and the constitution's authoritative sources.
7. Verify no cookies, tracking or external requests are introduced by components or test
   configuration. Arrange research with representative users including disabled people;
   record assumptions and evidence separately and do not invent findings.

## Complexity Tracking

No constitution violations or additional complexity exceptions are proposed.
