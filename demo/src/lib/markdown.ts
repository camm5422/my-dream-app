/*
 * Reader for lesson files: front matter plus a small, strict subset of Markdown.
 * Anything outside the subset throws, so a mistake stops the build instead of reaching the page.
 * No imports, so it stays easy to test on its own.
 */

export type Inline =
  | { type: "text"; text: string }
  | { type: "strong"; children: Inline[] }
  | { type: "em"; children: Inline[] }
  | { type: "link"; href: string; children: Inline[] };

export type CalloutKind = "info" | "warn" | "danger";

export type Block =
  | { type: "heading"; level: 2 | 3; children: Inline[] }
  | { type: "paragraph"; children: Inline[] }
  | { type: "list"; ordered: boolean; items: Inline[][] }
  | { type: "callout"; kind: CalloutKind; children: Inline[] }
  | { type: "activity"; name: string };

export type FrontMatter = Record<string, string | string[]>;

const calloutKinds: Record<string, CalloutKind> = {
  TIP: "info",
  CAREFUL: "warn",
  SAFETY: "danger",
};

const unquote = (value: string) => value.replace(/^(["'])(.*)\1$/, "$2");

export function splitFrontMatter(source: string): { data: FrontMatter; body: string } {
  const text = source.replace(/^﻿/, "").replace(/\r\n?/g, "\n");
  const match = text.match(/^---\n([\s\S]*?)\n---(?:\n|$)([\s\S]*)$/);
  if (!match) throw new Error("must start with settings between two --- lines");

  const data: FrontMatter = {};
  let listKey = "";
  for (const line of match[1].split("\n")) {
    if (!line.trim()) continue;
    const item = line.match(/^\s+-\s+(.+)$/);
    if (item && listKey) {
      (data[listKey] as string[]).push(unquote(item[1].trim()));
      continue;
    }
    const pair = line.match(/^(\w+):(.*)$/);
    if (!pair) throw new Error(`cannot read the settings line "${line}"`);
    const [, key, rest] = pair;
    if (key in data) throw new Error(`"${key}" is set twice`);
    const value = rest.trim();
    // An empty value may be followed by "- item" lines
    listKey = value ? "" : key;
    data[key] = value ? unquote(value) : [];
  }
  return { data, body: match[2] };
}

// Bold, then [text](link), then _emphasis_ (the form Prettier writes)
const inlinePattern =
  /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)|(?<![\p{L}\p{N}])_(?!\s)(.+?)(?<!\s)_(?![\p{L}\p{N}])/u;

export function parseInline(text: string): Inline[] {
  const match = text.match(inlinePattern);
  if (!match) {
    if (text.includes("**")) throw new Error(`unmatched ** in "${text}"`);
    return text ? [{ type: "text", text }] : [];
  }
  const [whole, strong, label, href, em] = match;
  let node: Inline;
  if (strong !== undefined) {
    node = { type: "strong", children: parseInline(strong) };
  } else if (label !== undefined) {
    if (!/^(https:\/\/|\/(?!\/))/.test(href)) {
      throw new Error(`link "${href}" must start with https:// or /`);
    }
    node = { type: "link", href, children: parseInline(label) };
  } else {
    node = { type: "em", children: parseInline(em) };
  }
  const before = parseInline(text.slice(0, match.index));
  const after = parseInline(text.slice(match.index! + whole.length));
  return [...before, node, ...after];
}

const bullet = /^- (.*)$/;
const numbered = /^\d+\. (.*)$/;
const startsBlock = /^(#|>|- |\d+\. |\[\[)/;

export function parseBlocks(body: string): Block[] {
  const lines = body.replace(/\r\n?/g, "\n").split("\n");
  const blocks: Block[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
      continue;
    }
    if (/^\s/.test(line)) {
      throw new Error(`indented lines and nested lists are not supported: "${line.trim()}"`);
    }
    if (/^(```|~~~|\||!\[|<|# |####)/.test(line)) {
      throw new Error(`this is not supported in lessons: "${line}"`);
    }

    const heading = line.match(/^(##|###) (.+)$/);
    if (heading) {
      const level = heading[1].length as 2 | 3;
      blocks.push({ type: "heading", level, children: parseInline(heading[2].trim()) });
      i++;
    } else if (line.startsWith("[[")) {
      const activity = line.trim().match(/^\[\[activity:\s*([a-z0-9-]+)\]\]$/);
      if (!activity) throw new Error(`write an activity as [[activity: name]], not "${line}"`);
      blocks.push({ type: "activity", name: activity[1] });
      i++;
    } else if (line.startsWith(">")) {
      const marker = line.match(/^> \[!(\w+)\]\s*$/);
      const kind = marker && calloutKinds[marker[1]];
      if (!kind) {
        throw new Error(`a box must start with > [!TIP], > [!CAREFUL] or > [!SAFETY]: "${line}"`);
      }
      const text: string[] = [];
      for (i++; i < lines.length && lines[i].startsWith(">"); i++) {
        text.push(lines[i].replace(/^>\s?/, "").trim());
      }
      const joined = text.filter(Boolean).join(" ");
      if (!joined) throw new Error(`the ${marker![1]} box has no text`);
      blocks.push({ type: "callout", kind, children: parseInline(joined) });
    } else if (bullet.test(line) || numbered.test(line)) {
      const ordered = numbered.test(line);
      const pattern = ordered ? numbered : bullet;
      const items: Inline[][] = [];
      for (; i < lines.length && pattern.test(lines[i]); i++) {
        items.push(parseInline(lines[i].match(pattern)![1].trim()));
      }
      blocks.push({ type: "list", ordered, items });
    } else {
      const text: string[] = [];
      for (; i < lines.length && lines[i].trim() && !startsBlock.test(lines[i]); i++) {
        text.push(lines[i].trim());
      }
      // A line such as "#word" matches no block above and must not loop forever
      if (!text.length) throw new Error(`cannot read the line "${line}"`);
      blocks.push({ type: "paragraph", children: parseInline(text.join(" ")) });
    }
  }
  return blocks;
}
