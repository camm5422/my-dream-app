import raw from "../../content/site.json";

export type Site = {
  /** The sole proprietor's name, as used on the legal pages */
  legalName: string;
  /** Public contact and Data Protection Officer address */
  email: string;
  /** Singapore business registration number */
  uen: string;
  /** Business address */
  address: string;
  /** Date shown on Privacy and Terms */
  lastUpdated: string;
};

export const site: Site = raw;
