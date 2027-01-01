# FastBilly

Public hub for [fastbilly.com](https://fastbilly.com) — Bill Hudak's operator persona.
Static site (HTML/CSS/JS), no build step. Deploy directly to Vercel.

## Sections

- Hero with a Get in touch panel (form, LinkedIn, Instagram, QR card)
- Advise / Build / Show the stack
- Selected work: GOAT ILK feature, anonymized client work, Ouroboros (PIN-gated)
- Company of One stack, loop, costs and vibe-coding comparison (`#stack`)
- Bona fides, events, off the clock, contact form

## QR card (`/card/`)

Phone-first conference card with LinkedIn, Instagram and site QR codes, generated in the
browser by the vendored `assets/qrcode.js` (MIT, Kazuhiko Arase). The WhatsApp tab is
PIN-locked: `card/wa.enc.json` holds AES-GCM ciphertext; the 8-digit PIN derives the key (PBKDF2-SHA256, 600k iterations) on the device, and the unlocked link is remembered in a first-party cookie until Lock is tapped. No plaintext number is in this repo.
To change the number or PIN, regenerate `vault.enc.json` with the same format.

## Motorcycle guide (`/motos/`)

Served by the separate `entry-level-motos` Vercel project through the rewrites in `vercel.json`.
Deploy that project to update the guide; no change is needed here.

## GSX-8TT quick start (`/gsx-8tt/`)

Served by the separate `gsx-8tt-guide` Vercel project through the rewrites in `vercel.json`.
Unlisted and `noindex`.

## M1 motorcycle test practice (`/m1-test/`)

Static study guide, flashcards and practice tests. Questions are original, written from the DMV
handbooks, and live in `m1-test/questions.js`. Progress stays in the browser. Unlisted and `noindex`.

## AI job-search demo (`/job-agent/`)

Anonymous running tally of what an AI teammate does on a job search. `data.json` holds aggregate
counts only and is regenerated from a private log. Unlisted and `noindex`.

## Contact form

Posts to FormSubmit (`formsubmit.co/ajax/...`) and falls back to a mailto link if the relay fails.

## Brand system

Reuses the FastBilly tokens from Company of One:

- Magenta `#FF6BD8` · Teal `#4FD1C5` · Warm dark `#211E24`
- Inter (body) · Instrument Serif (display) · JetBrains Mono (accents)
- Five-peak crown mark

## Local

Any static server works, e.g.:

```bash
python3 -m http.server 8000
```

## Deploy

- Framework preset: Other
- Output directory: `.` (root)
- Build command: none
