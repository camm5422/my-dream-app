import type { Metadata } from "next";
import Link from "next/link";
import { ContactEmail, Detail } from "@/components/legal/Detail";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms for using Littlecore and booking sessions, including cancellations.",
};

export default function TermsPage() {
  return (
    <article className="legal">
      <h1>Terms</h1>
      <p className="legal-meta">
        Last updated: <Detail value={site.lastUpdated} label="date of publication" />
      </p>
      <p>Littlecore is run by {site.legalName}, a sole proprietor in Singapore.</p>

      <h2>Using the site</h2>
      <p>
        The learning content on Littlecore is free to read and use for personal learning and for
        teaching in a classroom. Please do not copy it to sell, or present it as your own. Content
        is educational only (see the <Link href="/disclaimer">Disclaimer</Link>).
      </p>

      <h2>Bookings</h2>
      <ul>
        <li>
          Sessions are booked through our booking page. A booking is confirmed when you receive a
          confirmation email.
        </li>
        <li>Anyone under 18 must have a parent, guardian or teacher make the booking.</li>
        <li>
          Online sessions need a stable internet connection and a device with a camera and
          microphone, unless we agree otherwise.
        </li>
        <li>
          For in-person school or group sessions we agree dates, group size, location and
          safeguarding arrangements with the school or organiser first.
        </li>
        <li>
          Prices are shown on the booking page in Singapore dollars (S$), including any tax. Schools
          and groups can ask for an invoice.
        </li>
      </ul>

      <h2>Cancellations and refunds</h2>
      <table>
        <thead>
          <tr>
            <th>When you cancel</th>
            <th>What happens</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Any time before the session starts</td>
            <td>Free cancellation and a full refund, or move to another date</td>
          </tr>
          <tr>
            <td>You do not attend and have not cancelled</td>
            <td>Full refund</td>
          </tr>
          <tr>
            <td>We cancel (illness, technical failure, safety)</td>
            <td>Full refund or a new date of your choice</td>
          </tr>
        </tbody>
      </table>
      <p>
        We send refunds to the original payment method within 14 days. Your bank may take longer to
        show it. Your rights under consumer law are not affected by these terms.
      </p>

      <h2>Hands-on kits</h2>
      <p>
        Kits are not on sale yet. Kit terms (age guidance, supervision, returns) will be added
        before the first sale. Kits are for supervised educational use.
      </p>

      <h2>Safety in sessions</h2>
      <p>Sessions with children follow these safeguarding rules:</p>
      <ul>
        <li>A parent, guardian or teacher is present for the whole session.</li>
        <li>
          We do not send private messages to pupils. Contact goes through the responsible adult.
        </li>
        <li>
          We do not record a session without consent from the responsible adult and, for a child,
          their parent or guardian.
        </li>
      </ul>

      <h2>Limits and changes</h2>
      <p>
        We do our best to keep content accurate but make no promise it is complete or error-free. To
        the extent the law allows, we are not responsible for losses from relying on the content.
        Nothing in these terms limits liability for death or personal injury caused by negligence,
        for fraud, or for anything else the law does not allow us to limit. We may update these
        terms; the date above shows the latest version.
      </p>
      <p className="legal-meta">
        Governing law: Singapore · Provider: {site.legalName}, trading as Littlecore · Contact:{" "}
        <ContactEmail /> · Registration number (UEN):{" "}
        <Detail value={site.uen} label="registration number" /> · Address:{" "}
        <Detail value={site.address} label="business address" />
      </p>
    </article>
  );
}
