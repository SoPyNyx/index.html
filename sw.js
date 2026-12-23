var C="maktabty-v1";
self.addEventListener("install",function(){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(clients.claim())});
/* network first, so updates show; saved copy when offline */
self.addEventListener("fetch",function(e){var r=e.request,u=new URL(r.url);
  if(r.method!="GET"||!(u.origin==location.origin||/cdnjs\.cloudflare\.com|fonts\.(googleapis|gstatic)\.com/.test(u.host)))return;
  e.respondWith(fetch(r,u.origin==location.origin?{cache:"no-cache"}:{}).then(function(res){
    if(res.status==200){var copy=res.clone();caches.open(C).then(function(c){c.put(r,copy)})}return res
  }).catch(function(){return caches.match(r).then(function(m){return m||Response.error()})}))});
