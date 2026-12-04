# pall-tools

**PallTols** — 15 tools (AI, gambar, stalker, media, berita, hiburan) dengan antarmuka **iOS 26 "Liquid Glass"** + 10 pilihan tema UI. Satu file HTML, tanpa framework.

## Menjalankan

- Buka `palltols.html` langsung di browser, atau
- **Vercel (disarankan)**: deploy repo ini apa adanya — `/` di-rewrite ke `palltols.html` oleh `vercel.json`, dan proxy serverless `api/proxy.js` otomatis aktif (jalur "proxy sendiri", whitelist hanya `api.nexadev.my.id`).
- **Hosting PHP**: unggah `palltols.html` + `proxy.php` lalu ubah di HTML: `PROXY='proxy.php'`.

## Fitur

- Semua 15 tool memakai endpoint NexaDev API (`https://api.nexadev.my.id`) — path & parameter tidak berubah.
- Fallback fetch bertingkat (proxy sendiri → langsung → proxy publik) dengan timeout & retry, pesan error spesifik, **Tes koneksi** per jalur, dan **Self-test** 15 tools (tombol di footer / `selfTest()` di konsol).
- 10 tema (Liquid Glass default, iOS Classic, Aurora, Frosted Dark, Sunset, Neumorphism, Neon Cyber, Minimal Paper, Material You, Retro Aqua) — tersimpan di localStorage.
- Mode Ringan otomatis di perangkat lemah; menghormati reduced-motion & prefers-contrast.

## Self-test

Klik tombol **Self-test** di footer, atau jalankan `selfTest()` dari konsol browser. Hasil ✅/❌ per tool muncul di panel Pengaturan.
