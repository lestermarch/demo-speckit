# Tasks: Find offices by town

**Input**: Design documents from `specs\001-find-offices-by-town\`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts\web.md`

**Organization**: Tasks are ordered by dependency and grouped by the three independently
prioritized user stories. Automated tests are included because the spec requires them.

## Phase 1: Setup

**Purpose**: Establish the exact supported runtime and reproducible development/test tooling.

- [X] T001 Pin the current LTS patch, Node.js 26.14.0, in `.nvmrc` and `package.json` engines; initialize `package.json` with Express, Nunjucks, GOV.UK Frontend, Sass, Helmet, Supertest, Playwright, `@axe-core/playwright`, ESLint, and `dev`, `start`, `test`, `test:a11y`, `lint`, and `check` scripts; run npm install and generate `package-lock.json` for version control.
- [X] T002 [P] Add `.gitignore` entries for `node_modules/`, generated CSS, Playwright output and local environment files without ignoring `data/offices.json` or committed source assets.
- [X] T003 Configure ESLint in `eslint.config.js` for the selected Node.js version and JavaScript modules; make its rules compatible with the `lint` script in `package.json`.

## Phase 2: Foundational

**Purpose**: Create the shared app shell, rendering configuration and error handling required
by all user stories.

- [X] T004 Configure Express, Nunjucks template paths, autoescaping, local static assets and Helmet in `src/app.js`; ensure no middleware sets cookies or sends analytics or third-party requests.
- [X] T005 [P] Create the shared GOV.UK Frontend page-template layout, generic header, footer, phase banner and persistent fictional-service warning in `src/views/layout.njk` and `src/views/partials/`.
- [X] T006 [P] Configure the GOV.UK Frontend Sass entry, non-GOV.UK font and functional colours, local fonts and replacement favicon assets in `src/public/` and `src/styles/`; add the Sass build script in `package.json` and ensure generated CSS is served locally.
- [X] T007 Add the server bootstrap in `src/server.js` and shared accessible not-found and generic server-error pages in `src/views/errors/`; place unknown-route and error middleware after routes, return 404/500 respectively, and keep request values and stack traces out of responses and logs.

## Phase 3: User Story 1 - Find and view an office (Priority: P1)

**Goal**: Search a represented town, compare fictional offices, open a stable details page and
start another search, without JavaScript.

**Independent Test**: Using the seed dataset, search a town with multiple offices, confirm
complete-name matching and alphabetical ordering, open and revisit a details URL, then begin
another search with JavaScript disabled.

### Tests for User Story 1

- [X] T008 [P] [US1] Add unit tests for trimming, Unicode normalization, case-insensitive complete-town matching, fragment rejection and deterministic office-name ordering in `tests/unit/search.test.js`.
- [X] T009 [P] [US1] Add repository unit tests for required fields, unique slugs and names, valid ISO dates, minimum office/town counts and invalid seed rejection in `tests/unit/offices-repository.test.js`.
- [X] T010 [P] [US1] Add HTTP integration tests for the start page, valid result fields and order, stable office details, unknown slug and route responses, generic 500 handling and safely escaped output in `tests/integration/offices.test.js`.
- [X] T011 [P] [US1] Add a Playwright no-JavaScript journey from the start page through results and details and back to a new search; add axe smoke checks for the start, results and details pages in `tests/browser/offices.spec.js`.

### Implementation for User Story 1

- [X] T012 [US1] Add at least 6 fictional offices across at least 4 real UK towns or cities, with invented names and addresses, familiar biscuit names and illustrative ISO dates, in `data/offices.json`; verify no personal information or real office address is included.
- [X] T013 [US1] Implement startup loading and schema, uniqueness, date and minimum-count validation for `data/offices.json` in `src/repositories/offices.js`; prevent the server from listening when the file is invalid.
- [X] T014 [US1] Implement normalized exact-town matching and stable case-insensitive alphabetical ordering in `src/services/search.js`, using the rules in `specs/001-find-offices-by-town/data-model.md`.
- [X] T015 [US1] Implement `GET /`, successful `GET /offices?town=...` and `GET /offices/:slug` in `src/routes/offices.js`; delegate lookup and matching to the repository and service, use `404` for unknown slugs, and wire routes into `src/app.js`.
- [X] T016 [US1] Create the start, search-results and minimal office-details Nunjucks views in `src/views/index.njk`, `src/views/results.njk` and `src/views/office.njk`, using GOV.UK Frontend input and button macros and showing all required fictional result and detail information.
- [X] T017 [US1] Connect the validated office repository to `src/server.js`, configure the `dev` script in `package.json` to build local styles and start the server, and run the US1 unit, integration and browser tests.

