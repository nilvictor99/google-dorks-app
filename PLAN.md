# 🚀 PLAN COMPLETO: APLICACIÓN WEB DE GOOGLE DORKS CON REACT

## 📋 RESUMEN EJECUTIVO

Aplicación web moderna y dinámica que implementa todos los operadores de Google Dorks (OSINT) con interfaz interactiva, generación automática de queries, historial de búsquedas, ejemplos prácticos y guía integrada.

---

## 🏗️ ARQUITECTURA TÉCNICA

### Stack Tecnológico Principal

```
Frontend: React 18+ (Vite como build tool)
Lenguaje: JavaScript ES6+ / TypeScript (opcional)
Estilos: Tailwind CSS + CSS Modules
Iconos: Lucide React / Heroicons
Estado: React Hooks (useState, useContext, useReducer)
Router: React Router DOM v6
Animaciones: Framer Motion
Componentes UI: Shadcn/UI o Radix UI
```

### Librerías Específicas Necesarias

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.20.0",
    "framer-motion": "^10.16.0",
    "lucide-react": "^0.294.0",
    "tailwindcss": "^3.3.0",
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.32",
    "react-hot-toast": "^2.4.1",
    "react-syntax-highlighter": "^15.5.0",
    "copy-to-clipboard": "^3.3.3"
  }
}
```

---

## 📁 ESTRUCTURA DE PROYECTO

```
google-dorks-app/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Header/
│   │   │   ├── Header.jsx
│   │   │   └── Header.css
│   │   ├── OperatorCard/
│   │   │   ├── OperatorCard.jsx
│   │   │   └── OperatorCard.css
│   │   ├── QueryBuilder/
│   │   │   ├── QueryBuilder.jsx
│   │   │   └── QueryBuilder.css
│   │   ├── SearchHistory/
│   │   │   ├── SearchHistory.jsx
│   │   │   └── SearchHistory.css
│   │   ├── ExampleGallery/
│   │   │   ├── ExampleGallery.jsx
│   │   │   └── ExampleGallery.css
│   │   ├── Tutorial/
│   │   │   ├── Tutorial.jsx
│   │   │   └── Tutorial.css
│   │   └── Footer/
│   │       ├── Footer.jsx
│   │       └── Footer.css
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Operators.jsx
│   │   ├── Builder.jsx
│   │   ├── Examples.jsx
│   │   └── About.jsx
│   ├── hooks/
│   │   ├── useLocalStorage.js
│   │   └── useSearchHistory.js
│   ├── context/
│   │   └── SearchContext.jsx
│   ├── utils/
│   │   ├── operators.js
│   │   ├── examples.js
│   │   └── queryGenerator.js
│   ├── data/
│   │   ├── operatorsData.js
│   │   └── examplesData.js
│   ├── styles/
│   │   ├── global.css
│   │   └── variables.css
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

---

## 🎨 DISEÑO DE INTERFAZ (UI/UX)

### Paleta de Colores (Tema Hacker/Cybersecurity)

```css
:root {
  --primary: #00ff41;        /* Verde Matrix */
  --secondary: #0a0e27;      /* Azul oscuro */
  --accent: #00d9ff;         /* Cyan */
  --background: #0d1117;     /* Negro azulado */
  --surface: #161b22;        /* Gris oscuro */
  --text: #e6edf3;           /* Blanco suave */
  --text-muted: #8b949e;     /* Gris */
  --danger: #ff4444;         /* Rojo */
  --warning: #ffaa00;        /* Naranja */
  --success: #00ff41;        /* Verde */
}
```

### Características de Diseño

- **Tema oscuro** con acentos verdes/cyan (estética cybersecurity)
- **Glassmorphism** en cards y modales
- **Animaciones suaves** con Framer Motion
- **Responsive** (mobile-first)
- **Micro-interacciones** en botones y cards
- **Syntax highlighting** para queries
- **Tooltips** explicativos en operadores

---

## 🔧 FUNCIONALIDADES PRINCIPALES

### 1. **Catálogo de Operadores Interactivo**
- Cards con cada operador (`site:`, `filetype:`, `intitle:`, etc.)
- Descripción, sintaxis y ejemplo copiable
- Filtros por categoría (básicos, avanzados, deprecated)
- Indicador de estado (oficial/no oficial)

### 2. **Constructor de Queries (Query Builder)**
- Formulario dinámico con campos para cada operador
- Preview en tiempo real de la query generada
- Botón "Copiar al portapapeles"
- Botón "Abrir en Google" (abre nueva pestaña)
- Validación de sintaxis
- Sugerencias contextuales

### 3. **Galería de Ejemplos Prácticos**
- Casos de uso reales categorizados:
  - Auditoría de documentos expuestos
  - Búsqueda de paneles de login
  - OSINT de personas
  - Detección de fugas de información
  - Self-OSINT (autoprotección)
- Cada ejemplo con:
  - Query completa
  - Explicación paso a paso
  - Botón de copiar
  - Botón de probar en Google

### 4. **Historial de Búsquedas**
- Guardado en localStorage
- Timestamp de cada búsqueda
- Re-edición de queries anteriores
- Exportar/Importar historial (JSON)
- Limpiar historial

