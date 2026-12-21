/*
 * Loads lessons from content/lessons/<zone>/<name>.md at build time.
 * Every file is checked, drafts included; a problem stops the build and names the file.
 */
import fs from "node:fs";
import path from "node:path";
import topicData from "../../content/data/topics.json";
import { activities } from "@/components/lesson/activities";
import { parseBlocks, splitFrontMatter, type Block, type FrontMatter } from "./markdown";
import { zones, type Zone } from "./nav";
import { sourcesById, type Source } from "./sources";

export type Lesson = {
  slug: string;
  href: string;
  track: Zone;
  title: string;
  ages: string;
  topic: string;
  order: number;
  minutes: number;
  summary: string;
  sources: Source[];
  /** YYYY-MM-DD, or empty if not reviewed yet */
  reviewed: string;
  draft: boolean;
  blocks: Block[];
};

export const topics: { id: string; title: string; hideWhenEmpty?: boolean }[] = topicData.topics;

/**
 * Drafts show in local development and on Vercel preview links only.
 * Anywhere else, including the live site, they are left out.
 */
const showDrafts = process.env.NODE_ENV === "development" || process.env.VERCEL_ENV === "preview";

const root = path.join(process.cwd(), "content", "lessons");
const isTrack = (name: string): name is Zone => zones.some((z) => z.zone === name);

function readLesson(track: Zone, file: string): Lesson {
  const where = `content/lessons/${track}/${file}`;
  const fail = (message: string): never => {
    throw new Error(`${where}: ${message}`);
  };

  const slug = file.replace(/\.md$/, "");
  if (!/^[a-z0-9-]+$/.test(slug)) fail("file names use lower-case letters, numbers and dashes");

  let data: FrontMatter = {};
  let blocks: Block[] = [];
  try {
    const parsed = splitFrontMatter(fs.readFileSync(path.join(root, track, file), "utf8"));
    data = parsed.data;
    blocks = parseBlocks(parsed.body);
  } catch (error) {
    fail((error as Error).message);
  }

  const text = (key: string): string => {
    const value = data[key];
    return typeof value === "string" ? value : fail(`"${key}" is missing`);
  };
  const count = (key: string): number => {
    const value = Number(text(key));
    return Number.isInteger(value) && value > 0 ? value : fail(`"${key}" must be a whole number`);
  };

  if (text("track") !== track) fail(`"track" must be ${track}, the folder it is in`);
  const topic = text("topic");
  if (!topics.some((t) => t.id === topic)) fail(`topic "${topic}" is not in data/topics.json`);

  const status = text("status");
  if (status !== "draft" && status !== "published") fail(`"status" must be draft or published`);

  const reviewed = typeof data.reviewed === "string" ? data.reviewed : "";
  if (reviewed && !/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(reviewed)) {
    fail(`"reviewed" must be a date like 2026-12-31`);
  }

  const ids = Array.isArray(data.sources) ? data.sources : fail(`"sources" must be a list`);
  const sources = ids.map((id) => sourcesById.get(id) ?? fail(`unknown source "${id}"`));

  if (status === "published") {
    if (!reviewed) fail("a published lesson needs a review date");
    if (!sources.length) fail("a published lesson needs at least one source");
  }

  for (const block of blocks) {
    if (block.type === "activity" && !(block.name in activities)) {
      fail(`unknown activity "${block.name}" (see components/lesson/activities.ts)`);
    }
  }
  if (!blocks.length) fail("the lesson has no text");

  return {
    slug,
    href: `/learn/${track}/${slug}`,
    track,
    title: text("title"),
    ages: text("ages"),
    topic,
    order: count("order"),
    minutes: count("minutes"),
    summary: text("summary"),
    sources,
    reviewed,
    draft: status === "draft",
    blocks,
  };
}

function loadAll(): Lesson[] {
  if (!fs.existsSync(root)) return [];
  const lessons: Lesson[] = [];
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const track = entry.name;
    if (!isTrack(track)) throw new Error(`content/lessons/${track}: not a zone folder`);
    for (const file of fs.readdirSync(path.join(root, track))) {
      if (file.endsWith(".md")) lessons.push(readLesson(track, file));
    }
  }

  const seen = new Set<string>();
  for (const lesson of lessons) {
    const key = `${lesson.track}/${lesson.topic}/${lesson.order}`;
    if (seen.has(key)) {
      throw new Error(`two ${lesson.track} lessons on ${lesson.topic} have order ${lesson.order}`);
    }
    seen.add(key);
  }

  const topicIndex = (id: string) => topics.findIndex((t) => t.id === id);
  return lessons.sort((a, b) => topicIndex(a.topic) - topicIndex(b.topic) || a.order - b.order);
}

/** Every lesson this build may show, in reading order. */
export function allLessons(): Lesson[] {
  return loadAll().filter((lesson) => showDrafts || !lesson.draft);
}

export function lessonsFor(track: Zone): Lesson[] {
  return allLessons().filter((lesson) => lesson.track === track);
}

/** A lesson with the ones before and after it in the same zone. */
export function findLesson(track: string, slug: string) {
  if (!isTrack(track)) return undefined;
  const list = lessonsFor(track);
  const at = list.findIndex((lesson) => lesson.slug === slug);
  if (at < 0) return undefined;
  return { lesson: list[at], previous: list[at - 1], next: list[at + 1] };
}
