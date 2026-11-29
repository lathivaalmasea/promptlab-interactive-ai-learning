import { useState, type FormEvent } from 'react'
import { Clipboard, FlaskConical, RotateCcw, Sparkles } from 'lucide-react'
import { Progress } from './components'
import { emptyPrompt, evaluate, examples, generate, rubric, type Prompt } from './prompt'
import { useLearning } from './state'

export default function Builder() {
  const { notify } = useLearning()
  const [value, setValue] = useState<Prompt>(emptyPrompt)
  const [scenario, setScenario] = useState('')
  const [output, setOutput] = useState('')
  const [assessment, setAssessment] = useState<ReturnType<typeof evaluate> | null>(null)
  const [error, setError] = useState('')
  function edit(next: Prompt) {
    setValue(next)
    setOutput('')
    setAssessment(null)
    setError('')
  }
  function build(event: FormEvent) {
    event.preventDefault()
    const result = generate(value)
    setOutput(result)
    setError(result ? '' : 'Isi tugas utama untuk membuat prompt.')
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(output)
      notify('Prompt berhasil disalin.')
    } catch {
      notify('Penyalinan otomatis gagal. Pilih teks prompt dan salin secara manual.')
      document.querySelector<HTMLTextAreaElement>('#output')?.select()
    }
  }
  return <><header className="page-head"><span className="eyebrow">Laboratorium praktik</span><h1>Prompt Builder</h1><p>Rangkai instruksi dari enam komponen dan periksa kelengkapannya dengan rubrik.</p></header>
    <div className="builder-grid"><form className="surface pad field-stack" onSubmit={build} noValidate>
      <div><h2>Komponen prompt</h2><label htmlFor="scenario">Contoh skenario</label><select id="scenario" value={scenario} onChange={event => { const name = event.target.value; setScenario(name); edit(examples[name] ?? emptyPrompt) }}><option value="">Pilih contoh</option>{Object.keys(examples).map(name => <option key={name}>{name}</option>)}</select></div>
      {rubric.map(item => <div key={item.id}><label htmlFor={item.id}>{item.label}{item.id === 'task' && ' (wajib)'}</label><textarea id={item.id} rows={2} maxLength={3000} placeholder={item.example} value={value[item.id]} onChange={event => { setScenario(''); edit({ ...value, [item.id]: event.target.value }) }} required={item.id === 'task'} aria-invalid={item.id === 'task' && !!error} aria-describedby={item.id === 'task' && error ? 'task-error' : undefined}/></div>)}
      {error && <p role="alert" id="task-error" className="error">{error}</p>}
      <div className="actions"><button className="button primary" type="submit"><Sparkles size={17}/> Generate Prompt</button><button className="button secondary" type="button" onClick={() => { setAssessment(evaluate(value)); setError(value.task.trim() ? '' : 'Tugas utama masih kosong.') }}>Evaluasi Struktur Prompt</button><button className="button quiet" type="button" onClick={() => { setScenario(''); edit(emptyPrompt) }}><RotateCcw size={16}/> Reset</button></div>
    </form><div className="stack"><section className="surface pad"><span className="tile violet"><FlaskConical/></span><h2>Hasil prompt</h2><p>Prompt dirangkai dari inputmu dan siap ditempel ke alat AI pilihanmu.</p>{output ? <textarea id="output" aria-label="Hasil prompt" rows={12} readOnly value={output}/> : <div className="notice">Isi formulir lalu pilih Generate Prompt untuk melihat hasil.</div>}<button type="button" className="button secondary" disabled={!output} onClick={copy}><Clipboard size={17}/> Copy Prompt</button></section>
    <section className="surface pad"><h2>Rubrik struktur</h2><p>Skor 0–100 menjumlahkan bobot kolom yang berisi teks. Kualitas isi, akurasi, dan kinerja prompt berada di luar lingkup rubrik.</p>
    {assessment && <Progress value={assessment.score} label="Skor kelengkapan"/>}
    <ul className="rubric">{(assessment?.components ?? rubric).map(item => <li key={item.id}><strong>{item.label} · {item.weight}%</strong>{'complete' in item && <span>{item.complete ? '✓ Terisi' : 'Perlu dilengkapi'}</span>}<p>{item.help}</p></li>)}</ul></section></div></div>
  </>
}