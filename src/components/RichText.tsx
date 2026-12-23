import React from 'react';

function renderInline(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const regex = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null = regex.exec(text);
  let key = 0;

  while (match !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(<strong key={key++}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith('*') && token.endsWith('*')) {
      parts.push(<em key={key++}>{token.slice(1, -1)}</em>);
    }
    lastIndex = regex.lastIndex;
    match = regex.exec(text);
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

/** Một dòng chữ có **đậm** hoặc *nghiêng*, dùng trong ô bảng. */
export const RichInline: React.FC<{ text: string }> = ({ text }) => <>{renderInline(text)}</>;

export const RichText: React.FC<{ content: string }> = ({ content }) => {
  const lines = content.split('\n');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
      {lines.map((rawLine, idx) => {
        const line = rawLine.trim();
        if (!line) return null;
        if (line === '---') {
          return <hr key={idx} style={{ border: 'none', borderBlockStart: '1px solid var(--border)', margin: '0.25rem 0' }} />;
        }
        if (line.startsWith('### ')) {
          return (
            <h4 key={idx} style={{ fontSize: '0.96rem', fontWeight: 800, color: 'var(--brand)', marginBlockStart: idx > 0 ? '0.2rem' : 0 }}>
              {renderInline(line.slice(4))}
            </h4>
          );
        }
        if (line.startsWith('- ') || line.startsWith('• ')) {
          return (
            <div key={idx} style={{ paddingInlineStart: '0.75rem', display: 'flex', gap: '0.4rem' }}>
              <span aria-hidden="true">•</span>
              <span>{renderInline(line.slice(2))}</span>
            </div>
          );
        }
        return <p key={idx}>{renderInline(line)}</p>;
      })}
    </div>
  );
};
