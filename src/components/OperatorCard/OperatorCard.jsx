import {
  Asterisk,
  Calendar,
  CalendarClock,
  FileCode2,
  FileText,
  GitBranch,
  Globe,
  Heading,
  Heading1,
  History,
  Link,
  Link2,
  MinusCircle,
  Quote,
  FileSearch,
  Type,
} from 'lucide-react';
import CopyButton from '../CopyButton/CopyButton';

const icons = {
  Asterisk, Calendar, CalendarClock, FileCode2, FileSearch, FileText, GitBranch, Globe,
  Heading, Heading1, History, Link, Link2, MinusCircle, Quote, Type,
};

const statuses = {
  soportado: { label: 'Soportado', className: 'badge-ok' },
  parcial: { label: 'Parcial', className: 'badge-warn' },
  obsoleto: { label: 'Obsoleto', className: 'badge-danger' },
};

const categories = { basic: 'Básico', advanced: 'Avanzado', legacy: 'Histórico' };

export default function OperatorCard({ operator }) {
  const Icon = icons[operator.icon] ?? FileCode2;
  const status = statuses[operator.status] ?? statuses.soportado;

  return (
    <article className="panel container-query flex flex-col gap-4 p-5 transition-transform duration-200 hover:-translate-y-1">
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[rgba(0,255,65,0.07)] text-[var(--primary)]">
          <Icon size={21} aria-hidden="true" />
        </span>
        <div className="flex flex-wrap justify-end gap-1.5">
          <span className={`badge ${status.className}`}>{status.label}</span>
          <span className="badge">{categories[operator.category] ?? operator.category}</span>
        </div>
      </div>

      <div>
        <h3 className="flex flex-wrap items-baseline gap-2 text-lg font-semibold">
          {operator.name}
          <code className="font-mono text-sm text-[var(--accent)]">{operator.operator}</code>
        </h3>
        <p className="mt-2 text-sm text-muted">{operator.description}</p>
      </div>

      <dl className="space-y-2 text-sm">
        <div>
          <dt className="font-mono text-[0.68rem] uppercase tracking-wider text-muted">Sintaxis</dt>
          <dd className="font-mono text-[var(--primary)]">{operator.syntax}</dd>
        </div>
        <div>
          <dt className="font-mono text-[0.68rem] uppercase tracking-wider text-muted">Ejemplo</dt>
          <dd className="font-mono">{operator.example}</dd>
        </div>
        <div>
          <dt className="font-mono text-[0.68rem] uppercase tracking-wider text-muted">Caso de uso</dt>
          <dd className="text-muted">{operator.useCase}</dd>
        </div>
      </dl>

      <div className="mt-auto flex items-end justify-between gap-3 border-t border-[var(--border)] pt-3">
        <p className="text-xs text-muted">{operator.tip}</p>
        <CopyButton text={operator.example} label={`Copiar ejemplo de ${operator.name}`} />
      </div>
    </article>
  );
}
