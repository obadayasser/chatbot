import React from "react";

/**
 * Minimal, dependency-free Markdown renderer for model replies.
 * Supports headings, bullet / numbered lists, paragraphs, **bold**,
 * *italic* and `code`. Builds React elements only (no innerHTML).
 */

function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*\s][^*]*\*)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let i = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const token = match[0];
    const key = `${keyPrefix}-${i++}`;
    if (token.startsWith("**")) {
      nodes.push(
        <strong key={key} className="marker font-semibold text-ink">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith("`")) {
      nodes.push(
        <code
          key={key}
          className="font-mono text-[0.85em] px-1.5 py-0.5 rounded bg-pen-wash text-pen"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else {
      nodes.push(
        <em key={key} className="italic text-ink-soft">
          {token.slice(1, -1)}
        </em>
      );
    }
    last = match.index + token.length;
  }

  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

type Block =
  | { kind: "h"; level: number; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "ol"; items: string[] }
  | { kind: "p"; text: string };

function parseBlocks(source: string): Block[] {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const blocks: Block[] = [];
  let paragraph: string[] = [];

  const flushParagraph = () => {
    if (paragraph.length) {
      blocks.push({ kind: "p", text: paragraph.join(" ") });
      paragraph = [];
    }
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) {
      flushParagraph();
      continue;
    }

    const heading = /^(#{1,4})\s+(.*)$/.exec(line);
    const bullet = /^[-*•]\s+(.*)$/.exec(line);
    const numbered = /^\d+[.)]\s+(.*)$/.exec(line);

    if (heading) {
      flushParagraph();
      blocks.push({ kind: "h", level: heading[1].length, text: heading[2] });
    } else if (bullet || numbered) {
      flushParagraph();
      const kind = bullet ? "ul" : "ol";
      const item = (bullet ?? numbered)![1];
      const prev = blocks[blocks.length - 1];
      if (prev && prev.kind === kind) prev.items.push(item);
      else blocks.push({ kind, items: [item] });
    } else {
      paragraph.push(line);
    }
  }
  flushParagraph();
  return blocks;
}

export default function Markdown({ content }: { content: string }) {
  const blocks = parseBlocks(content);

  return (
    <div className="space-y-3 text-[0.95rem] leading-[1.85] text-ink">
      {blocks.map((block, bi) => {
        const key = `b${bi}`;
        switch (block.kind) {
          case "h":
            return (
              <h4
                key={key}
                className={`font-display font-semibold text-pen pt-1 ${
                  block.level <= 2 ? "text-lg" : "text-base"
                }`}
              >
                {renderInline(block.text, key)}
              </h4>
            );
          case "ul":
            return (
              <ul key={key} className="space-y-1.5">
                {block.items.map((item, ii) => (
                  <li key={`${key}-${ii}`} className="flex gap-2.5">
                    <span
                      aria-hidden
                      className="mt-[0.72em] h-1.5 w-1.5 shrink-0 rotate-45 bg-margin"
                    />
                    <span>{renderInline(item, `${key}-${ii}`)}</span>
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={key} className="space-y-1.5">
                {block.items.map((item, ii) => (
                  <li key={`${key}-${ii}`} className="flex gap-2.5">
                    <span className="font-mono text-xs font-semibold text-pen mt-[0.35em] min-w-5 shrink-0">
                      {String(ii + 1).padStart(2, "0")}
                    </span>
                    <span>{renderInline(item, `${key}-${ii}`)}</span>
                  </li>
                ))}
              </ol>
            );
          default:
            return <p key={key}>{renderInline(block.text, key)}</p>;
        }
      })}
    </div>
  );
}