**Checkpoint**: A visitor can complete a useful search, open a fictional office entry and
search again without client-side JavaScript.

## Phase 4: User Story 2 - Recover from an invalid search (Priority: P1)

**Goal**: Explain blank or invalid input accessibly, preserve correctable safe-length input
and let keyboard users find and fix the error.

**Independent Test**: Submit blank, whitespace-only, invalid-character, repeated-parameter,
control-character and over-limit searches. Confirm status, linked summary, inline error,
retention/clearing and focus, then correct and resubmit using keyboard only and JavaScript
disabled.

### Tests for User Story 2

- [X] T018 [P] [US2] Add unit tests for empty input, accepted Unicode letters and punctuation, disallowed characters, 100/101-code-point limits, control-character clearing and repeated/non-string query values in `tests/unit/search-validation.test.js`.
- [X] T019 [P] [US2] Add HTTP integration tests for blank, whitespace-only, invalid, repeated and over-limit queries, safe value retention, control-character clearing, error title, linked summary, inline association, focus markup and encoded output in `tests/integration/search-errors.test.js`.
- [X] T020 [P] [US2] Add a JavaScript-disabled Playwright keyboard test for summary focus on error-page load, summary-link focus on the input, correction and resubmission; add an axe smoke check for the error page in `tests/browser/search-errors.spec.js`.

### Implementation for User Story 2

- [X] T021 [US2] Implement server-side `town` query shape, trimming, Unicode NFC normalization, allowed-character, control-character and length validation in `src/services/search.js`; retain only rejected values at most 100 submitted code points without controls.
- [X] T022 [US2] Update `GET /offices` in `src/routes/offices.js` to return the validation view with HTTP 400, an `Error:` page title, consistent actionable summary/field errors and safely retained input.
- [X] T023 [US2] Add the GOV.UK Frontend error-summary, input and error-message macros and a linked form target to `src/views/search-error.njk`; apply native focus attributes without JavaScript and keep focus-link behaviour consistent with `src/views/partials/`.
- [X] T024 [US2] Run the US2 unit, integration and browser tests and document any supported-browser or assistive-technology focus failure in `docs/accessibility-checklist.md`; do not waive the required no-JavaScript behavior.

**Checkpoint**: Invalid requests are rejected and errors remain discoverable, actionable and
correctable without JavaScript.

## Phase 5: User Story 3 - Understand an empty result (Priority: P2)

**Goal**: Explain that a valid but unrepresented location has no fictional matches and make
another search available.

**Independent Test**: Search a valid location absent from the seed data; confirm the trimmed
location is repeated, no offices are shown and another search is available, including without
JavaScript.

### Tests for User Story 3

- [X] T025 [P] [US3] Add integration tests for valid unmatched locations, repeated location text, zero result entries and another-search form in `tests/integration/no-results.test.js`.
- [X] T026 [P] [US3] Add a JavaScript-disabled Playwright no-results and repeat-search journey and an axe smoke check for the no-results page in `tests/browser/no-results.spec.js`.

### Implementation for User Story 3

- [X] T027 [US3] Add the valid-empty-match outcome in `src/routes/offices.js`, ensuring it does not become a validation error and repeats only the trimmed, safely encoded location.
- [X] T028 [US3] Create `src/views/no-results.njk` with a clear single heading, fictional-data warning, plain-English no-match explanation and another-search link or form.
- [X] T029 [US3] Run `tests/integration/no-results.test.js` and `tests/browser/no-results.spec.js`, including no-JavaScript repeat search and the no-results axe check.

**Checkpoint**: Valid locations absent from the illustrative dataset provide a safe and
understandable route to search again.

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Complete manual accessibility guidance, user documentation and final checks.

