# Membuat live demo PromptLab

PromptLab adalah aplikasi frontend statis. Tidak memerlukan database, backend, akun, atau API AI.

## Opsi A — Vercel

1. Pastikan repository GitHub sudah diunggah dan dapat diakses oleh akun Vercel yang kamu gunakan.
2. Buka [vercel.com/new](https://vercel.com/new) dan login atau daftar.
3. Pilih **Import Git Repository** lalu pilih repository PromptLab.
4. Framework biasanya terdeteksi sebagai **Vite**. Pastikan pengaturan:
   - **Install Command:** `npm ci`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Jalankan deployment. Konfigurasi `vercel.json` sudah menyertakan fallback untuk rute React Router.
6. Setelah berhasil, buka tautan domain yang diberikan Vercel. Periksa menu, halaman modul, tes, dan coba refresh di `/materi/ai` serta `/tes/post`.

## Opsi B — Netlify

1. Masuk ke [app.netlify.com](https://app.netlify.com).
2. Pilih opsi membuat situs dari repository GitHub, lalu pilih PromptLab.
3. Pengaturan dalam `netlify.toml` sudah menyediakan `npm run build` dan folder publik `dist`.
4. Lakukan deploy, buka tautan yang diberikan Netlify, lalu uji halaman dan refresh rute secara langsung.
5. File `public/_redirects` menyediakan fallback untuk navigasi SPA.

## Setelah website berhasil online

- Tambahkan URL demo pada **About → Website** di GitHub.
- Ganti baris **Live Demo: Belum dipublikasikan** dalam `README.md` dengan tautan demo yang benar.
- Masukkan URL demo ke portofolio Canva dan/atau CV apabila relevan.
- Uji tampilan pada laptop dan ponsel sebelum membagikan tautan.

**Catatan:** Progres tersimpan di browser. Jika pengguna membuka domain berbeda, memakai browser lain, atau membersihkan data situs, progres akan dimulai dari awal. Tidak ada pemrosesan oleh layanan AI eksternal.
