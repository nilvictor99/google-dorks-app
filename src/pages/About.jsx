import { AlertTriangle, BookOpen, Scale, ShieldCheck } from 'lucide-react';

const sections = [
  {
    id: 'legalidad',
    icon: Scale,
    title: 'Legalidad',
    text: 'Buscar información indexada no es ilegal por sí mismo. El problema aparece cuando se accede sin autorización a sistemas, se eluden controles o se tratan datos personales sin base legal. En España, el Código Penal tipifica conductas como la intromisión en la intimidad y el acceso no autorizado a sistemas; el RGPD añade obligaciones sobre los datos personales.',
  },
  {
    id: 'practicas',
    icon: ShieldCheck,
    title: 'Buenas prácticas',
    text: 'Delimita el alcance y obtén autorización por escrito. Usa dominios propios o programas de divulgación responsable. No descargues contenido sensible, no lo compartas y guarda solo las pruebas necesarias para el informe.',
  },
  {
    id: 'hallazgos',
    icon: BookOpen,
    title: 'Si encuentras datos expuestos',
    text: 'No los difundas. Documenta la URL, la fecha y el impacto sin copiar el contenido. Avisa al responsable del dominio por un canal oficial y, si afecta a datos personales, valora la notificación a la AEPD. Deja un plazo razonable antes de hablar públicamente del hallazgo.',
  },
];

export default function About() {
  return (
    <div className="space-y-10">
      <header>
        <p className="eyebrow">Antes de empezar</p>
        <h1 className="section-title mt-1">Guía legal y ética</h1>
        <p className="page-intro mt-3">
          Esta aplicación genera consultas de búsqueda. No accede a los resultados ni evalúa sistemas vulnerables.
          La responsabilidad de cada búsqueda recae en quien la ejecuta.
        </p>
      </header>

      <section className="panel flex gap-4 border-[rgba(255,179,64,0.3)] bg-[rgba(255,179,64,0.05)] p-5">
        <AlertTriangle size={24} className="shrink-0 text-[var(--warning)]" aria-hidden="true" />
        <p className="text-sm">
          Contenido divulgativo, no asesoramiento jurídico. Para un caso concreto, consulta con un profesional o con el delegado de protección de datos de tu organización.
        </p>
      </section>

      <div className="grid gap-4 lg:grid-cols-3">
        {sections.map((section) => (
          <section key={section.id} className="panel p-5">
            <section.icon size={22} className="text-[var(--accent)]" aria-hidden="true" />
            <h2 className="mt-3 text-lg font-semibold">{section.title}</h2>
            <p className="mt-2 text-sm text-muted">{section.text}</p>
          </section>
        ))}
      </div>

      <section className="panel p-5 sm:p-6" aria-labelledby="recursos-titulo">
        <h2 id="recursos-titulo" className="text-xl font-semibold">Recursos oficiales</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          <li>
            <a className="text-[var(--accent)] underline underline-offset-4" href="https://www.incibe.es/" target="_blank" rel="noopener noreferrer">INCIBE — Instituto Nacional de Ciberseguridad</a>
            <p className="mt-1 text-sm text-muted">Guías y canal de ayuda para incidentes.</p>
          </li>
          <li>
            <a className="text-[var(--accent)] underline underline-offset-4" href="https://www.aepd.es/" target="_blank" rel="noopener noreferrer">AEPD — Agencia Española de Protección de Datos</a>
            <p className="mt-1 text-sm text-muted">Protección de datos y derechos de las personas.</p>
          </li>
          <li>
            <a className="text-[var(--accent)] underline underline-offset-4" href="https://policies.google.com/" target="_blank" rel="noopener noreferrer">Políticas de Google</a>
            <p className="mt-1 text-sm text-muted">Condiciones de uso del buscador.</p>
          </li>
          <li>
            <a className="text-[var(--accent)] underline underline-offset-4" href="https://www.boe.es/buscar/doc.php?id=BOE-A-2015-10532" target="_blank" rel="noopener noreferrer">Código Penal (BOE)</a>
            <p className="mt-1 text-sm text-muted">Texto consolidado en la sede electrónica oficial.</p>
          </li>
        </ul>
      </section>
    </div>
  );
}
