import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { bahan, kategori, lapakUntuk, pasar, rupiah, type Bahan } from './data'

type Layar = 'beranda' | 'video' | 'keranjang' | 'profil' | 'bayar'
interface Nav { layar: Layar; cari: boolean; lembar: { id: string; pasar: string } | null; lapak: { pasar: string; beli: boolean } | null; chat: string | null; video: number }
interface Item { kunci: string; bahan: Bahan; pasar: string; hargaPerKg: number; gram: number; catatan: string }

const fotoPasar = (i: number) => `/video/hero-${i + 1}.jpg`
// Video demo bebas pakai (Pexels), satu konten satu tempat, label jujur.
function VideoDemo({ src, poster, kelas, bolehMain = true }: { src: string; poster: string; kelas?: string; bolehMain?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [main, setMain] = useState(false)
  useEffect(() => {
    const v = ref.current; if (!v) return
    v.muted = true; v.defaultMuted = true
    if (!bolehMain || kurangiGerak()) { v.pause(); return }
    const putar = () => { v.muted = true; v.play().then(() => setMain(true)).catch(() => {}) }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) putar(); else { v.pause(); setMain(false) }
    }, { threshold: 0.2 })
    io.observe(v)
    v.addEventListener('canplay', putar)
    v.addEventListener('loadeddata', putar)
    return () => { io.disconnect(); v.removeEventListener('canplay', putar); v.removeEventListener('loadeddata', putar) }
  }, [bolehMain, src])
  return (
    <span className={`video-bungkus ${kelas || ''}`}>
      <img className="poster-video" src={poster} alt="" aria-hidden="true" />
      <video ref={ref} className={main ? 'main' : ''} src={src} poster={poster} autoPlay muted loop playsInline preload="auto" aria-hidden="true"
        onPlaying={() => setMain(true)} onPause={() => setMain(false)} />
      <em className="label-video">video contoh</em>
    </span>
  )
}
const hargaDi = (b: Bahan, p: string) => lapakUntuk(b).find((l) => l.pasar === p)?.harga ?? b.harga
const termurah = (b: Bahan) => lapakUntuk(b)[lapakUntuk(b).length - 1].pasar
const angka = (n: number) => String(parseFloat(n.toFixed(2))).replace('.', ',')
const berat = (gram: number) => (gram >= 1000 ? `${angka(gram / 1000)} kg` : `${gram} gram`)
const kurangiGerak = () => matchMedia('(prefers-reduced-motion: reduce)').matches

const IKON: Record<string, string> = {
  Beranda: 'M3 11 12 3l9 8v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z',
  Video: 'M8 5v14l11-7z',
  Keranjang: 'M3 4h2l2.4 12.2A2 2 0 0 0 9.4 18h8.9a2 2 0 0 0 2-1.6L22 8H6',
  Profil: 'M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zm0 2c-4.4 0-8 2.2-8 5v2h16v-2c0-2.8-3.6-5-8-5z',
}
const MENU: { nama: string; layar: Layar }[] = [
  { nama: 'Beranda', layar: 'beranda' }, { nama: 'Video', layar: 'video' },
  { nama: 'Keranjang', layar: 'keranjang' }, { nama: 'Profil', layar: 'profil' },
]

function Svg({ d, ukuran = 24 }: { d: string; ukuran?: number }) {
  return (
    <svg width={ukuran} height={ukuran} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
  )
}
const IkonCari = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
)

