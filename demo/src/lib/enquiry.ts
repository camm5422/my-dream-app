/* School and group enquiry: the fields, their limits and the email text. Used in the browser and on the server. */
import { sessions } from "./booking";

export const enquiryKinds: { id: string; label: string }[] = [
  ...sessions.map((s) => ({
    id: s.id,
    label: s.enquiryOnly ? `${s.name} (${s.where.replace("In person", "in person")})` : s.name,
  })),
  { id: "series", label: "A series of sessions" },
  { id: "other", label: "Something else" },
];

export const ageGroups = ["8-11", "12-15", "16-18", "Mixed or adults"];

type Field = { name: string; label: string; max: number; required?: boolean };

export const fields: Field[] = [
  { name: "organisation", label: "School or organisation", max: 120, required: true },
  { name: "name", label: "Your name", max: 80, required: true },
  { name: "email", label: "Work email", max: 120, required: true },
  { name: "country", label: "Country", max: 60, required: true },
  { name: "kind", label: "What would you like?", max: 80, required: true },
  { name: "learners", label: "Number of learners", max: 4, required: true },
  { name: "ages", label: "Age group", max: 20, required: true },
  { name: "dates", label: "Preferred dates", max: 200 },
  { name: "message", label: "Message", max: 2000 },
  { name: "invoiceName", label: "Name on the invoice", max: 120 },
  { name: "billingAddress", label: "Billing address", max: 400 },
  { name: "accountsEmail", label: "Accounts email", max: 120 },
  { name: "po", label: "Purchase order number", max: 60 },
];

export type Enquiry = Record<string, string>;

const emailShape = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;

/** Reads and checks a submitted form. Returns the values, or a message saying what to fix. */
export function readEnquiry(form: FormData): { values: Enquiry } | { problem: string } {
  const values: Enquiry = {};
  for (const field of fields) {
    const value = String(form.get(field.name) ?? "").trim();
    if (field.required && !value) return { problem: `Please fill in "${field.label}".` };
    if (value.length > field.max) return { problem: `"${field.label}" is too long.` };
    values[field.name] = value;
  }
  if (!emailShape.test(values.email)) return { problem: "Please check your email address." };
  if (values.accountsEmail && !emailShape.test(values.accountsEmail)) {
    return { problem: "Please check the accounts email address." };
  }
  if (!/^[1-9]\d*$/.test(values.learners)) {
    return { problem: "Number of learners must be a whole number." };
  }
  if (form.get("consent") !== "yes") {
    return { problem: "Please tick the box so we can use your details to reply." };
  }
  return { values };
}

export function enquirySubject(values: Enquiry): string {
  return `Littlecore enquiry: ${values.organisation}`.replace(/[\r\n]+/g, " ");
}

export function enquiryText(values: Enquiry): string {
  return fields
    .filter((field) => values[field.name])
    .map((field) => `${field.label}: ${values[field.name]}`)
    .join("\n");
}
