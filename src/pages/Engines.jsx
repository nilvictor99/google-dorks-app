import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import EngineCard from '../components/EngineCard/EngineCard';
import { engineCategories, enginesData } from '../data/enginesData';

export default function Engines() {
  const [category, setCategory] = useState('all');
  const visible = category === 'all' ? enginesData : enginesData.filter((item) => item.category === category);

  return (
    <div className="space-y-8">
      <header>
        <p className="eyebrow">OSINT · Reconocimiento · Threat intel</p>
        <h1 className="section-title mt-1">Buscadores para pentesters</h1>
        <p className="page-intro mt-3">
          {enginesData.length} motores de búsqueda categorizados según lo que revelan: servidores expuestos, código,
          emails, certificados, fugas e inteligencia de amenazas. Cada uno abre en una pestaña nueva; muchos ofrecen
          un nivel gratuito que requiere registro.
        </p>
      </header>

      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filtrar buscadores por categoría">
        {engineCategories.map((option) => (
          <button
            key={option.id}
            type="button"
            className={`btn min-h-[40px] px-3 py-1.5 text-sm ${category === option.id ? 'border-[var(--primary)] text-[var(--primary)]' : ''}`}
            onClick={() => setCategory(option.id)}
            aria-pressed={category === option.id}
          >
            {option.label}
          </button>
        ))}
        <span className="ml-auto font-mono text-xs text-muted" role="status">
          {visible.length} resultados
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((engine) => (
          <EngineCard key={engine.id} engine={engine} />
        ))}
      </div>

      <section className="panel flex flex-col gap-4 border-[rgba(255,179,64,0.28)] bg-[rgba(255,179,64,0.04)] p-5 sm:flex-row sm:items-start sm:gap-5 sm:p-6">
        <ShieldAlert size={26} className="shrink-0 text-[var(--warning)]" aria-hidden="true" />
        <div>
          <h2 className="text-lg font-semibold">Antes de usarlos</h2>
          <p className="mt-1 max-w-3xl text-sm text-muted">
            Estos motores indexan información pública, pero rastrear activos ajenos sin permiso puede constituir un
            delito. Úsalos solo sobre sistemas propios o con autorización por escrito; consulta la{' '}
            <Link className="text-[var(--accent)] underline underline-offset-4" to="/about">guía legal</Link>.
          </p>
        </div>
      </section>

      <p className="font-mono text-xs text-muted">Contenido: Hacker IA · @hacker.ia2026</p>
    </div>
  );
}