export default function App() {
  const [nav, setNav] = useState<Nav>({ layar: 'beranda', cari: false, lembar: null, lapak: null, chat: null, video: 0 })
  const [keranjang, setKeranjang] = useState<Item[]>([])
  const [katAktif, setKatAktif] = useState<string | null>(null)
  const navRef = useRef(nav)
  const tumpukan = useRef<Nav[]>([])
  navRef.current = nav

  // Tombol kembali HP: tiap buka layar/lembar/cari/chat masuk riwayat,
  // kembali menutup yang paling atas dulu, bukan keluar aplikasi.
  const buka = (ubah: Partial<Nav>) => {
    tumpukan.current.push(navRef.current)
    history.pushState({ lauk: true }, '')
    setNav({ ...navRef.current, ...ubah })
  }
  const kembali = () => { if (tumpukan.current.length) history.back() }
  useEffect(() => {
    const onPop = () => { const s = tumpukan.current.pop(); if (s) setNav(s) }
    addEventListener('popstate', onPop)
    return () => removeEventListener('popstate', onPop)
  }, [])

  const keLayar = (layar: Layar) => { if (layar !== nav.layar) buka({ layar }) }
  const bukaBahan = (b: Bahan, p: string) => buka({ lembar: { id: b.id, pasar: p } })
  const tambah = (item: Item) => {
    setKeranjang((k) => {
      const ada = k.find((x) => x.kunci === item.kunci)
      return ada ? k.map((x) => (x.kunci === item.kunci ? { ...x, gram: x.gram + item.gram } : x)) : [...k, item]
    })
    kembali()
  }
  const total = keranjang.reduce((s, x) => s + (x.hargaPerKg * x.gram) / 1000, 0)
  const bahanLembar = nav.lembar ? bahan.find((b) => b.id === nav.lembar!.id) : undefined

  return (
    <div className="app">
      <div className="layar masuk-layar" key={nav.layar}>
        {nav.layar === 'beranda' && (
          <Beranda katAktif={katAktif} setKatAktif={setKatAktif}
            onCari={() => buka({ cari: true })}
            onVideo={(i) => buka({ layar: 'video', video: i })}
            onBahan={bukaBahan} />
        )}
        {nav.layar === 'video' && (
          <Video awal={nav.video} onKembali={kembali}
            onChat={(p) => buka({ chat: p })}
            onLapak={(p, beli) => buka({ lapak: { pasar: p, beli } })} />
        )}
        {nav.layar === 'keranjang' && (
          <Keranjang isi={keranjang} total={total}
            onHapus={(kunci) => setKeranjang((k) => k.filter((x) => x.kunci !== kunci))}
            onBayar={() => buka({ layar: 'bayar' })} />
        )}
        {nav.layar === 'profil' && <Profil />}
        {nav.layar === 'bayar' && <Bayar total={total} onKembali={kembali} />}
      </div>

      {nav.layar !== 'bayar' && (
        <nav className={`menu${nav.layar === 'keranjang' ? ' menu-atas' : ''}${nav.layar === 'video' ? ' menu-reels' : ''}`} aria-label="Menu utama">
          {MENU.map((m) => (
            <button key={m.nama} type="button" className={nav.layar === m.layar ? 'aktif' : ''}
              aria-label={m.nama} aria-current={nav.layar === m.layar ? 'page' : undefined}
              onClick={() => keLayar(m.layar)}>
              <Svg d={IKON[m.nama]} />{m.nama}
              {m.layar === 'keranjang' && keranjang.length > 0 && (
                <span className="lencana" aria-label={`${keranjang.length} item`}>{keranjang.length}</span>
              )}
            </button>
          ))}
        </nav>
      )}

      {nav.cari && (
        <Cari onKembali={kembali}
          onBahan={(b) => bukaBahan(b, termurah(b))}
          onPasar={(i) => buka({ layar: 'video', video: i, cari: false })} />
      )}
      {nav.lapak && (
        <LembarLapak pasar={nav.lapak.pasar} beli={nav.lapak.beli} onTutup={kembali}
          onBahan={(b) => bukaBahan(b, nav.lapak!.pasar)} />
      )}
      {bahanLembar && nav.lembar && (
        <Lembar key={nav.lembar.id + nav.lembar.pasar} bahan={bahanLembar} pasarAwal={nav.lembar.pasar}
          onTutup={kembali} onTambah={tambah} />
      )}
      {nav.chat && <ChatAdmin pasar={nav.chat} onTutup={kembali} />}
    </div>
  )
}

