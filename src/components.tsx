import { BookOpen, Brain, Clock3, MessageSquare, ShieldCheck, Sparkles, Terminal } from 'lucide-react'
import { Link } from 'react-router-dom'
import { modules } from './data/modules'

export function Brand() {
  return <Link to="/" className="brand"><span><Terminal size={22}/></span>Prompt<span className="brand-end">Lab</span></Link>
}
export const courseIcons = { brain: Brain, message: MessageSquare, spark: Sparkles, shield: ShieldCheck }
export function ModuleGrid({ completed = [] }: { completed?: string[] }) {
  return <div className="module-grid">{modules.map((module, index) => {
    const Icon = courseIcons[module.icon]
    return <Link key={module.id} to={'/materi/' + module.id} className="module-card surface">
      <span className={'tile ' + module.color}><Icon size={23}/></span>
      <span className="eyebrow">Modul {index + 1}</span><h3>{module.short}</h3><p>{module.description}</p>
      <span className="module-meta">{completed.includes(module.id) ? '✓ Selesai' : <><Clock3 size={15}/> {module.time} menit</>}</span>
    </Link>
  })}</div>
}
export function Progress({ value, label }: { value: number; label: string }) {
  return <div className="progress-block"><div><span>{label}</span><strong>{value}%</strong></div><progress max={100} value={value} aria-label={label}/></div>
}
export function Empty({ title, message, to = '/belajar', action = 'Ke dashboard' }: { title: string; message: string; to?: string; action?: string }) {
  return <section className="surface empty"><span className="tile indigo"><BookOpen/></span><h1>{title}</h1><p>{message}</p><Link className="button primary" to={to}>{action}</Link></section>
}