import raw from "../../content/data/sources.json";

export type Source = {
  /** Short name that lessons use to cite this source */
  id: string;
  publisher: string;
  title: string;
  url: string;
  /** Planned or non-lesson uses; lessons that cite the source are added automatically */
  usedIn: string[];
  note: string;
  /** Date the link was last opened and confirmed. Empty = not yet. */
  checked: string;
};

export type SourceGroup = { title: string; sources: Source[] };

export const sourceGroups: SourceGroup[] = raw.groups;

export const sourcesById = new Map<string, Source>();
for (const source of sourceGroups.flatMap((group) => group.sources)) {
  if (sourcesById.has(source.id)) {
    throw new Error(`content/data/sources.json: the id "${source.id}" is used twice`);
  }
  sourcesById.set(source.id, source);
}
