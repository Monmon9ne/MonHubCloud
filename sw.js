self.addEventListener("install", e => {
  self.skipWaiting()
})

self.addEventListener("activate", e => {
  self.clients.claim()
})

setInterval(() => {
  fetch("/ping", { method: "POST" }).catch(()=>{})
}, 1000)
