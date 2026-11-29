export const rubric = [
  { id: 'role', label: 'Peran AI', weight: 10, help: 'Tentukan sudut pandang yang relevan, seperti tutor Informatika.', example: 'Bertindaklah sebagai tutor Informatika.' },
  { id: 'task', label: 'Tugas', weight: 30, help: 'Gunakan kata kerja spesifik dan sebutkan objek tugas.', example: 'Jelaskan konsep algoritma sorting.' },
  { id: 'context', label: 'Konteks', weight: 20, help: 'Berikan latar, bahan, atau situasi yang terkait tugas.', example: 'Saya sedang mempersiapkan ujian algoritma.' },
  { id: 'audience', label: 'Target audiens', weight: 15, help: 'Sebutkan untuk siapa jawaban akan digunakan.', example: 'Mahasiswa semester awal.' },
  { id: 'constraints', label: 'Batasan', weight: 10, help: 'Tetapkan batas kata, bahasa, ruang lingkup, atau sumber.', example: 'Gunakan bahasa sederhana. Maksimal 300 kata.' },
  { id: 'format', label: 'Format keluaran', weight: 15, help: 'Pilih bentuk jawaban, seperti tabel atau langkah bernomor.', example: 'Sajikan tabel perbandingan dan satu contoh.' },
] as const
type Field = typeof rubric[number]['id']
export type Prompt = Record<Field, string>
export const emptyPrompt: Prompt = { role: '', task: '', context: '', audience: '', constraints: '', format: '' }
export function evaluate(value: Prompt) {
  const components = rubric.map(item => ({ ...item, complete: !!value[item.id].trim() }))
  return { score: components.reduce((sum, item) => sum + (item.complete ? item.weight : 0), 0), components }
}
export function generate(value: Prompt) {
  return value.task.trim() ? rubric.flatMap(item => value[item.id].trim() ? [item.label + ': ' + value[item.id].trim()] : []).join('\n\n') : ''
}
export const examples: Record<string, Prompt> = {
  'Belajar materi kuliah': { role: 'Bertindak sebagai tutor statistika.', task: 'Jelaskan peluang bersyarat.', context: 'Saya sudah memahami peluang kejadian tunggal.', audience: 'Mahasiswa semester pertama.', constraints: 'Maksimal 250 kata dan gunakan contoh kampus.', format: 'Definisi, contoh hitung, dan satu soal latihan.' },
  'Memahami pemrograman': { role: 'Bertindak sebagai mentor Python.', task: 'Jelaskan perbedaan list dan tuple.', context: 'Saya akan memilih struktur untuk koordinat.', audience: 'Pemula Python.', constraints: 'Gunakan kode yang bisa dijalankan tanpa pustaka tambahan.', format: 'Tabel perbandingan dan dua cuplikan kode.' },
  'Merangkum artikel': { role: 'Bertindak sebagai tutor literasi.', task: 'Ringkas gagasan utama dari artikel yang saya lampirkan.', context: 'Ringkasan dipakai untuk diskusi kelas.', audience: 'Mahasiswa lintas jurusan.', constraints: 'Gunakan hanya informasi dalam artikel.', format: 'Tiga poin dan satu pertanyaan diskusi.' },
  'Menyusun rencana belajar': { role: 'Bertindak sebagai tutor manajemen waktu.', task: 'Susun latihan untuk ujian algoritma.', context: 'Ujian tiga hari lagi dan topiknya pencarian serta pengurutan.', audience: 'Mahasiswa Informatika semester awal.', constraints: 'Maksimal 45 menit per hari.', format: 'Tabel hari, topik, durasi, dan latihan.' },
}