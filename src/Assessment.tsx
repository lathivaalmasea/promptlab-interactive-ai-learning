import { useState, type FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Empty, Progress } from './components'
import { modules } from './data/modules'
import { questions, type TestKind } from './data/questions'
import { canTakePost, grade, percent, type TestResult } from './learning'
import { useLearning } from './state'

function Review({ kind, result }: { kind: TestKind; result: TestResult }) {
  return <section className="surface pad"><h2>Pembahasan</h2><ol className="review">{questions[kind].map((question, i) => <li key={question.prompt}><strong>{question.prompt}</strong><p>{result.answers[i] === question.correct ? '✓ Benar' : 'Belum tepat'} · Jawabanmu: {question.options[result.answers[i]]}</p><p>Jawaban benar: {question.options[question.correct]}</p><p>{question.explanation}</p></li>)}</ol></section>
}
function Quiz({ kind }: { kind: TestKind }) {
  const { progress, update } = useLearning()
  const title = kind === 'pre' ? 'Pre-test' : 'Post-test'
  const bank = questions[kind]
  const draft = progress.drafts[kind]
  const saved = kind === 'pre' ? progress.preTestResult : progress.postTestResult
  const [retry, setRetry] = useState(!!draft)
  const [index, setIndex] = useState(() => Math.max(0, bank.findIndex((_, i) => draft?.[i] === undefined)))
  const [error, setError] = useState('')
  const question = bank[index]
  const answers = draft ?? {}
  const answered = Object.keys(answers).length
  function move(i: number) {
    setError('')
    setIndex(i)
    requestAnimationFrame(() => document.getElementById('quiz-title')?.focus())
  }
  function next(event: FormEvent) {
    event.preventDefault()
    if (answers[index] === undefined) {
      setError('Pilih satu jawaban untuk melanjutkan.')
      return
    }
    if (index < bank.length - 1) { move(index + 1); return }
    const result = grade(kind, answers)
    if (!result) {
      setError('Jawab semua pertanyaan sebelum mengirim hasil.')
      return
    }
    if (update(old => {
      const drafts = { ...old.drafts }
      delete drafts[kind]
      return { ...old, drafts, [kind === 'pre' ? 'preTestResult' : 'postTestResult']: result }
    }, 'Hasil evaluasi tersimpan.')) {
      setRetry(false)
      setIndex(0)
      requestAnimationFrame(() => document.getElementById('result-title')?.focus())
    }
  }
  if (saved && !retry) return <div className="lesson stack">
    <header className="page-head"><h1 id="result-title" tabIndex={-1}>Hasil {title}</h1><p>{saved.correct} dari {saved.total} jawaban benar.</p></header>
    <section className="surface pad"><Progress value={saved.score} label="Persentase jawaban benar"/><div className="actions"><Link className="button primary" to={kind === 'pre' ? '/materi' : '/hasil'}>{kind === 'pre' ? 'Mulai materi' : 'Lihat hasil belajar'}</Link><button className="button secondary" onClick={() => { if (window.confirm('Mulai ulang? Hasil sebelumnya akan ditimpa setelah tes baru dikirim.')) { setError(''); setIndex(0); setRetry(true) } }}>Ulangi evaluasi</button></div></section>
    {kind === 'post' && <Review kind={kind} result={saved}/>}
  </div>
  return <div className="lesson"><header className="page-head"><h1>{title}</h1><p>{kind === 'pre' ? 'Ukur pemahaman awal sebelum mempelajari materi.' : 'Ukur pemahaman setelah menyelesaikan keempat modul.'}</p></header>
  <form className="surface pad" onSubmit={next}>
    <Progress value={Math.round(answered / bank.length * 100)} label={answered + ' dari ' + bank.length + ' soal terjawab'}/>
    <fieldset className="choices"><legend id="quiz-title" tabIndex={-1}><small>Soal {index + 1} dari {bank.length}</small><span>{question.prompt}</span></legend>
    {question.options.map((option, i) => <label className="choice" key={option}><input type="radio" name="answer" checked={answers[index] === i} onChange={() => { setError(''); update(old => ({ ...old, drafts: { ...old.drafts, [kind]: { ...old.drafts[kind], [index]: i } } })) }}/>{option}</label>)}</fieldset>
    {error && <p className="error" role="alert">{error}</p>}
    <div className="actions"><button type="button" className="button secondary" disabled={!index} onClick={() => move(index - 1)}>Sebelumnya</button><button className="button primary">{index === bank.length - 1 ? 'Kirim jawaban' : 'Selanjutnya'}</button></div>
  </form></div>
}
export function Assessment() {
  const { kind } = useParams()
  const { progress } = useLearning()
  if (kind !== 'pre' && kind !== 'post') return <Empty title="Evaluasi tidak ditemukan" message="Buka evaluasi dari dashboard."/>
  if (kind === 'post' && !canTakePost(progress)) return <Empty title="Post-test belum terbuka" message="Selesaikan latihan dan tandai keempat modul selesai untuk membuka post-test." to="/materi" action="Buka materi"/>
  return <Quiz key={kind} kind={kind}/>
}
const prompts = { learned: 'Hal baru apa yang kamu pelajari?', usefulTechnique: 'Teknik prompting apa yang paling bermanfaat?', futureApplication: 'Bagaimana kamu akan menerapkan pengetahuan ini?' } as const

