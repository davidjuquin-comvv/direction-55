/* Direction 55 : fonctionne hors ligne (sauf les salles en ligne). Changez VERSION à chaque mise en ligne importante. */
const VERSION='d55-v2';
const SHELL=[
  './',
  './index.html',
  './manifest.webmanifest',
  './logo/icon-192.png',
  './logo/icon-512.png',
  './logo/icon-maskable-512.png',
  './fonts/Archivo-20ba07.woff2',
  './fonts/Archivo-79dc5e.woff2',
  './fonts/Inter-8143a9.woff2',
  './fonts/Inter-e3f2b0.woff2',
  './fonts/LilitaOne-ad69fd.woff2',
  './fonts/LilitaOne-ed4978.woff2',
  './fonts/Nunito-012b61.woff2',
  './fonts/Nunito-798ec6.woff2',
  './fonts/fonts.css',
  "./lib/mqtt.min.js",
  "./logo/apple-touch-icon.png",
  "./logo/icone-55.png",
  "./logo/icone.svg",
  "./logo/logo-55.png",
  "./portraits/anasse-kazib.png",
  "./portraits/bernard-cazeneuve.png",
  "./portraits/bruno-retailleau.png",
  "./portraits/david-lisnard.png",
  "./portraits/delphine-batho.png",
  "./portraits/dominique-de-villepin.png",
  "./portraits/edouard-philippe.png",
  "./portraits/eric-zemmour.png",
  "./portraits/fabien-roussel.png",
  "./portraits/florian-philippot.png",
  "./portraits/francis-lalanne.png",
  "./portraits/gabriel-attal.png",
  "./portraits/jean-luc-melenchon.png",
  "./portraits/juan-branco.png",
  "./portraits/marine-le-pen.png",
  "./portraits/nathalie-arthaud.png",
  "./portraits/nicolas-dupont-aignan.png",
  "./portraits/raphael-glucksmann.png",
  "./portraits/teddy-riner.png",
  "./portraits/xavier-bertrand.png",
  "./sons/marseillaise-finale.mp3",
  "./sons/marseillaise-intro.mp3",
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);if(u.protocol!=='https:'&&u.hostname!=='localhost')return;
  /* La page : d'abord le réseau (pour avoir la dernière version), sinon la copie gardée. */
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(VERSION).then(k=>k.put('./index.html',c));return res}).catch(()=>caches.match('./index.html')));return}
  /* Le reste (images, sons, polices) : la copie gardée tout de suite, mise à jour en arrière-plan. */
  const same=u.origin===location.origin,font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(!same&&!font)return;
  e.respondWith(caches.open(VERSION).then(k=>k.match(r).then(hit=>{const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque'))k.put(r,res.clone());return res}).catch(()=>hit);return hit||net})));
});
