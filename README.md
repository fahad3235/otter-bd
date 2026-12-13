# Otter BD — ভোঁদড়

Offline bilingual (English / বাংলা) field guide to the otters of Bangladesh and the centuries-old otter-fishing tradition of Narail and Gopalganj. MUSE Project Factory Ω run #618 (2026-12-13, 09:00 Asia/Dhaka slot).

**Live site:** https://fahad3235.github.io/otter-bd/ · **Repo:** https://github.com/fahad3235/otter-bd

## Problem

Bangladesh has two confirmed otter species — the smooth-coated otter (*Lutrogale perspicillata*) and the Asian small-clawed otter (*Aonyx cinereus*) — and one of the last otter-fishing traditions on Earth. Both are fading fast and poorly documented for the public: semi-captive fishing otters fell from 176 (Narail & Khulna, 2011) to 39 in 15 families (Narail & Gopalganj, 2022 survey). This app puts the verified facts, identification help and a personal sighting log in one offline page, in English and Bangla.

## Features

- **Overview** — 6 source-labelled fact cards, including the disputed counts shown side by side (39 in the 2024 paper's abstract vs 41 in its body text; never merged).
- **Species** — the 2 confirmed species plus the Eurasian otter explicitly marked as an *unconfirmed* record, with global/national status, where to look, ID tips and diet.
- **Identify** — 6-feature tick checker with a graded verdict ("not enough signs" → "very likely").
- **Fishing tradition** — how otter fishing works, the species-identification dispute (smooth-coated vs Asian small-clawed for the Chitra River otters), why it is fading, and a decline calculator (176 → 39 = −77.8%).
- **My sightings** — validated localStorage log (future and impossible dates rejected), JSON export, strict import, typed-DELETE erase-all.
- **Quiz** — 8 bilingual questions with per-answer facts and a persisted best score.
- EN/বাংলা toggle persisted, Bengali digits in Bangla mode, 390px mobile layout, **zero network requests**.

## Stack

Vanilla HTML/CSS/JavaScript. No build step, no dependencies, no backend. Data lives only in `localStorage`.

## Prerequisites

Any modern browser. Node.js only if you want to run the tests.

## Install / run

```bash
git clone https://github.com/fahad3235/otter-bd.git
cd otter-bd
# open index.html directly, or serve it:
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Environment

No environment variables, no secrets, no API keys.

## Testing

```bash
node tests/run-tests.js   # 16 unit tests (data, decline math, validation, strict import)
node tests/smoke.mjs      # 26 headless-Chrome checks @1280 + @390 (needs a local Chromium headless shell)
```

See `TEST_RESULTS.md` for the recorded run.

## Deployment

Static site — GitHub Pages from `main` branch root. Any static host works; the app also runs from `file://`.

## Sources (verified 2026-12-13)

- Khatun, Hasan & Aziz (2024), "A Centuries-Old Otter-Fishing Practice in Bangladesh: Going, Going, Gone?", *IUCN Otter Specialist Group Bulletin* 41(4) — 2022 survey: 39 otters / 15 families (abstract), 41 individuals (body), −77% in a decade.
- The Business Standard (Nov 2023) — Malopara, Goalbari village, Chitra River, Narail: 5 families, 16 otters; species dispute quotes.
- The Daily Star (2019), "The Otter Side of the Story" — two confirmed species, Eurasian unconfirmed, Wildlife Act 2012 protection.

## Limitations

- Educational guide, not a survey tool: sightings stay on your device and are not submitted anywhere.
- Population figures are dated survey snapshots, labelled with year and place; they are not live counts.
- Status labels (IUCN global / Bangladesh Red List 2015) can change — check the current Red List before citing.
- Never approach, feed, buy or keep a wild otter; all otters are protected under the Wildlife (Conservation and Security) Act, 2012.

## Status

PUBLISHED_AND_VERIFIED (see TEST_RESULTS.md and the factory ledger for the recorded evidence).
