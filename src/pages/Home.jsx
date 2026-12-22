import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Code2,
  History,
  Radar,
  Search,
  Shield,
  Target,
} from 'lucide-react';
import QueryDisplay from '../components/QueryDisplay/QueryDisplay';

const features = [
  { icon: Search, title: 'Constructor de queries', text: 'Combina operadores y valida la sintaxis en tiempo real.', to: '/builder' },
  { icon: BookOpen, title: 'Catálogo de operadores', text: 'Sintaxis, ejemplos y caso de uso de cada operador.', to: '/operators' },
  { icon: Code2, title: 'Ejemplos prácticos', text: 'Seis casos de uso explicados y listos para copiar.', to: '/examples' },
  { icon: Radar, title: 'Buscadores pentest', text: '20 motores OSINT y threat intel con acceso directo.', to: '/engines' },
  { icon: Target, title: 'Canary Tokens', text: 'Tripwires digitales: archivos que avisan al abrirse.', to: '/canary' },
  { icon: History, title: 'Historial local', text: 'Tus búsquedas se guardan solo en este navegador.', to: '/history' },
  { icon: Shield, title: 'Modo defensivo', text: 'Comprueba qué expone tu propia organización.', to: '/defensive' },
  { icon: AlertTriangle, title: 'Guía legal y ética', text: 'Límites, buenas prácticas y cómo reportar hallazgos.', to: '/about' },
];

const sample = 'site:ejemplo.com filetype:pdf "uso interno" -plantillas';

export default function Home() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="space-y-20">
      <section className="grid items-center gap-10 py-8 lg:grid-cols-[1.05fr_0.95fr] lg:py-14">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        >
          <p className="eyebrow flex items-center gap-2">
            <span className="live-dot inline-block h-2 w-2 rounded-full bg-[var(--primary)]" />
            OSINT · Google Hacking · educativo
          </p>
          <h1 className="mt-4 text-[clamp(2.6rem,7vw,4.9rem)] font-bold leading-[0.98] tracking-[-0.045em]">
            Google Dorks
            <span className="mt-2 block text-gradient">para OSINT</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted">
            Construye búsquedas avanzadas, aprende qué hace cada operador y revisa tu propia exposición pública.
            Todo en el navegador, sin cuentas ni servidores.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="btn btn-primary" to="/builder">
              <Search size={18} aria-hidden="true" /> Crear query
            </Link>
            <Link className="btn" to="/operators">
              <BookOpen size={18} aria-hidden="true" /> Ver operadores
            </Link>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-wider text-muted">
            <li>Sin backend</li>
            <li>Historial local</li>
            <li>Uso responsable</li>
          </ul>
        </motion.div>

        <div className="panel panel-accent p-5 sm:p-6">
          <div className="mb-5 flex items-center gap-2 border-b border-[var(--border)] pb-4">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--danger)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--warning)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--primary)]" />
            <span className="ml-2 font-mono text-xs text-muted">query.example</span>
          </div>
          <p className="eyebrow">Ejemplo de búsqueda</p>
          <div className="mt-3 rounded-[10px] border border-[var(--border)] bg-black/30 p-4">
            <QueryDisplay query={sample} label="query de ejemplo" />
          </div>
          <p className="mt-4 text-sm text-muted">
            Una query combina un dominio, un formato, una frase exacta y una exclusión. El constructor hace este trabajo por ti.
          </p>
        </div>
      </section>

      <section aria-labelledby="funcionalidades-titulo">
        <p className="eyebrow">Herramientas</p>
        <h2 id="funcionalidades-titulo" className="section-title mt-1">Todo lo que necesitas para empezar</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={feature.to}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: reduceMotion ? 0 : index * 0.05 }}
            >
              <Link to={feature.to} className="panel group flex h-full flex-col gap-3 p-5 transition-transform duration-200 hover:-translate-y-1">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[rgba(0,255,65,0.07)] text-[var(--primary)]">
                  <feature.icon size={21} aria-hidden="true" />
                </span>
                <h3 className="text-lg font-semibold">{feature.title}</h3>
                <p className="flex-1 text-sm text-muted">{feature.text}</p>
                <span className="inline-flex items-center gap-1.5 text-sm text-[var(--accent)]">
                  Abrir <ArrowRight size={15} aria-hidden="true" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="panel flex flex-col gap-4 border-[rgba(255,179,64,0.28)] bg-[rgba(255,179,64,0.04)] p-5 sm:flex-row sm:items-start sm:gap-5 sm:p-6">
        <AlertTriangle size={26} className="shrink-0 text-[var(--warning)]" aria-hidden="true" />
        <div>
          <h2 className="text-lg font-semibold">Uso ético y legal</h2>
          <p className="mt-1 max-w-3xl text-sm text-muted">
            Estas técnicas buscan información ya indexada. Úsalas sobre dominios propios o con autorización por escrito:
            acceder sin permiso o difundir datos personales puede constituir un delito. Consulta la{' '}
            <Link className="text-[var(--accent)] underline underline-offset-4" to="/about">guía completa</Link>.
          </p>
        </div>
      </section>
    </div>
  );
}
