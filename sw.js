/* ============================================================================
 * Service worker de l'application « Analyse du chiffre d'affaires » (GTA ASSURANCES)
 * Rôle : rendre l'outil installable comme une application.
 * Sécurité : AUCUNE mise en cache de l'outil, des fichiers ni des données.
 *   - Chaque ouverture recharge l'outil depuis GitHub : les mises à jour et l'arrêt
 *     à distance (config.json) s'appliquent immédiatement, même dans l'application.
 *   - Seules les ouvertures de page sont surveillées : sans connexion, une page
 *     « Connexion requise » s'affiche. Toutes les autres requêtes passent sans intervention.
 * ========================================================================== */
const VERSION = 'ca-gta-1.2';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k);   // ne rien garder d'une version antérieure
  await self.clients.claim();
})()));
const OFFLINE = `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Connexion requise</title><style>
html,body{height:100%;margin:0}body{display:grid;place-items:center;font-family:Segoe UI,Calibri,Arial,sans-serif;background:#FBF7F3;color:#2B2420}
.c{max-width:440px;padding:36px 34px;text-align:center;background:#fff;border:1px solid #E6DFD8;border-radius:18px;box-shadow:0 24px 50px -24px rgba(74,30,5,.35)}
.i{width:64px;height:64px;margin:0 auto 18px;border-radius:18px;background:linear-gradient(155deg,#7A3D12,#4A1E05);display:grid;place-items:center}
h1{margin:0 0 10px;font-size:22px;color:#4A1E05}p{margin:0 0 22px;line-height:1.55;color:#5C534C;font-size:14.5px}
a{display:inline-block;padding:11px 22px;border-radius:11px;background:linear-gradient(180deg,#F79B2E,#D46F00);color:#fff;font-weight:600;text-decoration:none}
</style></head><body><div class="c"><div class="i"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M2 8.8a15 15 0 0 1 20 0M5 12.6a10 10 0 0 1 14 0M8.5 16.4a5 5 0 0 1 7 0M12 20h.01"/></svg></div>
<h1>Connexion requise</h1><p>L'application <b>Analyse du chiffre d'affaires</b> a besoin d'une connexion internet pour s'ouvrir. Vos fichiers restent sur votre poste.</p><a href="./">Réessayer</a></div></body></html>`;
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;               // requêtes ordinaires : aucune intervention
  e.respondWith(fetch(e.request).catch(() => new Response(OFFLINE, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; img-src data:" } })));
});
