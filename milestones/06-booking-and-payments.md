# 06 Booking and Payments

**Branch:** `milestone/06-booking-and-payments` · **Mockup folder:** `mockups/06-booking-and-payments/` · **Depends on:** 00, 03, 04

**Goal:** Visitors can book and pay for sessions; schools can enquire and be invoiced.

## Phase A: Mockup
- [x] Create branch `milestone/06-booking-and-payments` from `main`
- [x] Build an HTML mockup of `/book`: session types (individual, small group, school visit, online workshop), fake prices, calendar embed placeholder, payment step placeholder, confirmation screen
- [x] Build an HTML mockup of the school/group enquiry form and invoice request
- [x] Mock country/currency selection and local payment method icons
- [x] Link from `mockups/index.html`, commit and push

Booking tool, open question (checked 11 December 2026): Calendly's [Stripe help page](https://calendly.com/help/calendly-stripe) lists only AUD, CAD, EUR, GBP and USD, with no PayNow, and payments need a paid plan. This clashes with S$ pricing. Suggested instead: Cal.com (its free plan includes Stripe payments). **Decided: Cal.com.** Its code lists SGD and lets Stripe choose the payment methods; PayNow still needs a real test.

## Gate 1: Your review of the mockup
- [x] You approve the booking flow, session types and price display
- [x] You decide prices, durations, minimum numbers and cancellation rules (delegated to Claude: example prices adopted, full-refund policy unchanged)

As built, differing from the mockup: the booking buttons open the Cal.com page (a framed version did not load in testing); there is no country picker or local-currency estimate (example exchange rates cannot go live); time, payment and confirmation screens are Cal.com's own.

## Phase B: Implementation (after Gate 1)
- [ ] Choose booking tool (Cal.com or Calendly) and create the account
- [ ] Create a Stripe account for your base country and connect it
- [ ] Research local payment methods for the target countries and enable the main ones
- [ ] Embed booking on `/book` in `demo/`
- [x] Add the school/group enquiry form that emails you (keys and secrets in environment variables, never committed). Sends by itself once `RESEND_API_KEY` is set; until then it opens the visitor's email app
- [x] Create an invoice template for schools (`Littlecore-invoice-template.docx`, outside the repo)
- [ ] Set up confirmation emails and timezone handling; add refund text from milestone 04 (refund text is on `/book`; the rest comes with Cal.com)
- [ ] Test in Stripe test mode, then with a small real payment
- [x] Update `demo/STATUS.md`

Owner steps for the open boxes: `demo/BOOKING-SETUP.md`.

## Gate 2: Your confirmation and merge
- [ ] You make a test booking and payment yourself and confirm
- [x] Pull request merged into `main` (only after your go-ahead). Merged 21 December 2026 with online booking switched off
- [x] Tick this milestone in the PLAN.md index

## Done when
A test customer can book, pay and receive confirmation, and a school enquiry reaches you.
