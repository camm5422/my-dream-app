import Link from "next/link";
import Callout from "@/components/ui/Callout";
import type { Block, Inline } from "@/lib/markdown";
import type { Zone } from "@/lib/nav";
import { activities } from "./activities";

function renderInline(nodes: Inline[]) {
  return nodes.map((node, i) => {
    switch (node.type) {
      case "text":
        return node.text;
      case "strong":
        return <strong key={i}>{renderInline(node.children)}</strong>;
      case "em":
        return <em key={i}>{renderInline(node.children)}</em>;
      case "link":
        return node.href.startsWith("/") ? (
          <Link key={i} href={node.href}>
            {renderInline(node.children)}
          </Link>
        ) : (
          <a key={i} href={node.href}>
            {renderInline(node.children)}
          </a>
        );
    }
  });
}

function ActivitySlot({ name, track }: { name: string; track: Zone }) {
  const Activity = activities[name];
  if (Activity) return <Activity track={track} />;
  return (
    <div className="activity-slot">
      <strong>Activity coming soon</strong>
      <span>We are still building this one.</span>
    </div>
  );
}

function renderBlock(block: Block, key: number, track: Zone) {
  switch (block.type) {
    case "heading": {
      const Heading = block.level === 2 ? "h2" : "h3";
      return <Heading key={key}>{renderInline(block.children)}</Heading>;
    }
    case "paragraph":
      return <p key={key}>{renderInline(block.children)}</p>;
    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return (
        <List key={key}>
          {block.items.map((item, i) => (
            <li key={i}>{renderInline(item)}</li>
          ))}
        </List>
      );
    }
    case "callout":
      return (
        <Callout key={key} kind={block.kind}>
          {renderInline(block.children)}
        </Callout>
      );
    case "activity":
      return <ActivitySlot key={key} name={block.name} track={track} />;
  }
}

/** The text of a lesson, using the shared design system for boxes and activities. */
export default function LessonBody({ blocks, track }: { blocks: Block[]; track: Zone }) {
  return <>{blocks.map((block, i) => renderBlock(block, i, track))}</>;
}
