// 通知を出すためだけの係。ページの写しは持たない（古い版が残らないように）
const TITLE='ポケットLLM',SAY={boot:'起動の作業が終わりました。開いて確かめてください',reply:'モデルから返事があります',test:'試しの通知です。届いています'};
const read=()=>new Promise(ok=>{let q;try{q=indexedDB.open('pocket-llm-pics',1)}catch{return ok('')}
  q.onupgradeneeded=()=>q.result.createObjectStore('pics');q.onerror=()=>ok('');
  q.onsuccess=()=>{const db=q.result;try{const r=db.transaction('pics').objectStore('pics').get('bell-state');r.onsuccess=()=>{ok(r.result||'');db.close()};r.onerror=()=>ok('')}catch{ok('')}}});
addEventListener('install',()=>skipWaiting());
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('push',e=>e.waitUntil(Promise.race([read(),new Promise(r=>setTimeout(r,1500,''))]).then(k=>registration.showNotification(TITLE,{body:SAY[k]||SAY.reply,tag:'pocket',renotify:true,icon:'icon-180.png'}))));
addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>L[0]?L[0].focus():clients.openWindow('./')))});
