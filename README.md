# PromptLab — Interactive AI Learning

**Media pembelajaran interaktif AI dan Prompt Engineering untuk mahasiswa**

![React 19](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![TypeScript 5.8](https://img.shields.io/badge/TypeScript-5.8-3178c6?logo=typescript&logoColor=white)
![Vite 6](https://img.shields.io/badge/Vite-6-646cff?logo=vite&logoColor=white)
![Status](https://img.shields.io/badge/Status-Proyek%20Akademik-253356)

**[Coba PromptLab (Live Demo)](https://promptlab-interactive-learning.netlify.app/)** · **[Dokumentasi ADDIE](docs/addie/01-analysis.md)** · **[Pengujian GitHub Actions](https://github.com/lathivaalmasea/promptlab-interactive-ai-learning/actions)**

PromptLab adalah aplikasi web pembelajaran mandiri berbahasa Indonesia yang dirancang untuk membantu mahasiswa mengenal konsep *Artificial Intelligence* (AI), mempelajari cara menyusun *prompt* yang terstruktur, dan menggunakan AI secara kritis serta bertanggung jawab. Aplikasi menggabungkan materi singkat, latihan dengan umpan balik, penyusunan prompt, dan evaluasi pembelajaran dalam satu alur yang dapat diakses melalui browser.

> **Tentang aplikasi:** PromptLab **bukan chatbot** dan **tidak menggunakan API model AI**. Prompt Builder merangkai teks instruksi dan mengukur **kelengkapan strukturnya**, bukan akurasi atau kualitas jawaban dari model AI.

## Tampilan aplikasi

![Tampilan beranda PromptLab di desktop](docs/screenshots/landing-desktop.jpg)

<details>
<summary>Lihat tampilan dashboard pada perangkat seluler</summary>

![Tampilan dashboard PromptLab di perangkat seluler](docs/screenshots/dashboard-mobile.jpg)

</details>

## Fitur utama

| Fitur | Deskripsi |
| --- | --- |
| **Modul pembelajaran** | Empat modul tentang pengenalan AI, dasar prompt engineering, teknik menyusun prompt, dan penggunaan AI yang etis. |
| **Latihan interaktif** | Soal latihan di setiap modul disertai umpan balik; modul dapat ditandai selesai setelah jawaban latihan benar. |
| **Prompt Builder** | Menyusun prompt dari enam komponen dengan empat contoh skenario yang berkaitan dengan kegiatan akademik. |
| **Evaluasi struktur prompt** | Rubrik berbobot 0–100 untuk menunjukkan kelengkapan komponen dan memberikan saran perbaikan. |
| **Pre-test dan post-test** | Masing-masing terdiri dari 10 soal pilihan ganda. Post-test tersedia setelah keempat modul selesai. |
| **Hasil belajar dan refleksi** | Menampilkan skor, pembahasan jawaban, perbandingan pre-test dan post-test, serta refleksi mandiri. |
| **Pelacakan progres** | Menyimpan status modul, draf jawaban tes, hasil evaluasi, dan refleksi menggunakan penyimpanan lokal browser. |

### Materi pembelajaran

1. **Mengenal Artificial Intelligence** — konsep AI, *machine learning*, AI generatif, manfaat, dan keterbatasannya.
2. **Dasar-Dasar Prompt Engineering** — cara merumuskan instruksi yang spesifik dan memilih informasi pendukung.
3. **Teknik Menyusun Prompt Efektif** — *role prompting*, *zero-shot*, *few-shot*, iterasi, serta pemeriksaan hasil.
4. **Penggunaan AI Secara Etis dan Bertanggung Jawab** — kejujuran akademik, privasi, bias, dan verifikasi informasi.

### Cara belajar dengan PromptLab

1. Buka **Live Demo**, lalu pilih **Mulai Belajar**.
2. Kerjakan **pre-test** untuk mengetahui pemahaman awal.
3. Pelajari empat modul dan selesaikan latihan pada masing-masing modul.
4. Gunakan **Prompt Builder** untuk mencoba menyusun instruksi yang lebih terarah.
5. Setelah seluruh modul selesai, kerjakan **post-test** dan tinjau hasil serta refleksi pembelajaran.

## Prompt Builder dan rubrik penilaian

Prompt Builder menyusun instruksi menggunakan enam komponen berikut:

| Komponen | Bobot |
| --- | ---: |
| Peran AI | 10 |
| Tugas | 30 |
| Konteks | 20 |
| Target audiens | 15 |
| Batasan | 10 |
| Format keluaran | 15 |
| **Total** | **100** |

Skor dihitung dari komponen yang terisi. **Nilai 100 tidak berarti prompt pasti menghasilkan jawaban terbaik**; pengguna tetap perlu menguji dan memeriksa respons saat prompt digunakan pada layanan AI yang dipilihnya.

## Teknologi yang digunakan

- **Frontend:** React 19, TypeScript, Vite 6, Tailwind CSS 4.
- **Navigasi dan antarmuka:** React Router dan Lucide React.
- **Pengujian:** Vitest dan React Testing Library.
- **Penyimpanan data:** `localStorage` pada browser pengguna.
- **Deployment:** situs statis melalui Netlify; konfigurasi Vercel juga tersedia dalam repository.

Aplikasi tidak memerlukan akun pengguna, database server, atau backend aplikasi untuk menjalankan fitur yang tersedia.

## Pendekatan pengembangan: ADDIE

Pengembangan PromptLab didokumentasikan menggunakan kerangka **ADDIE (Analysis, Design, Development, Implementation, Evaluation)**.

| Tahap | Penerapan pada proyek |
| --- | --- |
| **Analysis** | Merumuskan kebutuhan awal pembelajaran berdasarkan asumsi desain yang masih perlu divalidasi dengan pengguna. |
| **Design** | Menyusun tujuan belajar, struktur materi, latihan, alur asesmen, dan rubrik Prompt Builder. |
| **Development** | Mengimplementasikan antarmuka, materi, logika penilaian, penyimpanan progres, serta pengujian perangkat lunak. |
| **Implementation** | Menyusun rencana uji coba pembelajaran; **uji coba dengan mahasiswa belum dilaksanakan**. |
| **Evaluation** | Melaksanakan pengujian teknis aplikasi; evaluasi dampak pembelajaran pada peserta belum dilakukan. |

Dokumentasi selengkapnya tersedia pada folder [`docs/addie/`](docs/addie/).

## Menjalankan aplikasi secara lokal

**Prasyarat:** Node.js versi **20.19 atau lebih baru** dan npm.

```bash
npm ci
npm run dev
```

Buka alamat lokal yang ditampilkan oleh Vite pada terminal (umumnya `http://localhost:5173`).

Untuk memeriksa aplikasi:

```bash
npm run typecheck  # Pemeriksaan TypeScript
npm test           # Menjalankan pengujian otomatis
npm run build      # Membuat build produksi ke dist/
npm run preview    # Meninjau build produksi
```

Folder `node_modules/` dan `dist/` tidak disertakan dalam repository karena dapat dibuat kembali melalui instalasi dependensi dan proses build.

## Struktur repository

```text
promptlab-interactive-ai-learning/
├── .github/workflows/     # GitHub Actions untuk pengujian dan build
├── docs/
│   ├── addie/              # Dokumentasi tahapan ADDIE
│   └── screenshots/        # Gambar antarmuka aplikasi
├── public/                 # Aset statis dan aturan routing
├── src/
│   ├── data/               # Materi dan soal
│   ├── tests/              # Pengujian otomatis
│   ├── App.tsx              # Routing utama
│   ├── Course.tsx           # Modul dan dashboard belajar
│   ├── Assessment.tsx       # Pre-test, post-test, dan hasil
│   ├── Builder.tsx          # Antarmuka Prompt Builder
│   ├── learning.ts          # Progres dan aturan evaluasi
│   └── prompt.ts            # Penyusunan dan rubrik prompt
├── package.json
├── netlify.toml
└── vite.config.ts
```

## Pengujian dan batasan

Proyek menyediakan **14 tes otomatis** yang mencakup alur pembelajaran, evaluasi, penyimpanan progres, dan Prompt Builder. Pemeriksaan TypeScript, pengujian, serta build produksi juga dijalankan melalui [GitHub Actions](https://github.com/lathivaalmasea/promptlab-interactive-ai-learning/actions). Rincian pemeriksaan yang terdokumentasi terdapat pada [`docs/qa.md`](docs/qa.md).

**Batasan yang perlu diperhatikan:**

- PromptLab merupakan **proyek akademik**, bukan sistem pembelajaran yang telah divalidasi efektivitasnya melalui uji coba dengan mahasiswa.
- Skor Prompt Builder menilai **kelengkapan format instruksi**, bukan kualitas keluaran AI.
- Data progres disimpan **di browser yang digunakan**, tidak tersinkron otomatis ke perangkat lain dan dapat hilang jika data situs dihapus.
- Tidak ada integrasi dengan layanan AI eksternal; aplikasi tidak menghasilkan jawaban AI secara langsung.

## Akses proyek

- **Live Demo:** [promptlab-interactive-learning.netlify.app](https://promptlab-interactive-learning.netlify.app/)
- **Source Code:** [github.com/lathivaalmasea/promptlab-interactive-ai-learning](https://github.com/lathivaalmasea/promptlab-interactive-ai-learning)
- **Panduan deployment:** [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md)

---

**Pengembang:** [Lathiva Safina Almasea](https://github.com/lathivaalmasea)  
**Konteks:** Proyek akademik dan portofolio pengembangan teknologi pembelajaran digital.

**Lisensi:** Repository ini belum menyertakan lisensi penggunaan ulang (`LICENSE`).
