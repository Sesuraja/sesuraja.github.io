// Keep this URL so browsers with the old advertising worker can retire it.
self.addEventListener('install', (event) => {
    event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
    event.waitUntil(self.registration.unregister());
});