### 5. **Tutorial Interactivo**
- Guía paso a paso del método ANCHO → FILTRO → CONTEXTO → VERIFICACIÓN
- Ejercicios prácticos
- Quiz de operadores
- Progreso guardado

### 6. **Modo Defensivo**
- Queries pre-configuradas para auditoría propia
- Checklist de seguridad
- Guía de protección contra dorks

---

## 📊 MODELO DE DATOS

### Estructura de Operadores

```javascript
// src/data/operatorsData.js
export const operatorsData = [
  {
    id: 'exact-match',
    name: 'Comillas ("")',
    operator: '"frase exacta"',
    category: 'basic',
    official: true,
    description: 'Busca coincidencia textual literal y ordenada',
    syntax: '"seguridad de la información"',
    example: '"Arquitectura Zero Trust"',
    useCase: 'Nombres compuestos, títulos de documentos, usernames únicos',
    icon: 'Quote'
  },
  {
    id: 'site',
    name: 'site:',
    operator: 'site:',
    category: 'basic',
    official: true,
    description: 'Restringe la búsqueda a un dominio, subdominio o TLD',
    syntax: 'site:dominio.com',
    example: 'site:github.com "ciberseguridad"',
    useCase: 'Auditoría de dominio, búsqueda en sitios específicos',
    icon: 'Globe'
  },
  {
    id: 'filetype',
    name: 'filetype:',
    operator: 'filetype:',
    category: 'basic',
    official: true,
    description: 'Filtra resultados por tipo de archivo (PDF, DOCX, XLSX)',
    syntax: 'filetype:pdf',
    example: 'site:ejemplo.com filetype:pdf "informe"',
    useCase: 'Localizar documentos descargables, memorias, presupuestos',
    icon: 'FileText'
  },
  {
    id: 'intitle',
    name: 'intitle:',
    operator: 'intitle:',
    category: 'advanced',
    official: false,
    description: 'Busca palabras en el título HTML de la página',
    syntax: 'intitle:"palabra"',
    example: 'intitle:"index of"',
    useCase: 'Detectar listados de directorios abiertos',
    icon: 'Heading'
  },
  {
    id: 'inurl',
    name: 'inurl:',
    operator: 'inurl:',
    category: 'advanced',
    official: false,
    description: 'Busca cadenas dentro de la URL',
    syntax: 'inurl:palabra',
    example: 'inurl:login site:ejemplo.com',
    useCase: 'Encontrar paneles de administración, login pages',
    icon: 'Link'
  },
  {
    id: 'intext',
    name: 'intext:',
    operator: 'intext:',
    category: 'advanced',
    official: false,
    description: 'Busca palabras en el cuerpo del texto de la página',
    syntax: 'intext:"palabra"',
    example: 'intext:"SQL syntax"',
    useCase: 'Detectar mensajes de error, información técnica',
    icon: 'Type'
  },
  {
    id: 'before',
    name: 'before:',
    operator: 'before:',
    category: 'basic',
    official: true,
    description: 'Limita a resultados anteriores a una fecha (AAAA-MM-DD)',
    syntax: 'before:2025-01-01',
    example: 'ransomware before:2025-01-01',
    useCase: 'Filtrar por antigüedad, encontrar documentos históricos',
    icon: 'Calendar'
  },
  {
    id: 'after',
    name: 'after:',
    operator: 'after:',
    category: 'basic',
    official: true,
    description: 'Limita a resultados posteriores a una fecha (AAAA-MM-DD)',
    syntax: 'after:2025-01-01',
    example: 'ciberseguridad after:2026-01-01',
    useCase: 'Encontrar información reciente, actualizaciones',
    icon: 'CalendarClock'
  },
  {
    id: 'exclude',
    name: 'Excluir (-)',
    operator: '-',
    category: 'basic',
    official: true,
    description: 'Excluye palabras, frases o dominios de los resultados',
    syntax: '-palabra',
    example: 'python programación -serpiente -zoo',
    useCase: 'Eliminar ruido, excluir plataformas masivas',
    icon: 'MinusCircle'
  },
  {
    id: 'or',
    name: 'OR',
    operator: 'OR',
    category: 'advanced',
    official: false,
    description: 'Conector booleano: devuelve resultados con cualquiera de las opciones',
    syntax: 'término1 OR término2',
    example: '(filetype:pdf OR filetype:docx)',
    useCase: 'Ampliar búsqueda con alternativas',
    icon: 'GitBranch'
  }
];
```

### Estructura de Ejemplos

