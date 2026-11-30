# Data Model: Find offices by town

## Fictional office

Version-controlled `data/offices.json` contains an array of office records:

| Field | Type | Constraints |
|-------|------|-------------|
| `slug` | string | Required, unique, stable URL identifier; lowercase ASCII words separated by single hyphens; never reused for a different office. |
| `name` | string | Required, non-blank fictional office name; unique ignoring case. |
| `town` | string | Required, complete real UK town or city name; valid under search input rules. |
| `address` | string | Required, non-blank invented address; must not identify a real office or person. |
| `biscuits` | array of strings | At least one non-blank familiar biscuit name; illustrative, not live stock. |
| `lastChecked` | string | Required real calendar date in ISO `YYYY-MM-DD`; illustrative, not evidence of an actual stock check. |

At least 6 records span at least 4 distinct real UK towns or cities after case-insensitive
comparison. These semantic claims require human review; startup validation checks structure,
uniqueness, required fields, valid dates, searchable town names and minimum counts. The
repository loads and validates the data before listening; invalid or unreadable data prevents
startup with an actionable diagnostic without exposing request data. The seed has no personal
information. A record is read-only at runtime; changes are reviewed through version control.

## Location search

The decoded single `town` query value is untrusted. Count submitted characters as Unicode code
points. Retain the original value for an error only when its submitted length is at most 100
code points and it contains no control characters; otherwise render an empty field. Trim
surrounding whitespace, then treat an empty value as missing. Normalize to NFC before
validating characters. A non-empty trimmed value must contain at most 100 code points and
only Unicode letters, ordinary spaces, apostrophes, hyphens and periods. Markup, remaining
controls, numbers and other symbols fail validation. Treat repeated or non-string query
values as invalid rather than choosing one.

For comparison, normalize both valid input and stored towns to Unicode NFC and apply
locale-independent Unicode lowercase mapping consistently; compare the complete values. Do not
strip accents, rewrite punctuation, collapse internal whitespace, use aliases or match
fragments. For office-name sorting, use a fixed `en-GB` case-insensitive collation with slug
as a deterministic tie-breaker. Record and test these rules with accented and multiword names.
The search is transient: do not persist query values, add cookies or introduce tracking.

## Relationships and transitions

A town has zero or more offices; each office belongs to one town. A submitted search yields
exactly one state: invalid, valid with results, or valid without results. The only other
public lookup is by stable office slug. No editable state, user account, live stock or
personal-data lifecycle exists.
