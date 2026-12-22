import ExampleGallery from '../components/ExampleGallery/ExampleGallery';
import { examplesData } from '../data/examplesData';

export default function Examples() {
  return (
    <div className="space-y-8">
      <header>
        <p className="eyebrow">Casos prácticos</p>
        <h1 className="section-title mt-1">Galería de ejemplos</h1>
        <p className="page-intro mt-3">
          Sustituye <code className="font-mono text-[var(--accent)]">ejemplo.com</code> y los marcadores por tus propios datos.
          Cada consulta incluye una explicación y su nivel de riesgo.
        </p>
      </header>
      <ExampleGallery items={examplesData} />
    </div>
  );
}
