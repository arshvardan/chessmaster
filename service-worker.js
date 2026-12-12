
const CACHE_NAME = "chessmaster-v4";

const FILES = [
    "./",
    "./chess.html",
    "./chess.css",
    "./chess.js",
    "./manifest.json",
    "./icons/unicorn-192.png",
    "./icons/unicorn-512.png"
];

self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache =>
            cache.addAll(FILES)
        )
    );
});

self.addEventListener("fetch", event => {
    if (event.request.method !== "GET") return;

    event.respondWith(
        caches.match(event.request).then(response =>
            response || fetch(event.request)
        )
    );
});
