import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Download, Trash2, Upload } from 'lucide-react';
import toast from 'react-hot-toast';
import SearchHistory from '../components/SearchHistory/SearchHistory';
import { useSearchHistory } from '../hooks/useSearchHistory';

export default function History() {
  const { history, deleteItem, clearHistory, exportHistory, importHistory } = useSearchHistory();
  const [confirming, setConfirming] = useState(false);
  const fileRef = useRef(null);
  const confirmRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (confirming) confirmRef.current?.focus();
  }, [confirming]);

  const handleImport = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      const count = importHistory(data);
      if (count) toast.success(`Importadas ${count} queries`);
      else toast.error('El archivo no contiene queries válidas');
    } catch {
      toast.error('No se pudo leer el archivo JSON');
    }
    event.target.value = '';
  };

  const handleClear = () => {
    clearHistory();
    setConfirming(false);
    toast.success('Historial eliminado');
  };

  const handleEdit = (query) => {
    navigate('/builder', { state: { query } });
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Persistencia local</p>
          <h1 className="section-title mt-1">Historial de búsquedas</h1>
          <p className="page-intro mt-3">
            Se guarda en este navegador, nunca se envía a ningún servidor. Máximo 100 consultas.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn" onClick={exportHistory} disabled={!history.length}>
            <Download size={17} aria-hidden="true" /> Exportar
          </button>
          <input ref={fileRef} type="file" accept="application/json,.json" className="sr-only" onChange={handleImport} aria-label="Seleccionar archivo JSON para importar" />
          <button type="button" className="btn" onClick={() => fileRef.current?.click()}>
            <Upload size={17} aria-hidden="true" /> Importar
          </button>
          <button type="button" className="btn btn-danger" onClick={() => setConfirming(true)} disabled={!history.length}>
            <Trash2 size={17} aria-hidden="true" /> Limpiar
          </button>
        </div>
      </header>

      {confirming && (
        <div className="panel flex flex-col gap-3 border-[rgba(255,92,92,0.4)] p-4 sm:flex-row sm:items-center sm:justify-between" role="alertdialog" aria-label="Confirmar borrado del historial" aria-describedby="confirmar-borrado-texto">
          <p id="confirmar-borrado-texto" className="text-sm">Esto borrará las {history.length} consultas guardadas en este navegador. No se puede deshacer.</p>
          <div className="flex gap-2">
            <button ref={confirmRef} type="button" className="btn btn-danger" onClick={handleClear}>Confirmar borrado</button>
            <button type="button" className="btn" onClick={() => setConfirming(false)}>Cancelar</button>
          </div>
        </div>
      )}

      <SearchHistory
        history={history}
        onDelete={(id) => {
          deleteItem(id);
          toast('Consulta eliminada');
        }}
        onEdit={handleEdit}
      />
    </div>
  );
}
