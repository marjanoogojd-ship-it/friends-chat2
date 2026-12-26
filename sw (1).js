self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
const APP="./indexr%20(1)%20(1).html";
self.addEventListener("notificationclick",e=>{
  e.notification.close();
  e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(list=>{
    const open=list.find(c=>c.url.startsWith(new URL(APP,self.location).href));
    return open?open.focus():clients.openWindow(APP);
  }));
});
