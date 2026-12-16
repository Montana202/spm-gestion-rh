'use strict';
const scope = self.registration.scope;
const prefix = 'spm-rh-dev-v1-' + scope + '-';
const cacheName = prefix + '1.2.4-dev.12-be2dcb4dafd7fa08';
const assets = ['index.html','manifest.webmanifest','icons/icon-180.png','icons/icon-192.png','icons/icon-512.png','icons/icon.svg','firebase-dev.js'].map(a => new URL(a, scope).href);
self.addEventListener('install', event => {
 event.waitUntil(caches.open(cacheName).then(c => c.addAll(assets.map(a=>new Request(a,{cache:'reload'})))));
});
self.addEventListener('message',e=>{if(e.data==='activate')e.waitUntil(self.skipWaiting())});
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==cacheName)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(event.request.method!=='GET'||!url.href.startsWith(scope))return;
 url.search='';url.hash='';
 const target=url.href===scope?assets[0]:url.href;
 if(!assets.includes(target))return;
 event.respondWith(caches.open(cacheName).then(async c=>(await c.match(target))||fetch(event.request)));
});
