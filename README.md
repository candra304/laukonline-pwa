# LaukOnline PWA

PWA jasa belanja lauk pasar Pontianak: pembeli memilih lapak di 8 pasar besar Pontianak, LaukOnline membelanjakan, membersihkan, dan mengantar.

## Teknologi
- React + TypeScript + Vite
- PWA: manifest, service worker, SEO/GEO (robots, sitemap, llms.txt, halaman fakta/harga/cara kerja/area antar/kategori/FAQ/tentang)

## Struktur
- `src/` kode aplikasi (App, data, styles)
- `public/img/` logo, gambar bahan, lapak, kategori
- `public/video/` video demo kartu (contoh berlabel, diganti video lapak asli sebelum jualan)
- `public/` manifest, service worker, halaman SEO/GEO
- `SUMBER-GAMBAR.md`, `SUMBER-VIDEO.md` asal dan lisensi aset contoh

## Jalan lokal
```bash
npm install
npm run dev
npm run build
```

## Status
Preview, belum live. Harga, lapak, foto, dan video masih contoh berlabel jujur sampai data lapak asli Pontianak masuk.
