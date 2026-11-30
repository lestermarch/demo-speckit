# Feature Specification: Find offices by town

**Feature Branch**: Not created

**Created**: 2026-11-30

**Status**: Draft

**Input**: Find fictional government offices in a UK town or city and view illustrative
biscuit information, with accessible search and no reliance on JavaScript.

## Clarifications

### Session 2026-11-30

- Q: When a search contains disallowed characters, what should remain in the field after the error? → A: Retain and safely display rejected input of up to 100 characters; clear longer input.
- Q: How should rejected searches containing control characters be handled? → A: Clear the value; retain other rejected values of up to 100 submitted characters safely.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Find and view an office (Priority: P1)

A visitor or office worker reads that the service is fictional, searches for a town or city,
compares matching offices and opens an office entry. They can start another search.

**Why this priority**: This is the complete core journey and provides the feature's main value.

**Independent Test**: Search for a location represented by multiple demo offices, inspect the
results, open one office and start another search, including with JavaScript disabled.

**Acceptance Scenarios**:

1. **Given** the start page, **When** a person reads it, **Then** it identifies the service and
   all its data as fictional and provides a visibly labelled town or city field with a useful
   hint.
2. **Given** two or more offices in a town, **When** the person submits its complete name,
   **Then** all and only offices in that town appear in alphabetical office-name order, each
   with its name, town or city, biscuit summary, last-checked date and an office-details link.
3. **Given** the same town name entered with different letter case and surrounding whitespace,
   **When** submitted, **Then** the same offices appear in the same order.
4. **Given** a result, **When** its details link is opened and later revisited, **Then** the
   same stable URL identifies the same fictional office and displays its name, town or city,
   invented address, biscuit summary and last-checked date.
5. **Given** a results, no-results or office-details page, **When** the person chooses to
   search again, **Then** they can enter and submit another town or city.
6. **Given** client-side JavaScript is disabled, **When** the person completes this journey,
   **Then** all search, results, detail and repeat-search steps remain usable.

### User Story 2 - Recover from an invalid search (Priority: P1)

A person who enters an empty, unsafe or overly long location receives an understandable
error and can correct it; rejected input within the length limit remains available.

**Why this priority**: Accessible recovery is necessary for the core search to be usable.

**Independent Test**: Submit blank, whitespace-only, unsafe and over-limit inputs, then use
the summary link and correct each input using only a keyboard and without JavaScript.

**Acceptance Scenarios**:

1. **Given** an empty or whitespace-only location, **When** submitted, **Then** the search
   page displays an error summary and an inline error explaining that a town or city is needed.
2. **Given** an unsafe input or more than 100 characters after trimming, **When** submitted,
   **Then** the search is rejected with a linked summary and inline error explaining how to
   enter an acceptable location; no matching results are shown.
3. **Given** any search validation error, **When** the person activates its summary link,
   **Then** focus moves to the location field and the inline error is associated with it.
4. **Given** an error, **When** the person supplies an acceptable location and resubmits,
   **Then** the search proceeds normally.
5. **Given** a rejected input of at most 100 characters as submitted and without control
   characters, **When** the error page appears, **Then** the original input remains in the
   field, displayed safely as text. Longer inputs and inputs containing control characters
   clear the field instead.

### User Story 3 - Understand an empty result (Priority: P2)

A person whose valid search has no exact location match can understand what happened and
try a different search.

**Why this priority**: The service needs a useful recovery path when its fictional dataset
does not cover a location.

**Independent Test**: Search for a valid location absent from the demo data and then perform
another search.

**Acceptance Scenarios**:

1. **Given** an acceptable location with no matching office, **When** submitted, **Then** a
   no-results page repeats the submitted location, explains that no fictional offices matched
   and offers another search.
2. **Given** a fragment of a stored town or city name, **When** submitted, **Then** it does not
   match that name merely because the fragment occurs within it.

### Edge Cases

- Surrounding whitespace is removed before validation and matching; whitespace alone is blank.
- Matching compares the entire trimmed location name without regard to letter case; it does
  not use partial matching, aliases or automatic spelling correction.
- Towns with spaces, apostrophes, hyphens, periods or accented letters remain valid inputs.
- After surrounding whitespace is removed, terms containing markup delimiters, control
  characters or other characters outside the allowed location format are rejected; displayed
  input is treated as text, never markup.
- The 100-character limit applies after trimming: 100 is permitted, 101 is rejected.
- Rejected values of at most 100 submitted characters are retained and displayed as text,
  even when they contain disallowed characters, except that values containing control
  characters and longer submitted values are cleared.
- A valid real location not represented by the dataset produces no results, not an error.
- A direct visit to an unknown office-details URL provides a clear not-found response and a
  route to start another search.
- The demonstration label and fictional-data warning remain visible on start, error,
  results, no-results, office-details and not-found pages.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Every page MUST clearly identify the service as a demonstration and state that
  office, address, location, biscuit availability and stock information is fictional and
  cannot be relied on.
- **FR-002**: The start page MUST explain that the service and all its data are fictional and
  offer a town or city search with a visible label and a hint requesting a complete name.
- **FR-003**: The service MUST compare the complete trimmed location against complete stored
  town or city names case-insensitively; fragments MUST NOT match.
- **FR-004**: Results MUST contain every matching office and no non-matching offices, sorted
  alphabetically by office name without regard to letter case.
