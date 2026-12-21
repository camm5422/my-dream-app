# Opening booking: what to do

The booking pages are built. Until you finish these steps, `/book` says online booking is not open and visitors can only send an enquiry. Nothing can be charged.

**Never paste a password or secret key into a chat.** Keys go only into the website of the service that needs them.

## 1. Before you take any money

- [ ] ACRA registration checked, and your UEN and business address sent to Claude (they show as placeholders on Privacy and Terms).
- [ ] Work-pass permission checked, if you are not a Singapore citizen or PR.
- [ ] Your employment contract allows this work.
- [ ] You know whether you are GST-registered.

## 2. Stripe (takes the payment)

1. Create an account at stripe.com for **Singapore**, as a sole proprietor.
2. In the Stripe dashboard, open the payment method settings. Keep cards on and turn on **PayNow**. PayNow works only for people paying from Singapore, in S$.

## 3. Cal.com (calendar and booking page)

Menu names may differ slightly from these.

1. Create a free account at cal.com. Set your time zone to Singapore and your teaching days and hours.
2. Add the **Stripe** app and connect the account from step 2.
3. Create three event types:

   | Name                   | Length | Price | Currency |
   | ---------------------- | ------ | ----- | -------- |
   | One-to-one session     | 45 min | S$60  | SGD      |
   | Small group (2-6)      | 60 min | S$150 | SGD      |
   | Online workshop (7-30) | 90 min | S$320 | SGD      |

4. In each event type:
   - Set payment to **collect at the time of booking**. The "hold a card" option accepts cards only, so PayNow would not appear.
   - Set minimum notice to **48 hours**.
   - Add two **required** checkbox questions: "I am 18 or over, and I am the parent, guardian or teacher responsible for the learners." and "A responsible adult will be present for the whole session."
   - Add a required question for the learners' age group, and an optional note that says "Please do not include children's names."
   - In the description, put: "Free cancellation and a full refund at any time, including if you miss the session."
5. Send Claude the three booking links (they look like `https://cal.com/your-name/one-to-one`).

## 4. Enquiry form emails (Resend)

Without this step the form still works, by opening the visitor's own email app.

1. Create a free account at resend.com **using cmckechnie@hotmail.co.uk**. Until you have your own domain, it can only deliver to the address you signed up with.
2. Create an API key.
3. In Vercel: project `my-dream-app-demo`, Settings, Environment Variables. Add `RESEND_API_KEY` with the key as its value.
4. Redeploy. Send yourself a test enquiry, and check your junk folder.

## 5. Test before telling anyone

- [ ] Book a session yourself and pay. Claude has not confirmed that Cal.com can use Stripe's test mode, so if it cannot, make a temporary S$1 event and refund it.
- [ ] Check the payment shows in S$, and that PayNow is offered.
- [ ] Check the confirmation email and the time zone on it.
- [ ] Cancel the booking. **Check whether the money is refunded automatically.** If not, refund it in the Stripe dashboard. The Terms promise refunds within 14 days.
- [ ] Send a school enquiry and check it reaches you.

## Changing prices or sessions

Tell Claude the new numbers. They live in `content/booking.json`, and must also be changed in Cal.com, which is what actually charges.

## For schools

Use the invoice template, `Littlecore-invoice-template.docx`, in your CameronEngineering folder. It is kept out of the website's code because it will hold your bank details.
