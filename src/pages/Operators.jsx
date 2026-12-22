import { useState } from 'react';
import OperatorCard from '../components/OperatorCard/OperatorCard';
import { operatorCategories, operatorsData } from '../data/operatorsData';

export default function Operators() {
  const [category, setCategory] = useState('all');
  const visible = category === 'all' ? operatorsData : operatorsData.filter((item) => item.category === category);

  return (
    <div className="space-y-8">
      <header>
        <p className="eyebrow">Referencia</p>
        <h1 className="section-title mt-1">Catálogo de operadores</h1>
        <p className="page-intro mt-3">
          {operatorsData.length} operadores con sintaxis, ejemplo y caso de uso. El estado indica si Google los aplica hoy,
          si son parciales o si quedan solo como referencia histórica.
        </p>
      </header>

      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filtrar operadores por categoría">
        {operatorCategories.map((option) => (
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
        {visible.map((operator) => <OperatorCard key={operator.id} operator={operator} />)}
      </div>
    </div>
  );
}
