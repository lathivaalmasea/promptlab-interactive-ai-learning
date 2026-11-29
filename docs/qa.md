# Verifikasi aplikasi

| Pemeriksaan | Hasil |
| --- | --- |
| Vitest dan React Testing Library | 14 tes lulus, mencakup penilaian, progres, penyimpanan, rute, latihan, evaluasi, refleksi, dan Prompt Builder. |
| Build produksi | Pemeriksaan TypeScript dan build Vite berhasil. Artefak tersedia di `dist/`. |
| Browser dan responsivitas | Beranda, dashboard, modul pertama, Prompt Builder, pre-test, halaman post-test terkunci, hasil, dan Tentang diperiksa pada viewport 375, 768, dan 1440 piksel. Lebar dokumen tidak melampaui area konten. |
| Clipboard browser | Prompt dibuat dari contoh pemrograman, diberi skor struktur 100%, disalin, lalu ditempel kembali untuk memeriksa isi. |
| Refresh halaman | Status modul yang ditandai selesai tetap tampil setelah refresh. |
| Konsol browser | Tidak ada error yang tercatat pada sesi pemeriksaan rute dan interaksi. |

Pengujian ini mencakup perangkat lunak. Uji coba pembelajaran bersama mahasiswa dan verifikasi URL deployment pada host publik belum dilaksanakan.