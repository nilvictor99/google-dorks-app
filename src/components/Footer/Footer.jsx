import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[var(--border)] py-8">
      <div className="shell flex flex-col gap-5 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-2.5">
          <ShieldCheck size={18} className="mt-0.5 shrink-0 text-[var(--primary)]" aria-hidden="true" />
          <p className="max-w-xl">
            Herramienta educativa. Usa dorks solo sobre sistemas propios o con autorización explícita.
          </p>
        </div>
        <nav aria-label="Enlaces del pie de página" className="flex flex-wrap gap-x-5 gap-y-2">
          <Link className="hover:text-[var(--primary)]" to="/engines">Buscadores</Link>
          <Link className="hover:text-[var(--primary)]" to="/about">Guía legal</Link>
          <a className="hover:text-[var(--primary)]" href="https://www.incibe.es/" target="_blank" rel="noopener noreferrer">INCIBE</a>
          <a className="hover:text-[var(--primary)]" href="https://www.aepd.es/" target="_blank" rel="noopener noreferrer">AEPD</a>
        </nav>
      </div>
    </footer>
  );
}
