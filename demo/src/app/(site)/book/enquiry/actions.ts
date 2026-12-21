"use server";

import { enquirySubject, enquiryText, readEnquiry } from "@/lib/enquiry";
import { site } from "@/lib/site";

export type SendState = { status: "idle" | "sent" | "error"; message: string };

const failed = `Sorry, that did not send. Please email us at ${site.email} instead.`;

/**
 * Emails an enquiry to the owner through Resend (see BOOKING-SETUP.md).
 * Nothing is stored on the site, and what people type is never written to the logs.
 */
export async function sendEnquiry(_previous: SendState, form: FormData): Promise<SendState> {
  // Hidden field that people never see. Anything in it came from a spam robot.
  if (form.get("website")) return { status: "sent", message: "" };

  const result = readEnquiry(form);
  if ("problem" in result) return { status: "error", message: result.problem };

  const key = process.env.RESEND_API_KEY;
  if (!key) return { status: "error", message: failed };

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.ENQUIRY_FROM || "Littlecore <onboarding@resend.dev>",
        to: [process.env.ENQUIRY_TO || site.email],
        reply_to: result.values.email,
        subject: enquirySubject(result.values),
        text: enquiryText(result.values),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error(`Enquiry email was refused: HTTP ${response.status}`);
      return { status: "error", message: failed };
    }
  } catch (error) {
    console.error(`Enquiry email failed: ${(error as Error).name}`);
    return { status: "error", message: failed };
  }
  return { status: "sent", message: "" };
}