function Beranda({ katAktif, setKatAktif, onCari, onVideo, onBahan }: {
  katAktif: string | null; setKatAktif: (k: string | null) => void
  onCari: () => void; onVideo: (i: number) => void; onBahan: (b: Bahan, p: string) => void
}) {
  const isiRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)
  const deretRef = useRef<HTMLDivElement>(null)
  const judulBahanRef = useRef<HTMLDivElement>(null)
  const jedaSampai = useRef(0)
  const [heroIdx, setHeroIdx] = useState(0)
  const deret = bahan.slice(0, 8)
  const tampil = katAktif ? bahan.filter((b) => b.kategori === katAktif) : bahan

  // Geser otomatis satu deret saja: hero didahulukan selama masih terlihat
  // (scrollTop < 62), selain itu deret lapak. Jeda 6 detik sesudah disentuh.
  useEffect(() => {
    if (kurangiGerak()) return
    const id = setInterval(() => {
      if (Date.now() < jedaSampai.current) return
      const isi = isiRef.current, hero = heroRef.current, der = deretRef.current
      if (!isi || !hero || !der) return
      if (isi.scrollTop < 62) {
        const i = (Math.round(hero.scrollLeft / hero.clientWidth) + 1) % pasar.length
        hero.scrollTo({ left: i * hero.clientWidth, behavior: 'smooth' })
      } else {
        const kartu = der.firstElementChild as HTMLElement | null
        if (!kartu) return
        const langkah = kartu.offsetWidth + 3
        const i = (Math.round(der.scrollLeft / langkah) + 1) % deret.length
        der.scrollTo({ left: i * langkah, behavior: 'smooth' })
      }
    }, 4000)
    return () => clearInterval(id)
  }, [deret.length])

  const sentuh = () => { jedaSampai.current = Date.now() + 6000 }
  const pilihKat = (nama: string) => {
    setKatAktif(katAktif === nama ? null : nama)
    judulBahanRef.current?.scrollIntoView({ behavior: kurangiGerak() ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <>
      <header className="kepala">
        <img src="/img/laukonline-wordmark.jpg" alt="LaukOnline" width="140" height="40" />
        <button type="button" className="cari" aria-label="Cari lauk atau pasar" onClick={onCari}>
          <IkonCari />Cari lauk atau pasar
        </button>
      </header>
      <div className="isi" ref={isiRef}>
        <div className="hero-bungkus">
          <div className="hero-rel" ref={heroRef} onPointerDown={sentuh} onTouchStart={sentuh} onWheel={sentuh}
            onScroll={(e) => setHeroIdx(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
            {pasar.map((p, i) => (
              <button key={p} type="button" className="hero" aria-label={`Lihat video Pasar ${p}`}
                onClick={() => onVideo(i)}>
                <VideoDemo src={`/video/hero-${i + 1}.mp4`} poster={fotoPasar(i)} kelas="video-hero" />
                <span className="hero-teks"><span className="hero-judul">Pasar {p}</span>
                <span className="hero-sub">Jasa belanja lauk pasar Pontianak</span></span>
              </button>
            ))}
          </div>
          <div className="titik" aria-hidden="true">
            {pasar.map((p, i) => <i key={p} className={i === heroIdx ? 'a' : ''} />)}
          </div>
        </div>

        <div className="deret" ref={deretRef} onPointerDown={sentuh} onTouchStart={sentuh} onWheel={sentuh}>
          {deret.map((b, i) => (
            <button key={b.id} type="button" className="kartu-lapak"
              aria-label={`${b.nama}, Pasar ${pasar[i]}, lihat video`}
              onClick={() => onVideo(i)}>
              <VideoDemo src={`/video/lapak-${i + 1}.mp4`} poster={`/video/lapak-${i + 1}.jpg`} kelas="video-lapak" />
              <span className="reels-mini-atas">
                <img src={`/video/lapak-${i + 1}.jpg`} alt="" />
                <span>lapak.{pasar[i].toLowerCase().replaceAll(' ', '')}</span>
              </span>
              <span className="reels-mini-rel" aria-hidden="true">
                <span><Svg d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3.4 1-4.5 2.5C10.9 4 9.3 3 7.5 3A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z" ukuran={20} /><small>1,2rb</small></span>
                <span><Svg d="M21 11.5a8.4 8.4 0 0 1-8.5 8.4c-1.5 0-3-.4-4.2-1.1L3 20l1.2-5.2A8.4 8.4 0 1 1 21 11.5Z" ukuran={20} /><small>84</small></span>
                <span><Svg d="m22 2-7 20-4-9-9-4Z M22 2 11 13" ukuran={19} /><small>Bagikan</small></span>
              </span>
              <span className="kartu-isi">
                <b>{b.nama}</b>
                <span>{rupiah(hargaDi(b, pasar[i]))}/kg</span>
                <small>Pasar {pasar[i]}</small>
              </span>
            </button>
          ))}
        </div>

        <h2>Kategori</h2>
        <div className="kat">
          {kategori.map((k) => (
            <button key={k.nama} type="button" className={katAktif === k.nama ? 'aktif' : ''}
              aria-pressed={katAktif === k.nama} aria-label={`Kategori ${k.nama}`}
              onClick={() => pilihKat(k.nama)}>
              <img src={k.foto} alt="" /><span>{k.nama}</span>
            </button>
          ))}
        </div>

        <div className="judul-baris" ref={judulBahanRef}>
          <h2>Bahan hari ini</h2>
          {katAktif && (
            <button type="button" className="saringan" onClick={() => setKatAktif(null)}>
              {katAktif} ×
            </button>
          )}
        </div>
        <div className="bahan">
          {tampil.map((b, i) => (
            <button key={b.id} type="button"
              aria-label={`${b.nama} ${rupiah(b.harga)} per kg, ${b.tandaTeks}`}
              onClick={() => onBahan(b, termurah(b))}>
              <VideoDemo src={b.video} poster={b.poster} kelas="video-bahan" bolehMain={!katAktif || i === 0} />
              <b>{b.nama}</b>
              <span className="harga-bahan">{rupiah(b.harga)}</span>
              <span className="tanda-baris">
                <em className={`pil ${b.tanda}`}>{b.tandaTeks}</em>
                {b.coret && <s className="coret">{rupiah(b.coret)}</s>}
              </span>
              <small>/kg</small>
            </button>
          ))}
        </div>
        <p className="catatan-contoh">Video contoh dan harga contoh. Harga akhir dikonfirmasi penjual.</p>
      </div>
    </>
  )
}

function Video({ awal, onKembali, onChat, onLapak }: {
  awal: number; onKembali: () => void; onChat: (p: string) => void
  onLapak: (p: string, beli: boolean) => void
}) {
  const relRef = useRef<HTMLDivElement>(null)
  const tekan = useRef<{ x: number; y: number } | null>(null)
  const [suka, setSuka] = useState<Record<number, boolean>>({})
  const [simpan, setSimpan] = useState<Record<number, boolean>>({})
  useLayoutEffect(() => {
    const el = relRef.current
    if (el) el.scrollTop = awal * el.clientHeight
  }, [awal])

  return (
    <div className="aliran-rel" ref={relRef}>
      {pasar.map((p, i) => (
          <section key={p} className="satu" aria-label={`Reels lapak Pasar ${p}`}
            onPointerDown={(e) => { tekan.current = { x: e.clientX, y: e.clientY } }}
            onClick={(e) => {
              const t = tekan.current; tekan.current = null
              if (t && Math.hypot(e.clientX - t.x, e.clientY - t.y) > 12) return
              onLapak(p, false)
            }}>
            <VideoDemo src={`/video/aliran-${i + 1}.mp4`} poster={`/video/aliran-${i + 1}.jpg`} kelas="video-aliran" />
            <div className="reels-atas">
              <button type="button" className="kembali" aria-label="Kembali"
                onClick={(e) => { e.stopPropagation(); onKembali() }}>
                <Svg d="m15 18-6-6 6-6" ukuran={22} />
              </button>
              <div className="reels-tab" aria-hidden="true"><span>Mengikuti</span><b>Untukmu</b></div>
              <span className="reels-kamera" aria-hidden="true"><Svg d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2Z" ukuran={24} /><circle cx="12" cy="13" r="4" fill="none" stroke="currentColor" strokeWidth="2" /></span>
            </div>
            <div className="reels-rel">
              <button type="button" className="reels-avatar" aria-label={`Profil lapak Pasar ${p}`}
                onClick={(e) => { e.stopPropagation(); onLapak(p, false) }}>
                <img src={`/video/lapak-${i + 1}.jpg`} alt="" /><i>+</i>
              </button>
              <button type="button" className={`reels-aksi ${suka[i] ? 'aktif' : ''}`} aria-label="Suka"
                onClick={(e) => { e.stopPropagation(); setSuka((v) => ({ ...v, [i]: !v[i] })) }}>
                <Svg d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3.4 1-4.5 2.5C10.9 4 9.3 3 7.5 3A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z" ukuran={30} />
                <small>{suka[i] ? '1.281' : '1.280'}</small>
              </button>
              <button type="button" className="reels-aksi" aria-label="Komentar, chat admin"
                onClick={(e) => { e.stopPropagation(); onChat(p) }}>
                <Svg d="M21 11.5a8.4 8.4 0 0 1-8.5 8.4c-1.5 0-3-.4-4.2-1.1L3 20l1.2-5.2A8.4 8.4 0 1 1 21 11.5Z" ukuran={30} />
                <small>84</small>
              </button>
              <button type="button" className="reels-aksi" aria-label={`Beli di lapak Pasar ${p}`}
                onClick={(e) => { e.stopPropagation(); onLapak(p, true) }}>
                <Svg d="M6 8h15l-1.5 12.5a1 1 0 0 1-1 .5h-11a1 1 0 0 1-1-.5L5 8Z M8.5 11V6.5a3.5 3.5 0 0 1 7 0V11" ukuran={30} />
                <small>Beli</small>
              </button>
              <button type="button" className={`reels-aksi ${simpan[i] ? 'aktif-simpan' : ''}`} aria-label="Simpan"
                onClick={(e) => { e.stopPropagation(); setSimpan((v) => ({ ...v, [i]: !v[i] })) }}>
                <Svg d="M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z" ukuran={28} />
                <small>Simpan</small>
              </button>
              <button type="button" className="reels-aksi" aria-label="Bagikan"
                onClick={(e) => { e.stopPropagation(); navigator.share?.({ title: 'LaukOnline', text: `Lapak Pasar ${p} di LaukOnline`, url: location.href }).catch(() => {}) }}>
                <Svg d="m22 2-7 20-4-9-9-4Z M22 2 11 13" ukuran={28} />
                <small>Bagikan</small>
              </button>
            </div>
            <div className="ket">
              <button type="button" className="caption-lapak" aria-label={`Lihat profil lapak Pasar ${p}`}
                onClick={(e) => { e.stopPropagation(); onLapak(p, false) }}>
                <b>lapak.{p.toLowerCase().replaceAll(' ', '')} <span className="reels-ikuti">Ikuti</span></b>
                <span>Lauk segar hari ini di Pasar {p}. Pilih lapaknya, kami belanjakan. #laukpontianak #pasar{p.toLowerCase().replaceAll(' ', '')}</span>
              </button>
              <button type="button" className="reels-produk" onClick={(e) => { e.stopPropagation(); onLapak(p, true) }}>
                <img src={`/video/bahan-udang.jpg`} alt="" /><span>Lihat bahan di lapak ini</span><Svg d="m9 18 6-6-6-6" ukuran={16} />
              </button>
            </div>
            <div className="reels-progres" aria-hidden="true"><i /></div>
          </section>
      ))}
    </div>
  )
}

function LembarLapak({ pasar: p, beli, onTutup, onBahan }: {
  pasar: string; beli: boolean; onTutup: () => void; onBahan: (b: Bahan) => void
}) {
  return (
    <div className="tirai" onClick={onTutup}>
      <div className="panel panel-naik" role="dialog" aria-modal="true"
        aria-label={beli ? `Beli di Pasar ${p}` : `Lapak Pasar ${p}`} onClick={(e) => e.stopPropagation()}>
        <div className="gagang-area" aria-hidden="true"><div className="gagang" /></div>
        <h1>{beli ? `Beli di Pasar ${p}` : `Lapak Pasar ${p}`}</h1>
        <p className="sub">Pilih bahan. Harga contoh di pasar ini, harga akhir dikonfirmasi penjual.</p>
        {bahan.map((b) => (
          <button key={b.id} type="button" className="baris-lapak-bahan"
            aria-label={`${b.nama}, ${rupiah(hargaDi(b, p))} per kg di Pasar ${p}`}
            onClick={() => onBahan(b)}>
            <img src={b.foto} alt="" />
            <span><b>{b.nama}</b><small>{b.kategori}</small></span>
            <strong>{rupiah(hargaDi(b, p))}/kg</strong>
          </button>
        ))}
        <button type="button" className="tombol-tutup" onClick={onTutup}>Tutup</button>
      </div>
    </div>
  )
}

function Lembar({ bahan: b, pasarAwal, onTutup, onTambah }: {
  bahan: Bahan; pasarAwal: string; onTutup: () => void; onTambah: (i: Item) => void
}) {
  const lapak = lapakUntuk(b)
  const [pasarPilih, setPasarPilih] = useState(pasarAwal)
  const [gram, setGram] = useState(500)
  const [satuan, setSatuan] = useState<'gram' | 'ons' | 'kg'>('gram')
  const [catatan, setCatatan] = useState('')
  const [geser, setGeser] = useState(0)
  const [animasi, setAnimasi] = useState(true)
  const y0 = useRef<number | null>(null)
  const harga = hargaDi(b, pasarPilih)
  const faktor = satuan === 'gram' ? 1 : satuan === 'ons' ? 100 : 1000
  const langkah = satuan === 'kg' ? 500 : 100

  return (
    <div className="tirai" onClick={onTutup}>
      <div className={`panel${animasi ? ' panel-naik' : ''}`} role="dialog" aria-modal="true" aria-label={b.nama}
        style={{ transform: `translateY(${geser}px)`, transition: y0.current === null && !animasi ? 'transform 320ms cubic-bezier(.32,.72,0,1)' : 'none' }}
        onAnimationEnd={() => setAnimasi(false)} onClick={(e) => e.stopPropagation()}>
        <div className="gagang-area" aria-label="Tarik ke bawah untuk kembali"
          onPointerDown={(e) => { y0.current = e.clientY; e.currentTarget.setPointerCapture(e.pointerId) }}
          onPointerMove={(e) => { if (y0.current !== null) setGeser(Math.max(0, e.clientY - y0.current)) }}
          onPointerUp={(e) => {
            if (y0.current === null) return
            const d = e.clientY - y0.current; y0.current = null
            if (d >= 96) onTutup(); else setGeser(0)
          }}
          onPointerCancel={() => { y0.current = null; setGeser(0) }}>
          <div className="gagang" />
        </div>
        <img className="panel-foto" src={b.foto} alt={b.nama} />
        <h1>{b.nama}</h1>
        <div className="harga">{rupiah(harga)}/kg</div>
        <p className="sub">Pilih lapak, termahal ke termurah. Harga contoh, harga akhir dikonfirmasi penjual.</p>
        {lapak.map((l) => (
          <button key={l.pasar} type="button" className={`lapak${l.pasar === pasarPilih ? ' aktif' : ''}`}
            aria-pressed={l.pasar === pasarPilih} onClick={() => setPasarPilih(l.pasar)}>
            <span>Pasar {l.pasar}{l.pasar === pasarPilih ? ' ✓' : ''}</span><b>{rupiah(l.harga)}</b>
          </button>
        ))}
        <div className="timbang">
          <button type="button" aria-label="Kurangi" onClick={() => setGram((g) => Math.max(100, g - langkah))}>−</button>
          <b>{angka(gram / faktor)}</b>
          <button type="button" aria-label="Tambah" onClick={() => setGram((g) => Math.min(20000, g + langkah))}>+</button>
          {(['gram', 'ons', 'kg'] as const).map((s) => (
            <button key={s} type="button" className={`satuan${satuan === s ? ' a' : ''}`}
              aria-pressed={satuan === s} onClick={() => setSatuan(s)}>{s}</button>
          ))}
        </div>
        <label className="label-catatan" htmlFor="catatan-pesanan">Catatan pesanan</label>
        <textarea id="catatan-pesanan" className="catatan" rows={2} value={catatan}
          placeholder="Tulis permintaan untuk pesanan ini." onChange={(e) => setCatatan(e.target.value)} />
        <button type="button" className="utama utama-lembar"
          onClick={() => onTambah({
            kunci: `${b.id}|${pasarPilih}|${catatan.trim()}`, bahan: b, pasar: pasarPilih,
            hargaPerKg: harga, gram, catatan: catatan.trim(),
          })}>
          Tambah ke keranjang · {rupiah((harga * gram) / 1000)}
        </button>
      </div>
    </div>
  )
}

function ChatAdmin({ pasar: p, onTutup }: { pasar: string; onTutup: () => void }) {
  const pesan = `Halo Admin LaukOnline, saya mau tanya lauk di Pasar ${p}.`
  const [tersalin, setTersalin] = useState(false)
  const salin = async () => {
    try { await navigator.clipboard.writeText(pesan); setTersalin(true) }
    catch { setTersalin(false) }
  }
  return (
    <div className="tirai" onClick={onTutup}>
      <div className="panel panel-kecil panel-naik" role="dialog" aria-modal="true" aria-label="Chat Admin"
        onClick={(e) => e.stopPropagation()}>
        <h1>Chat Admin</h1>
        <p className="sub">Nomor WhatsApp admin belum tersedia. Salin pesan ini, lalu kirim setelah nomornya dipasang.</p>
        <textarea className="catatan" rows={3} readOnly value={pesan} aria-label="Pesan untuk admin"
          onFocus={(e) => e.currentTarget.select()} />
        <button type="button" className="utama utama-penuh" onClick={salin}>
          {tersalin ? 'Pesan tersalin' : 'Salin pesan'}
        </button>
        <button type="button" className="tombol-tutup" onClick={onTutup}>Tutup</button>
      </div>
    </div>
  )
}

function Cari({ onKembali, onBahan, onPasar }: {
  onKembali: () => void; onBahan: (b: Bahan) => void; onPasar: (i: number) => void
}) {
  const [kata, setKata] = useState('')
  const q = kata.trim().toLowerCase()
  const hasilBahan = q
    ? bahan.filter((b) => `${b.nama} ${b.kategori}`.toLowerCase().includes(q))
    : bahan.slice(0, 6)
  const hasilPasar = pasar.map((p, i) => ({ p, i })).filter(({ p }) => !q || p.toLowerCase().includes(q))
  const populer = ['Udang', 'Ikan Tongkol', 'Ayam', 'Cumi', 'Kepiting', 'Daging Sapi']

  return (
    <div className="cari-layar masuk-layar" role="dialog" aria-modal="true" aria-label="Pencarian">
      <div className="cari-atas">
        <button type="button" className="kembali kembali-terang" aria-label="Kembali" onClick={onKembali}>
          <Svg d="m15 18-6-6 6-6" ukuran={22} />
        </button>
        <div className="cari-besar">
          <IkonCari />
          <input type="search" value={kata} autoFocus placeholder="Cari lauk atau pasar"
            aria-label="Cari lauk atau pasar" onChange={(e) => setKata(e.target.value)} />
        </div>
      </div>
      <div className="cari-isi">
        {!q && (
          <>
            <h3>Populer</h3>
            <div className="populer">
              {populer.map((k) => (
                <button key={k} type="button" onClick={() => setKata(k)}>{k}</button>
              ))}
            </div>
          </>
        )}
        <h3>{q ? 'Bahan' : 'Rekomendasi bahan'}</h3>
        {hasilBahan.map((b) => (
          <button key={b.id} type="button" className="hasil" onClick={() => onBahan(b)}>
            <img src={b.foto} alt="" /><b>{b.nama}</b><span>{rupiah(b.harga)}/kg</span>
          </button>
        ))}
        {hasilBahan.length === 0 && <p className="sub">Tidak ada bahan yang cocok.</p>}
        <h3>Pasar</h3>
        {hasilPasar.map(({ p, i }) => (
          <button key={p} type="button" className="hasil" onClick={() => onPasar(i)}>
            <img src={fotoPasar(i)} alt="" /><b>Pasar {p}</b><span>Video</span>
          </button>
        ))}
        {hasilPasar.length === 0 && <p className="sub">Tidak ada pasar yang cocok.</p>}
      </div>
    </div>
  )
}

function Keranjang({ isi, total, onHapus, onBayar }: {
  isi: Item[]; total: number; onHapus: (kunci: string) => void; onBayar: () => void
}) {
  const grup = [...new Set(isi.map((x) => x.pasar))]
  return (
    <>
      <div className="halaman halaman-keranjang">
        <h1>Keranjang</h1>
        <p className="sub">Dikelompokkan per pasar. Harga akhir dikonfirmasi penjual.</p>
        {isi.length === 0 && <p className="sub kosong">Keranjang masih kosong. Pilih bahan dari Beranda.</p>}
        {grup.map((p) => (
          <div key={p}>
            <h3>Pasar {p}</h3>
            {isi.filter((x) => x.pasar === p).map((x) => (
              <div key={x.kunci} className="baris-keranjang">
                <img src={x.bahan.foto} alt="" />
                <div>
                  <b>{x.bahan.nama}</b>
                  <span>{berat(x.gram)} · contoh</span>
                  {x.catatan && <span>Catatan: {x.catatan}</span>}
                </div>
                <strong>{rupiah((x.hargaPerKg * x.gram) / 1000)}</strong>
                <button type="button" className="hapus" aria-label={`Hapus ${x.bahan.nama}`}
                  onClick={() => onHapus(x.kunci)}>Hapus</button>
              </div>
            ))}
          </div>
        ))}
        <p className="total-label">Perkiraan total contoh</p>
        <div className="total">{rupiah(total)}</div>
      </div>
      <button type="button" className="utama utama-tetap" disabled={isi.length === 0} onClick={onBayar}>
        Lanjut ke pembayaran
      </button>
    </>
  )
}

const JALUR: { grup: string; isi: [string, string][] }[] = [
  { grup: 'QRIS', isi: [['QRIS', 'linear-gradient(90deg,#d22630 50%,#14231a 50%)']] },
  {
    grup: 'E-wallet',
    isi: [['GoPay', '#00aed6'], ['DANA', '#108ee9'], ['OVO', '#4c2a86'], ['ShopeePay', '#ee4d2d']],
  },
  {
    grup: 'Transfer bank',
    isi: [['BSI', '#00a39a'], ['BRI', '#00529c'], ['BCA', '#0060af'],
      ['Mandiri', 'linear-gradient(90deg,#003d79 65%,#ffb81c 65%)']],
  },
]

function Bayar({ total, onKembali }: { total: number; onKembali: () => void }) {
  const [pilih, setPilih] = useState<string | null>(null)
  const [selesai, setSelesai] = useState(false)
  return (
    <>
      <div className="halaman halaman-bayar">
        <div className="atas-terang">
          <button type="button" className="kembali kembali-terang" aria-label="Kembali" onClick={onKembali}>
            <Svg d="m15 18-6-6 6-6" ukuran={22} />
          </button>
          <h1>Pembayaran</h1>
        </div>
        <p className="total-label">Total contoh</p>
        <div className="total">{rupiah(total)}</div>
        <h3>Pilih cara bayar</h3>
        <div role="radiogroup" aria-label="Cara bayar">
          {JALUR.map(({ grup, isi }) => (
            <div key={grup}>
              <p className="grup">{grup}</p>
              {isi.map(([nama, warna]) => (
                <button key={nama} type="button" role="radio" aria-checked={pilih === nama}
                  aria-label={nama} className={`jalur${pilih === nama ? ' terpilih' : ''}`}
                  onClick={() => { setPilih(nama); setSelesai(false) }}>
                  <span className="logo-jalur" style={{ background: warna }}>{nama}</span>
                  <span className="nama">{nama}</span>
                  <span className="radio"><i /></span>
                </button>
              ))}
            </div>
          ))}
        </div>
        {selesai && (
          <p className="pesan-simulasi" role="status">Simulasi selesai. Tidak ada uang yang dikirim.</p>
        )}
      </div>
      <p className="catatan-bayar">Simulasi, bukan transaksi asli. Tujuan pembayaran belum dipasang.</p>
      <button type="button" className="utama utama-tetap" disabled={!pilih}
        onClick={() => setSelesai(true)}>
        Bayar (simulasi)
      </button>
    </>
  )
}

interface ProfilData { nama: string; wa: string; alamat: string; foto: string }
function Profil() {
  const [profil, setProfil] = useState<ProfilData>(() => {
    try {
      const s = localStorage.getItem('laukonline-profil')
      if (s) return { nama: '', wa: '', alamat: '', foto: '', ...JSON.parse(s) }
    } catch { /* abaikan */ }
    return { nama: '', wa: '', alamat: '', foto: '' }
  })
  const berkasRef = useRef<HTMLInputElement>(null)
  useEffect(() => {
    try { localStorage.setItem('laukonline-profil', JSON.stringify(profil)) } catch { /* abaikan */ }
  }, [profil])
  const ubah = (k: keyof ProfilData) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setProfil((p) => ({ ...p, [k]: e.target.value }))

  const gantiFoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const berkas = e.target.files?.[0]
    if (!berkas) return
    const url = URL.createObjectURL(berkas)
    const img = new Image()
    img.onload = () => {
      const sisi = Math.min(img.width, img.height)
      const kanvas = document.createElement('canvas')
      kanvas.width = kanvas.height = 256
      kanvas.getContext('2d')?.drawImage(img, (img.width - sisi) / 2, (img.height - sisi) / 2, sisi, sisi, 0, 0, 256, 256)
      setProfil((p) => ({ ...p, foto: kanvas.toDataURL('image/jpeg', 0.85) }))
      URL.revokeObjectURL(url)
    }
    img.src = url
  }

  return (
    <div className="halaman">
      <h1>Profil</h1>
      {profil.foto
        ? <img className="foto-profil" src={profil.foto} alt="Foto profil" />
        : <div className="foto-profil" aria-hidden="true">{(profil.nama.trim()[0] ?? 'L').toUpperCase()}</div>}
      <button type="button" className="ganti-foto" onClick={() => berkasRef.current?.click()}>Ganti foto</button>
      <input ref={berkasRef} type="file" accept="image/*" hidden aria-label="Pilih foto profil" onChange={gantiFoto} />
      <p className="sub">Tersimpan di perangkat ini. Belum akun server.</p>
      <label>Nama<input className="isian" value={profil.nama} placeholder="Nama kamu" autoComplete="name" onChange={ubah('nama')} /></label>
      <label>Nomor WhatsApp<input className="isian" value={profil.wa} placeholder="08xxxxxxxxxx" inputMode="tel" autoComplete="tel" onChange={ubah('wa')} /></label>
      <label>Alamat pengantaran<input className="isian" value={profil.alamat} placeholder="Alamat di Pontianak" autoComplete="street-address" onChange={ubah('alamat')} /></label>
    </div>
  )
}
