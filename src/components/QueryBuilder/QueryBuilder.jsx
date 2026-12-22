import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Copy, ExternalLink, Plus, RotateCcw, Trash2, X } from 'lucide-react';
import toast from 'react-hot-toast';
import QueryDisplay from '../QueryDisplay/QueryDisplay';
import { useSearchHistory } from '../../hooks/useSearchHistory';
import { copyText } from '../../utils/clipboard';
import { generateGoogleUrl, generateQuery, validateQuery } from '../../utils/queryGenerator';

const emptyParams = {
  exactPhrase: '',
  site: '',
  filetype: '',
  ext: '',
  intitle: '',
  inurl: '',
  intext: '',
  exclude: [],
  orTerms: [],
  before: '',
  after: '',
};

const filetypes = ['pdf', 'docx', 'xlsx', 'pptx', 'txt', 'log', 'env'];

export default function QueryBuilder() {
  const [params, setParams] = useState(emptyParams);
  const [excludeInput, setExcludeInput] = useState('');
  const [orInput, setOrInput] = useState('');
  const { state } = useLocation();
  const { addToHistory } = useSearchHistory();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (state?.query) {
      setParams({ ...emptyParams, exactPhrase: state.query });
      toast('Query cargada en el constructor');
    }
  }, [state]);

  const query = useMemo(() => generateQuery(params), [params]);
  const validation = useMemo(() => validateQuery(query), [query]);

  const setField = (key) => (event) =>
    setParams((prev) => ({ ...prev, [key]: event.target.value }));

  const addTerm = (key, value, clear) => {
    const term = value.trim();
    if (!term) return;
    setParams((prev) =>
      prev[key].includes(term) ? prev : { ...prev, [key]: [...prev[key], term] },
    );
    clear('');
  };

  const removeTerm = (key, term) =>
    setParams((prev) => ({ ...prev, [key]: prev[key].filter((item) => item !== term) }));

  const handleCopy = async () => {
    if (await copyText(query)) toast.success('Query copiada al portapapeles');
    else toast.error('No se pudo copiar. Selecciona el texto manualmente.');
  };

  const handleOpen = () => {
    if (!query) {
      toast.error('Genera una query antes de abrirla.');
      return;
    }
    const url = generateGoogleUrl(query);
    addToHistory({ query, url, timestamp: new Date().toISOString() });
    window.open(url, '_blank', 'noopener,noreferrer');
    toast.success('Abierta en Google y guardada en el historial');
  };

  const handleClear = () => {
    setParams(emptyParams);
    setExcludeInput('');
    setOrInput('');
    toast('Campos limpiados');
  };

  const textFields = [
    { key: 'exactPhrase', label: 'Frase exacta', placeholder: 'Ej.: seguridad de la información…' },
    { key: 'site', label: 'Dominio (site:)', placeholder: 'Ej.: ejemplo.com…' },
    { key: 'intitle', label: 'Título (intitle:)', placeholder: 'Ej.: index of…' },
    { key: 'inurl', label: 'Ruta (inurl:)', placeholder: 'Ej.: login…' },
    { key: 'intext', label: 'Texto (intext:)', placeholder: 'Ej.: SQL syntax…' },
  ];

  return (
    <motion.section
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="panel panel-accent p-5 sm:p-7"
      aria-labelledby="builder-titulo"
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow">Constructor</p>
          <h2 id="builder-titulo" className="section-title mt-1">Compón tu búsqueda</h2>
          <p className="page-intro mt-2 text-sm">
            Los campos se combinan en tiempo real. El resultado es una query; no ejecuta ninguna acción sobre terceros.
          </p>
        </div>
        <button type="button" className="btn" onClick={handleClear}>
          <RotateCcw size={16} aria-hidden="true" /> Limpiar
        </button>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {textFields.map((field) => (
          <div key={field.key}>
            <label className="field-label" htmlFor={`campo-${field.key}`}>{field.label}</label>
            <input
              id={`campo-${field.key}`}
              name={field.key}
              className="field"
              type="text"
              placeholder={field.placeholder}
              value={params[field.key]}
              onChange={setField(field.key)}
              autoComplete="off"
              spellCheck={false}
            />
          </div>
        ))}

        <div>
          <label className="field-label" htmlFor="campo-filetype">Tipo de archivo (filetype:)</label>
          <select id="campo-filetype" name="filetype" className="field" value={params.filetype} onChange={setField('filetype')}>
            <option value="">Ninguno</option>
            {filetypes.map((type) => <option key={type} value={type}>{type.toUpperCase()}</option>)}
          </select>
        </div>

        <div>
          <label className="field-label" htmlFor="campo-ext">Extensión (ext:)</label>
          <select id="campo-ext" name="ext" className="field" value={params.ext} onChange={setField('ext')}>
            <option value="">Ninguna</option>
            {filetypes.map((type) => <option key={type} value={type}>{type.toUpperCase()}</option>)}
          </select>
        </div>

        <div>
          <label className="field-label" htmlFor="campo-after">Después de (after:)</label>
          <input id="campo-after" name="after" className="field" type="date" autoComplete="off" value={params.after} onChange={setField('after')} />
        </div>

        <div>
          <label className="field-label" htmlFor="campo-before">Antes de (before:)</label>
          <input id="campo-before" name="before" className="field" type="date" autoComplete="off" value={params.before} onChange={setField('before')} />
        </div>

        <div>
          <label className="field-label" htmlFor="campo-or">Alternativas (OR)</label>
          <div className="flex gap-2">
            <input
              id="campo-or"
              name="orTerm"
              className="field"
              type="text"
              placeholder="Ej.: informe… (Enter)"
              value={orInput}
              onChange={(event) => setOrInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  event.preventDefault();
                  addTerm('orTerms', orInput, setOrInput);
                }
              }}
              autoComplete="off"
              spellCheck={false}
            />
            <button type="button" className="icon-btn" onClick={() => addTerm('orTerms', orInput, setOrInput)} aria-label="Añadir alternativa OR">
              <Plus size={18} aria-hidden="true" />
            </button>
          </div>
          <TagList items={params.orTerms} onRemove={(term) => removeTerm('orTerms', term)} prefix="" />
        </div>

        <div className="md:col-span-2 xl:col-span-3">
          <label className="field-label" htmlFor="campo-exclude">Términos a excluir</label>
          <div className="flex gap-2">
            <input
              id="campo-exclude"
              name="excludeTerm"
              className="field"
              type="text"
              placeholder="Ej.: plantillas… (Enter)"
              value={excludeInput}
              onChange={(event) => setExcludeInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  event.preventDefault();
                  addTerm('exclude', excludeInput, setExcludeInput);
                }
              }}
              autoComplete="off"
              spellCheck={false}
            />
            <button type="button" className="icon-btn" onClick={() => addTerm('exclude', excludeInput, setExcludeInput)} aria-label="Añadir exclusión">
              <Plus size={18} aria-hidden="true" />
            </button>
          </div>
          <TagList items={params.exclude} onRemove={(term) => removeTerm('exclude', term)} prefix="-" />
        </div>
      </div>

      <div className="mt-7 rounded-xl border border-[var(--border-accent)] bg-[rgba(0,0,0,0.28)] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-semibold">Query generada</h3>
          <span className={`badge ${validation.valid ? 'badge-ok' : 'badge-warn'}`} role="status">
            {validation.valid ? 'Sintaxis correcta' : `${validation.errors.length} aviso(s)`}
          </span>
        </div>
        <div className="mt-3">
          <QueryDisplay query={query} label="query" />
        </div>
        {!validation.valid && (
          <ul className="mt-3 space-y-1 text-sm text-[var(--warning)]" aria-label="Avisos de sintaxis">
            {validation.errors.map((error, index) => <li key={`${error}-${index}`}>• {error}</li>)}
          </ul>
        )}
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" className="btn" onClick={handleCopy} disabled={!query}>
            <Copy size={17} aria-hidden="true" /> Copiar
          </button>
          <button type="button" className="btn btn-primary" onClick={handleOpen} disabled={!query}>
            <ExternalLink size={17} aria-hidden="true" /> Abrir en Google
          </button>
          <button type="button" className="btn btn-danger" onClick={handleClear}>
            <Trash2 size={16} aria-hidden="true" /> Vaciar
          </button>
        </div>
      </div>
    </motion.section>
  );
}

function TagList({ items, onRemove, prefix }) {
  if (!items.length) return null;
  return (
    <ul className="mt-2 flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item}>
          <span className="badge badge-info gap-1.5">
            {prefix}{item}
            <button
              type="button"
              className="inline-flex min-h-[24px] min-w-[24px] items-center justify-center rounded-full hover:text-[var(--danger)]"
              onClick={() => onRemove(item)}
              aria-label={`Quitar ${prefix}${item}`}
            >
              <X size={13} aria-hidden="true" />
            </button>
          </span>
        </li>
      ))}
    </ul>
  );
}
