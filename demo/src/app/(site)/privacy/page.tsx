import type { Metadata } from "next";
import { ContactEmail, Detail } from "@/components/legal/Detail";
import { bookingOpen } from "@/lib/booking";
import { site } from "@/lib/site";

/** The enquiry form sends through Resend only once its key is set in Vercel. Read at build time. */
const formSendsEmail = Boolean(process.env.RESEND_API_KEY);

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "No accounts and no sign-up. What Littlecore does and does not collect, in plain words.",
};

const sections = [
  { id: "kids-privacy", label: "For children (plain language)" },
  { id: "what", label: "What we collect" },
  { id: "device", label: "What stays on your device" },
  { id: "third", label: "Other services we use" },
  { id: "classroom", label: "Classroom mode" },
  { id: "rights", label: "Your rights and contact" },
];

export default function PrivacyPage() {
  return (
    <article className="legal">
      <h1>Privacy</h1>
      <p className="legal-meta">
        Last updated: <Detail value={site.lastUpdated} label="date of publication" />
      </p>
      <p>
        The short version:{" "}
        <strong>
          Littlecore does not ask you to sign up, and we do not collect your name, email or any
          account details when you learn on this site.
        </strong>{" "}
        Here is the detail.
      </p>

      <div className="legal-toc">
        <strong>On this page</strong>
        <ol>
          {sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`}>{s.label}</a>
            </li>
          ))}
        </ol>
      </div>

      <section className="legal-kids" id="kids-privacy">
        <h2>For children</h2>
        <p>Hi! Here is how we look after you on Littlecore.</p>
        <ul>
          <li>You do not need to tell us your name, age or where you live.</li>
          <li>
            Never type your real name, school, phone number or address into this site. If a game
            asks for a nickname, make one up.
          </li>
          <li>
            Your badges and scores are saved on your own phone or computer. We cannot see them.
          </li>
          <li>If you want to book a session, ask a parent or teacher to do it.</li>
          <li>
            Before you join a class game with a nickname, a parent or guardian needs to say yes.
          </li>
          <li>
            If something on the site makes you feel odd or worried, tell a grown-up you trust.
          </li>
        </ul>
      </section>

      <h2 id="what">What we collect</h2>
      <ul>
        <li>
          <strong>Learning pages and activities:</strong> nothing personal. There are no accounts
          and no sign-up.
        </li>
        <li>
          <strong>School and group enquiries:</strong> what an adult types into the enquiry form,
          such as school, name, work email, group size and any invoice details, so we can reply and
          arrange the session. Please do not include pupils&apos; names.
        </li>
        <li>
          <strong>Technical logs:</strong> our hosting provider (Vercel) keeps standard server logs,
          such as IP address, browser type and the page requested, for security and to keep the site
          running. We do not use these to identify visitors.
        </li>
        <li>
          <strong>Booking and payment:</strong> if an adult books a session, the booking service and
          payment provider collect the details needed to make the booking (name, email, payment).
          See &ldquo;Other services&rdquo;.
        </li>
        <li>
          <strong>Visitor statistics:</strong> we plan to count visits with a privacy-friendly tool
          that uses no cookies and does not identify you. It shows totals such as which pages are
          read, the type of device and the country. It is not switched on yet, and we will name the
          tool here before it is.
        </li>
        <li>
          <strong>Emails you send us:</strong> your email address and what you write, so we can
          reply.
        </li>
      </ul>

      <h2>Why we use it, and how long we keep it</h2>
      <table>
        <thead>
          <tr>
            <th>Information</th>
            <th>Used to</th>
            <th>Kept for</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Booking and payment records</td>
            <td>Run your booking and meet tax rules</td>
            <td>As long as Singapore tax rules require</td>
          </tr>
          <tr>
            <td>Emails and enquiries</td>
            <td>Answer you and arrange sessions</td>
            <td>As long as needed to deal with your message</td>
          </tr>
          <tr>
            <td>Technical logs and visit counts</td>
            <td>Keep the site safe and useful</td>
            <td>As set by the provider</td>
          </tr>
        </tbody>
      </table>

      <h2 id="device">What stays on your device</h2>
      <p>
        Progress, badges and settings are saved in your browser&apos;s local storage on your own
        device. They never reach our servers. You can clear them at any time by clearing your
        browser&apos;s site data. Using a different device or browser starts you fresh.
      </p>

      <h2 id="third">Other services we use</h2>
      <table>
        <thead>
          <tr>
            <th>Service</th>
            <th>Used for</th>
            <th>What they receive</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Vercel</td>
            <td>Hosting the website</td>
            <td>Technical logs (IP address, browser, page)</td>
          </tr>
          <tr>
            <td>Cal.com</td>
            <td>Booking a session</td>
            <td>Name, email, chosen time, any notes you type</td>
          </tr>
          <tr>
            <td>Stripe</td>
            <td>Taking payment</td>
            <td>Payment details, handled by the provider, not stored by us</td>
          </tr>
          {formSendsEmail && (
            <tr>
              <td>Resend</td>
              <td>Delivering the enquiry form to our email</td>
              <td>What you type into the form</td>
            </tr>
          )}
        </tbody>
      </table>
      <p>
        {!bookingOpen && "Online booking is not open yet. "}
        Each service has its own privacy policy. Please read it before you book. Bookings should be
        made by an adult. Some of these services process information outside Singapore. We only use
        services that protect it to a standard comparable with Singapore law.
      </p>

      <h2 id="classroom">Classroom mode</h2>
      <p>
        When classroom mode is available, pupils join a session with a short room code and a
        nickname. We do not ask for real names, ages or contact details, and we ask teachers to tell
        pupils to use a made-up nickname. Session data is deleted when the session ends.
      </p>
      <p>
        <strong>Consent is needed.</strong> Before a child joins classroom mode, the teacher or
        organiser must have permission from the child&apos;s parent or guardian.
      </p>

      <h2 id="rights">Your rights and contact</h2>
      <p>
        We handle personal data under Singapore&apos;s Personal Data Protection Act 2012 (PDPA). You
        can ask us what personal data we hold about you and how we have used it, ask us to correct
        it, or withdraw your consent. We will reply as soon as we reasonably can, and if that will
        take more than 30 days we will tell you when to expect an answer. A parent or guardian can
        ask on behalf of a child under 13.
      </p>
      <p>
        <strong>Data Protection Officer and complaints.</strong> {site.legalName}, <ContactEmail />.
        Email us first and we will look into it and tell you the outcome. You can also contact the
        Personal Data Protection Commission (<a href="https://www.pdpc.gov.sg">pdpc.gov.sg</a>).
      </p>
      <p>If you live outside Singapore, your local law may give you further rights.</p>
      <p className="legal-meta">
        Organisation: {site.legalName}, sole proprietor, trading as Littlecore, Singapore.
        Registration number (UEN): <Detail value={site.uen} label="registration number" />. Address:{" "}
        <Detail value={site.address} label="business address" />
      </p>
    </article>
  );
}
