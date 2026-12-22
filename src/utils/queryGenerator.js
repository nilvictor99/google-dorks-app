const OPERATORS_WITH_VALUE = [
  'site',
  'filetype',
  'ext',
  'intitle',
  'inurl',
  'intext',
  'before',
  'after',
  'allintitle',
  'allinurl',
  'allintext',
];

const clean = (value) => String(value ?? '').trim().replace(/\s+/g, ' ');
const list = (value) =>
  Array.isArray(value) ? value.map(clean).filter(Boolean) : clean(value) ? [clean(value)] : [];

export function generateQuery(params = {}) {
  const parts = [];

  if (clean(params.exactPhrase)) parts.push(`"${clean(params.exactPhrase)}"`);
  if (clean(params.site)) parts.push(`site:${clean(params.site)}`);
  if (clean(params.filetype)) parts.push(`filetype:${clean(params.filetype)}`);
  if (clean(params.ext)) parts.push(`ext:${clean(params.ext)}`);
  if (clean(params.intitle)) parts.push(`intitle:"${clean(params.intitle)}"`);
  if (clean(params.inurl)) parts.push(`inurl:${clean(params.inurl)}`);
  if (clean(params.intext)) parts.push(`intext:"${clean(params.intext)}"`);

  list(params.orTerms).forEach((term) => parts.push(`"${term}"`));
  list(params.exclude).forEach((term) => parts.push(`-${term}`));

  if (clean(params.after)) parts.push(`after:${clean(params.after)}`);
  if (clean(params.before)) parts.push(`before:${clean(params.before)}`);

  return parts.join(' ');
}

export function generateGoogleUrl(query) {
  return `https://www.google.com/search?q=${encodeURIComponent(query)}`;
}

export function validateQuery(query) {
  const errors = [];
  const value = String(query ?? '');

  const quotes = (value.match(/"/g) || []).length;
  if (quotes % 2 !== 0) errors.push('Las comillas no están balanceadas.');

  const pattern = new RegExp(`\\b(${OPERATORS_WITH_VALUE.join('|')}):\\s`, 'g');
  for (const match of value.matchAll(pattern)) {
    errors.push(`El operador ${match[1]}: no admite espacio después de los dos puntos.`);
  }

  const emptyOperator = new RegExp(`\\b(${OPERATORS_WITH_VALUE.join('|')}):(?=\\s|$)`);
  if (emptyOperator.test(value)) errors.push('Hay un operador sin valor.');

  for (const match of value.matchAll(/\b(?:before|after):(\S+)/g)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(match[1])) {
      errors.push('Las fechas deben usar el formato AAAA-MM-DD.');
      break;
    }
  }

  if (/\bor\b/i.test(value) && !/\bOR\b/.test(value)) {
    errors.push('Escribe OR en mayúsculas para usar el conector booleano.');
  }

  return { valid: errors.length === 0, errors };
}

export function tokenizeQuery(query) {
  const parts = String(query ?? '').match(/"[^"]*"|\S+/g) || [];
  return parts.map((text) => {
    if (text.startsWith('"')) return { text, type: 'str' };
    if (text === 'OR') return { text, type: 'bool' };
    if (text.startsWith('-')) return { text, type: 'neg' };
    if (new RegExp(`^(${OPERATORS_WITH_VALUE.join('|')}):`).test(text)) {
      return { text, type: 'op' };
    }
    return { text, type: 'plain' };
  });
}
