export const pages = [
  { key: 'accueil', path: '', label: 'Accueil', height: 8047 },
  { key: 'formations', path: 'formations', label: 'Formations', height: 5034 },
  { key: 'actualites', path: 'actualites', label: 'Actualités', height: 3394 },
  { key: 'a-propos', path: 'a-propos', label: 'À propos', height: 7001 },
  { key: 'partenariat', path: 'partenariat', label: 'Partenariat', height: 6696 },
  { key: 'contact', path: 'contact', label: 'Contact', height: 3980 },
  { key: 'formation-529-9863', path: 'formations/apd', label: 'APD', height: 5860 },
  { key: 'formation-529-9240', path: 'formations/dfe', label: 'DFE', height: 5903 },
  { key: 'formation-529-8275', path: 'formations/dbe', label: 'DBE', height: 5755 },
  { key: 'formation-529-8664', path: 'formations/rsiot', label: 'RSIoT', height: 6387 },
  { key: 'formation-529-9612', path: 'formations/assc', label: 'ASSC', height: 5860 },
  { key: 'formation-529-10066', path: 'formations/abd', label: 'ABD', height: 5601 },
  { key: 'formation-514-6434', path: 'formations/ema', label: 'EMA', height: 5860 },
  { key: 'formation-529-10109', path: 'formations/eea', label: 'EEA', height: 6053 },
  { key: 'formation-529-9067', path: 'formations/cpa', label: 'CPA', height: 5860 },
  { key: 'formation-529-10313', path: 'formations/fca', label: 'FCA', height: 5860 },
];

export function sitePath(folder) {
  return location.protocol === 'file:' ? folder + 'index.html' : folder;
}

export function pageLink(page) {
  return sitePath('./' + (page.path ? page.path + '/' : ''));
}

