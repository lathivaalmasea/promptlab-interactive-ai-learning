import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from '../App'
import { LearningProvider } from '../state'
import { defaults, grade, percent, canCompleteModule, canTakePost, key, saveProgress, readProgress } from '../learning'
import { emptyPrompt, evaluate, generate } from '../prompt'
import { modules } from '../data/modules'
import { questions, type TestKind } from '../data/questions'

beforeEach(() => { vi.stubGlobal('localStorage', (globalThis as typeof globalThis & { jsdom: { window: Window } }).jsdom.window.localStorage); localStorage.clear(); vi.stubGlobal('scrollTo', vi.fn()) })
afterEach(() => { cleanup(); vi.unstubAllGlobals(); vi.restoreAllMocks() })
const open = (path: string) => render(<MemoryRouter initialEntries={[path]}><LearningProvider><App/></LearningProvider></MemoryRouter>)
const button = (name: string) => screen.getByRole('button', { name })
const full = () => ({ ...defaults(), completedModules: modules.map(m => m.id) })
const correct = (kind: TestKind) => questions[kind].map(q => q.correct)

describe('Aturan pembelajaran', () => {
  it('menghitung skor, menolak jawaban tidak lengkap dan hasil di luar pilihan', () => {
    expect(grade('pre', correct('pre'))?.score).toBe(100)
    expect(grade('post', correct('post').map((n, i) => i < 3 ? (n + 1) % 4 : n))?.score).toBe(70)
    expect(grade('pre', { 0: 1 })).toBeNull()
    expect(grade('pre', correct('pre').map((n, i) => i ? n : 4))).toBeNull()
  })
  it('menghitung aktivitas nyata dan memeriksa prasyarat', () => {
    expect(percent(defaults())).toBe(0)
    expect(percent(full())).toBe(67)
    expect(percent({ ...full(), preTestResult: grade('pre', correct('pre')), postTestResult: grade('post', correct('post')) })).toBe(100)
    expect(canTakePost(defaults())).toBe(false)
    expect(canTakePost(full())).toBe(true)
    expect(canCompleteModule(null, 1)).toBe(false)
    expect(canCompleteModule(0, 1)).toBe(false)
    expect(canCompleteModule(1, 1)).toBe(true)
  })
  it('memulihkan data, memperbaiki skor, dan menangani JSON rusak', () => {
    const result = grade('pre', correct('pre'))!
    saveProgress({ ...full(), preTestResult: { ...result, score: 1 }, reflections: { ...defaults().reflections, learned: 'Konteks' } })
    expect(readProgress().progress.preTestResult?.score).toBe(100)
    expect(readProgress().progress.reflections.learned).toBe('Konteks')
    localStorage.setItem(key, '{')
    expect(readProgress().progress).toEqual(defaults())
    expect(readProgress().error).toBeTruthy()
  })
  it('menilai kelengkapan secara deterministik dan menolak tugas berupa spasi', () => {
    const value = { ...emptyPrompt, task: ' Jelaskan SQL ', context: 'Kuliah dasar', format: 'Tabel' }
    expect(evaluate(value).score).toBe(65)
    expect(generate(value)).toContain('Tugas: Jelaskan SQL')
    expect(evaluate({ ...value, task: '  ' }).score).toBe(35)
    expect(generate({ ...value, task: '  ' })).toBe('')
  })
})
describe('Alur antarmuka', () => {
  it.each(['/', '/belajar', '/materi', '/builder', '/hasil', '/tentang', '/missing'])('membuka rute %s', path => {
    open(path)
    expect(screen.getByRole('heading', { level: 1 })).toBeTruthy()
  })
  it('menandai modul hanya setelah latihan dan memulihkan progres ketika dibuka ulang', () => {
    const view = open('/materi/ai')
    expect((button('Tandai selesai') as HTMLButtonElement).disabled).toBe(true)
    fireEvent.click(screen.getAllByRole('radio')[0])
    fireEvent.click(button('Periksa jawaban'))
    fireEvent.click(button('Tandai selesai'))
    expect(readProgress().progress.completedModules).toEqual(['ai'])
    view.unmount()
    open('/belajar')
    expect(screen.getByText('1/4')).toBeTruthy()
    expect(screen.getAllByText('17%').length).toBeGreaterThan(0)
    const confirm = vi.spyOn(window, 'confirm').mockReturnValueOnce(false).mockReturnValueOnce(true)
    fireEvent.click(button('Reset progres'))
    expect(screen.getByText('1/4')).toBeTruthy()
    fireEvent.click(button('Reset progres'))
    expect(screen.getByText('0/4')).toBeTruthy()
    expect(confirm).toHaveBeenCalledTimes(2)
  })
  it('memvalidasi tes, menyimpan draf, dan menilai kedua evaluasi', () => {
    const locked = open('/tes/post')
    expect(screen.getByText('Post-test belum terbuka')).toBeTruthy()
    locked.unmount()
    saveProgress(full())
    for (const kind of ['pre', 'post'] as const) {
      let view = open('/tes/' + kind)
      fireEvent.click(button('Selanjutnya'))
      expect(screen.getByRole('alert').textContent).toContain('Pilih satu')
      correct(kind).forEach((option, index) => {
        fireEvent.click(screen.getAllByRole('radio')[option])
        fireEvent.click(button(index === 9 ? 'Kirim jawaban' : 'Selanjutnya'))
        if (index === 1) { view.unmount(); view = open('/tes/' + kind) }
      })
      expect(screen.getByText('10 dari 10 jawaban benar.')).toBeTruthy()
      if (kind === 'post') expect(screen.getByText('Pembahasan')).toBeTruthy()
      view.unmount()
    }
    open('/hasil')
    expect(screen.getByText(/Kedua skor sama/)).toBeTruthy()
    expect(percent(readProgress().progress)).toBe(100)
    fireEvent.change(screen.getByLabelText('Hal baru apa yang kamu pelajari?'), { target: { value: 'Memeriksa sumber.' } })
    fireEvent.click(button('Simpan refleksi'))
    expect(readProgress().progress.reflections.learned).toBe('Memeriksa sumber.')
  })
  it('menyusun dan menyalin contoh menggunakan clipboard browser', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    const descriptor = Object.getOwnPropertyDescriptor(navigator, 'clipboard')
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } })
    try {
      open('/builder')
      fireEvent.click(button('Generate Prompt'))
      expect(screen.getByRole('alert').textContent).toContain('Isi tugas')
      fireEvent.change(screen.getByLabelText('Contoh skenario'), { target: { value: 'Belajar materi kuliah' } })
      fireEvent.click(button('Generate Prompt'))
      fireEvent.click(button('Evaluasi Struktur Prompt'))
      expect(screen.getByText('100%')).toBeTruthy()
      fireEvent.click(button('Copy Prompt'))
      expect(writeText).toHaveBeenCalledWith(expect.stringContaining('Jelaskan peluang bersyarat'))
      expect(await screen.findByText('Prompt berhasil disalin.')).toBeTruthy()
    } finally {
      if (descriptor) Object.defineProperty(navigator, 'clipboard', descriptor)
      else Reflect.deleteProperty(navigator, 'clipboard')
    }
  })
})