export const examplesData = [
  {
    id: 'exposed-docs',
    category: 'Documentos expuestos',
    title: 'Documentos publicados sin querer',
    description: 'Localiza archivos internos, presupuestos y memorias indexados en tu dominio.',
    risk: 'high',
    icon: 'FileWarning',
    queries: [
      {
        label: 'PDFs del dominio',
        query: 'site:ejemplo.com filetype:pdf',
        explanation: 'Lista los PDF indexados por Google dentro del dominio.',
      },
      {
        label: 'Marcas de confidencialidad',
        query: 'site:ejemplo.com filetype:pdf ("uso interno" OR "confidencial")',
        explanation: 'Filtra documentos que contienen palabras de restricción.',
      },
      {
        label: 'Formatos ofimáticos',
        query: 'site:ejemplo.com (filetype:xlsx OR filetype:docx OR filetype:pptx)',
        explanation: 'Busca hojas de cálculo, documentos y presentaciones.',
      },
    ],
  },
  {
    id: 'login-panels',
    category: 'Paneles de acceso',
    title: 'Login y administración indexados',
    description: 'Comprueba qué interfaces de administración son visibles públicamente.',
    risk: 'critical',
    icon: 'ShieldAlert',
    queries: [
      {
        label: 'Rutas de acceso',
        query: 'site:ejemplo.com (inurl:login OR inurl:admin OR inurl:wp-admin)',
        explanation: 'Busca URLs habituales de paneles de acceso.',
      },
      {
        label: 'Listados de directorios',
        query: 'site:ejemplo.com intitle:"index of"',
        explanation: 'Detecta servidores que muestran el contenido de sus carpetas.',
      },
      {
        label: 'Parámetros sensibles en URLs',
        query: 'site:ejemplo.com inurl:"token=" OR inurl:"api_key="',
        explanation: 'Encuentra URLs indexadas con parámetros que deberían ocultarse.',
      },
    ],
  },
  {
    id: 'subdomains',
    category: 'Subdominios olvidados',
    title: 'Subdominios y entornos de prueba',
    description: 'Descubre dominios secundarios que nadie recuerda haber publicado.',
    risk: 'medium',
    icon: 'Network',
    queries: [
      {
        label: 'Excluir www',
        query: 'site:ejemplo.com -site:www.ejemplo.com',
        explanation: 'Muestra resultados del dominio salvo la web principal.',
      },
      {
        label: 'Sin www en la ruta',
        query: 'site:ejemplo.com -inurl:www',
        explanation: 'Alternativa para filtrar subdominios.',
      },
      {
        label: 'Entornos de desarrollo',
        query: 'site:ejemplo.com (inurl:dev OR inurl:staging OR inurl:test)',
        explanation: 'Localiza entornos que suelen tener menos controles.',
      },
    ],
  },
  {
    id: 'third-party',
    category: 'Fugas en terceros',
    title: 'Información fuera de tu dominio',
    description: 'Revisa lo que ha quedado en GitHub, Trello o documentos compartidos.',
    risk: 'high',
    icon: 'ExternalLink',
    queries: [
      {
        label: 'Repositorios públicos',
        query: 'site:github.com "ejemplo.com"',
        explanation: 'Busca menciones del dominio en repositorios públicos.',
      },
      {
        label: 'Google Docs compartidos',
        query: 'site:docs.google.com "ejemplo.com"',
        explanation: 'Detecta documentos accesibles mediante enlace.',
      },
      {
        label: 'Tableros públicos',
        query: 'site:trello.com "ejemplo"',
        explanation: 'Encuentra tableros con información de la organización.',
      },
    ],
  },
  {
    id: 'self-osint',
    category: 'Autoprotección personal',
    title: 'Self-OSINT: qué dice Google de ti',
    description: 'Verifica tu propia exposición digital y corrígela si procede.',
    risk: 'low',
    icon: 'UserRound',
    queries: [
      {
        label: 'Nombre completo',
        query: '"Tu Nombre Completo"',
        explanation: 'Busca coincidencias exactas de tu nombre.',
      },
      {
        label: 'Correo electrónico',
        query: '"tu.correo@ejemplo.com"',
        explanation: 'Comprueba dónde se ha publicado tu dirección.',
      },
      {
        label: 'Teléfono en dos formatos',
        query: '"600 000 000" OR "600000000"',
        explanation: 'Busca tu número con y sin espacios.',
      },
      {
        label: 'Perfil profesional',
        query: '"Tu Nombre" site:linkedin.com/in',
        explanation: 'Localiza tu perfil público.',
      },
    ],
  },
  {
    id: 'tech-fingerprints',
    category: 'Huellas tecnológicas',
    title: 'Errores y archivos que delatan tecnología',
    description: 'Detecta información técnica públicamente visible en la web.',
    risk: 'critical',
    icon: 'Bug',
    queries: [
      {
        label: 'Errores SQL visibles',
        query: 'site:ejemplo.com intext:"SQL syntax"',
        explanation: 'Localiza mensajes de error de base de datos indexados.',
      },
      {
        label: 'Backups y logs',
        query: 'site:ejemplo.com (ext:log OR ext:bak OR ext:old)',
        explanation: 'Busca archivos sensibles que no deberían estar publicados.',
      },
      {
        label: 'Ficheros de configuración',
        query: 'site:ejemplo.com filetype:env',
        explanation: 'Comprueba si hay archivos de entorno accesibles.',
      },
    ],
  },
];

export const defensiveChecklist = [
  {
    id: 'docs',
    label: 'Revisar documentos expuestos en mi dominio',
    detail: 'PDF, DOCX y XLSX indexados que contengan datos internos.',
  },
  {
    id: 'subdomains',
    label: 'Verificar subdominios y entornos de prueba',
    detail: 'Excluye www y busca dev, staging o test.',
  },
  {
    id: 'panels',
    label: 'Comprobar paneles de administración',
    detail: 'Rutas de login y listados de directorios visibles.',
  },
  {
    id: 'third-party',
    label: 'Buscar fugas en sitios de terceros',
    detail: 'Repositorios, tableros y documentos compartidos.',
  },
  {
    id: 'self',
    label: 'Hacer self-OSINT personal',
    detail: 'Nombre, correo, teléfono y perfiles públicos.',
  },
];

export const riskLabels = {
  low: { label: 'Bajo', className: 'badge-ok' },
  medium: { label: 'Medio', className: 'badge-info' },
  high: { label: 'Alto', className: 'badge-warn' },
  critical: { label: 'Crítico', className: 'badge-danger' },
};
