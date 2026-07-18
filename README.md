# Linara — Platform Aljabar Linear OSN AI

Aplikasi Vue 3 + TypeScript untuk mempelajari materi Beamer secara interaktif dan berlatih dengan soal adaptif. Seluruh pemeriksaan jawaban, progres, dan gamifikasi berjalan di browser tanpa backend.

## Menjalankan

```powershell
npm install
npm run dev
```

Buka `http://127.0.0.1:5173`.

## Verifikasi

```powershell
npm test
npm run build
npm run test:e2e
```

Bank soal terdiri atas 53 keluarga generator: 43 keluarga yang mewakili 34 soal latihan dan 9 checkpoint Beamer, ditambah 10 variasi agar latihan fokus tidak mengulang keluarga dalam lima soal terakhir. Tes generator memeriksa 100 seed pada masing-masing dari tiga tingkat kesulitan.

## Penyimpanan

Progres tersimpan pada `localStorage` dengan kunci `linara-progress-v1`. Halaman Progres menyediakan ekspor, impor, dan reset data lokal.
