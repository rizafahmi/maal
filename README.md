# 🌙 Kalkulator Zakat Maal (Maal)

> A beautiful, accurate, and real-time Zakat Maal calculator built with Astro and TypeScript.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Astro](https://img.shields.io/badge/Built_with-Astro-ff5d01.svg?logo=astro&logoColor=white)](https://astro.build/)

Hitung zakat harta kamu secara akurat sesuai ketentuan syariah. Proyek open-source ini mempermudah umat Muslim untuk menghitung kewajiban Zakat Maal mereka dengan mempertimbangkan harga emas real-time pasar global secara instan.

## ✨ Fitur Utama (Features)

*   **Real-time Gold Price**: Terintegrasi dengan API untuk mendapatkan harga emas (XAU/IDR) terkini sebagai acuan Nisab.
*   **Perhitungan Real-time**: Memperhitungkan batas Nisab (85 gram emas) dan tarif 2.5% secara langsung saat nilai dimasukkan.
*   **Formulir Komprehensif**: Mendukung perhitungan harta dari berbagai sumber, termasuk:
    *   Uang Tunai
    *   Tabungan Bank
    *   Emas Batangan / Perhiasan Simpanan
    *   Surat Berharga / Saham
    *   Piutang Lancar
*   **Premium & Modern UI**: Desain responsif, mulus, dan dinamis yang dibuat dengan Vanilla CSS, memberikan umpan balik (feedback) pengguna yang instan.

## 🚀 Memulai Secara Lokal (Getting Started)

Ingin menjalankan proyek ini di mesin lokal kamu atau bahkan ikut berkontribusi? Sangat mudah!

### Prasyarat

Pastikan kamu telah menginstal [Node.js](https://nodejs.org/) (versi 18.x atau yang lebih baru).

### Instalasi

1.  Clone repositori ini:
    ```bash
    git clone https://github.com/rizafahmi/maal.git
    cd maal
    ```

2.  Instal seluruh dependensi:
    ```bash
    npm install
    ```

3.  Jalankan server pengembangan (development server):
    ```bash
    npm run dev
    ```

4.  Buka browser dan kunjungi `http://localhost:4321` 🎉

## 🧪 Pengujian (Testing)

Kami mengutamakan keandalan (reliability). Proyek ini dilengkapi dengan unit test dan E2E test.

*   Jalankan Unit Test dengan Vitest:
    ```bash
    npm run test
    ```
*   Jalankan E2E Test dengan Playwright:
    ```bash
    npm run test:e2e
    ```

## 🤝 Mari Berkontribusi! (Contributing)

Kami membangun ini untuk komunitas, dan **kami membutuhkan bantuanmu** untuk membuatnya lebih baik! Semua bentuk kontribusi seperti perbaikan *bug*, usulan *feature*, optimasi kode, atau bahkan perbaikan salah tik (*typo*) pada dokumentasi, sangat dihargai. 🌱

Silakan baca [CONTRIBUTING.md](./CONTRIBUTING.md) untuk panduan mendetail mengenai standar kode, alur penyelesaian isu, dan langkah demi langkah *Pull Request* (PR).

## 🛠️ Teknologi yang Digunakan (Tech Stack)

*   [Astro](https://astro.build) - Web Framework Super Cepat
*   [TypeScript](https://www.typescriptlang.org/) - Pengetikan Statis
*   [Vitest](https://vitest.dev/) / [Playwright](https://playwright.dev/) - Otomatisasi Tes
*   HTML & Vanilla CSS - Fondasi UI

## 📄 Lisensi (License)

Proyek Maal dilisensikan di bawah [MIT License](./LICENSE) yang bebas dan terbuka.