export function Results() {
  const { progress, update } = useLearning()
  const [reflection, setReflection] = useState(progress.reflections)
  const { preTestResult: pre, postTestResult: post } = progress
  const delta = pre && post ? post.score - pre.score : null
  const latest = post ?? pre
  const review = latest ? questions[post ? 'post' : 'pre'].filter((q, i) => latest.answers[i] !== q.correct) : []
  const value = percent(progress)
  return <><header className="page-head"><h1>Hasil Belajar</h1><p>Tinjau capaian, jawaban evaluasi, dan refleksimu.</p></header>
    <div className="dashboard-grid"><section className="surface pad"><h2>Ringkasan belajar</h2><Progress value={value} label="Progres kursus"/><dl className="summary"><div><dt>Modul selesai</dt><dd>{progress.completedModules.length} dari 4</dd></div><div><dt>Pre-test</dt><dd>{pre ? pre.score + '% · ' + pre.correct + '/' + pre.total + ' benar' : 'Belum dikerjakan'}</dd></div><div><dt>Post-test</dt><dd>{post ? post.score + '% · ' + post.correct + '/' + post.total + ' benar' : 'Belum dikerjakan'}</dd></div><div><dt>Selisih nilai</dt><dd>{delta === null ? 'Menunggu kedua hasil' : (delta > 0 ? '+' : '') + delta + ' poin'}</dd></div><div><dt>Status kursus</dt><dd>{value === 100 ? 'Selesai' : value ? 'Sedang berlangsung' : 'Belum dimulai'}</dd></div></dl>
    {value === 100 ? <p className="notice">Selamat! Kamu telah menyelesaikan seluruh rangkaian PromptLab.</p> : canTakePost(progress) && <p className="notice">Keempat modul telah selesai. Buka dashboard untuk melengkapi evaluasi.</p>}
    {pre && post && <figure className="score-chart"><figcaption>Perbandingan skor evaluasi</figcaption><Progress value={pre.score} label="Pre-test"/><Progress value={post.score} label="Post-test"/><p>{delta === 0 ? 'Kedua skor sama.' : delta! > 0 ? 'Skor post-test lebih tinggi.' : 'Skor post-test lebih rendah.'} Gunakan selisih untuk meninjau jawaban dan merencanakan belajar berikutnya.</p></figure>}
    </section><section className="surface pad"><h2>Materi untuk ditinjau</h2>{!latest ? <p>Kerjakan evaluasi untuk mendapatkan rekomendasi berdasarkan jawabanmu.</p> : !review.length ? <p>Semua soal pada {post ? 'post-test' : 'pre-test'} terakhir terjawab benar.</p> : <><p>Berdasarkan jawaban yang perlu diperbaiki pada {post ? 'post-test' : 'pre-test'} terakhir.</p><ul>{modules.filter(m => review.some(q => q.module === m.id)).map(m => <li key={m.id}><Link className="text-link" to={'/materi/' + m.id}>{m.short}</Link> ({review.filter(q => q.module === m.id).length} soal)</li>)}</ul></>}</section></div>
    <form className="surface pad field-stack reflection" onSubmit={e => { e.preventDefault(); update(old => ({ ...old, reflections: reflection }), 'Refleksi tersimpan di browser ini.') }}><h2>Refleksi belajar</h2>{(Object.keys(prompts) as (keyof typeof prompts)[]).map(id => <div key={id}><label htmlFor={id}>{prompts[id]}</label><textarea rows={3} id={id} maxLength={3000} value={reflection[id]} onChange={e => setReflection({ ...reflection, [id]: e.target.value })}/></div>)}<button className="button primary">Simpan refleksi</button></form>
  </>
}