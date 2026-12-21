import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Callout from "@/components/ui/Callout";
import Card, { Pill } from "@/components/ui/Card";
import { bookingOpen, sessions, type Session } from "@/lib/booking";

export const metadata: Metadata = {
  title: "Book a session",
  description:
    "Live sessions on electricity, grids and small modular reactors for learners, schools and groups.",
};

function SessionAction({ session }: { session: Session }) {
  if (session.link) {
    return (
      <a className="btn" href={session.link}>
        Choose a time and pay
      </a>
    );
  }
  return (
    <Button href={`/book/enquiry?type=${session.id}`} variant="secondary">
      {session.enquiryOnly ? "Send an enquiry" : "Ask about this session"}
    </Button>
  );
}

export default function BookPage() {
  return (
    <div className="booking">
      <h1>Book a session</h1>
      <p>
        Live sessions on electricity, grids and small modular reactors, with a senior electrical
        engineer. The lessons on this site stay free.
      </p>
      <Callout kind="warn" title="Booking is for grown-ups">
        A parent, guardian or teacher makes the booking, and one of them stays for the whole session
        with children.
      </Callout>
      {!bookingOpen && (
        <Callout title="Online booking is not open yet">
          Send an enquiry and we will reply by email. Nothing is charged.
        </Callout>
      )}

      <div className="grid two">
        {sessions.map((session) => (
          <Card as="article" key={session.id}>
            <Pill>{session.where}</Pill>
            <h2>{session.name}</h2>
            <p>
              {session.who} · {session.length}
            </p>
            <p className="price">
              S${session.price} <small>{session.per}</small>
            </p>
            <SessionAction session={session} />
          </Card>
        ))}
      </div>
      <p className="hint">
        Prices are in Singapore dollars (S$). If you pay from another currency, your bank sets the
        exchange rate.
      </p>

      {bookingOpen && (
        <section>
          <h2>How booking works</h2>
          <ol>
            <li>Choose a session. Our booking page on Cal.com opens.</li>
            <li>Pick a time. It is shown in your own time zone.</li>
            <li>Pay in S$ through Stripe. Card details never reach Littlecore.</li>
            <li>You get a confirmation email with the joining details.</li>
          </ol>
        </section>
      )}

      <Callout title="Free cancellation">
        Cancel any time before the session for a full refund. If you miss it, you are still refunded
        in full. <Link href="/terms">Full terms</Link>
      </Callout>

      <section>
        <h2>Schools and groups</h2>
        <p>Need an invoice, a different group size or an in-person visit?</p>
        <Button href="/book/enquiry" variant="secondary">
          School or group enquiry
        </Button>
      </section>
    </div>
  );
}
