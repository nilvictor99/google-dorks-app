import { ExternalLink } from 'lucide-react';
import CopyButton from '../CopyButton/CopyButton';
import { riskLabels } from '../../data/examplesData';
import { generateGoogleUrl } from '../../utils/queryGenerator';

export default function ExampleGallery({ items }) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {items.map((item) => {
        const risk = riskLabels[item.risk] ?? riskLabels.low;
        return (
          <article key={item.id} className="panel flex flex-col gap-4 p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="eyebrow">{item.category}</p>
                <h2 className="mt-1 text-xl font-semibold">{item.title}</h2>
              </div>
              <span className={`badge ${risk.className}`}>Riesgo {risk.label}</span>
            </div>
            <p className="text-sm text-muted">{item.description}</p>

            <div className="space-y-3">
              {item.queries.map((entry) => (
                <div key={entry.query} className="rounded-[10px] border border-[var(--border)] bg-[rgba(9,13,18,0.55)] p-3">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold">{entry.label}</p>
                    <div className="flex shrink-0 gap-1">
                      <CopyButton text={entry.query} label={`Copiar: ${entry.label}`} />
                      <a
                        className="icon-btn"
                        href={generateGoogleUrl(entry.query)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Probar en Google: ${entry.label}`}
                        title="Probar en Google"
                      >
                        <ExternalLink size={17} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                  <code className="query-code mt-2 block break-words text-[var(--primary)]">{entry.query}</code>
                  <p className="mt-1 text-xs text-muted">{entry.explanation}</p>
                </div>
              ))}
            </div>
          </article>
        );
      })}
    </div>
  );
}
