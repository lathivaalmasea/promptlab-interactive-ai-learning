import { BookOpen, Check, ClipboardCheck, Code2, Layers3, LineChart, Sparkles, Terminal } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Brand, ModuleGrid } from './components'

const benefits = [
  [BookOpen, 'Materi terstruktur', 'Empat modul berurutan, dari konsep AI sampai etika akademik.'],
  [Code2, 'Belajar melalui praktik', 'Rangkai prompt dari skenario kuliah dan tinjau komponennya.'],
  [ClipboardCheck, 'Evaluasi interaktif', 'Ukur pemahaman dengan pre-test, post-test, dan pembahasan.'],
  [LineChart, 'Pantau progres belajar', 'Lanjutkan modul dan tinjau hasil yang tersimpan di browser.'],
] as const

export default function Landing() {
  return <>
    <header className="topbar"><div className="shell nav"><Brand/><nav aria-label="Navigasi utama"><Link to="/" aria-current="page">Beranda</Link><Link to="/materi">Materi</Link><Link to="/builder">Prompt Builder</Link><Link to="/tentang">Tentang</Link></nav><Link className="button primary small" to="/belajar">Mulai Belajar</Link></div></header>
    <main id="main">
      <section className="hero"><div className="shell hero-inner">
        <div className="hero-text"><div className="pill"><Sparkles size={15}/> Learn AI. Craft Better Prompts.</div>
          <h1>Belajar AI Lebih Cerdas, Mulai dari <span>Prompt yang Tepat.</span></h1>
          <p>Kuasai dasar Artificial Intelligence dan Prompt Engineering melalui materi interaktif, latihan praktis, serta evaluasi pembelajaran yang dirancang khusus untuk mahasiswa.</p>
          <div className="actions"><Link className="button primary" to="/belajar">Mulai Belajar Gratis</Link><Link className="button secondary" to="/materi"><BookOpen size={18}/> Jelajahi Materi</Link></div>
        </div>
        <div className="hero-art" aria-label="Ilustrasi prompt terstruktur" role="img">
          <div className="orbit one"/><div className="orbit two"/><div className="orbit three"/>
          <span className="art-icon art-terminal"><Terminal/></span><span className="art-icon art-layer"><Layers3/></span><span className="art-icon art-sparkle"><Sparkles/></span>
          <div className="editor"><div className="editor-top"><i/><i/><i/><span>prompt-lab</span></div><div className="editor-body"><div className="editor-mark"><Terminal size={17}/><strong>Prompt terstruktur</strong></div><div><em>PERAN</em><span>Tutor Informatika</span></div><div><em>TUGAS</em><span>Jelaskan konsep algoritma</span></div><div><em>FORMAT</em><span>Tabel dan contoh singkat</span></div></div></div>
          <div className="art-status"><Check size={17}/> Komponen terisi</div>
        </div>
      </div></section>
      <section className="shell section"><div className="center section-head"><span className="eyebrow">Pengalaman belajar</span><h2>Cara kamu belajar di PromptLab</h2></div>
        <div className="benefit-grid">{benefits.map(([Icon, title, text], index) => <article className="surface benefit" key={title}><span className={'tile ' + ['indigo','violet','cyan','green'][index]}><Icon size={23}/></span><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>
      <section className="flow"><div className="shell section"><div className="center section-head"><span className="eyebrow">Alur belajar</span><h2>Dari konsep ke praktik</h2></div><ol className="steps">{['Pelajari Materi','Praktik Menyusun Prompt','Kerjakan Evaluasi','Lihat Hasil Belajar'].map((step, index) => <li key={step}><span>{index + 1}</span>{step}</li>)}</ol></div></section>
      <section className="shell section"><div className="section-head"><span className="eyebrow">Kurikulum</span><h2>Empat modul pembelajaran</h2></div><ModuleGrid/></section>
      <section className="shell section cta-section"><div className="cta"><div><h2>Siap menyusun prompt pertamamu?</h2><p>Mulai dengan pre-test dan lanjutkan dengan tempo belajarmu sendiri.</p></div><Link className="button secondary" to="/belajar">Mulai Belajar</Link></div></section>
    </main>
    <footer className="footer"><div className="shell"><Brand/><p>Proyek pengembangan teknologi pembelajaran untuk mahasiswa.</p><nav aria-label="Navigasi footer"><Link to="/materi">Materi</Link><Link to="/builder">Prompt Builder</Link><Link to="/tentang">Tentang</Link></nav><small>© {new Date().getFullYear()} PromptLab</small></div></footer>
  </>
}