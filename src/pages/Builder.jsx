import QueryBuilder from '../components/QueryBuilder/QueryBuilder';

export default function Builder() {
  return (
    <div className="space-y-6">
      <header>
        <p className="eyebrow">Laboratorio</p>
        <h1 className="section-title mt-1">Constructor de queries</h1>
        <p className="page-intro mt-3">
          Rellena los campos que necesites. Puedes copiar el resultado, abrirlo en Google o guardarlo en el historial local.
        </p>
      </header>
      <QueryBuilder />
    </div>
  );
}
