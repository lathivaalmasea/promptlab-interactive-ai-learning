# Development

React dan TypeScript menjalankan antarmuka. Vite membangun situs statis. React Router menangani navigasi dan konfigurasi tiap host menyediakan fallback SPA. Tailwind mendasari reset, utilitas, dan CSS sistem desain.

| Bagian | Implementasi |
| --- | --- |
| `src/data` | Materi dan pertanyaan ditulis sebagai data bertipe agar konten terpisah dari antarmuka. |
| `src/learning.ts` | Utilitas penyimpanan memulihkan data valid, menghitung ulang skor dari jawaban, dan menangani JSON rusak. |
| `src/state.tsx` | Satu konteks menghubungkan dashboard, materi, dan tes dengan penyimpanan. |
| `src/prompt.ts` | Perakitan prompt dan rubrik berbobot bekerja tanpa layanan eksternal. |
| `src/tests` | Unit dan integrasi menguji skor, penyimpanan, navigasi, latihan, tes, refleksi, dan Prompt Builder. |

Pengembangan media memakai contoh kegiatan akademik. Ilustrasi editor dibuat dengan CSS. Aktivitas modul memberi pembahasan dan mengunci penandaan selesai sampai jawaban benar. Draf tes disimpan setiap kali pilihan berubah. Hasil lama tetap tersedia hingga percobaan baru dikirim. Rekomendasi mengelompokkan jawaban salah dari hasil terbaru dengan prioritas post-test.

Tantangan utama adalah menyelaraskan tes paralel dan mencegah skor tersimpan berbeda dari jawaban. Pemetaan soal menjaga cakupan, sementara validasi menghitung kembali skor pada pembacaan data. Uji coba peserta masih diperlukan untuk meninjau tingkat kesulitan dan kejernihan soal.
