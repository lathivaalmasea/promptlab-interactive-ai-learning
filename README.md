# PromptLab — Interactive AI Learning

**Media pembelajaran interaktif AI & Prompt Engineering untuk mahasiswa**

![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178c6?logo=typescript&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-6-646cff?logo=vite&logoColor=white) ![Status](https://img.shields.io/badge/Status-Proyek%20Akademik-253356)

PromptLab adalah aplikasi web **berbahasa Indonesia** untuk membantu mahasiswa memahami dasar AI, menyusun instruksi (*prompt*) yang lebih terarah, dan mengevaluasi penggunaan AI secara kritis dan bertanggung jawab. Pembelajaran menggabungkan modul, latihan dengan umpan balik, *Prompt Builder*, pre-test, post-test, serta refleksi mandiri.

> **Catatan:** PromptLab **bukan chatbot** dan **tidak terhubung ke API AI**. Prompt Builder menyusun teks instruksi dan menilai **kelengkapan struktur**, bukan kualitas jawaban model AI. Proyek masih bersifat akademik; uji coba pembelajaran dengan peserta belum dilaksanakan.

## Tampilan aplikasi

![Halaman beranda PromptLab](docs/screenshots/landing-desktop.jpg)

<details>
<summary>Lihat tampilan dashboard pada layar ponsel</summary>

![Dashboard PromptLab pada layar ponsel](docs/screenshots/dashboard-mobile.jpg)

</details>

## Fitur unggulan

| Fitur | Implementasi |
| --- | --- |
| **4 modul pembelajaran** | Mengenal AI, Dasar Prompt, Teknik Prompt, dan Etika Penggunaan AI; setiap modul dilengkapi contoh akademik, latihan, dan umpan balik. |
| **Prompt Builder** | Menggabungkan enam unsur instruksi: peran, tugas, konteks, audiens, batasan, dan format; tersedia empat skenario latihan. |
| **Rubrik 0–100** | Penilaian berbobot terhadap kelengkapan keenam unsur prompt serta rekomendasi perbaikan. |
| **Pre-test & post-test** | Masing-masing 10 soal pilihan ganda; post-test terbuka setelah empat modul selesai. |
| **Hasil & refleksi** | Pembahasan soal, perbandingan nilai, rekomendasi tinjauan materi, dan refleksi pembelajaran. |
| **Progres belajar** | Melacak empat modul dan dua asesmen; jawaban, progres, dan refleksi tersimpan pada browser melalui `localStorage`. |
| **Responsif** | Antarmuka untuk desktop maupun layar ponsel, dengan navigasi dan label kontrol yang dapat diakses. |

## Pendekatan pembelajaran: ADDIE

Rancangan aplikasi menggunakan model **ADDIE** sebagai kerangka kerja dokumentasi dan pengembangan media pembelajaran.

| Tahap | Dokumen | Status |
| --- | --- | --- |
| **Analysis** | [Analisis kebutuhan awal](docs/addie/01-analysis.md) | Berdasarkan asumsi desain; belum divalidasi melalui survei/wawancara. |
| **Design** | [Tujuan, aktivitas, asesmen, dan rubrik](docs/addie/02-design.md) | Dirancang. |
| **Development** | [Implementasi dan struktur aplikasi](docs/addie/03-development.md) | Diimplementasikan. |
| **Implementation** | [Rencana uji coba dengan mahasiswa](docs/addie/04-implementation.md) | **Uji coba pengguna belum dilaksanakan.** |
| **Evaluation** | [Pengujian perangkat lunak dan rencana evaluasi pembelajaran](docs/addie/05-evaluation.md) | Pengujian perangkat lunak terdokumentasi; hasil belajar peserta belum tersedia. |

## Teknologi

- **Frontend:** React 19, TypeScript, Vite 6, Tailwind CSS 4, React Router, Lucide React.
- **Testing:** Vitest dan React Testing Library.
- **Penyimpanan:** `localStorage` di perangkat pengguna (tanpa database dan akun).
- **Deployment:** Static hosting, dengan konfigurasi Vercel dan Netlify.

## Menjalankan secara lokal

**Prasyarat:** Node.js **20.19+** (disarankan Node.js 22 LTS) dan npm.

```bash
npm ci
npm run dev
```

Buka alamat localhost yang ditampilkan oleh Vite di terminal (biasanya `http://localhost:5173`).

Perintah pengujian dan build:

```bash
npm run typecheck   # Pemeriksaan TypeScript
npm test            # Pengujian otomatis
npm run build       # Build produksi ke folder dist/
npm run preview     # Pratinjau build produksi
```

Folder `node_modules/` dan `dist/` tidak dilacak di repository karena dapat dihasilkan ulang menggunakan langkah di atas.

## Struktur proyek

```text
promptlab-interactive-ai-learning/
├── .github/workflows/ci.yml      # Pemeriksaan otomatis GitHub Actions
├── docs/
│   ├── addie/                    # Tahapan ADDIE
│   ├── screenshots/              # Dokumentasi visual
│   ├── PANDUAN_UPLOAD_GITHUB.md  # Panduan publikasi melalui web
│   ├── DEPLOYMENT.md             # Panduan membuat live demo
│   └── PORTOFOLIO_MAGANG.md      # Ringkasan proyek untuk CV/portofolio
├── public/                       # Aset statis dan fallback Netlify
├── src/
│   ├── data/                     # Materi dan bank soal
│   ├── tests/                    # Pengujian
│   ├── App.tsx                   # Routing dan navigasi
│   ├── Course.tsx                # Modul dan dashboard
│   ├── Assessment.tsx            # Evaluasi dan hasil belajar
│   ├── Builder.tsx               # Prompt Builder
│   ├── learning.ts               # Aturan progres dan validasi
│   └── prompt.ts                 # Rubrik dan perakitan prompt
├── package.json
├── package-lock.json
├── netlify.toml
└── vercel.json
```

## Pengujian dan status

Dokumentasi asli proyek mencatat **14 pengujian otomatis lulus**, pemeriksaan TypeScript, build produksi, serta pemeriksaan responsivitas pada lebar 375, 768, dan 1440 piksel. Detail pemeriksaan terdapat pada [docs/qa.md](docs/qa.md).

Repository juga menyediakan GitHub Actions untuk menjalankan `npm ci`, pemeriksaan TypeScript, tes, dan build setelah setiap *push* atau *pull request*. Hasil run terbaru dapat dilihat pada tab **Actions** setelah repository dipublikasikan.

**Batasan proyek:** tes belum divalidasi secara empiris kepada mahasiswa; peningkatan skor pre-test ke post-test tidak boleh langsung diartikan sebagai bukti efektivitas pembelajaran. Penyimpanan `localStorage` tidak tersinkron antarperangkat. Tidak ada pemanggilan atau keluaran dari model AI eksternal.

## Deployment dan live demo

Konfigurasi proyek sudah disiapkan untuk hosting statis melalui **Vercel** atau **Netlify**. Lihat [panduan deployment](docs/DEPLOYMENT.md) untuk menampilkan tautan demo publik di bagian *About* repository dan portofolio magang.

**Live Demo:** Belum dipublikasikan — tambahkan URL setelah deployment berhasil.

---

### Portofolio akademik

Dikembangkan sebagai proyek media pembelajaran digital dan portofolio untuk bidang **teknologi pembelajaran, pengembangan aplikasi web, dan konten pendidikan**.

**GitHub:** [lathivaalmasea](https://github.com/lathivaalmasea)

> **Lisensi:** Belum menetapkan lisensi penggunaan ulang. File proyek dipublikasikan sebagai portofolio dan contoh pembelajaran akademik.
