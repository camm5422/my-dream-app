import raw from "../../content/data/sources.json";

export type Source = {
  publisher: string;
  title: string;
  url: string;
  /** Lessons and activities that draw on this source */
  usedIn: string[];
  note: string;
  /** Date the link was last opened and confirmed. Empty = not yet. */
  checked: string;
};

export type SourceGroup = { title: string; sources: Source[] };

export const sourceGroups: SourceGroup[] = raw.groups;
