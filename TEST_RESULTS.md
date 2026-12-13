# Test results — otter-bd (run #618, 2026-12-13)

- Unit: `node tests/run-tests.js` — **16/16 passed**.
- Smoke: `node tests/smoke.mjs` — **26/26 passed** (13 checks @1280px + 13 @390px, headless Chromium via CDP, file://): title, 6 tabs, 6 fact cards, 3 species cards, no horizontal overflow, identify verdict 5/6, decline calculator −77.8%, sighting add + localStorage persist, future-date rejection, quiz feedback, Bangla toggle, 0 page errors, 0 http(s) network requests.
- Repair cycle: 1 — first unit run caught a timezone bug in date validation (local-midnight parse vs UTC ISO compare rejected valid dates in UTC+6); fixed to UTC component comparison, re-ran green. No other failures.
