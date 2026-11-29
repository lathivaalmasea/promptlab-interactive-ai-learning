import { useEffect, useState } from 'react'
import { BookOpen, CheckCircle2, Clock3, Lightbulb } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { Empty, ModuleGrid, Progress, courseIcons } from './components'
import { modules } from './data/modules'
import { canCompleteModule, percent } from './learning'
import { useLearning } from './state'

export function Dashboard() {
  const { progress, reset } = useLearning()
  const nextModule = modules.find(m => !progress.completedModules.includes(m.id))
  const next = !progress.preTestResult ? ['/tes/pre', 'Pre-test'] : nextModule ? ['/materi/' + nextModule.id, nextModule.short] : !progress.postTestResult ? ['/tes/post', 'Post-test'] : ['/hasil', 'Ringkasan hasil belajar']
  const entries = [
    { title: 'Pre-test', to: '/tes/pre', done: !!progress.preTestResult, started: !!progress.drafts.pre },
    ...modules.map(m => ({ title: m.short, to: '/materi/' + m.id, done: progress.completedModules.includes(m.id), started: progress.startedModules.includes(m.id) })),
    { title: 'Post-test', to: '/tes/post', done: !!progress.postTestResult, started: !!progress.drafts.post },
    { title: 'Ringkasan hasil belajar', to: '/hasil', done: percent(progress) === 100, started: !!progress.postTestResult },
  ]
  return <>
    <header className="page-head"><h1>Selamat Datang di PromptLab!</h1><p>{percent(progress) ? 'Lanjutkan aktivitas dan tinjau pemahamanmu tentang AI.' : 'Kenali kemampuan awalmu, lalu pelajari materi dengan tempo yang nyaman.'}</p></header>
    <div className="stats">
      {[['Modul selesai', progress.completedModules.length + '/4'], ['Progres belajar', percent(progress) + '%'], ['Pre-test', progress.preTestResult ? 'Selesai' : progress.drafts.pre ? 'Berlangsung' : 'Belum selesai'], ['Post-test', progress.postTestResult ? 'Selesai' : progress.drafts.post ? 'Berlangsung' : 'Belum selesai']].map(([label, value]) => <div className="surface stat" key={label}><span>{label}</span><strong>{value}</strong></div>)}
    </div>
    <div className="dashboard-grid"><section className="surface pad"><h2>Alur Pembelajaran</h2><Progress value={percent(progress)} label="Progres kursus"/><ol className="roadmap">{entries.map((entry, index) => <li key={entry.to}><span className={entry.done ? 'done-number' : ''}>{entry.done ? <CheckCircle2 size={18}/> : index + 1}</span><Link to={entry.to}>{entry.title}</Link><small>{entry.done ? 'Selesai' : entry.started ? 'Sedang berlangsung' : 'Belum dimulai'}</small></li>)}</ol></section>
    <div className="stack"><section className="surface pad continue"><BookOpen/><h2>{next[1]}</h2><p>{nextModule || !progress.postTestResult ? 'Aktivitas berikutnya dalam perjalanan belajarmu.' : 'Tinjau skor dan catat refleksimu.'}</p><Link className="button primary" to={next[0]}>{percent(progress) === 100 ? 'Lihat Hasil' : 'Lanjutkan Belajar'}</Link></section><section className="surface pad"><Lightbulb className="tip-icon"/><h2>Tips belajar</h2><p>Ubah satu komponen prompt pada setiap iterasi. Bandingkan dua hasil untuk mengetahui perubahan mana yang paling membantu.</p></section></div></div>
    <div className="storage-line"><p>Progres dan refleksi disimpan di browser pada perangkat ini.</p><button className="button secondary small" onClick={() => { if (window.confirm('Hapus semua progres, hasil tes, dan refleksi dari browser ini?')) reset() }}>Reset progres</button></div>
  </>
}

