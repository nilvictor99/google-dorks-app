import {
  Activity,
  Archive,
  AtSign,
  Braces,
  Bug,
  Code2,
  Crosshair,
  Database,
  ExternalLink,
  Eye,
  FileCode2,
  Globe,
  Network,
  ScanLine,
  ScanSearch,
  Search,
  Server,
  ShieldCheck,
  Target,
  Wifi,
} from 'lucide-react';
import CopyButton from '../CopyButton/CopyButton';
import { categoryLabels } from '../../data/enginesData';

const icons = {
  Activity, Archive, AtSign, Braces, Bug, Code2, Crosshair, Database, Eye, FileCode2,
  Globe, Network, ScanLine, ScanSearch, Search, Server, ShieldCheck, Target, Wifi,
};

export default function EngineCard({ engine }) {
  const Icon = icons[engine.icon] ?? Globe;
  let host = engine.url;
  try {
    host = new URL(engine.url).hostname.replace(/^www\./, '');
  } catch {
    // la URL del dato no es analizable; se muestra tal cual
  }

  return (
    <article className="panel container-query flex flex-col gap-4 p-5 transition-transform duration-200 hover:-translate-y-1">
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[rgba(0,255,65,0.07)] text-[var(--primary)]">
          <Icon size={21} aria-hidden="true" />
        </span>
        <span className="badge badge-info">{categoryLabels[engine.category] ?? engine.category}</span>
      </div>

      <div>
        <h3 className="text-lg font-semibold">
          <a
            href={engine.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[var(--primary)]"
          >
            {engine.name}
            <ExternalLink size={14} className="text-muted" aria-hidden="true" />
            <span className="sr-only">(abre en una pestaña nueva)</span>
          </a>
        </h3>
        <p className="mt-2 text-sm font-medium text-[var(--accent)]">{engine.what}</p>
        <p className="mt-2 text-sm text-muted">{engine.description}</p>
      </div>

      <div className="mt-auto flex items-center justify-between gap-3 border-t border-[var(--border)] pt-3">
        <code className="font-mono text-xs text-muted">{host}</code>
        <div className="flex gap-1">
          <CopyButton text={engine.url} label={`Copiar URL de ${engine.name}`} />
          <a
            className="icon-btn"
            href={engine.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Abrir ${engine.name} en una pestaña nueva`}
            title={`Abrir ${engine.name}`}
          >
            <ExternalLink size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}