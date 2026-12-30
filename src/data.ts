// Data contoh: foto, harga, lapak belum data asli. Harga akhir dikonfirmasi penjual.
export interface Bahan {
  id: string; nama: string; kategori: string; harga: number; foto: string
  tanda: 'diskon' | 'naik'; tandaTeks: string; coret?: number; video: string; poster: string
}
export const pasar = ['Flamboyan', 'Kemuning', 'Dahlia', 'Teratai', 'Tengah', 'Mawar', 'Nipah Kuning', 'Swadaya Sungai Raya']
export const kategori = [
  { nama: 'Ikan Laut', video: '/video/kat-ikan-laut.mp4', poster: '/video/kat-ikan-laut.jpg', foto: '/img/kategori/kat-ikan-laut.jpg' },
  { nama: 'Ikan Sungai', video: '/video/kat-ikan-sungai.mp4', poster: '/video/kat-ikan-sungai.jpg', foto: '/img/kategori/kat-ikan-sungai.jpg' },
  { nama: 'Seafood', video: '/video/kat-seafood.mp4', poster: '/video/kat-seafood.jpg', foto: '/img/kategori/kat-seafood.jpg' },
  { nama: 'Daging Ayam', video: '/video/kat-ayam.mp4', poster: '/video/kat-ayam.jpg', foto: '/img/kategori/kat-ayam.jpg' },
  { nama: 'Daging Bebek', video: '/video/kat-bebek.mp4', poster: '/video/kat-bebek.jpg', foto: '/img/kategori/kat-bebek.jpg' },
  { nama: 'Daging Sapi', video: '/video/kat-sapi.mp4', poster: '/video/kat-sapi.jpg', foto: '/img/kategori/kat-sapi.jpg' },
  { nama: 'Udang', video: '/video/kat-udang.mp4', poster: '/video/kat-udang.jpg', foto: '/img/kategori/kat-udang.jpg' },
  { nama: 'Kerang Sungai', video: '/video/kat-kerang.mp4', poster: '/video/kat-kerang.jpg', foto: '/img/kategori/kat-kerang-sungai.jpg' },
]
export const bahan: Bahan[] = [
  { id: 'salmon-fillet', nama: 'Salmon Fillet', kategori: 'Ikan Laut', harga: 148500, foto: '/img/bahan/salmon-fillet.jpg', tanda: 'diskon', tandaTeks: 'Diskon 10%', coret: 165000, video: '/video/bahan-salmon.mp4', poster: '/video/bahan-salmon.jpg' },
  { id: 'ikan-tongkol', nama: 'Ikan Tongkol', kategori: 'Ikan Laut', harga: 42000, foto: '/img/bahan/ikan-tongkol.jpg', tanda: 'naik', tandaTeks: 'Naik Rp2.000', video: '/video/bahan-tongkol.mp4', poster: '/video/bahan-tongkol.jpg' },
  { id: 'udang-vaname', nama: 'Udang Vaname', kategori: 'Udang', harga: 115000, foto: '/img/bahan/udang-vaname.jpg', tanda: 'diskon', tandaTeks: 'Diskon 8%', coret: 125000, video: '/video/bahan-udang.mp4', poster: '/video/bahan-udang.jpg' },
  { id: 'ikan-kakap', nama: 'Ikan Kakap', kategori: 'Ikan Laut', harga: 85000, foto: '/img/bahan/ikan-kakap.jpg', tanda: 'naik', tandaTeks: 'Naik Rp5.000', video: '/video/bahan-kakap.mp4', poster: '/video/bahan-kakap.jpg' },
  { id: 'ikan-kembung', nama: 'Ikan Kembung', kategori: 'Ikan Laut', harga: 46000, foto: '/img/bahan/ikan-kembung.jpg', tanda: 'diskon', tandaTeks: 'Diskon 6%', coret: 49000, video: '/video/bahan-kembung.mp4', poster: '/video/bahan-kembung.jpg' },
  { id: 'ikan-nila', nama: 'Ikan Nila', kategori: 'Ikan Sungai', harga: 38000, foto: '/img/bahan/ikan-nila.jpg', tanda: 'naik', tandaTeks: 'Naik Rp1.000', video: '/video/bahan-nila.mp4', poster: '/video/bahan-nila.jpg' },
  { id: 'ikan-patin', nama: 'Ikan Patin', kategori: 'Ikan Sungai', harga: 34000, foto: '/img/bahan/ikan-patin.jpg', tanda: 'diskon', tandaTeks: 'Diskon 5%', coret: 36000, video: '/video/bahan-patin.mp4', poster: '/video/bahan-patin.jpg' },
  { id: 'cumi-segar', nama: 'Cumi Segar', kategori: 'Seafood', harga: 68000, foto: '/img/bahan/cumi-segar.jpg', tanda: 'naik', tandaTeks: 'Naik Rp3.000', video: '/video/bahan-cumi.mp4', poster: '/video/bahan-cumi.jpg' },
  { id: 'kepiting-bakau', nama: 'Kepiting Bakau', kategori: 'Seafood', harga: 130000, foto: '/img/bahan/kepiting-bakau.jpg', tanda: 'diskon', tandaTeks: 'Diskon 7%', coret: 140000, video: '/video/bahan-kepiting.mp4', poster: '/video/bahan-kepiting.jpg' },
  { id: 'ayam-potong', nama: 'Ayam Potong', kategori: 'Daging Ayam', harga: 37600, foto: '/img/bahan/ayam-potong.jpg', tanda: 'naik', tandaTeks: 'Naik Rp1.600', video: '/video/bahan-ayam.mp4', poster: '/video/bahan-ayam.jpg' },
  { id: 'daging-bebek', nama: 'Daging Bebek', kategori: 'Daging Bebek', harga: 55000, foto: '/img/bahan/daging-bebek.webp', tanda: 'diskon', tandaTeks: 'Diskon 8%', coret: 60000, video: '/video/bahan-bebek.mp4', poster: '/video/bahan-bebek.jpg' },
  { id: 'daging-sapi', nama: 'Daging Sapi', kategori: 'Daging Sapi', harga: 165000, foto: '/img/bahan/daging-sapi.jpg', tanda: 'naik', tandaTeks: 'Naik Rp5.000', video: '/video/bahan-sapi.mp4', poster: '/video/bahan-sapi.jpg' },
  { id: 'kerang-sungai', nama: 'Kerang Sungai', kategori: 'Kerang Sungai', harga: 36000, foto: '/img/bahan/kerang-hijau.jpg', tanda: 'diskon', tandaTeks: 'Diskon 10%', coret: 40000, video: '/video/bahan-kerang.mp4', poster: '/video/bahan-kerang.jpg' },
]
// Pilihan lapak contoh lintas pasar, termahal ke termurah.
export const lapakUntuk = (b: Bahan) =>
  pasar.map((p, i) => ({ pasar: p, harga: Math.round((b.harga * (1.08 - i * 0.02)) / 100) * 100 }))
    .sort((a, c) => c.harga - a.harga)
export const rupiah = (n: number) => 'Rp' + Math.round(n).toLocaleString('id-ID')