- **FR-005**: Each result MUST show the office name, town or city, a short biscuit summary,
  a last-checked date and a link to that office's details.
- **FR-006**: Each office MUST have a distinct, stable details URL that continues to identify
  the same office across repeated visits. Its details page MUST show the information in
  FR-005 and the office's invented address.
- **FR-007**: Results, no-results, details and not-found pages MUST provide a way to start
  another town or city search.
- **FR-008**: An empty or whitespace-only search MUST show a validation error summary and
  a corresponding inline error instructing the user to enter a town or city.
- **FR-009**: After trimming, a location MUST be 1 to 100 characters and consist only of
  letters, spaces, apostrophes, hyphens and periods. Input outside these bounds MUST be
  rejected with a clear, actionable summary and inline error.
- **FR-010**: Validation errors MUST be checked on the server. The original rejected value
  MUST be retained for correction if its submitted length is at most 100 characters and it
  contains no control characters, including when it contains other disallowed characters;
  longer values and values containing control characters MUST be cleared. Untrusted values
  MUST be safely encoded for their display context.
  An error page MUST prefix its title with `Error:`, direct focus to the error summary on
  load even without JavaScript, associate each inline error with its field and provide a
  summary link that moves focus to that field.
- **FR-011**: A valid search with no match MUST show a no-results page that repeats the
  trimmed submitted location, explains the lack of matching fictional offices and offers
  another search.
- **FR-012**: The demonstration dataset MUST contain at least 6 fictional offices in at
  least 4 real UK towns or cities. Each office MUST have an invented name and address,
  at least one familiar biscuit name and a last-checked date; it MUST contain no personal
  information.
- **FR-013**: Each page MUST have exactly one clear main heading. The search, errors,
  results and details MUST use meaningful content and be operable with a keyboard and
  usable at 200% zoom.
- **FR-014**: The full journey, including validation, focus via error-summary links, results,
  details and repeat search, MUST work without client-side JavaScript; results MUST be
  available in ordinary server-rendered content.
- **FR-015**: The service MUST NOT provide live stock, maps, geolocation, accounts, dietary
  filters, correction reports, analytics, tracking, cookies or third-party services.
- **FR-016**: The service MUST NOT collect personal information. A direct visit to an unknown
  office-details URL MUST show a clear not-found response and a way to search again.
- **FR-017**: The service MUST meet the project's WCAG 2.2 level AA accessibility target;
  verification MUST include documented keyboard, screen-reader, zoom, reflow and
  no-JavaScript checks as well as automated checks where practical.
- **FR-018**: Every user-visible behaviour MUST have automated coverage where practical,
  including success and failure cases. Any impractical coverage MUST have a documented
  reason and alternative verification.

### Key Entities *(include if feature involves data)*

- **Fictional office**: A stable identity, invented name and address, real UK town or city,
  illustrative biscuit summary and last-checked date.
- **Location search**: The person's submitted town or city and the matching fictional offices,
  or an accessible validation error or no-results outcome.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: In a representative acceptance set, 100% of exact-name searches return all and
  only the matching offices in alphabetical order, including case and surrounding-whitespace
  variants; 100% of fragment-only searches do not match a longer stored name.
- **SC-002**: 100% of displayed results include the five required details and open a stable,
  correct office entry; the dataset contains at least 6 offices across 4 UK towns or cities.
- **SC-003**: 100% of tested blank, whitespace-only, invalid-character and over-limit searches
  give a linked summary and inline error, focus the summary on load and move focus to the
  input when its summary link is activated. Rejected values of up to 100 submitted characters
  without control characters remain safely displayed in the field, while longer submitted
  values and values containing control characters are cleared.
- **SC-004**: 100% of tested valid no-match searches repeat the submitted location and let
  the user begin another search.
- **SC-005**: In a review of every page type, 100% have one main heading and an explicit
  demonstration and fictional-data warning; no page presents the information as authoritative.
- **SC-006**: All core-journey acceptance scenarios are completed with a keyboard, at 200%
  zoom and with JavaScript disabled. Screen-reader and reflow checks are documented, and all
  identified WCAG 2.2 A and AA failures are resolved before claiming conformance.
- **SC-007**: In usability research, at least 4 of 5 participants can find an office, open
  its details and start another search without assistance; ask each whether the demo status
  was clear and record the answers rather than presuming satisfaction.
- **SC-008**: Inspection confirms zero personal records, analytics, tracking, cookies or
  third-party services in the feature, and no functionality listed as out of scope.

## Assumptions

- A complete name is the stored town or city name after surrounding whitespace is removed;
  alternative spellings and abbreviations are not matched in this feature.
- A maximum of 100 characters and the location character set in FR-009 are provisional
  validation decisions; they allow common UK place-name punctuation and accented letters.
- The last-checked date is illustrative and does not indicate a real stock check.
- A minimal office-details page is included to make each requested link usable; additional
  office features and dietary information are outside this feature.
- The demonstration is self-contained and does not depend on a live external data source.

### Research assumptions to validate

- It is assumed that visitors understand that all office, address and biscuit information
  is fictional; this has not been established by user research.
- It is assumed that exact town or city search and the displayed result details help people
  select an entry; validate this with representative users, including disabled people.
- It is assumed that the validation limit and accepted characters accommodate the locations
  users need; check this against the selected dataset and user research.
- SC-007 is a prospective research target, not a reported finding; participant recruitment
  and testing remain to be arranged.
