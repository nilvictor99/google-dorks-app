import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  AtSign,
  CheckCircle2,
  FileText,
  FolderOpen,
  Globe,
  Mail,
  ShieldCheck,
  Target,
  Terminal,
  Wifi,
  XCircle,
} from 'lucide-react';

const tokenTypes = [
  {
    id: 'word',
    name: 'Documento de Word (.docx)',
    icon: FileText,
    description: 'El clásico del video. Al abrirlo, Word intenta cargar una plantilla remota y dispara la alerta.',
    status: 'works',
    tip: 'Funciona si el usuario pulsa "Habilitar contenido" en Vista protegida.',
  },
  {
    id: 'pdf',
    name: 'Archivo PDF',
    icon: FileText,
    description: 'Similar al Word: el PDF contiene una acción que contacta con el servidor al visualizarse.',
    status: 'works',
    tip: 'Depende del visor PDF; algunos bloquean conexiones externas automáticamente.',
  },
  {
    id: 'folder',
    name: 'Carpeta de Windows (.lnk)',
    icon: FolderOpen,
    description: 'Un acceso directo que, al abrirse o incluso al previsualizarse en Explorer, hace la petición.',
    status: 'works',
    tip: 'Muy discreto; no parece un archivo sospechoso.',
  },
  {
    id: 'webhook',
    name: 'Webhook personalizado',
    icon: Globe,
    description: 'Una URL única que registra la visita. Útil en correos, chats o páginas web.',
    status: 'works',
    tip: 'El más versátil: lo pones donde quieras (email, QR, documento).',
  },
  {
    id: 'qr',
    name: 'Código QR',
    icon: Target,
    description: 'Genera una imagen QR que al escanearse abre la URL del token.',
    status: 'works',
    tip: 'Para Physical Red Team: pegatinas, tarjetas, carteles.',
  },
  {
    id: 'excel',
    name: 'Hoja de cálculo Excel (.xlsx)',
    icon: FileText,
    description: 'Igual que Word: conexión externa al abrir el libro.',
    status: 'works',
    tip: 'Útil para "listados de clientes", "nóminas", etc.',
  },
];

const steps = [
  {
    number: 1,
    title: 'Elige el tipo de trampa',
    description: 'Entra en canarytokens.org y selecciona: Word, PDF, Carpeta, Webhook, QR, Excel, etc.',
    detail: 'Cada tipo tiene sus ventajas. Word y PDF son los más creíbles como "documento".',
  },
  {
    number: 2,
    title: 'Pon un correo de alerta',
    description: 'Usa un email dedicado (NO tu correo personal) para que la notificación no se pierda.',
    detail: 'Ej.: alertas.tuorg@dominio.com. El video recomienda crear uno aparte solo para esto.',
  },
  {
    number: 3,
    title: 'Añade una nota/recordatorio',
    description: 'Texto para ti: "entregado a Juan – 10 dic", "factura proveedor X", etc.',
    detail: 'Aparece en el email de alerta y te ayuda a identificar qué token saltó.',
  },
  {
    number: 4,
    title: 'Descarga y comparte',
    description: 'Pulsa "Descargar archivo" y envía el .docx/.pdf/.lnk por email, WhatsApp, USB…',
    detail: 'La víctima solo tiene que abrirlo. No instala nada, no ve nada extraño.',
  },
  {
    number: 5,
    title: 'Recibe la alerta',
    description: 'Al abrirse, llega un email con: IP, fecha/hora, sistema operativo, navegador.',
    detail: 'La IP te da ciudad y proveedor (aproximado). No da la dirección exacta.',
  },
  {
    number: 6,
    title: 'Rastrea la IP (opcional)',
    description: 'Copia la IP y pégala en ipinfo.io, iplocation.net o similar.',
    detail: 'Obtienes país, ciudad, ISP. Recuerda: es aproximado, y VPN/Proxy lo falsean.',
  },
];

const useCases = [
  {
    icon: ShieldCheck,
    title: 'Detección de brechas (honeytokens)',
    description: 'Coloca tokens en carpetas, servidores, buckets S3 o bases de datos. Si un atacante los toca, lo sabes al instante.',
    legitimate: true,
  },
  {
    icon: FileText,
    title: 'Seguimiento de documentos filtrados',
    description: 'Envías un contrato o propuesta y quieres confirmar si el destinatario lo abrió (y cuándo).',
    legitimate: true,
  },
  {
    icon: Target,
    title: 'Señuelos de credenciales',
    description: 'Tokens tipo "AWS keys", "GitHub token" o "DNS" que avisan si alguien intenta usarlos.',
    legitimate: true,
  },
  {
    icon: Globe,
    title: 'Verificar accesos a recursos propios',
    description: 'Comprueba quién accede a un panel interno, un documento en la nube o un enlace compartido.',
    legitimate: true,
  },
  {
    icon: XCircle,
    title: 'Vigilar a personas sin consentimiento ⚠️',
    description: 'Enviar un token a alguien para saber su IP/ubicación sin que lo sepa.',
    legitimate: false,
    warning: 'Ilegal en la mayoría de jurisdicciones (GDPR, LOPD, etc.). El propio video lo advierte: "usarlo para acosar es ilegal".',
  },
];

