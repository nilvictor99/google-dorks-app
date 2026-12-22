import { ExternalLink, Pencil, Trash2 } from 'lucide-react';
import { generateGoogleUrl } from '../../utils/queryGenerator';
import CopyButton from '../CopyButton/CopyButton';

function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Fecha desconocida';
  return new Intl.DateTimeFormat('es-ES', { dateStyle: 'medium', timeStyle: 'short' }).format(date);
}

export default function SearchHistory({ history, onDelete, onEdit }) {
  if (!history.length) {
    return (
      <div className="panel p-10 text-center">
        <p className="font-mono text-sm text-[var(--accent)]">&gt; historial vacío</p>
        <p className="mt-2 text-muted">Crea una query en el constructor y aparecerá aquí al abrirla en Google.</p>
      </div>
    );
  }

  return (
    <ol className="space-y-3">
      {history.map((item) => (
        <li key={item.id} className="panel flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0 flex-1">
            <p className="font-mono text-[0.7rem] uppercase tracking-wider text-muted">{formatDate(item.timestamp)}</p>
            <code className="query-code mt-1 block break-words text-[var(--primary)]">{item.query}</code>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <button type="button" className="btn min-h-[40px] px-3 py-1.5 text-xs" onClick={() => onEdit(item.query)}>
              <Pencil size={15} aria-hidden="true" /> Reeditar
            </button>
            <CopyButton text={item.query} label={`Copiar query del ${formatDate(item.timestamp)}`} />
            <a
              className="icon-btn"
              href={generateGoogleUrl(item.query)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abrir query en Google"
              title="Abrir en Google"
            >
              <ExternalLink size={17} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="icon-btn hover:!border-[var(--danger)] hover:!text-[var(--danger)]"
              onClick={() => onDelete(item.id)}
              aria-label="Eliminar esta query del historial"
              title="Eliminar"
            >
              <Trash2 size={17} aria-hidden="true" />
            </button>
          </div>
        </li>
      ))}
    </ol>
  );
}
