import { useEffect } from 'react'
import { BookOpen, ClipboardCheck, FlaskConical, House, Info, LayoutDashboard, LineChart } from 'lucide-react'
import { NavLink, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import Landing from './Landing'
import { Dashboard, Materials, ModulePage } from './Course'
import Builder from './Builder'
import { Assessment, Results } from './Assessment'
import { Brand, Empty } from './components'

const links = [
  ['/belajar','Dashboard',LayoutDashboard], ['/materi','Materi',BookOpen], ['/builder','Prompt Builder',FlaskConical],
  ['/tes/pre','Pre-test',ClipboardCheck], ['/tes/post','Post-test',ClipboardCheck], ['/hasil','Hasil Belajar',LineChart], ['/tentang','Tentang',Info],
] as const

function Layout() {
  return <div className="app-layout">
    <aside className="sidebar"><Brand/><nav aria-label="Navigasi belajar">{links.map(([to, label, Icon]) => <NavLink key={to} to={to}><Icon size={19}/>{label}</NavLink>)}</nav><NavLink to="/" className="back-home"><House size={18}/> Beranda</NavLink></aside>
    <main id="main" className="app-main"><Outlet/></main>
  </div>
}
function About() {
  const stages = [
    ['Analysis', 'Analisis awal merumuskan asumsi kebutuhan mahasiswa pemula dan mengkaji rancangan aktivitas belajar. Asumsi perlu divalidasi dengan data pengguna.'],
    ['Design', 'Tujuan terukur dipetakan ke materi, latihan, alur belajar, serta asesmen awal dan akhir.'],
    ['Development', 'Materi, rubrik, penilaian otomatis, dan penyimpanan lokal diwujudkan dalam aplikasi PromptLab.'],
    ['Implementation', 'Uji coba dengan mahasiswa diperlukan untuk mengamati cara penggunaan aplikasi. Status uji coba pengguna: belum dilaksanakan.'],
    ['Evaluation', 'Evaluasi pembelajaran membutuhkan data tes, observasi, dan umpan balik aktual dari peserta.'],
  ]
  return <div className="lesson stack"><header className="page-head"><span className="eyebrow">Proyek teknologi pembelajaran</span><h1>Tentang PromptLab</h1><p>Media belajar mandiri tentang AI dan prompt engineering bagi mahasiswa perguruan tinggi.</p></header>
    <section className="surface pad"><h2>Latar belakang</h2><p>Mahasiswa dapat menghasilkan teks dengan cepat menggunakan AI, tetapi tetap perlu merumuskan instruksi, memeriksa klaim, dan mengikuti aturan akademik. PromptLab menyediakan ruang latihan untuk mengembangkan ketiga keterampilan itu.</p><h2>Tujuan pembelajaran</h2><ul><li>Menjelaskan kemampuan dan keterbatasan AI.</li><li>Menyusun serta merevisi prompt sesuai kebutuhan akademik.</li><li>Memilih tindakan yang melindungi privasi dan menjaga kejujuran akademik.</li></ul><h2>Fitur dan pendekatan</h2><p>Materi bergerak dari konsep dasar ke studi kasus. Latihan memberi umpan balik langsung. Prompt Builder mengajak pengguna menyusun instruksi dengan rubrik terukur, sementara pre-test, post-test, dan refleksi membantu pengguna meninjau pemahaman.</p></section>
    <section className="surface pad"><h2>Model ADDIE</h2><ol className="addie">{stages.map(([name, body], i) => <li key={name}><span>{i + 1}</span><div><h3>{name}</h3><p>{body}</p></div></li>)}</ol></section>
    </div>
}
export default function App() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    const label = links.find(([to]) => pathname === to || pathname.startsWith(to + '/'))?.[1]
    document.title = label ? label + ' — PromptLab' : 'PromptLab — Interactive AI Learning'
  }, [pathname])
  return <><a href="#main" className="skip">Lewati ke konten</a><Routes>
    <Route index element={<Landing/>}/>
    <Route element={<Layout/>}>
      <Route path="belajar" element={<Dashboard/>}/>
      <Route path="materi" element={<Materials/>}/>
      <Route path="materi/:id" element={<ModulePage/>}/>
      <Route path="builder" element={<Builder/>}/>
      <Route path="tes/:kind" element={<Assessment/>}/>
      <Route path="hasil" element={<Results/>}/>
      <Route path="tentang" element={<About/>}/>
      <Route path="*" element={<Empty title="Halaman tidak ditemukan" message="Periksa alamat atau kembali ke beranda." to="/" action="Kembali ke beranda"/>}/>
    </Route>
  </Routes></>
}