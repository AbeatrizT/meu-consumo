// Funciona sem internet. O GitHub Actions troca VERSAO_LOCAL pelo código do commit,
// então cada publicação nova atualiza o programa sozinha.
const PREFIXO = "meu-consumo-";
const CACHE = PREFIXO + "8-VERSAO_LOCAL";
const ARQUIVOS = ["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(ARQUIVOS.map(a => new Request(a, {cache: "reload"}))))
    .then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIXO) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const chave = e.request.mode === "navigate" ? "./" : e.request;
    const salvo = await c.match(chave, {ignoreSearch: true});
    if (salvo) return salvo;
    // Se a cópia sumiu do aparelho, busca na internet e guarda de novo.
    const nova = await fetch(e.request);
    if (nova.ok) await c.put(chave, nova.clone());
    return nova;
  }));
});
