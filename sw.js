// Guarda o app inteiro no aparelho; depois da primeira abertura não usa internet.
// Mude VERSAO sempre que alterar algum arquivo, para os celulares atualizarem.
const VERSAO = 'lh-escala-1';
const ARQUIVOS = ['./', 'index.html', 'manifest.json', 'xlsx.full.min.js',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png',
  ...[500, 600, 700].map(p => `fonts/oswald-latin-${p}-normal.woff2`),
  ...[400, 500, 600].map(p => `fonts/ibm-plex-mono-latin-${p}-normal.woff2`)];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSAO)
    .then(c => c.addAll(ARQUIVOS.map(a => new Request(a, {cache: 'reload'}))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('lh-escala-') && k !== VERSAO).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, {ignoreSearch: true})
    .then(r => r || (e.request.mode === 'navigate' ? caches.match('index.html') : fetch(e.request))));
});