export function Materials() {
  return <><header className="page-head"><span className="eyebrow">Kurikulum</span><h1>Materi Pembelajaran</h1><p>Pelajari dasar AI, praktik prompting, dan cara menggunakan AI secara bertanggung jawab.</p></header><ModuleGrid completed={useLearning().progress.completedModules}/></>
}

function Lesson({ module }: { module: typeof modules[number] }) {
  const { progress, update } = useLearning()
  const [answer, setAnswer] = useState<number | null>(null)
  const [checked, setChecked] = useState(false)
  const index = modules.indexOf(module)
  const { id, activity } = module
  const completed = progress.completedModules.includes(id)
  useEffect(() => {
    if (!progress.startedModules.includes(id)) update(value => ({ ...value, startedModules: [...value.startedModules, id] }))
  }, [id, progress.startedModules, update])
  const passed = checked && canCompleteModule(answer, activity.correct)
  const next = modules[index + 1]
  return <article className="lesson">
    <Link className="text-link" to="/materi">Semua materi</Link>
    <header className="page-head"><span className="eyebrow">Modul {index + 1} dari {modules.length}</span><h1>{module.title}</h1><p>{module.description}</p><span className="module-meta"><Clock3 size={16}/> {module.time} menit {completed && '· Selesai'}</span></header>
    {!progress.preTestResult && <div className="notice">Untuk mengukur kemampuan awal, kerjakan <Link to="/tes/pre">pre-test</Link> sebelum mempelajari materi.</div>}
    <section className="surface pad"><h2>Tujuan pembelajaran</h2><ul>{module.goals.map(goal => <li key={goal}>{goal}</li>)}</ul></section>
    <section className="surface pad lesson-content"><h2>Materi utama</h2>{module.sections.map(([title, paragraph]) => <div key={title}><h3>{title}</h3><p>{paragraph}</p></div>)}<aside className="example"><h3>Contoh penerapan</h3><p>{module.example}</p>{id === 'dasar-prompt' && <p>Contoh ini memberi peran tutor, menetapkan database relasional sebagai topik, menentukan audiens pemula dan bahasa sederhana, serta meminta poin-poin berisi definisi, contoh, dan analogi.</p>}</aside></section>
    <section className="surface pad"><h2>Latihan modul</h2><fieldset className="choices"><legend>{activity.prompt}</legend>{activity.options.map((option, i) => <label className="choice" key={option}><input type="radio" name="activity" checked={answer === i} onChange={() => { setAnswer(i); setChecked(false) }}/>{option}</label>)}</fieldset>
    <button className="button secondary" disabled={answer === null} onClick={() => setChecked(true)}>Periksa jawaban</button>
    {checked && <p role="status" className="notice"><strong>{passed ? 'Tepat. ' : 'Coba lagi. '}</strong>{activity.explanation}</p>}
    {id === 'teknik-prompt' && <p><Link className="text-link" to="/builder">Tulis versimu di Prompt Builder</Link></p>}</section>
    <section className="surface pad"><h2>Ringkasan</h2><p>{module.summary}</p><div className="actions"><button className="button primary" disabled={!passed || completed} onClick={() => update(value => ({ ...value, completedModules: [...new Set([...value.completedModules, id])] }), 'Modul berhasil diselesaikan.')}>{completed ? 'Modul selesai' : 'Tandai selesai'}</button><Link className="button secondary" to={next ? '/materi/' + next.id : '/tes/post'}>{next ? 'Materi berikutnya' : 'Ke post-test'}</Link></div>{!completed && !passed && <small>Jawab latihan dengan benar untuk menandai modul selesai.</small>}</section>
  </article>
}
export function ModulePage() {
  const { id } = useParams()
  const module = modules.find(item => item.id === id)
  return module ? <Lesson key={module.id} module={module}/> : <Empty title="Modul tidak ditemukan" message="Pilih salah satu modul yang tersedia." to="/materi" action="Lihat materi"/>
}