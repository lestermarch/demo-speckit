# Web Contract: Find offices by town

All pages are server-rendered HTML with one main heading, explicit demonstration and
fictional-data warnings, an accessible generic header and footer, and a way to start a search.
The warning covers office, address, location, biscuit availability and stock data.
Untrusted values are escaped in their output context. Results and links do not depend on
client-side JavaScript.

## `GET /`

Returns `200` and the start page with a visible location label, complete-name hint and a form
submitting `town` via `GET /offices`. Disable native browser validation so server validation
provides the specified accessible error experience.

## `GET /offices?town=...`

- A missing, blank, repeated, non-string, disallowed or over-limit value returns `400` and the
  search page with an `Error:` title prefix, a focusable error summary, a link targeting the
  search field, an associated inline message and the retention behaviour in the
  [data model](..\data-model.md). Errors explain the required correction.
- A valid value returns `200`. The result page shows only exact, case-insensitive town matches,
  sorted by office name, each with name, town, biscuit summary, illustrative last-checked date
  and a link to its stable details URL. A no-match page repeats the trimmed submitted value,
  clearly states that no fictional offices matched, and offers another search.
- Summary focus on load and summary-link focus on the input MUST work with and without
  JavaScript, in the documented browser/assistive-technology test matrix. The plan describes
  the native autofocus/anchor approach and verification; do not silently waive failures.

## `GET /offices/:slug`

A known slug returns `200` and the matching fictional office's name, town, invented address,
biscuit summary and illustrative last-checked date. Unknown slugs return the accessible
`404` page. Links remain stable and no slug is reused for another office.

## Errors and privacy

Unknown routes return an accessible `404` page; unexpected failures return an accessible
`500` page with generic content and a way to start again. Log useful server failures without
request values, personal data or secrets. Do not send detailed exceptions to users. No routes
create accounts, set cookies, collect personal information, call third-party services or
accept reports. All response states, including errors, carry the fictional-data warning.
