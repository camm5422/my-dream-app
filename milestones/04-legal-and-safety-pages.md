# 04 Legal and Safety Pages

**Branch:** `milestone/04-legal-and-safety-pages` · **Mockup folder:** `mockups/04-legal-and-safety-pages/` · **Depends on:** 01

**Goal:** Privacy, disclaimer, terms and sources pages in place before any public launch. Claude drafts; this is not legal advice and should be reviewed by a professional.

## Phase A: Mockup
- [x] Create branch `milestone/04-legal-and-safety-pages` from `main`
- [x] Build HTML drafts of: privacy policy (incl. plain-language children's section), terms (bookings, refunds, cancellations), "educational, not for design" disclaimer, and Sources page
- [x] Mock the disclaimer banner as it would appear on lesson and simulator pages
- [x] List the facts Claude needs from you (base country, business name, contact email)
- [x] Link from `mockups/index.html`, commit and push

## Gate 1: Your review of the mockup
- [x] You approve the wording and the disclaimer placement
- [x] You confirm base country and privacy laws that apply (e.g. PDPA, APPI, PIPA, GDPR)
- [x] You confirm no employer-confidential or export-controlled information will be published

## Phase B: Implementation (after Gate 1)
- [x] Build the pages in `demo/` from the approved text
- [x] Build a reusable Disclaimer component and add it to lesson and simulator templates
- [x] Build the Sources page fed from `demo/content/data/sources.json`
- [x] Link all from the footer
- [ ] Get a professional review if possible (privacy, child safeguarding)
- [x] Update `demo/STATUS.md`

## Gate 2: Your confirmation and merge
- [x] You sign off the final wording (owner gave the go-ahead to merge)
- [x] Pull request merged into `main` (only after your go-ahead)
- [x] Tick this milestone in the PLAN.md index

**Carried over (owner's to do; the live site shows placeholders until the first is done):** add the UEN and business address to `demo/content/site.json`; click-check the three source links and record the date in `demo/content/data/sources.json`; work-pass, ACRA registration and employer-contract checks before taking bookings; professional review of privacy, terms and safeguarding.

## Done when
All pages exist, are linked from the footer, and you have signed off the wording.
