import { ExternalLink, ShieldCheck, Target, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLocalStorage } from '../hooks/useLocalStorage';
import CopyButton from '../components/CopyButton/CopyButton';
import Tutorial from '../components/Tutorial/Tutorial';
import { defensiveChecklist, examplesData, riskLabels } from '../data/examplesData';
import { generateGoogleUrl } from '../utils/queryGenerator';

const auditIds = ['exposed-docs', 'subdomains', 'login-panels', 'third-party', 'self-osint'];

export default function Defensive() {
  const [checked, setChecked] = useLocalStorage('dorks-lab-checklist', []);
  const audits = examplesData.filter((item) => auditIds.includes(item.id));

  const toggle = (id) =>
    setChecked((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));

  return (
    <div className="space-y-12">
      <header>
        <p className="eyebrow">Autoprotección</p>
        <h1 className="section-title mt-1">Modo defensivo</h1>
        <p className="page-intro mt-3">
          Las mismas técnicas sirven para encontrar lo que tú mismo has publicado. Comprueba solo dominios y datos propios.
        </p>
      </header>

      <section className="space-y-4" aria-labelledby="checklist-titulo">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="checklist-titulo" className="text-xl font-semibold">Checklist de revisión</h2>
          <p className="font-mono text-sm text-[var(--primary)]" role="status">{checked.length}/{defensiveChecklist.length} completadas</p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {defensiveChecklist.map((item) => (
            <li key={item.id}>
              <label className="panel flex cursor-pointer items-start gap-3 p-4 transition-colors hover:border-[var(--border-accent)]">
                <input
                  type="checkbox"
                  className="mt-1 h-5 w-5 shrink-0 accent-[var(--primary)]"
                  checked={checked.includes(item.id)}
                  onChange={() => toggle(item.id)}
                />
                <span>
                  <span className="block text-sm font-semibold">{item.label}</span>
                  <span className="mt-0.5 block text-sm text-muted">{item.detail}</span>
                </span>
              </label>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-4" aria-labelledby="auditorias-titulo">
        <h2 id="auditorias-titulo" className="text-xl font-semibold">Queries para tu auditoría</h2>
        <div className="grid gap-3 lg:grid-cols-2">
          {audits.map((item) => (
            <article key={item.id} className="panel p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-semibold">{item.title}</h3>
                <span className={`badge ${riskLabels[item.risk].className}`}>Riesgo {riskLabels[item.risk].label}</span>
              </div>
              <ul className="mt-3 space-y-3">
                {item.queries.map((entry) => (
                  <li key={entry.query} className="rounded-[9px] border border-[var(--border)] bg-black/25 p-3">
                    <p className="text-xs font-semibold text-muted">{entry.label}</p>
                    <code className="query-code mt-1 block text-[0.82rem] text-[var(--primary)]">{entry.query}</code>
                    <div className="mt-2 flex gap-2">
                      <CopyButton text={entry.query} label={`Copiar ${entry.label}`} className="!min-h-[36px] !min-w-[36px]" />
                      <a className="btn min-h-[36px] px-3 py-1 text-xs" href={generateGoogleUrl(entry.query)} target="_blank" rel="noopener noreferrer">
                        <ExternalLink size={14} aria-hidden="true" /> Probar
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <Tutorial />

      <section className="panel panel-accent p-5 sm:p-6" aria-labelledby="canary-titulo">
        <h2 id="canary-titulo" className="flex items-center gap-2 text-xl font-semibold">
          <Target size={21} className="text-[var(--primary)]" aria-hidden="true" /> Canary Tokens: tripwires para tus archivos
        </h2>
        <p className="mt-3 text-sm text-muted">
          Complementa tus auditorías con <strong>Canary Tokens</strong> (canarytokens.org): archivos y enlaces que
          "avisan" por email cuando alguien los abre. Detectan accesos no autorizados a documentos, carpetas y
          credenciales sin instalar nada.
        </p>
        <ul className="mt-3 space-y-2 text-sm text-muted">
          <li>• <strong>Word/PDF/Excel</strong> con plantilla remota → alerta al abrir (requiere "Habilitar contenido").</li>
          <li>• <strong>Webhook / QR</strong> → registra visita en email, chat, cartelería física.</li>
          <li>• <strong>Credenciales falsas</strong> (AWS, GitHub, DNS) → avisan si un atacante las prueba.</li>
        </ul>
        <div className="mt-4 flex gap-2">
          <Link to="/canary" className="btn btn-primary">
            <Target size={17} aria-hidden="true" /> Ver guía completa
          </Link>
          <a className="btn" href="https://canarytokens.org/generate" target="_blank" rel="noopener noreferrer">
            <ArrowRight size={17} aria-hidden="true" /> Crear token gratis
          </a>
        </div>
        <p className="mt-3 text-xs text-[var(--warning)]">
          ⚠️ Solo en activos propios o con autorización. Rastrear personas sin consentimiento es ilegal.
        </p>
      </section>

      <section className="panel p-5 sm:p-6" aria-labelledby="proteccion-titulo">
        <h2 id="proteccion-titulo" className="flex items-center gap-2 text-xl font-semibold">
          <ShieldCheck size={21} className="text-[var(--primary)]" aria-hidden="true" /> Cómo reducir tu exposición
        </h2>
        <ul className="mt-4 grid gap-2 text-sm text-muted sm:grid-cols-2">
          <li>• Publica solo documentos necesarios y revisa sus metadatos.</li>
          <li>• Configura <code className="font-mono text-[var(--accent)]">robots.txt</code> y cabeceras de no indexación donde proceda.</li>
          <li>• Retira entornos de prueba y copias de seguridad accesibles públicamente.</li>
          <li>• Vigila menciones de tu dominio en repositorios y servicios de terceros.</li>
        </ul>
      </section>
    </div>
  );
}
