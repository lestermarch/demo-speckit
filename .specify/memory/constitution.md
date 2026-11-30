<!--
Sync Impact Report
Version change: unversioned scaffold -> 1.0.0
Modified principles: None; the previous file was an unfilled scaffold.
Added sections: Principles I-X, Project Constraints and Sources, Development Workflow.
Removed sections: None.
Follow-up TODOs: None.
-->

# Find biscuits in government offices Constitution

## Core Principles

### I. Honest Demonstration

Every page MUST clearly identify the service as a demonstration. Government offices and
biscuit data MUST be fictional or illustrative. The service MUST NOT present office names,
addresses, stock or dietary information as authoritative or imply that it is an official
government service. Content MUST explain that the information cannot be relied on.

### II. User Needs and Clear Content

Changes MUST state the user need they address and support the whole relevant journey.
User-facing content MUST use plain English, meaningful headings and descriptive link text.
Instructions and errors MUST say what the user needs to do, without relying on colour,
position, hover or JavaScript alone to convey meaning.

### III. Reuse GOV.UK Components Responsibly

The service MUST use GOV.UK Frontend and supported GOV.UK Design System components, patterns
and styles before introducing custom components or CSS. A custom solution MUST document the
unmet need and be tested for accessibility. As a non-GOV.UK demonstration, the service MUST
NOT use the Crown, GOV.UK logotype, GDS Transport typeface or GOV.UK brand colours, or
otherwise suggest government affiliation; use the generic header where appropriate.

### IV. Accessible by Default

WCAG 2.2 level AA is the minimum accessibility target. Pages MUST use semantic HTML, logical
source and heading order, explicit labels associated with controls, and visible keyboard
focus. Every interactive control MUST be operable by keyboard. Content and functionality
MUST remain understandable and operable without colour, position or hover alone; non-text
content MUST have appropriate text alternatives. Components MUST be checked in context:
using a Design System component alone does not establish accessibility.

### V. Progressive Enhancement and Compatibility

Core journeys, including navigation, forms, validation and recovery from errors, MUST work
without client-side JavaScript. JavaScript MAY enhance working HTML, but MUST NOT be the
only way to communicate meaning or complete a core journey. Layouts MUST be responsive and
support zoom and reflow. The project MUST document and test its browser and device support
against the current GOV.UK guidance, including relevant assistive technology combinations.

### VI. Accessible Validation and Error Recovery

All untrusted input MUST be validated on the server and encoded on the server for its
output context. Client-side checks MUST NOT replace server validation. On a validation
error, the server MUST retain safe, previously entered values, prefix the page title with
`Error:`, display a linked error summary and identify each affected field with an associated,
actionable error message. Focus MUST be directed to the summary when the page loads without
making error discovery depend on JavaScript. Forms MUST follow the GOV.UK validation pattern,
including disabling browser-native validation, and MUST validate on submission.

### VII. Security and Data Minimisation

The service MUST NOT collect personal information unless an evidenced user need requires it.
Any proposed collection MUST document its purpose, minimum fields, lawful basis, retention
and protection before implementation. Secrets MUST NOT be committed or exposed in responses
or logs. Errors MUST NOT disclose sensitive implementation details. The service MUST NOT add
analytics, tracking, cookies or third-party embeds.

### VIII. Separation and Simplicity

Business logic MUST be separate from routes and presentation and independently testable.
Implementations MUST use the simplest maintainable design that meets the need. New
abstractions MUST address demonstrated duplication or complexity, not speculative future
requirements.

### IX. Behavioural and Accessibility Verification

Every user-visible behaviour MUST have automated tests where practical, covering relevant
success and failure cases. Where automation is impractical, the change MUST document why and
record an alternative verification. Accessibility verification MUST combine automated checks
with documented keyboard, screen-reader, zoom, reflow and no-JavaScript checks for affected
journeys. Automated accessibility scans MUST NOT be described as proof of compliance.

### X. Evidence-Based Accessibility Statement

Before public release, the service MUST publish an accessible accessibility statement based
on actual testing, describing its compliance status, known barriers, contact and feedback
route, and the date and method of testing. It MUST be updated when findings or material
changes make it inaccurate. The project MUST NOT claim compliance without supporting
evidence. Public-sector legal obligations depend on the service and operator; this
demonstration adopts the statement practice without asserting that those obligations apply.

## Project Constraints and Sources

These principles apply the following authoritative guidance to a fictional training
service; they do not assert official status or formal Service Standard assessment:

- [GOV.UK Service Standard](https://www.gov.uk/service-manual/service-standard) and
  [Technology Code of Practice](https://www.gov.uk/guidance/the-technology-code-of-practice):
  user needs, accessibility, security, privacy and reusable technology.
- [GOV.UK Design System](https://design-system.service.gov.uk/) and
  [GOV.UK Frontend production guidance](https://design-system.service.gov.uk/get-started/production/):
  reusable components and patterns.
- [Making your service look like GOV.UK](https://www.gov.uk/service-manual/design/making-your-service-look-like-govuk):
  restrictions for services that are not part of GOV.UK.
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) and
  [making your frontend accessible](https://www.gov.uk/service-manual/technology/accessibility-for-developers-an-introduction):
  accessibility criteria, semantic HTML and keyboard interaction.
- [Public-sector accessibility requirements](https://www.gov.uk/guidance/accessibility-requirements-for-public-sector-websites-and-apps)
  and [accessibility statements and testing](https://www.gov.uk/guidance/make-your-website-or-app-accessible-and-publish-an-accessibility-statement):
  applicable requirements and evidence-based statements.
- [Progressive enhancement](https://www.gov.uk/service-manual/technology/using-progressive-enhancement)
  and [designing for browsers and devices](https://www.gov.uk/service-manual/technology/designing-for-different-browsers-and-devices):
  robust HTML-first journeys and browser compatibility.
- [Content design](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/plan-manage-content/understand-content-design/)
  and [recovering from validation errors](https://design-system.service.gov.uk/patterns/validation/):
  plain English and usable error handling.
- [ICO data minimisation](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/data-minimisation/):
  collect only personal data necessary for a specified purpose.

## Development Workflow

1. Define the user need, intended behaviour and applicable accessibility acceptance criteria.
2. Before implementation, run `/speckit-analyze` on the feature specification, plan and tasks;
   resolve critical inconsistencies before proceeding.
3. Implement and run relevant automated behaviour, input-validation and accessibility checks.
4. Record manual keyboard, screen-reader, zoom, reflow and no-JavaScript results, including
   the journeys, browser and assistive technology used, findings and remediation.
5. After implementation, run `/speckit-converge` to identify and add remaining work.
6. Review changes against this constitution, resolve or explicitly approve exceptions, and
   update the accessibility statement when the evidence or service changes.

## Governance

This constitution governs project decisions and supersedes conflicting project practices.
Maintainers MUST review changes for compliance and document any exception with its
justification, impact and approval. Amendments MUST be proposed with rationale and impact,
reviewed and approved by maintainers, and recorded in this file. Changes that introduce
incompatible rules MUST include a migration plan.

The constitution uses semantic versioning: MAJOR for backward-incompatible governance or
principle changes, MINOR for new principles or materially expanded guidance, and PATCH for
clarifications and other non-semantic changes. The ratification date records initial
adoption; the last-amended date records the date of the latest approved amendment.

**Version**: 1.0.0 | **Ratified**: 2026-11-30 | **Last Amended**: 2026-11-30