```javascript
// src/data/examplesData.js
export const examplesData = [
  {
    id: 'exposed-docs',
    category: 'Auditoría de Documentos',
    title: 'Documentos PDF publicados sin querer',
    description: 'Encuentra documentos internos, presupuestos y memorias expuestas',
    queries: [
      {
        label: 'Todos los PDFs del dominio',
        query: 'site:ejemplo.com filetype:pdf',
        explanation: 'Lista todos los archivos PDF indexados por Google en el dominio'
      },
      {
        label: 'Documentos con marcas de confidencialidad',
        query: 'site:ejemplo.com filetype:pdf "uso interno" OR "confidencial"',
        explanation: 'Filtra documentos que contienen palabras clave de restricción'
      },
      {
        label: 'Hojas de cálculo y presentaciones',
        query: 'site:ejemplo.com (filetype:xlsx OR filetype:docx OR filetype:pptx)',
        explanation: 'Busca múltiples formatos de documentos ofimáticos'
      }
    ],
    risk: 'high',
    icon: 'FileWarning'
  },
  {
    id: 'login-panels',
    category: 'Paneles de Acceso',
    title: 'Paneles de login y administración expuestos',
    description: 'Detecta interfaces de administración indexadas públicamente',
    queries: [
      {
        label: 'Paneles de administración',
        query: 'site:ejemplo.com (inurl:login OR inurl:admin OR inurl:wp-admin)',
        explanation: 'Busca URLs comunes de paneles de acceso'
      },
      {
        label: 'Listados de directorios',
        query: 'site:ejemplo.com intitle:"index of"',
        explanation: 'Detecta servidores con listados de archivos abiertos'
      }
    ],
    risk: 'critical',
    icon: 'ShieldAlert'
  },
  {
    id: 'subdomains',
    category: 'Subdominios Olvidados',
    title: 'Subdominios y entornos de prueba',
    description: 'Encuentra subdominios que nadie recuerda',
    queries: [
      {
        label: 'Excluir www principal',
        query: 'site:ejemplo.com -site:www.ejemplo.com',
        explanation: 'Muestra subdominios excluyendo la web principal'
      },
      {
        label: 'Excluir URLs con www',
        query: 'site:ejemplo.com -inurl:www',
        explanation: 'Alternativa para filtrar subdominios'
      }
    ],
    risk: 'medium',
    icon: 'Network'
  },
  {
    id: 'third-party',
    category: 'Fugas en Terceros',
    title: 'Información en sitios de terceros',
    description: 'Lo que la organización dejó en GitHub, Trello, Google Docs',
    queries: [
      {
        label: 'Repositorios en GitHub',
        query: 'site:github.com "ejemplo.com"',
        explanation: 'Busca menciones del dominio en repositorios públicos'
      },
      {
        label: 'Documentos en Google Docs',
        query: 'site:docs.google.com "ejemplo.com"',
        explanation: 'Detecta documentos compartidos públicamente'
      },
      {
        label: 'Tableros en Trello',
        query: 'site:trello.com "ejemplo"',
        explanation: 'Encuentra tableros públicos con información de la organización'
      }
    ],
    risk: 'high',
    icon: 'ExternalLink'
  },
  {
    id: 'self-osint',
    category: 'Autoprotección Personal',
    title: 'Self-OSINT: qué dice Google de ti',
    description: 'Verifica tu propia exposición digital',
    queries: [
      {
        label: 'Tu nombre completo',
        query: '"Tu Nombre Completo"',
        explanation: 'Busca coincidencias exactas de tu nombre'
      },
      {
        label: 'Tu correo electrónico',
        query: '"tu.correo@ejemplo.com"',
        explanation: 'Detecta dónde está publicado tu email'
      },
      {
        label: 'Tu teléfono (con y sin espacios)',
        query: '"NNN NN NN NN" OR "NNNNNNNNN"',
        explanation: 'Busca tu número en diferentes formatos'
      },
      {
        label: 'Perfil de LinkedIn',
        query: '"Tu Nombre" site:linkedin.com/in',
        explanation: 'Encuentra tu perfil profesional'
      }
    ],
    risk: 'low',
    icon: 'User'
  },
  {
    id: 'tech-fingerprints',
    category: 'Huellas Tecnológicas',
    title: 'Errores y ficheros que delatan tecnología',
    description: 'Detecta información técnica expuesta',
    queries: [
      {
        label: 'Mensajes de error SQL',
        query: 'site:ejemplo.com intext:"SQL syntax"',
        explanation: 'Detecta errores de base de datos expuestos'
      },
      {
        label: 'Archivos de configuración y backups',
        query: 'site:ejemplo.com (ext:log OR ext:bak OR ext:old OR ext:env)',
        explanation: 'Busca archivos sensibles que no deberían estar públicos'
      }
    ],
    risk: 'critical',
    icon: 'Bug'
  }
];
```

---

## ⚙️ LÓGICA DE GENERACIÓN DE QUERIES

### Utilidad Principal

```javascript
// src/utils/queryGenerator.js

/**
 * Genera una query de Google Dork combinando múltiples operadores
 * @param {Object} params - Parámetros de búsqueda
 * @returns {string} Query completa lista para usar
 */
export function generateQuery(params) {
  const {
    exactPhrase,
    site,
    filetype,
    intitle,
    inurl,
    intext,
    exclude,
    before,
    after,
    orTerms
  } = params;

  let query = '';

  // Coincidencia exacta
  if (exactPhrase) {
    query += `"${exactPhrase}" `;
  }

  // Restricción de dominio
  if (site) {
    query += `site:${site} `;
  }

  // Tipo de archivo
  if (filetype) {
    query += `filetype:${filetype} `;
  }

  // Título
  if (intitle) {
    query += `intitle:"${intitle}" `;
  }

  // URL
  if (inurl) {
    query += `inurl:${inurl} `;
  }

  // Texto
  if (intext) {
    query += `intext:"${intext}" `;
  }

  // Exclusiones
  if (exclude && exclude.length > 0) {
    exclude.forEach(term => {
      query += `-${term} `;
    });
  }

  // Fechas
  if (before) {
    query += `before:${before} `;
  }

  if (after) {
    query += `after:${after} `;
  }

  // Términos OR
  if (orTerms && orTerms.length > 0) {
    const orQuery = orTerms.map(t => `"${t}"`).join(' OR ');
    query += `(${orQuery}) `;
  }

  return query.trim();
}

/**
 * Genera URL de búsqueda de Google
 * @param {string} query - Query generada
 * @returns {string} URL completa de Google
 */
export function generateGoogleUrl(query) {
  const encodedQuery = encodeURIComponent(query);
  return `https://www.google.com/search?q=${encodedQuery}`;
}

