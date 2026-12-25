// Always loads from the internet, so store updates show at once.
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>new Response('<h2 style="font-family:sans-serif;text-align:center">You are offline. Check your internet and try again.</h2>',{headers:{'Content-Type':'text/html'}})))});
