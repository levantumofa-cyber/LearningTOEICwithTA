import React from 'react';
import { FileSpreadsheet, Mail, MessageSquare, Newspaper, Table2 } from 'lucide-react';
import type { GraphicTable, ReadingDocument } from '../types/toeic';

export const GraphicCard: React.FC<{ graphic: GraphicTable }> = ({ graphic }) => (
  <section className="graphic-card" aria-label={graphic.title}>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
      <div>
        <h3 style={{ fontSize: '0.96rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <Table2 size={16} />
          {graphic.title}
        </h3>
        {graphic.subtitle && (
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBlockStart: '0.15rem' }}>
            {graphic.subtitle}
          </p>
        )}
      </div>
      <span className="badge badge-brand">Bảng đối chiếu</span>
    </div>

    {graphic.headers && graphic.rows && (
      <div className="history-table-wrap">
        <table className="graphic-table">
          <thead>
            <tr>
              {graphic.headers.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {graphic.rows.map((row, rowIdx) => (
              <tr key={rowIdx}>
                {row.map((cell, cellIdx) => (
                  <td key={cellIdx}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}

    {graphic.notes && graphic.notes.length > 0 && (
      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontStyle: 'italic' }}>
        {graphic.notes.map((n) => (
          <p key={n}>{n}</p>
        ))}
      </div>
    )}
  </section>
);

function getDocIcon(docType: ReadingDocument['docType']) {
  switch (docType) {
    case 'Email':
      return <Mail size={16} />;
    case 'Text Chain':
      return <MessageSquare size={16} />;
    case 'Invoice':
    case 'Schedule':
      return <FileSpreadsheet size={16} />;
    default:
      return <Newspaper size={16} />;
  }
}

export const ReadingDocumentCard: React.FC<{ doc: ReadingDocument }> = ({ doc }) => (
  <article className="doc-card" aria-label={doc.title}>
    <div className="doc-header">
      <h3 style={{ fontSize: '0.98rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
        {getDocIcon(doc.docType)}
        {doc.title}
      </h3>
      <span className="badge badge-neutral">{doc.docType}</span>
    </div>

    {doc.meta && doc.meta.length > 0 && (
      <div className="doc-meta">
        {doc.meta.map((line) => (
          <div key={line}>{line}</div>
        ))}
      </div>
    )}

    <div className="doc-body">
      {doc.paragraphs.map((para, idx) =>
        doc.docType === 'Text Chain' ? (
          <div key={idx} className="chat-bubble">
            {para}
          </div>
        ) : (
          <p key={idx}>{para}</p>
        )
      )}
    </div>
  </article>
);
