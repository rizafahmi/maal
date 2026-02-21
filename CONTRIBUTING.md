# Contributing to Maal (Kalkulator Zakat Maal)

Pertama-tama, terima kasih telah meluangkan waktu untuk berkontribusi! 💖

Proyek ini bertujuan untuk mempermudah perhitungan Zakat Maal umat Islam. Kami menyambut segala jenis kontribusi mulai dari perbaikan bug, laporan issue, dokumentasi, ide fitur baru, hingga perbaikan kode/desain antarmuka.

Berikut adalah panduan untuk membantumu berkontribusi dalam proyek ini.

## 📋 Daftar Isi

- [Melaporkan Bug (Issue)](#melaporkan-bug-issue)
- [Mengusulkan Fitur Baru](#mengusulkan-fitur-baru)
- [Siap Berkontribusi Kode?](#siap-berkontribusi-kode)
  - [Persiapan](#persiapan)
  - [Standar Koding](#standar-koding)
  - [Alur Pull Request](#alur-pull-request)
- [Menjalankan Pengujian](#menjalankan-pengujian)

## 🐛 Melaporkan Bug (Issue)

Jika kamu menemukan bug atau celah dalam aplikasi:
1. Periksa bagian **Issues** di repositori ini untuk melihat apakah bug tersebut sudah dilaporkan sebelumnya.
2. Jika belum, buat Issue baru menggunakan template (jika ada) atau jelaskan dengan detail:
   - Langkah-langkah untuk mereproduksi bug.
   - Hasil yang didapatkan (Expected vs Actual).
   - Lampirkan screenshot jika diperlukan.

## 💡 Mengusulkan Fitur Baru

Punya ide brilian untuk meningkatkan Kalkulator Zakat Maal? Kami sangat ingin mendengarnya!
1. Buka Issue baru dan diskusikan ide terlebih dahulu.
2. Ceritakan *use-case* (kasus penggunaan) dan mengapa fitur tersebut berguna untuk khalayak umum.

## 💻 Siap Berkontribusi Kode?

### Persiapan

1. **Fork** repositori ini ke akun GitHub kamu.
2. **Clone** proyek yang sudah kamu fork ke mesin lokalmu:
   ```bash
   git clone https://github.com/USERNAME_KAMU/maal.git
   cd maal
   ```
3. Buat branch baru untuk fitur atau perbaikan yang akan kamu kerjakan (Gunakan penamaan deskriptif):
   ```bash
   git checkout -b fitur/tambah-fitur
   # atau
   git checkout -b fix/kalkulasi-bug
   ```

### Standar Koding

- Proyek ini menggunakan **Astro**, **TypeScript**, dan **Vanilla CSS**.
- Tulis kode yang mematuhi konvensi yang sudah ada dalam repositori:
  - Gunakan pengetikan kuat TypeScript untuk tipe data.
  - Tulis logika kalkulasi Zakat secara seksama dan komprehensif.
  - Usahakan kode yang responsif dan estetis pada antarmuka.

### Alur Pull Request

1. Lakukan *commit* dengan pesan yang jelas dan deskriptif. Kami menyarankan standar [Conventional Commits](https://www.conventionalcommits.org/).
   ```bash
   git commit -m "feat(calculator): tambah fungsi konversi mata uang"
   ```
2. Pastikan proyek berjalan normal (`npm run dev`) dan semua pengujian (`npm run test` & `npm run test:e2e`) lolos!
3. *Push* branch tersebut ke GitHub *fork* kamu:
   ```bash
   git push origin nama-branch-kamu
   ```
4. Buka **Pull Request (PR)** ke branch `main` dari repositori asli.
5. Terkait perbaikan atau penambahan kode, tambahkan tes jika diperlukan.
6. Tunggu *Maintainer* untuk merespons dan meninjau kodemu!

## 🧪 Menjalankan Pengujian

Setiap modifikasi, terutama pada core logic kalkulator (`src/utils/calculator.ts`), WAJIB tidak merusak pengujian yang ada.

```bash
# Jalankan Unit Test (Kecepatan Hitung, Logika)
npm run test

# Jalankan E2E Test (Simulasi Interaksi Antarmuka Pengguna)
npm run test:e2e
```

Sekali lagi, terima kasih telah membantu proyek open-source ini bermanfaat bagi banyak orang. Mari berkolaborasi!