- [X] T030 [P] Write `docs/accessibility-checklist.md` covering keyboard operation, logical focus order, error and summary focus, zoom, reflow, headings, labels, screen-reader basics and no-JavaScript use; distinguish manual evidence from automated axe results.
- [X] T031 [P] Write `README.md` with Node setup, development/start/test/lint/check commands, the fictional data model, known limitations and links to the GOV.UK/GDS sources listed in the constitution; explicitly state that automated scans do not prove WCAG conformance.
- [X] T032 Run `npm run check`, `npm run test:a11y` and every validation step in `specs/001-find-offices-by-town/quickstart.md`; resolve failures and record remaining manual checks in `docs/accessibility-checklist.md`.
- [X] T033 Review every rendered page and response path against the fictional-data label, generic non-GOV.UK identity, local-only assets, no-cookie/no-tracking scope and generic 404/500 error requirements; update `src/views/`, `src/public/` or `README.md` for any gaps found.

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: T001 first; T002 and T003 follow the repository setup and can run in parallel.
- **Foundational (Phase 2)**: Starts after T001-T003; required before user-story implementation. T005 and T006 can proceed independently after setup; app/server integration depends on T004-T007.
- **User Stories (Phases 3-5)**: Each depends on the shared foundation. Story tests are written before their implementation tasks. Because stories 2 and 3 extend the same search route and views, execute them after US1, in order, rather than in parallel.
- **Polish (Phase 6)**: Starts after the three stories; documentation files T030 and T031 can be produced independently; final validation depends on all prior work.

### User Story Dependencies

- **US1 (P1)**: Depends on Setup and Foundational phases; no dependency on another story.
- **US2 (P1)**: Depends on US1's search route, templates, office model and shared error handling; it extends the existing search interaction.
- **US3 (P2)**: Depends on US1's matching route and views; it adds a distinct zero-match state after validation.
- **Delivery order**: US1 → US2 → US3. Their route/view overlap makes parallel story implementation unsafe.

### Parallel Opportunities

- After T001, T002 and T003 can run independently.
- In the foundation, T005's shared Nunjucks shell and T006's Sass/local-asset work touch separate files and can proceed in parallel; T004 app setup and T007 server/error integration remain sequential.
- In each story, independent tests in separate files are marked `[P]` and can be authored together before implementation.
- During polish, T030 and T031 are independent documentation files; T032 and T033 follow them and the implementation.
- No user-story phases are marked parallel because they modify shared routes and views.

## Parallel Example: User Story 1

```text
After Phase 2 is complete, author these independent test files together:
T008 tests/unit/search.test.js
T009 tests/unit/offices-repository.test.js
T010 tests/integration/offices.test.js
T011 tests/browser/offices.spec.js
Then complete T012-T017 in dependency order.
```

## Implementation Strategy

### MVP First (User Story 1)

1. Complete setup and shared app/template foundation.
2. Write US1 tests, seed and validate the fictional office dataset, implement exact search,
   server-rendered results and stable office details.
3. Run the independent no-JavaScript journey and confirm the search slice works before adding
   invalid-input and empty-result states.

### Incremental Delivery

1. Add US2 validation and accessible recovery on top of the working search.
2. Add US3 no-results and repeat-search behavior.
3. Complete the manual accessibility checklist, review visual identity/privacy boundaries,
   document commands and limitations, then rerun the full quickstart.

## Notes

- Every task uses the required unchecked checkbox, sequential ID, optional justified `[P]`,
  story label only within user-story phases, and at least one concrete repository path.
- Tests accompany the story they cover and precede its implementation work.
- `[P]` means separate-file work with no dependency on an incomplete task; it is not a
  general indicator of convenience.

## Phase 7: Convergence

- [ ] T034 Complete and record manual keyboard, no-JavaScript focus, screen-reader, 200% zoom, 320 CSS-pixel reflow, and supported browser/assistive-technology checks; resolve identified WCAG A/AA failures and update `docs/accessibility-checklist.md` per FR-017, SC-006 and Constitution IV/V/IX (partial).
- [ ] T035 Human-review every town and address in `data/offices.json` to confirm towns are real UK locations and addresses are invented without identifying a real office or person; record the review and update `README.md` per FR-012 and the plan/data-model human-review decision (partial).
- [ ] T036 Arrange and conduct the usability research described in `specs/001-find-offices-by-town/spec.md`, including representative users and disabled people; assess the SC-007 journey and demonstration-label questions, record anonymized findings, and do not invent results or collect unnecessary personal information per SC-007 and the plan research decision (partial).
- [X] T037 Re-run the dependency audit with working advisory access, identify and address confirmed critical advisories, and record any unresolved findings in `README.md` per Constitution VII and the plan security constraint (partial).
