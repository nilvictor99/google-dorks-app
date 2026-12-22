import { useState } from 'react';
import { CheckCircle2, Circle, XCircle } from 'lucide-react';
import { useLocalStorage } from '../../hooks/useLocalStorage';

const steps = [
  {
    title: 'ANCHO',
    text: 'Empieza con términos amplios y poco ambiguos. Define el objetivo antes de añadir operadores.',
  },
  {
    title: 'FILTRO',
    text: 'Acota con site:, filetype: o intitle: hasta que los resultados sean relevantes.',
  },
  {
    title: 'CONTEXTO',
    text: 'Añade frases exactas, fechas y exclusiones para eliminar ruido.',
  },
  {
    title: 'VERIFICACIÓN',
    text: 'Contrasta el hallazgo con fuentes oficiales antes de reportarlo. Nunca actúes sobre datos de terceros.',
  },
];

const questions = [
  {
    id: 'q1',
    prompt: '¿Qué operador limita la búsqueda a un dominio concreto?',
    options: ['site:', 'intitle:', 'filetype:'],
    answer: 'site:',
  },
  {
    id: 'q2',
    prompt: '¿Cómo se excluye un término de los resultados?',
    options: ['+término', '-término', 'NOT término'],
    answer: '-término',
  },
  {
    id: 'q3',
    prompt: 'En una auditoría, ¿qué sugiere intitle:"index of"?',
    options: ['Un listado de directorios abierto', 'Un PDF confidencial', 'Un rango de fechas'],
    answer: 'Un listado de directorios abierto',
  },
];

export default function Tutorial() {
  const [completed, setCompleted] = useLocalStorage('dorks-lab-quiz', []);
  const [selected, setSelected] = useState({});

  const answer = (question, option) => {
    setSelected((prev) => ({ ...prev, [question.id]: option }));
    if (option === question.answer && !completed.includes(question.id)) {
      setCompleted((prev) => [...prev, question.id]);
    }
  };

  return (
    <section className="space-y-6" aria-labelledby="tutorial-titulo">
      <div>
        <p className="eyebrow">Método de trabajo</p>
        <h2 id="tutorial-titulo" className="section-title mt-1">De la pregunta al hallazgo</h2>
      </div>

      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <li key={step.title} className="panel p-4">
            <span className="font-mono text-xs text-[var(--accent)]">0{index + 1}</span>
            <h3 className="mt-1 font-semibold tracking-tight">{step.title}</h3>
            <p className="mt-1 text-sm text-muted">{step.text}</p>
          </li>
        ))}
      </ol>

      <div className="panel p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-semibold">Comprueba lo aprendido</h3>
          <p className="font-mono text-sm text-[var(--primary)]">
            {completed.length}/{questions.length} aciertos
          </p>
        </div>
        <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/10" role="progressbar" aria-valuenow={completed.length} aria-valuemin={0} aria-valuemax={questions.length} aria-label="Progreso del cuestionario">
          <div className="h-full bg-[var(--primary)] transition-[width]" style={{ width: `${(completed.length / questions.length) * 100}%` }} />
        </div>

        <div className="mt-5 space-y-5">
          {questions.map((question) => {
            const choice = selected[question.id];
            const solved = completed.includes(question.id);
            return (
              <div key={question.id}>
                <p className="text-sm font-semibold">{question.prompt}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {question.options.map((option) => {
                    const isCorrect = option === question.answer;
                    return (
                      <button
                        key={option}
                        type="button"
                        className={`btn min-h-[40px] px-3 py-1.5 font-mono text-xs ${
                          solved && isCorrect ? 'border-[var(--primary)] text-[var(--primary)]' : ''
                        } ${choice === option && !isCorrect ? 'btn-danger' : ''}`}
                        onClick={() => answer(question, option)}
                        aria-pressed={choice === option}
                      >
                        {solved && isCorrect ? <CheckCircle2 size={15} aria-hidden="true" /> : null}
                        {choice === option && !isCorrect ? <XCircle size={15} aria-hidden="true" /> : null}
                        {option}
                        {choice !== option && !solved ? <Circle size={13} className="opacity-30" aria-hidden="true" /> : null}
                      </button>
                    );
                  })}
                </div>
                {choice && !solved && (
                  <p className="mt-1 text-xs text-[var(--warning)]" role="status">
                    {choice === question.answer ? 'Correcto.' : 'No exactamente. Prueba otra opción.'}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
