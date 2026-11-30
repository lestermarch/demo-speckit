# Quickstart and Validation: Find offices by town

This is a plan for the implementation phase; commands below will work only after the
application, dependencies and tests are created. Use Node.js **26.13.1** and the accompanying
npm. Re-check the active LTS security release before implementation, updating `.nvmrc` and
`package.json` together if maintainers adopt a newer patch.

From the project root after implementation:

```powershell
node --version
npm ci
npx playwright install
npm run dev
```

Open the local address reported by the server. `npm start` starts the non-watch server.
The committed lockfile is required for `npm ci`; installation does not happen in planning.

In another terminal:

```powershell
npm test
npm run test:a11y
npm run lint
npm run check
```

`npm test` covers unit, integration and browser journey tests. `test:a11y` runs axe smoke
checks; `check` runs lint and all automated tests. Browser setup may require operating-system
dependencies documented by Playwright.

## End-to-end checks

1. Read the start-page demonstration warning, then search for a seeded town with multiple
   offices. Confirm alphabetical order, required result fields and the fictional-data warning.
2. Repeat using mixed case and surrounding spaces; a name fragment must not match the
   longer stored name. Open a result and revisit its stable link.
3. Submit blank, disallowed-character, control-character and 101-character searches; inspect
   the summary, inline error, retained or cleared value and focus. Correct the input and resubmit.
4. Search for a valid unseeded town. Confirm the page repeats the submitted location and
   offers a new search. Visit an unknown slug and an unknown route to confirm accessible 404s.
5. Disable JavaScript and repeat search, validation, summary-link focus, details and repeat
   search using only the keyboard. Check at 200% zoom and narrow reflow; perform the
   implementation's documented manual screen-reader and focus checks.
6. Exercise a controlled server failure in integration tests and confirm a generic, accessible
   500 response. Do not intentionally trigger failures against a shared deployment.

See [web contracts](contracts\web.md), [data model](data-model.md) and the eventual manual
accessibility checklist for expected behaviour. Axe smoke checks do not prove WCAG
conformance. Complete and maintain the accessibility statement before public release.
