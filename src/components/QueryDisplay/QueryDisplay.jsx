import { ExternalLink } from 'lucide-react';
import CopyButton from '../CopyButton/CopyButton';
import { generateGoogleUrl, tokenizeQuery } from '../../utils/queryGenerator';

export default function QueryDisplay({ query, placeholder = 'Los resultados aparecerán aquí', label = 'query' }) {
  const tokens = tokenizeQuery(query);

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <code className="query-code min-w-0 flex-1" aria-label={`${label} generada`}>
        {tokens.length ? (
          tokens.map((token, index) => (
            <span key={`${token.text}-${index}`} className={`tok-${token.type}`}>
              {token.text}
              {index < tokens.length - 1 ? ' ' : ''}
            </span>
          ))
        ) : (
          <span className="text-muted">{placeholder}</span>
        )}
      </code>
      {query && (
        <div className="flex shrink-0 gap-2">
          <CopyButton text={query} label={`Copiar ${label}`} />
          <a
            className="icon-btn"
            href={generateGoogleUrl(query)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Abrir ${label} en Google`}
            title="Abrir en Google"
          >
            <ExternalLink size={17} aria-hidden="true" />
          </a>
        </div>
      )}
    </div>
  );
}
