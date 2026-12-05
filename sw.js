/* 면접 구술 트레이너 — 오프라인 캐시 (항상 최신 파일을 먼저 받고, 인터넷이 없을 때만 저장본 사용) */
var CACHE="hafs-trainer-v10";
var FILES=["./","index.html","icon-180.png","icon-512.png","manifest.webmanifest"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(CACHE).then(function(c){return Promise.all(FILES.map(function(f){return fetch(f,{cache:"no-store"}).then(function(r){if(r.ok)return c.put(f,r)})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){
 var u=new URL(e.request.url);
 if(e.request.method!=="GET"||u.origin!==location.origin||u.pathname.indexOf("version.json")>=0)return;
 e.respondWith(fetch(e.request.url,{cache:"no-store"}).then(function(r){
  if(r&&r.ok){var cp=r.clone();caches.open(CACHE).then(function(c){c.put(e.request,cp)})}
  return r;
 }).catch(function(){return caches.match(e.request,{ignoreSearch:true}).then(function(m){return m||caches.match("index.html")})}));
});
