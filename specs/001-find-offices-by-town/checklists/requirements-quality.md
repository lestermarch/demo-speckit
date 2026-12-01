# Service Requirements Quality Checklist: Find offices by town

**Purpose**: Review completeness, clarity and testability of the service requirements
**Created**: 2026-12-01
**Feature**: [Specification](..\spec.md)

**Review Ownership**: Reviewer-owned requirements-quality review. Mark an item `[x]` only
when the reviewer determines that the written requirement is sufficiently clear and complete.
This does not indicate implementation completion.

## Requirement Completeness

- [ ] CHK001 - Does the user need identify the intended person, goal and reason for finding an office? [Completeness, Spec §User Story 1]
- [ ] CHK002 - Are the fictional-service warning and limits on relying on office, address, availability and stock information required on every relevant page? [Coverage, Spec §FR-001, FR-002]
- [ ] CHK003 - Are the result and details information requirements complete, including the meaning of the illustrative last-checked date? [Completeness, Spec §FR-005, FR-006, Assumptions]
- [ ] CHK004 - Are invalid query shapes, including repeated town parameters, explicitly covered in the specification and acceptance scenarios? [Gap, Data Model §Location search, Web Contract]
- [ ] CHK005 - Are the search input's accepted characters, whitespace handling, length boundaries and rejected-value retention rules consistent across the specification and data model? [Consistency, Spec §FR-009, FR-010, Edge Cases; Data Model §Location search]

## Requirement Clarity and Consistency

- [ ] CHK006 - Is case-insensitive complete-name matching defined precisely enough to settle Unicode normalization, accents, punctuation and internal whitespace? [Clarity, Spec §FR-003, Assumptions; Data Model §Location search]
- [ ] CHK007 - Is alphabetical result ordering defined for names that differ only by case or otherwise compare equally? [Clarity, Spec §FR-004; Data Model §Location search]
- [ ] CHK008 - Are the rules for preserving or clearing rejected input unambiguous for whitespace-only, control-character, over-limit and disallowed-character values? [Consistency, Spec §Clarifications, FR-008–FR-010, Edge Cases; Data Model §Location search]
- [ ] CHK009 - Are user-facing content requirements specific enough to assess whether hints, error messages and no-results explanations use plain English and tell people what to do next? [Clarity, Spec §User Scenarios, FR-002, FR-008, FR-011]

## Scenario and Edge-Case Coverage

- [ ] CHK010 - Do the requirements distinguish blank input, malformed input, valid unmatched locations, unknown office slugs, unknown routes and unexpected server errors? [Coverage, Spec §User Scenarios, Edge Cases, FR-008–FR-011, FR-016; Web Contract]
- [ ] CHK011 - Is the no-results requirement clear about repeating the normalized submitted location, explaining the absence of matches and offering another search? [Completeness, Spec §User Story 3, FR-011, SC-004]
- [ ] CHK012 - Are the required page types and the fictional-data label consistently covered, including validation, not-found and server-error pages? [Consistency, Spec §Edge Cases, FR-001, FR-005–FR-007, FR-016; Web Contract]
- [ ] CHK013 - Are the minimum dataset size, distinct-town count, office identity, invented address, biscuit list and illustrative date criteria objectively defined? [Measurability, Spec §FR-012, SC-002; Data Model §Fictional office]

## Non-Functional Requirements

- [ ] CHK014 - Is the WCAG 2.2 AA target translated into clear, relevant requirements for headings, labels, error associations, focus, keyboard use and screen-reader access? [Completeness, Spec §FR-013, FR-017, SC-003, SC-006]
- [ ] CHK015 - Is error-summary focus on page load and focus movement through its link defined for both JavaScript-enabled and JavaScript-disabled use, including how supported browser and assistive-technology coverage is determined? [Ambiguity, Spec §FR-010, FR-014, SC-003, SC-006; Web Contract]
- [ ] CHK016 - Is responsive reflow objectively specified at the relevant narrow viewport and zoom conditions, including whether two-dimensional scrolling is permitted for any content? [Gap, Spec §FR-013, FR-017, SC-006; Plan §Technical Context]
- [ ] CHK017 - Are security and privacy requirements explicit about safely displaying rejected text, what search values may enter logs or browser-visible URLs, and the prohibition on personal-data collection and tracking? [Coverage, Spec §FR-010, FR-016; Data Model §Location search; Web Contract §Errors and privacy]
- [ ] CHK018 - Are the exclusions for live data, maps, geolocation, accounts, dietary filters, correction reports and third-party services explicit and consistent throughout the scope? [Consistency, Spec §FR-015, FR-016, Assumptions]

## Acceptance Criteria Quality

- [ ] CHK019 - Can each stated 100% outcome be evaluated against a defined acceptance set covering exact matches, case and whitespace variants, fragments, invalid boundaries and unmatched locations? [Measurability, Spec §SC-001, SC-003, SC-004]
- [ ] CHK020 - Are the keyboard, 200% zoom, reflow, no-JavaScript and screen-reader success criteria independently measurable, without implying automated scans prove WCAG conformance? [Measurability, Spec §FR-017, SC-006]
- [ ] CHK021 - Is the proposed five-participant usability threshold clearly identified as a future research target rather than an existing finding or a substitute for accessibility evidence? [Assumption, Spec §SC-007, Research assumptions to validate]

## Dependencies and Assumptions

- [ ] CHK022 - Are assumptions about exact-name search, supported place-name characters, fictional information and date meaning clearly separated from validated research findings? [Assumption, Spec §Assumptions, Research assumptions to validate]
- [ ] CHK023 - Are the data-model and web-contract decisions that go beyond the feature specification either adopted consistently into testable requirements or clearly identified as planning assumptions? [Consistency, Data Model; Web Contract; Spec §Requirements]

## Ambiguities and Conflicts

- [ ] CHK024 - Does the specification resolve whether automatic focus can and must be guaranteed without JavaScript, rather than relying on a strategy whose browser and assistive-technology behaviour is still to be established? [Conflict, Spec §FR-010, FR-014, SC-003, SC-006; Plan §Design and Verification Decisions]

## Notes

- All items are unchecked for reviewer assessment; generated checklists are never pre-approved.
- This checklist assesses the quality of requirements, not implementation behaviour.
- `/speckit-implement` reads checklist state as a gate and must not modify reviewer markers.
- `checklists/requirements.md` is the separate built-in checklist maintained by
  `/speckit-specify` and `/speckit-clarify`.
