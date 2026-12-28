"use strict";(()=>{self.addEventListener("fetch",t=>{let{request:e}=t;e.mode!=="navigate"||e.method!=="GET"||!e.url.startsWith(self.registration.scope)||t.respondWith(fetch(e).catch(()=>new Response(`<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Project Siege \xB7 Offline</title><style>
body{display:grid;min-height:100dvh;margin:0;place-items:center;background:#08131c;color:#eef1ec;font:17px/1.5 system-ui}
main{max-width:29rem;padding:2rem}b{color:#ff9b55;letter-spacing:.14em}
a{display:inline-block;padding:.8em 1.6em;background:#ff9b55;color:#10161b;text-decoration:none;font-weight:700}
</style><main><b>PROJECT SIEGE</b><h1>Connection lost</h1><p>Reconnect to load the game. Your settings are saved on this device.</p><a href="">Try again</a></main></html>`,{status:503,headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store"}})))});})();
