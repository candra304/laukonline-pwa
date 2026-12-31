// Data contoh: foto, harga, lapak belum data asli. Harga akhir dikonfirmasi penjual.
export interface Bahan {
  id: string; nama: string; kategori: string; harga: number; foto: string
  tanda: 'diskon' | 'naik'; tandaTeks: string; coret?: number; video: string; poster: string
}
export const pasar = ['Flamboyan', 'Kemuning', 'Dahlia', 'Teratai', 'Tengah', 'Mawar', 'Nipah Kuning', 'Swadaya Sungai Raya']
export const kategori = [
  { nama: 'Ikan Laut', video: '/video/kat-ikan-laut.mp4', poster: '/video/kat-ikan-laut.webp', foto: '/img/kategori/kat-ikan-laut.webp' },
  { nama: 'Ikan Sungai', video: '/video/kat-ikan-sungai.mp4', poster: '/video/kat-ikan-sungai.webp', foto: '/img/kategori/kat-ikan-sungai.webp' },
  { nama: 'Seafood', video: '/video/kat-seafood.mp4', poster: '/video/kat-seafood.webp', foto: '/img/kategori/kat-seafood.webp' },
  { nama: 'Daging Ayam', video: '/video/kat-ayam.mp4', poster: '/video/kat-ayam.webp', foto: '/img/kategori/kat-ayam.webp' },
  { nama: 'Daging Bebek', video: '/video/kat-bebek.mp4', poster: '/video/kat-bebek.webp', foto: '/img/kategori/kat-bebek.webp' },
  { nama: 'Daging Sapi', video: '/video/kat-sapi.mp4', poster: '/video/kat-sapi.webp', foto: '/img/kategori/kat-sapi.webp' },
  { nama: 'Udang', video: '/video/kat-udang.mp4', poster: '/video/kat-udang.webp', foto: '/img/kategori/kat-udang.webp' },
  { nama: 'Kerang Sungai', video: '/video/kat-kerang.mp4', poster: '/video/kat-kerang.webp', foto: '/img/kategori/kat-kerang-sungai.webp' },
]
export const bahan: Bahan[] = [
  { id: 'salmon-fillet', nama: 'Salmon Fillet', kategori: 'Ikan Laut', harga: 148500, foto: '/img/bahan/salmon-fillet.webp', tanda: 'diskon', tandaTeks: 'Diskon 10%', coret: 165000, video: '/video/bahan-salmon.mp4', poster: '/video/bahan-salmon.webp' },
  { id: 'ikan-tongkol', nama: 'Ikan Tongkol', kategori: 'Ikan Laut', harga: 42000, foto: '/img/bahan/ikan-tongkol.webp', tanda: 'naik', tandaTeks: 'Naik Rp2.000', video: '/video/bahan-tongkol.mp4', poster: '/video/bahan-tongkol.webp' },
  { id: 'udang-vaname', nama: 'Udang Vaname', kategori: 'Udang', harga: 115000, foto: '/img/bahan/udang-vaname.webp', tanda: 'diskon', tandaTeks: 'Diskon 8%', coret: 125000, video: '/video/bahan-udang.mp4', poster: '/video/bahan-udang.webp' },
  { id: 'ikan-kakap', nama: 'Ikan Kakap', kategori: 'Ikan Laut', harga: 85000, foto: '/img/bahan/ikan-kakap.webp', tanda: 'naik', tandaTeks: 'Naik Rp5.000', video: '/video/bahan-kakap.mp4', poster: '/video/bahan-kakap.webp' },
  { id: 'ikan-kembung', nama: 'Ikan Kembung', kategori: 'Ikan Laut', harga: 46000, foto: '/img/bahan/ikan-kembung.webp', tanda: 'diskon', tandaTeks: 'Diskon 6%', coret: 49000, video: '/video/bahan-kembung.mp4', poster: '/video/bahan-kembung.webp' },
  { id: 'ikan-nila', nama: 'Ikan Nila', kategori: 'Ikan Sungai', harga: 38000, foto: '/img/bahan/ikan-nila.webp', tanda: 'naik', tandaTeks: 'Naik Rp1.000', video: '/video/bahan-nila.mp4', poster: '/video/bahan-nila.webp' },
  { id: 'ikan-patin', nama: 'Ikan Patin', kategori: 'Ikan Sungai', harga: 34000, foto: '/img/bahan/ikan-patin.webp', tanda: 'diskon', tandaTeks: 'Diskon 5%', coret: 36000, video: '/video/bahan-patin.mp4', poster: '/video/bahan-patin.webp' },
  { id: 'cumi-segar', nama: 'Cumi Segar', kategori: 'Seafood', harga: 68000, foto: '/img/bahan/cumi-segar.webp', tanda: 'naik', tandaTeks: 'Naik Rp3.000', video: '/video/bahan-cumi.mp4', poster: '/video/bahan-cumi.webp' },
  { id: 'kepiting-bakau', nama: 'Kepiting Bakau', kategori: 'Seafood', harga: 130000, foto: '/img/bahan/kepiting-bakau.webp', tanda: 'diskon', tandaTeks: 'Diskon 7%', coret: 140000, video: '/video/bahan-kepiting.mp4', poster: '/video/bahan-kepiting.webp' },
  { id: 'ayam-potong', nama: 'Ayam Potong', kategori: 'Daging Ayam', harga: 37600, foto: '/img/bahan/ayam-potong.webp', tanda: 'naik', tandaTeks: 'Naik Rp1.600', video: '/video/bahan-ayam.mp4', poster: '/video/bahan-ayam.webp' },
  { id: 'daging-bebek', nama: 'Daging Bebek', kategori: 'Daging Bebek', harga: 55000, foto: '/img/bahan/daging-bebek.webp', tanda: 'diskon', tandaTeks: 'Diskon 8%', coret: 60000, video: '/video/bahan-bebek.mp4', poster: '/video/bahan-bebek.webp' },
  { id: 'daging-sapi', nama: 'Daging Sapi', kategori: 'Daging Sapi', harga: 165000, foto: '/img/bahan/daging-sapi.webp', tanda: 'naik', tandaTeks: 'Naik Rp5.000', video: '/video/bahan-sapi.mp4', poster: '/video/bahan-sapi.webp' },
  { id: 'kerang-sungai', nama: 'Kerang Sungai', kategori: 'Kerang Sungai', harga: 36000, foto: '/img/bahan/kerang-hijau.webp', tanda: 'diskon', tandaTeks: 'Diskon 10%', coret: 40000, video: '/video/bahan-kerang.mp4', poster: '/video/bahan-kerang.webp' },
]
// Pilihan lapak contoh lintas pasar, termahal ke termurah.
export const lapakUntuk = (b: Bahan) =>
  pasar.map((p, i) => ({ pasar: p, harga: Math.round((b.harga * (1.08 - i * 0.02)) / 100) * 100 }))
    .sort((a, c) => c.harga - a.harga)
export const rupiah = (n: number) => 'Rp' + Math.round(n).toLocaleString('id-ID')
