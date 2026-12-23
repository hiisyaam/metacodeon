# Metacodeon

Platform belajar struktur data dan algoritma berbahasa Java yang disusun bertahap dari dasar sampai siap ngoding mandiri.

## Fitur Utama

- **Pemanasan Pointer dan Node**: Latihan awal interaktif untuk memahami cara kerja referensi objek, `head`, `tail`, dan `next` sebelum masuk ke operasi utama.
- **Alur Belajar 6 Tahap**: Konsep, Visualisasi Interaktif, Studi Kasus, Identifikasi Masalah, Susun Pseudocode, dan Menulis Kode Java.
- **Kenaikan Level Bertahap (Level 0 sampai Level 5)**: Soal dibuat bervariasi secara deterministik, dilengkapi target mandiri beruntun dan pencatatan kemajuan di Supabase.
- **Evaluasi Kode Java Nyata**: Pemeriksaan sintaks Java beserta simulasi eksekusi langsung terhadap struktur data (`Node`, `SinglyLinkedList`, `ArrayStack`) dengan perbandingan visual hasil harapan vs hasil kode.
- **Rapor Pemecahan Masalah**: Menampilkan dua skor terpisah, yaitu Pemahaman dan Eksekusi Mandiri, lengkap dengan ringkasan 10 indikator pemecahan masalah.
- **Panel Pengelola**: Kelola akun peserta, atur syarat kenaikan level, dan tinjau kelengkapan konten operasi.

## Menjalankan Secara Lokal

1. Salin `.env.example` menjadi `.env.local` lalu isi `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
2. Pasang paket dan jalankan server pengembangan:

```bash
npm install
npm run dev
```

3. Buka `http://localhost:3000`.