/**
 * Valida sintaxis de query
 * @param {string} query - Query a validar
 * @returns {Object} { valid: boolean, errors: string[] }
 */
export function validateQuery(query) {
  const errors = [];

  // Validar comillas balanceadas
  const quoteCount = (query.match(/"/g) || []).length;
  if (quoteCount % 2 !== 0) {
    errors.push('Las comillas no están balanceadas');
  }

  // Validar operadores sin espacio después de dos puntos
  const operatorPattern = /(site|filetype|intitle|inurl|intext|before|after):/g;
  const matches = query.match(operatorPattern);
  if (matches) {
    matches.forEach(match => {
      const index = query.indexOf(match);
      if (query[index + match.length] === ' ') {
        errors.push(`El operador ${match} no debe tener espacio después de los dos puntos`);
      }
    });
  }

  return {
    valid: errors.length === 0,
    errors
  };
}
```

---

## 🎯 COMPONENTES PRINCIPALES

### 1. QueryBuilder (Constructor de Queries)

```javascript
// src/components/QueryBuilder/QueryBuilder.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, ExternalLink, Trash2, Plus } from 'lucide-react';
import { generateQuery, generateGoogleUrl, validateQuery } from '../../utils/queryGenerator';
import { useSearchHistory } from '../../hooks/useSearchHistory';
import toast from 'react-hot-toast';
import './QueryBuilder.css';

const QueryBuilder = () => {
  const [params, setParams] = useState({
    exactPhrase: '',
    site: '',
    filetype: '',
    intitle: '',
    inurl: '',
    intext: '',
    exclude: [],
    before: '',
    after: '',
    orTerms: []
  });

  const [generatedQuery, setGeneratedQuery] = useState('');
  const [validation, setValidation] = useState({ valid: true, errors: [] });
  const { addToHistory } = useSearchHistory();

  useEffect(() => {
    const query = generateQuery(params);
    setGeneratedQuery(query);
    setValidation(validateQuery(query));
  }, [params]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedQuery);
      toast.success('Query copiada al portapapeles');
    } catch (err) {
      toast.error('Error al copiar');
    }
  };

  const handleOpenInGoogle = () => {
    if (!generatedQuery) {
      toast.error('Genera una query primero');
      return;
    }
    const url = generateGoogleUrl(generatedQuery);
    window.open(url, '_blank');
    addToHistory({
      query: generatedQuery,
      timestamp: new Date().toISOString(),
      url
    });
    toast.success('Abierto en Google');
  };

  const handleClear = () => {
    setParams({
      exactPhrase: '',
      site: '',
      filetype: '',
      intitle: '',
      inurl: '',
      intext: '',
      exclude: [],
      before: '',
      after: '',
      orTerms: []
    });
    toast('Query limpiada', { icon: '🗑️' });
  };

  const addExcludeTerm = (term) => {
    if (term && !params.exclude.includes(term)) {
      setParams(prev => ({
        ...prev,
        exclude: [...prev.exclude, term]
      }));
    }
  };

  const removeExcludeTerm = (term) => {
    setParams(prev => ({
      ...prev,
      exclude: prev.exclude.filter(t => t !== term)
    }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="query-builder"
    >
      <div className="builder-header">
        <h2>🔍 Constructor de Google Dorks</h2>
        <p>Combina operadores para crear búsquedas avanzadas</p>
      </div>

      <div className="builder-form">
        {/* Campos de entrada */}
        <div className="form-grid">
          <div className="form-group">
            <label>📝 Frase exacta</label>
            <input
              type="text"
              placeholder="Ej: seguridad de la información"
              value={params.exactPhrase}
              onChange={(e) => setParams(prev => ({ ...prev, exactPhrase: e.target.value }))}
            />
          </div>

          <div className="form-group">
            <label>🌐 Dominio (site:)</label>
            <input
              type="text"
              placeholder="Ej: github.com"
              value={params.site}
              onChange={(e) => setParams(prev => ({ ...prev, site: e.target.value }))}
            />
          </div>

          <div className="form-group">
            <label>📄 Tipo de archivo (filetype:)</label>
            <select
              value={params.filetype}
              onChange={(e) => setParams(prev => ({ ...prev, filetype: e.target.value }))}
            >
              <option value="">Ninguno</option>
              <option value="pdf">PDF</option>
              <option value="docx">DOCX</option>
              <option value="xlsx">XLSX</option>
              <option value="pptx">PPTX</option>
              <option value="txt">TXT</option>
              <option value="log">LOG</option>
              <option value="env">ENV</option>
            </select>
          </div>

          <div className="form-group">
            <label>📌 Título (intitle:)</label>
            <input
              type="text"
              placeholder="Ej: index of"
              value={params.intitle}
              onChange={(e) => setParams(prev => ({ ...prev, intitle: e.target.value }))}
            />
          </div>

          <div className="form-group">
            <label>🔗 URL (inurl:)</label>
            <input
              type="text"
              placeholder="Ej: login"
              value={params.inurl}
              onChange={(e) => setParams(prev => ({ ...prev, inurl: e.target.value }))}
            />
          </div>

          <div className="form-group">
            <label>📖 Texto (intext:)</label>
            <input
              type="text"
              placeholder="Ej: SQL syntax"
              value={params.intext}
              onChange={(e) => setParams(prev => ({ ...prev, intext: e.target.value }))}
            />
          </div>

          <div className="form-group">
            <label>📅 Después de (after:)</label>
            <input
              type="date"
              value={params.after}
              onChange={(e) => setParams(prev => ({ ...prev, after: e.target.value }))}
            />
          </div>

          <div className="form-group">
            <label>📅 Antes de (before:)</label>
            <input
              type="date"
              value={params.before}
              onChange={(e) => setParams(prev => ({ ...prev, before: e.target.value }))}
            />
          </div>
        </div>

        {/* Exclusiones */}
        <div className="form-group full-width">
          <label>🚫 Excluir términos</label>
          <div className="exclude-input">
            <input
              type="text"
              placeholder="Escribe y presiona Enter"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  addExcludeTerm(e.target.value);
                  e.target.value = '';
                }
              }}
            />
            <button onClick={() => {
              const input = document.querySelector('.exclude-input input');
              addExcludeTerm(input.value);
              input.value = '';
            }}>
              <Plus size={18} />
            </button>
          </div>
          <div className="exclude-tags">
            {params.exclude.map(term => (
              <span key={term} className="exclude-tag">
                -{term}
                <button onClick={() => removeExcludeTerm(term)}>×</button>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Preview de Query */}
      <div className="query-preview">
        <div className="preview-header">
          <h3>Query Generada</h3>
          {!validation.valid && (
            <div className="validation-errors">
              {validation.errors.map((error, idx) => (
                <span key={idx} className="error">⚠️ {error}</span>
              ))}
            </div>
          )}
        </div>
        <div className="query-display">
          <code>{generatedQuery || 'Completa los campos para generar tu query...'}</code>
        </div>
        <div className="query-actions">
          <button onClick={handleCopy} disabled={!generatedQuery}>
            <Copy size={18} />
            Copiar
          </button>
          <button onClick={handleOpenInGoogle} disabled={!generatedQuery} className="primary">
            <ExternalLink size={18} />
            Abrir en Google
          </button>
          <button onClick={handleClear} className="danger">
            <Trash2 size={18} />
            Limpiar
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default QueryBuilder;
```

---

## 🎨 ESTILOS CSS (QueryBuilder)

```css
/* src/components/QueryBuilder/QueryBuilder.css */
.query-builder {
  background: linear-gradient(135deg, var(--surface) 0%, var(--background) 100%);
  border: 1px solid rgba(0, 255, 65, 0.2);
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 8px 32px rgba(0, 255, 65, 0.1);
  backdrop-filter: blur(10px);
}

.builder-header {
  margin-bottom: 2rem;
}

.builder-header h2 {
  color: var(--primary);
  font-size: 1.8rem;
  margin-bottom: 0.5rem;
}

.builder-header p {
  color: var(--text-muted);
  font-size: 0.95rem;
}

.builder-form {
  margin-bottom: 2rem;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-group.full-width {
  grid-column: 1 / -1;
}

.form-group label {
  color: var(--text);
  font-weight: 600;
  font-size: 0.9rem;
}

.form-group input,
.form-group select {
  background: var(--background);
  border: 1px solid rgba(0, 255, 65, 0.3);
  border-radius: 8px;
  padding: 0.75rem 1rem;
  color: var(--text);
  font-size: 0.95rem;
  transition: all 0.3s ease;
}

.form-group input:focus,
.form-group select:focus {
  outline: none;
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(0, 255, 65, 0.1);
}

.form-group input::placeholder {
  color: var(--text-muted);
}

.exclude-input {
  display: flex;
  gap: 0.5rem;
}

.exclude-input input {
  flex: 1;
}

.exclude-input button {
  background: var(--primary);
  border: none;
  border-radius: 8px;
  padding: 0.75rem;
  cursor: pointer;
  color: var(--background);
  transition: all 0.3s ease;
}

.exclude-input button:hover {
  background: var(--accent);
  transform: scale(1.05);
}

.exclude-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.5rem;
}

.exclude-tag {
  background: rgba(255, 68, 68, 0.2);
  border: 1px solid var(--danger);
  border-radius: 20px;
  padding: 0.4rem 0.8rem;
  color: var(--danger);
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.exclude-tag button {
  background: none;
  border: none;
  color: var(--danger);
  cursor: pointer;
  font-size: 1.2rem;
  padding: 0;
  line-height: 1;
}

.query-preview {
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(0, 255, 65, 0.3);
  border-radius: 12px;
  padding: 1.5rem;
}

.preview-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.preview-header h3 {
  color: var(--primary);
  font-size: 1.2rem;
}

.validation-errors {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.validation-errors .error {
  color: var(--warning);
  font-size: 0.85rem;
}

.query-display {
  background: var(--background);
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
  min-height: 60px;
  display: flex;
  align-items: center;
}

.query-display code {
  color: var(--primary);
  font-family: 'Courier New', monospace;
  font-size: 1rem;
  word-break: break-all;
}

.query-actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.query-actions button {
  background: var(--surface);
  border: 1px solid rgba(0, 255, 65, 0.3);
  border-radius: 8px;
  padding: 0.75rem 1.5rem;
  color: var(--text);
  font-size: 0.9rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
}

.query-actions button:hover:not(:disabled) {
  background: rgba(0, 255, 65, 0.1);
  border-color: var(--primary);
  transform: translateY(-2px);
}

.query-actions button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.query-actions button.primary {
  background: var(--primary);
  color: var(--background);
  border-color: var(--primary);
}

.query-actions button.primary:hover:not(:disabled) {
  background: var(--accent);
  border-color: var(--accent);
}

.query-actions button.danger {
  border-color: var(--danger);
  color: var(--danger);
}

.query-actions button.danger:hover:not(:disabled) {
  background: rgba(255, 68, 68, 0.1);
}

@media (max-width: 768px) {
  .query-builder {
    padding: 1rem;
  }

  .form-grid {
    grid-template-columns: 1fr;
  }

  .query-actions {
    flex-direction: column;
  }

  .query-actions button {
    width: 100%;
    justify-content: center;
  }
}
```

---

## 📱 PÁGINA PRINCIPAL (Home)

```javascript
// src/pages/Home.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Search, BookOpen, History, Shield, AlertTriangle, Code } from 'lucide-react';

const Home = () => {
  const features = [
    {
      icon: <Search size={32} />,
      title: 'Constructor de Queries',
      description: 'Crea búsquedas avanzadas combinando operadores',
      link: '/builder',
      color: 'var(--primary)'
    },
    {
      icon: <BookOpen size={32} />,
      title: 'Catálogo de Operadores',
      description: 'Todos los operadores con ejemplos y sintaxis',
      link: '/operators',
      color: 'var(--accent)'
    },
    {
      icon: <Code size={32} />,
      title: 'Ejemplos Prácticos',
      description: 'Casos de uso reales listos para copiar',
      link: '/examples',
      color: 'var(--warning)'
    },
    {
      icon: <History size={32} />,
      title: 'Historial',
      description: 'Tus búsquedas guardadas localmente',
      link: '/history',
      color: 'var(--success)'
    },
    {
      icon: <Shield size={32} />,
      title: 'Modo Defensivo',
      description: 'Audita tu propia exposición digital',
      link: '/defensive',
      color: 'var(--primary)'
    },
    {
      icon: <AlertTriangle size={32} />,
      title: 'Guía Legal y Ética',
      description: 'Usa los dorks de forma responsable',
      link: '/about',
      color: 'var(--danger)'
    }
  ];

  return (
    <div className="home">
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="hero"
      >
        <h1>
          <span className="gradient-text">Google Dorks</span>
          <br />
          OSINT & Google Hacking
        </h1>
        <p className="subtitle">
          Herramienta profesional para búsquedas avanzadas, auditoría de seguridad
          e inteligencia de fuentes abiertas
        </p>
        <div className="hero-buttons">
          <Link to="/builder" className="btn-primary">
            <Search size={20} />
            Crear Query
          </Link>
          <Link to="/operators" className="btn-secondary">
            <BookOpen size={20} />
            Ver Operadores
          </Link>
        </div>
      </motion.section>

      <section className="features">
        <h2>Funcionalidades</h2>
        <div className="features-grid">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Link to={feature.link} className="feature-card">
                <div className="feature-icon" style={{ color: feature.color }}>
                  {feature.icon}
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="warning-banner">
        <AlertTriangle size={24} />
        <div>
          <h3>⚠️ Uso Ético y Legal</h3>
          <p>
            Esta herramienta es para fines educativos y auditorías autorizadas.
            El uso indebido puede constituir delitos informáticos.
            Consulta la <Link to="/about">guía legal completa</Link>.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;
```

---

## 🔧 HOOKS PERSONALIZADOS

### Hook para Historial

```javascript
// src/hooks/useSearchHistory.js
import { useState, useEffect } from 'react';

const STORAGE_KEY = 'google-dorks-history';

export function useSearchHistory() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error('Error parsing history:', e);
      }
    }
  }, []);

  const addToHistory = (item) => {
    const newHistory = [item, ...history].slice(0, 100); // Máximo 100 items
    setHistory(newHistory);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem(STORAGE_KEY);
  };

  const deleteItem = (timestamp) => {
    const newHistory = history.filter(item => item.timestamp !== timestamp);
    setHistory(newHistory);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory));
  };

  const exportHistory = () => {
    const dataStr = JSON.stringify(history, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `google-dorks-history-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const importHistory = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target.result);
        if (Array.isArray(imported)) {
          setHistory(imported);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(imported));
        }
      } catch (err) {
        console.error('Error importing history:', err);
      }
    };
    reader.readAsText(file);
  };

  return {
    history,
    addToHistory,
    clearHistory,
    deleteItem,
    exportHistory,
    importHistory
  };
}
```

---

## 🎯 PROMPT COMPLETO PARA IMPLEMENTACIÓN

```
Crea una aplicación web completa con React (usando Vite como build tool) que implemente una herramienta profesional de Google Dorks para OSINT y ciberseguridad.

## REQUISITOS TÉCNICOS:

### Stack:
- React 18+ con Vite
- JavaScript ES6+ (puedes usar TypeScript si lo prefieres)
- Tailwind CSS para estilos
- Framer Motion para animaciones
- Lucide React para iconos
- React Router DOM v6 para navegación
- react-hot-toast para notificaciones
- copy-to-clipboard para copiar al portapapeles

### Estructura de proyecto:
Organiza el código en carpetas: components/, pages/, hooks/, utils/, data/, context/, styles/

## FUNCIONALIDADES PRINCIPALES:

### 1. Página Home (/)
- Hero section con título "Google Dorks - OSINT & Google Hacking"
- Grid de 6 cards con enlaces a secciones principales:
  * Constructor de Queries
  * Catálogo de Operadores
  * Ejemplos Prácticos
  * Historial
  * Modo Defensivo
  * Guía Legal y Ética
- Banner de advertencia sobre uso ético

### 2. Catálogo de Operadores (/operators)
- Grid de cards con todos los operadores de Google Dorks
- Cada card debe mostrar:
  * Nombre del operador
  * Icono representativo
  * Descripción
  * Sintaxis correcta
  * Ejemplo práctico
  * Caso de uso
  * Badge indicando si es oficial o no oficial
- Filtros por categoría: Básicos, Avanzados, Todos
- Botón para copiar ejemplo al portapapeles

Operadores a incluir:
- Comillas ("") - coincidencia exacta
- site: - restricción de dominio
- filetype: - tipo de archivo
- intitle: - búsqueda en título
- inurl: - búsqueda en URL
- intext: - búsqueda en texto
- before: - fecha anterior
- after: - fecha posterior
- - (guion) - exclusión
- OR - conector booleano
- ext: - extensión de archivo
- allintitle: - todas las palabras en título
- allinurl: - todas las palabras en URL
- allintext: - todas las palabras en texto
- * - comodín
- AROUND(n) - proximidad de términos

### 3. Constructor de Queries (/builder)
Formulario interactivo con:
- Campos de entrada para cada operador:
  * Frase exacta (input text)
  * Dominio site: (input text)
  * Tipo de archivo filetype: (select con opciones: pdf, docx, xlsx, pptx, txt, log, env)
  * Título intitle: (input text)
  * URL inurl: (input text)
  * Texto intext: (input text)
  * Fecha después de after: (date picker)
  * Fecha antes de before: (date picker)
  * Términos a excluir (input con tags dinámicos)
- Preview en tiempo real de la query generada
- Validación de sintaxis (comillas balanceadas, operadores sin espacio)
- Botones de acción:
  * Copiar query al portapapeles
  * Abrir en Google (nueva pestaña)
  * Limpiar formulario
- Guardado automático en historial al abrir en Google

### 4. Galería de Ejemplos (/examples)
- Ejemplos categorizados:
  * Auditoría de Documentos Expuestos
  * Paneles de Acceso y Login
  * Subdominios Olvidados
  * Fugas en Terceros (GitHub, Trello, Google Docs)
  * Self-OSINT (Autoprotección Personal)
  * Huellas Tecnológicas y Errores
- Cada ejemplo incluye:
  * Título y descripción
  * Múltiples queries relacionadas
  * Explicación de cada query
  * Indicador de nivel de riesgo (low, medium, high, critical)
  * Botón para copiar cada query
  * Botón para abrir en Google

### 5. Historial de Búsquedas (/history)
- Lista de queries guardadas con timestamp
- Funciones:
  * Re-editar query (cargar en builder)
  * Copiar query
  * Abrir en Google
  * Eliminar item individual
  * Limpiar todo el historial
  * Exportar historial a JSON
  * Importar historial desde JSON
- Almacenamiento en localStorage

### 6. Modo Defensivo (/defensive)
- Queries pre-configuradas para auditoría propia
- Checklist de seguridad:
  * Verificar documentos expuestos
  * Revisar subdominios
  * Comprobar paneles de admin
  * Buscar en sitios de terceros
  * Self-OSINT personal
- Guía de protección contra dorks

### 7. Guía Legal y Ética (/about)
- Información sobre legalidad del uso
- Marco legal (RGPD, Código Penal español)
- Buenas prácticas
- Qué hacer si encuentras datos expuestos
- Enlaces a recursos oficiales

## DISEÑO Y UX:

### Tema visual:
- Tema oscuro con estética cybersecurity/hacker
- Colores principales:
  * Verde Matrix: #00ff41
  * Azul oscuro: #0a0e27
  * Cyan: #00d9ff
  * Background: #0d1117
  * Surface: #161b22
- Glassmorphism en cards y modales
- Bordes con glow verde sutil

### Animaciones:
- Fade-in en carga de páginas
- Hover effects en cards (lift + glow)
- Transiciones suaves entre estados
- Micro-interacciones en botones

### Responsive:
- Mobile-first
- Grid adaptativo
- Menú hamburguesa en móvil

### Componentes UI:
- Cards con glassmorphism
- Inputs con focus glow
- Botones con hover effects
- Toasts para notificaciones
- Tooltips explicativos
- Syntax highlighting para queries (fuente monospace)

## DATOS A INCLUIR:

### Operadores (mínimo 15):
Incluye todos los operadores mencionados arriba con descripciones completas, sintaxis, ejemplos y casos de uso.

### Ejemplos prácticos (mínimo 6 categorías):
1. Documentos expuestos (PDFs, Excel, Word)
2. Paneles de login y administración
3. Subdominios olvidados
4. Información en terceros (GitHub, Trello, Google Docs)
5. Self-OSINT personal
6. Errores y huellas tecnológicas

Cada categoría con 3-5 queries específicas y explicaciones.

## LÓGICA DE NEGOCIO:

### Generación de queries:
- Función que combina todos los parámetros del formulario
- Validación de sintaxis en tiempo real
- Generación de URL de Google con query encoded

### Historial:
- localStorage para persistencia
- Máximo 100 items
- Export/Import en JSON
- Timestamp de cada búsqueda

### Copiar al portapapeles:
- Usar navigator.clipboard.writeText()
- Fallback con execCommand si no está disponible
- Toast de confirmación

## INSTRUCCIONES DE IMPLEMENTACIÓN:

1. Inicializa el proyecto con Vite: `npm create vite@latest google-dorks-app -- --template react`
2. Instala dependencias: `npm install react-router-dom framer-motion lucide-react react-hot-toast copy-to-clipboard`
3. Configura Tailwind CSS
4. Crea la estructura de carpetas mencionada
5. Implementa los componentes en este orden:
   - Layout (Header, Footer)
   - Home page
   - Operators page
   - Query Builder (más complejo)
   - Examples page
   - History page
   - Defensive mode
   - About page
6. Implementa hooks personalizados (useSearchHistory)
7. Crea utilidades (queryGenerator, validators)
8. Añade datos (operatorsData, examplesData)
9. Estiliza con Tailwind + CSS custom para efectos especiales
10. Prueba todas las funcionalidades
11. Optimiza para producción

## ENTREGABLES:

- Código fuente completo y funcional
- README con instrucciones de instalación y uso
- Documentación de componentes
- Guía de despliegue (Vercel, Netlify, GitHub Pages)

## NOTAS IMPORTANTES:

- La app debe ser completamente funcional sin backend
- Todos los datos se almacenan en localStorage
- Las búsquedas reales se abren en Google.com
- El diseño debe ser moderno, profesional y con estética cybersecurity
- Incluye animaciones suaves pero no excesivas
- Asegura que sea responsive y accesible
- Valida todas las entradas del usuario
- Maneja errores gracefully

Genera el código completo de todos los archivos necesarios para que la aplicación funcione inmediatamente al ejecutar `npm install` y `npm run dev`.
```

---

## 🚀 COMANDOS DE INICIO RÁPIDO

```bash
# 1. Crear proyecto con Vite
npm create vite@latest google-dorks-app -- --template react

# 2. Navegar al proyecto
cd google-dorks-app

# 3. Instalar dependencias
npm install react-router-dom framer-motion lucide-react react-hot-toast copy-to-clipboard

# 4. Instalar Tailwind CSS
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# 5. Configurar tailwind.config.js
# (añadir paths a content)

# 6. Añadir directivas de Tailwind a src/index.css
# @tailwind base;
# @tailwind components;
# @tailwind utilities;

# 7. Ejecutar en desarrollo
npm run dev
```

---

## 📦 DEPENDENCIAS FINALES (package.json)

```json
{
  "name": "google-dorks-app",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.20.0",
    "framer-motion": "^10.16.0",
    "lucide-react": "^0.294.0",
    "react-hot-toast": "^2.4.1",
    "copy-to-clipboard": "^3.3.3"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.2.0",
    "vite": "^5.0.0",
    "tailwindcss": "^3.3.0",
    "postcss": "^8.4.32",
    "autoprefixer": "^10.4.16"
  }
}
```

---

## ✅ CHECKLIST DE FUNCIONALIDADES

- [x] Catálogo completo de 15+ operadores
- [x] Constructor de queries interactivo
- [x] Preview en tiempo real
- [x] Validación de sintaxis
- [x] Copiar al portapapeles
- [x] Abrir en Google
- [x] Galería de 6+ categorías de ejemplos
- [x] Historial con localStorage
- [x] Export/Import de historial
- [x] Modo defensivo
- [x] Guía legal y ética
- [x] Diseño responsive
- [x] Animaciones con Framer Motion
- [x] Tema oscuro cybersecurity
- [x] Glassmorphism y efectos visuales
- [x] Toasts de notificación
- [x] Tooltips explicativos

---

Este plan completo te proporciona todo lo necesario para construir una aplicación profesional de Google Dorks con React. El prompt detallado al final puede usarse directamente con asistentes de IA (como yo) para generar el código completo de cada componente.