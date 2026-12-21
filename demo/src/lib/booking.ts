/*
 * Sessions for /book, from content/booking.json. A bad price or link stops the build,
 * so a typo cannot send a paying visitor to the wrong site.
 */
import raw from "../../content/booking.json";

export type Session = {
  id: string;
  name: string;
  who: string;
  where: string;
  length: string;
  /** Whole Singapore dollars */
  price: number;
  per: string;
  /** Cal.com booking page. Empty means online booking is closed for this session. */
  link: string;
  /** Arranged by enquiry and invoice, never paid for online */
  enquiryOnly: boolean;
};

export const sessions: Session[] = raw.sessions.map((entry) => {
  const session = { link: "", enquiryOnly: false, ...entry };
  const fail = (message: string): never => {
    throw new Error(`content/booking.json, session "${session.id}": ${message}`);
  };
  if (!Number.isInteger(session.price) || session.price <= 0) {
    fail(`"price" must be a whole number of dollars`);
  }
  if (session.link && !/^https:\/\/cal\.com\/[\w.-]+\/[\w.-]+$/.test(session.link)) {
    fail(`"link" must look like https://cal.com/your-name/session-name`);
  }
  if (session.enquiryOnly && session.link) fail(`an enquiryOnly session cannot have a "link"`);
  return session;
});

/** True once at least one session can be booked and paid for online. */
export const bookingOpen = sessions.some((session) => session.link);
