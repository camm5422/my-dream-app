"use client";

import Link from "next/link";
import { startTransition, useActionState, useState, type FormEvent } from "react";
import { sendEnquiry, type SendState } from "@/app/(site)/book/enquiry/actions";
import Button from "@/components/ui/Button";
import { ageGroups, enquiryKinds, enquirySubject, enquiryText, readEnquiry } from "@/lib/enquiry";

type Props = {
  /** Session picked on /book */
  kind: string;
  /** True when the site can send email itself. Otherwise the visitor's email app is used. */
  canSend: boolean;
  email: string;
};

const idle: SendState = { status: "idle", message: "" };

export default function EnquiryForm({ kind, canSend, email }: Props) {
  const [state, send, sending] = useActionState(sendEnquiry, idle);
  const [invoice, setInvoice] = useState(false);
  const [problem, setProblem] = useState("");
  const [opened, setOpened] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    // Handled here so that a failed send does not clear what the visitor typed.
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const result = readEnquiry(form);
    if ("problem" in result) {
      setProblem(result.problem);
      return;
    }
    setProblem("");
    if (canSend) {
      startTransition(() => send(form));
      return;
    }
    const subject = encodeURIComponent(enquirySubject(result.values));
    const body = encodeURIComponent(enquiryText(result.values));
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setOpened(true);
  }

  if (state.status === "sent") {
    return (
      <div className="card" role="status">
        <h2>Enquiry sent</h2>
        <p>Thank you. We will reply by email to the address you gave.</p>
        <p>Nothing is booked or charged until you agree a date and price with us.</p>
        <Button href="/book" variant="secondary">
          Back to sessions
        </Button>
      </div>
    );
  }

  const error = problem || (state.status === "error" ? state.message : "");

  return (
    <form className="form" action={send} onSubmit={submit} noValidate>
      <label className="field">
        <span>School or organisation</span>
        <input name="organisation" maxLength={120} autoComplete="organization" required />
      </label>
      <label className="field">
        <span>Your name</span>
        <input name="name" maxLength={80} autoComplete="name" required />
      </label>
      <label className="field">
        <span>Work email</span>
        <input name="email" type="email" maxLength={120} autoComplete="email" required />
      </label>
      <label className="field">
        <span>Country</span>
        <input name="country" maxLength={60} autoComplete="country-name" required />
      </label>
      <label className="field">
        <span>What would you like?</span>
        <select name="kind" defaultValue={enquiryKinds.find((k) => k.id === kind)?.label} required>
          {enquiryKinds.map((k) => (
            <option key={k.id}>{k.label}</option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>Number of learners</span>
        <input name="learners" inputMode="numeric" maxLength={4} required />
      </label>
      <label className="field">
        <span>Age group</span>
        <select name="ages" required>
          {ageGroups.map((age) => (
            <option key={age}>{age}</option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>
          Preferred dates <small>Optional</small>
        </span>
        <input name="dates" maxLength={200} />
      </label>
      <label className="field">
        <span>
          Message <small>Optional. No pupils&apos; names, please.</small>
        </span>
        <textarea name="message" maxLength={2000} />
      </label>

      <label className="check">
        <input type="checkbox" checked={invoice} onChange={(e) => setInvoice(e.target.checked)} />
        <span>
          <strong>We need an invoice</strong>
        </span>
      </label>
      {invoice && (
        <fieldset className="invoice-fields">
          <legend>Invoice details</legend>
          <label className="field">
            <span>Name to put on the invoice</span>
            <input name="invoiceName" maxLength={120} />
          </label>
          <label className="field">
            <span>Billing address</span>
            <textarea name="billingAddress" maxLength={400} />
          </label>
          <label className="field">
            <span>Accounts email</span>
            <input name="accountsEmail" type="email" maxLength={120} />
          </label>
          <label className="field">
            <span>
              Purchase order number <small>If you use them</small>
            </span>
            <input name="po" maxLength={60} />
          </label>
        </fieldset>
      )}

      <div className="trap" aria-hidden="true">
        <label>
          Leave this empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="check">
        <input type="checkbox" name="consent" value="yes" required />
        <span>
          Use these details to reply to my enquiry, as set out on the{" "}
          <Link href="/privacy">Privacy</Link> page.
        </span>
      </label>

      <p className="form-error" role="alert">
        {error}
      </p>
      <Button type="submit" disabled={sending}>
        {sending ? "Sending..." : canSend ? "Send enquiry" : "Write the email"}
      </Button>
      {!canSend && (
        <p className="hint" role="status">
          {opened
            ? "Your email app should have opened. Press send there to reach us."
            : "This opens your email app with the details filled in."}{" "}
          You can also email us at <a href={`mailto:${email}`}>{email}</a>.
        </p>
      )}
    </form>
  );
}
