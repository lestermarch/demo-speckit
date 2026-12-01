# Manual accessibility verification

This checklist is evidence to collect before claiming conformance. Automated axe scans are
smoke checks only; they do not prove WCAG 2.2 AA conformance. Leave an item unchecked until
the check has been completed and its evidence recorded.

## Test record

- Date and tester:
- Browser and version:
- Operating system and zoom/display settings:
- Assistive technology and version:
- Pages and journeys tested:
- Findings, including steps to reproduce:
- Fixes and re-test results:

## Checks

- [ ] Complete the start, valid-results, office-details, repeat-search, blank/invalid-search,
  correction and no-results journeys using only a keyboard.
- [ ] Confirm logical tab order, visible focus, skip link operation, and no keyboard traps.
- [ ] With JavaScript disabled, confirm all core journeys work and the validation summary
  receives focus on load; activate its link and confirm focus moves to the town field.
- [ ] Use a screen reader to check page title, one clear main heading, landmarks, link names,
  the town label and hint, error summary, inline error association and date meaning.
- [ ] At 200% zoom, confirm text and controls remain usable without lost content or
  two-dimensional scrolling.
- [ ] At a 320 CSS-pixel viewport width, confirm content reflows without horizontal scrolling
  except where the content itself requires it.
- [ ] Confirm no information depends on colour, position, hover or JavaScript alone.
- [ ] Review the start, validation, results, no-results, details, 404 and 500 pages for a
  visible demonstration label and fictional-data warning.
- [ ] Check the supported browser and assistive-technology combinations against the current
  GOV.UK browser guidance and record the actual combinations tested.

## Evidence status

No manual keyboard, screen-reader, zoom, reflow or cross-browser assistive-technology
verification has been performed by the implementation. Complete and record these checks
before making an accessibility conformance claim or publishing an accessibility statement.
