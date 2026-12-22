import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="panel p-10 text-center">
      <p className="eyebrow">Error 404</p>
      <h1 className="section-title mt-2">Esta ruta no existe</h1>
      <p className="mt-3 text-muted">Puedes volver al inicio y elegir una herramienta.</p>
      <Link className="btn btn-primary mt-6" to="/">Volver al inicio</Link>
    </div>
  );
}
