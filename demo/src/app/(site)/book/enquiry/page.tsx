import type { Metadata } from "next";
import Link from "next/link";
import EnquiryForm from "@/components/booking/EnquiryForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "School or group enquiry",
  description: "Ask about a school visit, workshop or series of sessions, and request an invoice.",
};

export default async function EnquiryPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string | string[] }>;
}) {
  const { type } = await searchParams;
  return (
    <div className="booking narrow">
      <Link className="crumb" href="/book">
        ← All sessions
      </Link>
      <h1>School or group enquiry</h1>
      <p>Tell us what you have in mind. We reply with a date, price and safeguarding plan.</p>
      <EnquiryForm
        kind={typeof type === "string" ? type : "school-visit"}
        canSend={Boolean(process.env.RESEND_API_KEY)}
        email={site.email}
      />
    </div>
  );
}
