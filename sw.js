
const prefix = 'hanami:' + self.registration.scope + ':'
const key = prefix + '63cfef5185d7'
const assets = ["./flower.svg","./hanami.wasm","./icon-192.png","./icon-512.png","./","./manifest.webmanifest","./art/court.webp","./art/crane.webp","./art/moon.webp","./art/sakura-tall.webp","./art/sakura.webp","./assets/card-scene-sCA7rYjG.js","./assets/dm-sans-latin-wght-normal-DZLx6dj7.woff2","./assets/dm-serif-display-latin-400-normal-PZaWxF7G.woff2","./assets/index-Cx1OylcG.js","./assets/index-DUzv0Mbf.css","./assets/lora-latin-wght-normal-BpxNguqv.woff2","./assets/personal-DUL0jpv1.js","./audio/spring.mp3","./audio/stream.mp3","./licenses/AssemblyScript.txt","./licenses/DM-Sans.txt","./licenses/DM-Serif-Display.txt","./licenses/Go.txt","./licenses/Lora.txt","./licenses/Lucide.txt","./licenses/Three.txt"]
self.addEventListener('install', e => e.waitUntil(
  caches.open(key).then(async cache => {
    // The same game runs in JavaScript if the browser blocks WebAssembly.
    await cache.addAll(assets.filter(path => !path.endsWith('.wasm')))
    for (const path of assets.filter(path => path.endsWith('.wasm'))) {
      await cache.add(path).catch(() => {})
    }
  })
))
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(k => k !== key && k.startsWith(prefix)).map(k => caches.delete(k))))
  .then(() => self.clients.claim())
))
self.addEventListener('fetch', e => {
  const url = e.request.url.split('?')[0]
  const root = self.registration.scope
  if (e.request.method !== 'GET' || !url.startsWith(root) || url.startsWith(root+'api/')) return
  const asset = url === root+'index.html' ? root : url
  if (!assets.includes('./' + asset.slice(root.length))) return
  e.respondWith(caches.open(key).then(c => c.match(asset)).then(res => res || fetch(e.request)))
})
