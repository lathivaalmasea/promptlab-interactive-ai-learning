# Panduan upload PromptLab ke GitHub (melalui website)

Panduan ini untuk mengunggah **folder sumber proyek** dari paket `PromptLab_GitHub_Portfolio.zip`, bukan ZIP mentah atau folder `node_modules`.

## 1. Siapkan paket

1. Ekstrak `PromptLab_GitHub_Portfolio.zip` melalui **Extract All** di Windows.
2. Buka folder hasil ekstraksi hingga terlihat `README.md`, `package.json`, `src`, `docs`, dan `public`.
3. Jangan memakai ZIP proyek asli (`PromtLab.zip`) sebagai bahan unggahan karena berisi `node_modules/` dan `dist/` yang tidak perlu.

## 2. Buat repository baru

1. Masuk ke [github.com/new](https://github.com/new) menggunakan akun GitHub.
2. **Repository name:** `promptlab-interactive-ai-learning`
3. **Description:** `Interactive AI and prompt engineering learning platform with ADDIE-based modules, Prompt Builder, assessments, and progress tracking.`
4. Untuk pemeriksaan pertama, pilih **Private**. Setelah aman, ubah ke **Public**.
5. Jangan membuat README, .gitignore, atau license tambahan dari formulir GitHub, karena sudah ada di paket (kecuali lisensi yang nanti kamu pilih sendiri).
6. Klik **Create repository**.

## 3. Unggah isi folder (bukan folder pembungkus)

1. Di halaman repository kosong klik **uploading an existing file** (atau **Add file → Upload files**).
2. Buka folder hasil ekstraksi di File Explorer.
3. Pilih **semua file dan folder di dalamnya**, bukan folder pembungkus `PromptLab_GitHub_Portfolio`.
4. Seret ke area upload browser. Pastikan terlihat `README.md`, `package.json`, `src/App.tsx`, `docs/qa.md`, dan `docs/screenshots/landing-desktop.jpg` **tanpa awalan folder pembungkus**.
5. **Jangan unggah** `node_modules/`, `dist/`, `.env`, atau data pribadi.
6. Gunakan commit message `Initial commit: PromptLab interactive AI learning portfolio`, lalu klik **Commit changes**.

**Perhatian tentang folder `.github`:** Dalam beberapa browser, folder diawali titik dapat dianggap tersembunyi saat drag-and-drop dan tidak terunggah. Jika folder `.github/` tidak ikut, jangan memaksakan upload ulang seluruh proyek. Setelah commit pertama, klik **Add file → Create new file** pada root repository; isi nama file dengan `.github/workflows/ci.yml`, lalu salin isi file yang sama dari ZIP menggunakan Notepad. Klik **Commit changes**. Ini sama dengan menambahkan workflow GitHub Actions secara manual.

## 4. Periksa hasil

Halaman utama repository seharusnya langsung menampilkan `README.md`, bukan folder tambahan. Pastikan ada `src`, `docs`, `public`, `package.json`, `package-lock.json`, serta `docs/screenshots`.

Jika `.github/workflows/ci.yml` sudah masuk, buka tab **Actions** dan lihat hasil `PromptLab - TypeScript, tests, and build`. Status hijau berarti pemeriksaan otomatis yang tercantum berhasil, bukan bukti bahwa media pembelajaran sudah diuji pada peserta.

Jika folder atau file belum ada, gunakan **Add file → Upload files** dan unggah hanya file yang kurang.

## 5. Rapikan tampilan repository

Buka pengaturan **About** melalui ikon roda gigi dan tambahkan:

- **Description:** `Interactive AI learning platform for students, with ADDIE modules, prompt builder, pre/post-tests, and local progress tracking.`
- **Topics:** `react`, `typescript`, `vite`, `educational-technology`, `prompt-engineering`, `interactive-learning`, `addie`, `portfolio`
- **Website:** Isi setelah kamu berhasil men-deploy live demo.

Setelah pemeriksaan keamanan selesai, kamu bisa mengubah repository menjadi **Public** lewat **Settings → General → Danger Zone → Change repository visibility**.

Untuk menampilkannya pada profil GitHub, buka profil → **Customize your pins**, pilih repository ini, kemudian simpan.

## 6. Opsional, tetapi direkomendasikan: buat tautan demo

Ikuti [DEPLOYMENT.md](DEPLOYMENT.md) agar perekrut dapat mencoba PromptLab tanpa mengunduh source code.