const limitations = [
  'La geolocalización es **aproximada a nivel ciudad/ISP**, nunca una dirección exacta.',
  'Si el destinatario usa **VPN, proxy o Tor**, la IP mostrada será falsa.',
  'Word/Office abren en **"Vista protegida"**: si el usuario NO pulsa "Habilitar contenido", el token **no dispara**.',
  'La alerta revela una IP, **no la identidad** de la persona.',
  'Algunos visores PDF y clientes de correo bloquean conexiones externas automáticamente.',
];

export default function CanaryTokens() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="space-y-16">
      <motion.header
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <p className="eyebrow flex items-center gap-2">
          <span className="live-dot inline-block h-2 w-2 rounded-full bg-[var(--primary)]" />
          Canary Tokens · Tripwires digitales · Thinkst
        </p>
        <h1 className="mt-4 text-[clamp(2.4rem,6vw,4.2rem)] font-bold leading-[0.98] tracking-[-0.04em]">
          Canary Tokens: <span className="text-gradient">sensores de movimiento</span> para tus archivos
        </h1>
        <p className="mt-5 max-w-3xl text-lg text-muted">
          Archivos, enlaces y credenciales que "avisan" cuando alguien los toca. Gratis, sin instalar nada, de
          <a className="text-[var(--accent)] underline underline-offset-4" href="https://canarytokens.org" target="_blank" rel="noopener noreferrer">Thinkst Canary</a>.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            className="btn btn-primary"
            href="https://canarytokens.org/generate"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Terminal size={18} aria-hidden="true" /> Crear token en canarytokens.org
          </a>
          <Link className="btn" to="/defensive">
            <ShieldCheck size={18} aria-hidden="true" /> Ver modo defensivo
          </Link>
        </div>
      </motion.header>

      <motion.section
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="panel flex flex-col gap-4 border-[rgba(255,179,64,0.28)] bg-[rgba(255,179,64,0.04)] p-5 sm:flex-row sm:items-start sm:gap-5 sm:p-6"
        aria-labelledby="advertencia-titulo"
      >
        <AlertTriangle size={26} className="shrink-0 text-[var(--warning)]" aria-hidden="true" />
        <div>
          <h2 id="advertencia-titulo" className="text-lg font-semibold">
            ⚠️ Uso ético y legal — Léelo antes de continuar
          </h2>
          <p className="mt-1 max-w-3xl text-sm text-muted">
            Los Canary Tokens son herramientas legítimas de <strong>detección de intrusión y protección de
            activos propios</strong>. Usarlos para rastrear, vigilar o identificar a personas <strong>sin su
            consentimiento informado</strong> puede violar leyes de privacidad (RGPD, LOPD, códigos penales)
            y constituir acoso o delito informático. El propio video lo advierte: <em>"usarlo para acosar es
            ilegal"</em>. Úsalos solo en entornos que controles o con autorización por escrito.
          </p>
        </div>
      </motion.section>

      <motion.section
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        aria-labelledby="que-es-titulo"
      >
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow">Qué es</p>
            <h2 id="que-es-titulo" className="section-title mt-1">¿Qué son exactamente los Canary Tokens?</h2>
          </div>
          <a
            className="btn"
            href="https://canarytokens.org"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Globe size={16} aria-hidden="true" /> Sitio oficial
          </a>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <article className="panel p-5">
            <h3 className="flex items-center gap-2 font-semibold">
              <Terminal size={20} className="text-[var(--primary)]" aria-hidden="true" />
              Tripwires digitales
            </h3>
            <p className="mt-3 text-sm text-muted">
              Un <strong>Canary Token</strong> es un recurso (archivo, URL, credencial, QR) que no tiene uso
              legítimo y cuyo único propósito es <strong>avisarte cuando alguien interactúa con él</strong>.
              Son "sensores de movimiento para tus redes, equipos y nubes" (definición de Thinkst).
            </p>
          </article>
          <article className="panel p-5">
            <h3 className="flex items-center gap-2 font-semibold">
              <Wifi size={20} className="text-[var(--accent)]" aria-hidden="true" />
              Cómo funciona el token Word (técnico)
            </h3>
            <p className="mt-3 text-sm text-muted">
              El <code className="font-mono text-[var(--primary)]">.docx</code> que descargas <strong>no es
              un documento normal</strong>: contiene una referencia oculta a un recurso remoto (plantilla
              externa) alojado en los servidores de <code className="font-mono">canarytokens.org</code> con
              un <strong>ID único</strong> para tu token. Al abrirlo, Word intenta cargar esa plantilla → la
              petición llega al servidor → registra IP, geolocalización aprox., user-agent (SO + navegador) y
              hora → envía el email de alerta.
            </p>
          </article>
        </div>
      </motion.section>

      <motion.section
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
        aria-labelledby="tipos-titulo"
      >
        <p className="eyebrow">Tipos disponibles</p>
        <h2 id="tipos-titulo" className="section-title mt-1">Tipos de Canary Tokens</h2>
        <p className="page-intro mt-3">
          En <a className="text-[var(--accent)] underline underline-offset-4" href="https://canarytokens.org/generate" target="_blank" rel="noopener noreferrer">canarytokens.org/generate</a>
          encontrarás todos estos y más (Google Doc, LNK, SVG, credenciales AWS/Azure/GitHub, DNS, macro Word…).
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tokenTypes.map((type) => (
            <motion.article
              key={type.id}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="panel p-4 group"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[rgba(0,255,65,0.07)] text-[var(--primary)]">
                  <type.icon size={20} aria-hidden="true" />
                </span>
                <h3 className="font-semibold">{type.name}</h3>
              </div>
              <p className="mt-3 text-sm text-muted">{type.description}</p>
              <p className="mt-2 text-xs text-[var(--accent)] font-mono">
                {type.status === 'works' ? '✓ Funciona' : '⚠ Parcial'}
              </p>
              <p className="mt-2 text-xs text-muted"><strong>Tip:</strong> {type.tip}</p>
            </motion.article>
          ))}
        </div>
      </motion.section>

      <motion.section
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.4 }}
        aria-labelledby="pasos-titulo"
      >
        <p className="eyebrow">Procedimiento</p>
        <h2 id="pasos-titulo" className="section-title mt-1">Cómo crear y usar un token (paso a paso)</h2>
        <div className="mt-6 space-y-4">
          {steps.map((step) => (
            <motion.article
              key={step.number}
              initial={reduceMotion ? false : { opacity: 0, x: -12 }}
              animate={reduceMotion ? undefined : { opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: step.number * 0.05 }}
              className="panel flex gap-4 p-4"
            >
              <span className="flex shrink-0 items-center justify-center h-10 w-10 rounded-xl border border-[var(--border-accent)] bg-[rgba(0,255,65,0.08)] font-bold text-[var(--primary)] text-lg">
                {step.number}
              </span>
              <div>
                <h3 className="font-semibold">{step.title}</h3>
                <p className="mt-1 text-sm text-muted">{step.description}</p>
                <p className="mt-1 text-xs text-[var(--accent)]">{step.detail}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.section>

      <motion.section
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.5 }}
        aria-labelledby="usos-titulo"
      >
        <p className="eyebrow">Casos de uso</p>
        <h2 id="usos-titulo" className="section-title mt-1">¿Para qué se usan (y para qué NO)?</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {useCases.map((useCase, idx) => (
            <motion.article
              key={useCase.title}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className={`panel p-4 ${!useCase.legitimate ? 'border-[rgba(255,92,92,0.4)] bg-[rgba(255,92,92,0.03)]' : ''}`}
            >
              <div className="flex items-start gap-3">
                <span className={`flex shrink-0 h-9 w-9 items-center justify-center rounded-xl ${
                  useCase.legitimate
                    ? 'border-[var(--border-accent)] bg-[rgba(0,255,65,0.07)] text-[var(--primary)]'
                    : 'border-[rgba(255,92,92,0.4)] bg-[rgba(255,92,92,0.08)] text-[var(--danger)]'
                }`}>
                  <useCase.icon size={20} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-semibold flex items-center gap-2">
                    {useCase.title}
                    {!useCase.legitimate && (
                      <span className="badge badge-danger">NO LEGÍTIMO</span>
                    )}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{useCase.description}</p>
                  {useCase.warning && (
                    <p className="mt-2 text-xs text-[var(--danger)] font-semibold">{useCase.warning}</p>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.section>

      <motion.section
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.6 }}
        aria-labelledby="limitaciones-titulo"
      >
        <p className="eyebrow">Limitaciones</p>
        <h2 id="limitaciones-titulo" className="section-title mt-1">Lo que NO hace (limitaciones reales)</h2>
        <ul className="mt-4 space-y-2" role="list">
          {limitations.map((lim, idx) => (
            <motion.li
              key={idx}
              initial={reduceMotion ? false : { opacity: 0, x: -12 }}
              animate={reduceMotion ? undefined : { opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="panel flex gap-3 p-4"
            >
              <XCircle size={20} className="shrink-0 text-[var(--danger)]" aria-hidden="true" />
              <span className="text-sm text-muted">{lim}</span>
            </motion.li>
          ))}
        </ul>
      </motion.section>

      <motion.section
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.7 }}
        aria-labelledby="alternativas-titulo"
      >
        <p className="eyebrow">Alternativas</p>
        <h2 id="alternativas-titulo" className="section-title mt-1">Métodos similares (ecosistema)</h2>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-sm" role="table">
            <thead>
              <tr className="text-left text-muted border-b border-[var(--border)]">
                <th className="pb-2 font-semibold">Método</th>
                <th className="pb-2 font-semibold">Qué revela</th>
                <th className="pb-2 font-semibold">Discreción</th>
                <th className="pb-2 font-semibold">Dificultad</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              <tr>
                <td className="py-2 font-mono text-[var(--primary)]">Canary Token (Word/PDF)</td>
                <td className="py-2 text-muted">IP, SO, navegador, hora de apertura</td>
                <td className="py-2 text-muted">Alta (si no bloquean contenido externo)</td>
                <td className="py-2 text-muted">Muy fácil</td>
              </tr>
              <tr>
                <td className="py-2 font-mono text-[var(--accent)]">IP Logger (Grabify, IPLogger)</td>
                <td className="py-2 text-muted">IP, ubicación, dispositivo al hacer clic</td>
                <td className="py-2 text-muted">Alta</td>
                <td className="py-2 text-muted">Muy fácil</td>
              </tr>
              <tr>
                <td className="py-2 font-mono text-[var(--warning)]">Píxel en email (Mailtrack, HubSpot)</td>
                <td className="py-2 text-muted">Apertura, hora, IP/ciudad</td>
                <td className="py-2 text-muted">Alta</td>
                <td className="py-2 text-muted">Fácil</td>
              </tr>
              <tr>
                <td className="py-2 font-mono text-[var(--success)]">DocSend / PandaDoc / Adobe</td>
                <td className="py-2 text-muted">Quién abrió, tiempo, páginas, IP</td>
                <td className="py-2 text-muted">Visible (marca la plataforma)</td>
                <td className="py-2 text-muted">Fácil</td>
              </tr>
              <tr>
                <td className="py-2 font-mono text-[var(--danger)]">Netra (autoalojado) / Thinkst Canary (pro)</td>
                <td className="py-2 text-muted">Control total, alertas avanzadas, SIEM</td>
                <td className="py-2 text-muted">Total (señuelo)</td>
                <td className="py-2 text-muted">Media</td>
              </tr>
            </tbody>
          </table>
        </div>
      </motion.section>

      <motion.section
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.8 }}
        className="panel p-5 sm:p-6"
        aria-labelledby="conclusion-titulo"
      >
        <h2 id="conclusion-titulo" className="flex items-center gap-2 text-xl font-semibold">
          <CheckCircle2 size={24} className="text-[var(--primary)]" aria-hidden="true" /> Conclusión
        </h2>
        <ul className="mt-4 space-y-3 text-sm text-muted">
          <li>• Los Canary Tokens son <strong>reales, gratuitos y legítimos</strong> para detección de intrusión, protección de documentos y fraude.</li>
          <li>• El video muestra el caso práctico: <strong>Word → canarytokens.org → email con IP → geolocalización aproximada</strong>.</li>
          <li>• <strong>No dan dirección exacta</strong> (solo ciudad/ISP), <strong>fallan con VPN/Proxy</strong> y <strong>requieren "Habilitar contenido"</strong> en Office.</li>
          <li>• Usarlos para <strong>espiar personas sin consentimiento es ilegal</strong> (GDPR, LOPD, códigos penales). El uso responsable es <strong>proteger tus activos</strong>.</li>
          <li>• Ruta profesional: <strong>honeytokens, Canary Tokens empresariales (Thinkst Canary), OSINT ético</strong>, siempre con autorización.</li>
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            className="btn btn-primary"
            href="https://canarytokens.org/generate"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Terminal size={18} aria-hidden="true" /> Crear mi primer token
          </a>
          <Link className="btn" to="/about">
            <ShieldCheck size={18} aria-hidden="true" /> Guía legal y ética
          </Link>
        </div>
      </motion.section>
    </div>
  );
}