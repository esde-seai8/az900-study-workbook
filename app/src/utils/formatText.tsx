import React from 'react';

function renderInline(text: string): React.ReactNode[] {
  const cleaned = text.replace(/\\\$/g, '$');
  const tokens = cleaned.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
  return tokens.map((tok, idx) => {
    if (tok.startsWith('**') && tok.endsWith('**') && tok.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-inherit">
          {tok.slice(2, -2)}
        </strong>
      );
    }
    if (tok.startsWith('*') && tok.endsWith('*') && tok.length > 2) {
      return (
        <em key={idx} className="italic">
          {tok.slice(1, -1)}
        </em>
      );
    }
    if (tok.startsWith('`') && tok.endsWith('`') && tok.length > 2) {
      return (
        <code
          key={idx}
          className="rounded bg-slate-200/80 px-1.5 py-0.5 font-mono text-[0.88em] text-slate-900"
        >
          {tok.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{tok}</React.Fragment>;
  });
}

export function FormattedMarkdown({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  const blocks: React.ReactNode[] = [];
  let listItems: { ordered: boolean; items: string[] } | null = null;
  let paraLines: string[] = [];

  const flushPara = (keyPrefix: number) => {
    if (paraLines.length === 0) return;
    blocks.push(
      <p key={`p-${keyPrefix}`} className="leading-relaxed">
        {renderInline(paraLines.join(' '))}
      </p>
    );
    paraLines = [];
  };

  const flushList = (keyPrefix: number) => {
    if (!listItems) return;
    if (listItems.ordered) {
      blocks.push(
        <ol key={`ol-${keyPrefix}`} className="list-decimal space-y-1.5 pl-5 leading-relaxed">
          {listItems.items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ol>
      );
    } else {
      blocks.push(
        <ul key={`ul-${keyPrefix}`} className="list-disc space-y-1.5 pl-5 leading-relaxed">
          {listItems.items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ul>
      );
    }
    listItems = null;
  };

  lines.forEach((rawLine, index) => {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      flushPara(index);
      flushList(index);
      return;
    }

    const bulletMatch = rawLine.match(/^\s*[-*]\s+(.+)$/);
    const orderedMatch = rawLine.match(/^\s*\d+\.\s+(.+)$/);

    if (bulletMatch) {
      flushPara(index);
      if (!listItems || listItems.ordered) {
        flushList(index);
        listItems = { ordered: false, items: [] };
      }
      listItems.items.push(bulletMatch[1]);
    } else if (orderedMatch) {
      flushPara(index);
      if (!listItems || !listItems.ordered) {
        flushList(index);
        listItems = { ordered: true, items: [] };
      }
      listItems.items.push(orderedMatch[1]);
    } else {
      flushList(index);
      paraLines.push(trimmed);
    }
  });

  flushPara(lines.length);
  flushList(lines.length + 1);

  return <div className={`space-y-2 ${className}`}>{blocks}</div>;
}
