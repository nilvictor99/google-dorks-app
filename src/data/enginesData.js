export const engineCategories = [
  { id: 'all', label: 'Todos' },
  { id: 'servidores', label: 'Servidores' },
  { id: 'dorks', label: 'Dorks' },
  { id: 'wifi', label: 'Wi-Fi' },
  { id: 'codigo', label: 'Código' },
  { id: 'emails', label: 'Emails' },
  { id: 'certificados', label: 'Certificados' },
  { id: 'web', label: 'Web' },
  { id: 'infraestructura', label: 'Infraestructura' },
  { id: 'superficie', label: 'Superficie' },
  { id: 'fugas', label: 'Fugas' },
  { id: 'osint', label: 'OSINT' },
  { id: 'threat', label: 'Threat intel' },
  { id: 'vulns', label: 'Vulns' },
];

export const categoryLabels = Object.fromEntries(
  engineCategories.filter((item) => item.id !== 'all').map((item) => [item.id, item.label]),
);

export const enginesData = [
  {
    id: 'shodan',
    name: 'Shodan',
    url: 'https://shodan.io',
    category: 'servidores',
    icon: 'Server',
    what: 'Dispositivos conectados (IoT, cámaras)',
    description:
      'Motor de búsqueda de dispositivos conectados a internet. Permite encontrar IoT, cámaras, routers, servidores y otros dispositivos expuestos con sus puertos abiertos y servicios.',
  },
  {
    id: 'censys',
    name: 'Censys',
    url: 'https://censys.com',
    category: 'servidores',
    icon: 'ScanSearch',
    what: 'Hosts, servicios y certificados',
    description:
      'Plataforma de búsqueda de hosts, servicios y certificados SSL/TLS en internet. Ideal para mapear la superficie de ataque y analizar la exposición de infraestructura.',
  },
  {
    id: 'zoomeye',
    name: 'ZoomEye',
    url: 'https://zoomeye.ai',
    category: 'servidores',
    icon: 'Eye',
    what: 'Dispositivos y servicios expuestos',
    description:
      'Buscador de dispositivos y servicios expuestos en internet, desarrollado por Knownsec. Similar a Shodan, enfocado en reconocimiento de activos de red.',
  },
  {
    id: 'fofa',
    name: 'FOFA',
    url: 'https://fofa.info',
    category: 'servidores',
    icon: 'Globe',
    what: 'Activos expuestos en internet',
    description:
      'Motor de búsqueda de activos expuestos en internet. Permite filtrar por IP, dominio, puerto, servicio y más. Muy usado en OSINT y pentesting.',
  },
  {
    id: 'google',
    name: 'Google',
    url: 'https://google.com',
    category: 'dorks',
    icon: 'Search',
    what: 'Dorks e información expuesta',
    description:
      'Usando Google Dorks (operadores avanzados de búsqueda como site:, filetype:, inurl:), permite encontrar información expuesta, archivos sensibles, paneles de login y datos filtrados.',
  },
  {
    id: 'wigle',
    name: 'WiGLE',
    url: 'https://wigle.net',
    category: 'wifi',
    icon: 'Wifi',
    what: 'Mapa de redes Wi-Fi',
    description:
      'Base de datos mundial de redes Wi-Fi geolocalizadas. Permite mapear redes inalámbricas, identificar SSIDs, tipos de cifrado y ubicaciones físicas.',
  },
  {
    id: 'grep-app',
    name: 'Grep.app',
    url: 'https://grep.app',
    category: 'codigo',
    icon: 'Code2',
    what: 'Código público en GitHub',
    description:
      'Buscador de código público en repositorios de GitHub. Permite encontrar fragmentos de código, credenciales hardcodeadas, API keys y configuraciones sensibles.',
  },
  {
    id: 'searchcode',
    name: 'SearchCode',
    url: 'https://searchcode.com',
    category: 'codigo',
    icon: 'FileCode2',
    what: 'Fragmentos de código fuente',
    description:
      'Motor de búsqueda de fragmentos de código fuente en múltiples repositorios (GitHub, GitLab, Bitbucket). Útil para encontrar código expuesto o vulnerabilidades en librerías.',
  },
  {
    id: 'publicwww',
    name: 'PublicWWW',
    url: 'https://publicwww.com',
    category: 'codigo',
    icon: 'Braces',
    what: 'Código HTML y JS de webs',
    description:
      'Buscador de código HTML y JavaScript de sitios web. Permite encontrar sitios que usan ciertas tecnologías, scripts, trackers o código específico.',
  },
  {
    id: 'hunter',
    name: 'Hunter.io',
    url: 'https://hunter.io',
    category: 'emails',
    icon: 'AtSign',
    what: 'Emails de un dominio',
    description:
      'Herramienta para encontrar direcciones de email asociadas a un dominio. Útil para OSINT y reconocimiento de personal de una organización, siempre con autorización.',
  },
  {
    id: 'crt-sh',
    name: 'crt.sh',
    url: 'https://crt.sh',
    category: 'certificados',
    icon: 'ShieldCheck',
    what: 'Certificados SSL y subdominios',
    description:
      'Buscador de certificados SSL/TLS públicos (Certificate Transparency Logs). Permite descubrir subdominios, dominios asociados y certificados emitidos para un dominio objetivo.',
  },
  {
    id: 'urlscan',
    name: 'URLScan',
    url: 'https://urlscan.io',
    category: 'web',
    icon: 'ScanLine',
    what: 'Analiza webs y URLs',
    description:
      'Analiza URLs y sitios web capturando screenshots, DOM, requests y recursos. Permite inspeccionar el comportamiento de una web sin visitarla directamente.',
  },
  {
    id: 'onyphe',
    name: 'Onyphe',
    url: 'https://onyphe.io',
    category: 'infraestructura',
    icon: 'Network',
    what: 'IPs, dominios y ASN',
    description:
      'Motor de búsqueda de ciberdefensa que recopila datos sobre IPs, dominios, ASN, certificados y más. Ofrece información de inteligencia sobre infraestructura de red.',
  },
  {
    id: 'netlas',
    name: 'Netlas',
    url: 'https://netlas.io',
    category: 'superficie',
    icon: 'Target',
    what: 'Mapa de superficie de ataque',
    description:
      'Plataforma de inteligencia que mapea la superficie de ataque de organizaciones. Permite descubrir activos expuestos, servicios y vulnerabilidades en la infraestructura.',
  },
  {
    id: 'fullhunt',
    name: 'FullHunt',
    url: 'https://fullhunt.io',
    category: 'superficie',
    icon: 'Crosshair',
    what: 'Activos externos de empresas',
    description:
      'Buscador de activos externos de empresas. Permite identificar dominios, subdominios, IPs y servicios expuestos pertenecientes a una organización.',
  },
  {
    id: 'leakix',
    name: 'LeakIX',
    url: 'https://leakix.net',
    category: 'fugas',
    icon: 'Database',
    what: 'Servicios mal configurados',
    description:
      'Buscador de servicios mal configurados y datos filtrados en internet. Detecta bases de datos expuestas, servicios sin autenticación y configuraciones inseguras.',
  },
  {
    id: 'intelx',
    name: 'Intelligence X',
    url: 'https://intelx.io',
    category: 'osint',
    icon: 'Archive',
    what: 'Filtraciones y documentos',
    description:
      'Motor de búsqueda de inteligencia que indexa filtraciones de datos, documentos, emails, paste sites y la dark web. Herramienta clave para investigar brechas de seguridad.',
  },
  {
    id: 'greynoise',
    name: 'GreyNoise Visualizer',
    url: 'https://viz.greynoise.io',
    category: 'threat',
    icon: 'Activity',
    what: 'IPs que escanean internet',
    description:
      'Plataforma que identifica IPs que escanean internet de forma masiva. Permite diferenciar entre ruido de fondo (scanners automáticos) y ataques dirigidos reales.',
  },
  {
    id: 'pulsedive',
    name: 'PulseDive',
    url: 'https://pulsedive.com',
    category: 'threat',
    icon: 'Gauge',
    what: 'Reputación de IPs y dominios',
    description:
      'Plataforma de inteligencia de amenazas que analiza la reputación de IPs, dominios, URLs y hashes. Agrega datos de múltiples fuentes de threat intel.',
  },
  {
    id: 'vulners',
    name: 'Vulners',
    url: 'https://vulners.com',
    category: 'vulns',
    icon: 'Bug',
    what: 'CVEs y exploits conocidos',
    description:
      'Base de datos de vulnerabilidades (CVEs), exploits, advisories y parches. Permite buscar vulnerabilidades conocidas y sus exploits asociados para auditorías de seguridad.',
  },
];