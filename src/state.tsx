import { createContext, useContext, useRef, useState, type PropsWithChildren } from 'react'
import { defaults, readProgress, resetProgress, saveProgress, type LearningProgress } from './learning'

type State = {
  progress: LearningProgress
  update: (change: (value: LearningProgress) => LearningProgress, message?: string) => boolean
  reset: () => boolean
  notify: (message: string) => void
}
const Context = createContext<State | null>(null)
export function useLearning() {
  const value = useContext(Context)
  if (!value) throw new Error('LearningProvider wajib tersedia')
  return value
}

export function LearningProvider({ children }: PropsWithChildren) {
  const [initial] = useState(readProgress)
  const [progress, setProgress] = useState(initial.progress)
  const current = useRef(initial.progress)
  const [notice, setNotice] = useState(initial.error)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  function notify(message: string) {
    clearTimeout(timer.current)
    setNotice(message)
    timer.current = setTimeout(() => setNotice(''), 5500)
  }
  function commit(action: () => LearningProgress, message?: string) {
    try {
      current.current = action()
      setProgress(current.current)
      if (message) notify(message)
      return true
    } catch {
      notify('Data gagal disimpan. Periksa izin penyimpanan browser dan coba lagi.')
      return false
    }
  }
  const state: State = {
    progress, notify,
    update: (change, message) => commit(() => {
      const next = change(current.current)
      saveProgress(next)
      return next
    }, message),
    reset: () => commit(() => { resetProgress(); return defaults() }, 'Progres berhasil di-reset.'),
  }
  return <Context.Provider value={state}>{children}<div role="status" className={notice ? 'toast' : 'sr-only'}>{notice}</div></Context.Provider>
}