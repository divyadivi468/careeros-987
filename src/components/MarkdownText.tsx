import React from 'react';

function renderInlineFormatting(text: string): React.ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith('**') && token.endsWith('**') && token.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[#F8FAFC]">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith('`') && token.endsWith('`') && token.length > 2) {
      return (
        <code key={idx} className="px-1.5 py-0.5 rounded bg-white/[0.07] font-mono text-xs text-[#22D3EE]">
          {token.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{token}</React.Fragment>;
  });
}

export const MarkdownText: React.FC<{ content: string }> = ({ content }) => {
  const lines = content.split('\n');
  const blocks: React.ReactNode[] = [];
  let listItems: string[] = [];

  const flushList = (keyPrefix: string) => {
    if (listItems.length === 0) return;
    blocks.push(
      <ul key={`${keyPrefix}-list`} className="space-y-1.5 pl-4 list-disc text-[#CBD5E1] text-sm leading-relaxed">
        {listItems.map((item, i) => (
          <li key={i}>{renderInlineFormatting(item)}</li>
        ))}
      </ul>
    );
    listItems = [];
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    if (!line) {
      flushList(`empty-${idx}`);
      return;
    }
    if (line.startsWith('- ') || line.startsWith('* ') || /^\d+\.\s/.test(line)) {
      const cleaned = line.replace(/^([-*]|\d+\.)\s+/, '');
      listItems.push(cleaned);
      return;
    }
    flushList(`line-${idx}`);
    if (line.startsWith('### ')) {
      blocks.push(
        <h4 key={idx} className="text-sm font-semibold text-[#F8FAFC] pt-1">
          {renderInlineFormatting(line.slice(4))}
        </h4>
      );
    } else if (line.startsWith('## ')) {
      blocks.push(
        <h3 key={idx} className="text-base font-semibold text-[#F8FAFC] pt-1">
          {renderInlineFormatting(line.slice(3))}
        </h3>
      );
    } else {
      blocks.push(
        <p key={idx} className="text-sm text-[#CBD5E1] leading-relaxed">
          {renderInlineFormatting(line)}
        </p>
      );
    }
  });

  flushList('final');

  return <div className="space-y-2.5">{blocks}</div>;
};
