# 07 Grids Lesson: How Electricity and Grids Work

**Branch:** `milestone/07-grids-lesson` · **Mockup folder:** `mockups/07-grids-lesson/` · **Depends on:** 05

**Goal:** First complete lesson with an interactive: voltage and frequency by country.

## Phase A: Mockup
- [x] Create branch `milestone/07-grids-lesson` from `main`
- [x] Build a working HTML mockup of the country explorer (pick a country, see voltage, frequency, plug, "why it matters") using a few sample countries in an inline JS array
- [x] Mock the lesson text for each track (Kids, Students, Pros) with placeholder wording
- [x] Mock the "plug in the wrong one" explainer
- [x] Link from `mockups/index.html`, commit and push

### Round 2: more depth (owner interview, 21 December 2026)

The owner found round 1 too basic for Students and Pros; Kids is right as it is. Decisions:
- **Shape:** short "control room missions", about 10-15 minutes each, four per zone. Mock up one per zone first, then the other six once the style is approved.
- **Students:** frequency and droop; fault ride-through; voltage and reactive power; inertia and blackouts.
- **Pros:** motor starting; faults and protection; inverter-based grids; stability and black start. Learners are under 18, so keep it engaging, not professional training.
- **Hook:** the learner is the operator; a bad choice darkens part of the town and they can retry at once.
- **SMR link:** every mission is on a town grid that includes a generic SMR.
- **Maths:** optional "show me the maths" fold-out.
- **Stories:** Claude drafts from public sources; the owner corrects and may add notes on motor starting, ride-through and protection, and why a reactor needs the grid.

- [x] Sample missions: `mockups/07-grids-lesson/missions.html` ("Hold the frequency" and "Start the big pump")
- [x] Owner approves the mission style
- [ ] Mock the other six missions

## Gate 1: Your review of the mockup
- [x] You approve the explorer interaction and lesson structure
- [x] You supply or approve lesson wording per track

## Phase B: Implementation (after Gate 1)
- [x] Build the country dataset in `demo/content/data/grids.json`: nominal voltage, frequency, plug type, source per entry
- [x] Cover target region (Japan, South Korea, China, Taiwan, Singapore, Malaysia, Indonesia, Vietnam, Philippines, Thailand) plus UK, US and others for comparison; include special cases (Japan 50/60 Hz split)
- [x] Build the explorer as a React component in `demo/src/`
- [x] Add lesson files per track in `demo/content/lessons/`
- [x] Verify all values against public sources and record last-checked dates
- [x] Add 5-10 quiz questions per track (consumed by milestone 10)
- [ ] Test on a mid-range Android phone
- [x] Update `demo/STATUS.md`

Gate 1 approved 21 December 2026 ("approve and implement and deploy on vercel"). Values were checked against Wikipedia and National Energy System Operator pages on 21 December 2026; the game values in the two missions are made up and await the owner's engineering check. The three lessons and two sample missions are published.

## Gate 2: Your confirmation and merge
- [ ] You check the data and play the explorer on your phone
- [x] Pull request merged into `main` (only after your go-ahead)
- [x] Tick this milestone in the PLAN.md index

## Done when
The lesson and explorer are live, accurate, sourced and playable on a phone.
