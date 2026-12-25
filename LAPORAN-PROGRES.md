# Laporan Progres Pengembangan Metacodeon

**Tanggal**: 25 Desember 2026  
**Tujuan Email**: `rajakodingg@gmail.com`  
**Repositori GitHub**: https://github.com/hiisyaam/metacodeon (`main`)  
**URL Produksi Live**: https://metacodeon.vercel.app

## Ringkasan Pembaruan Besar (Revisi Uji Coba Terbatas)

1. **Alur Belajar Linear Tanpa Pilih Level & Tanpa Pilih Operasi (`/materi`, `/topik/[kode]`)**
   - Menghilangkan matriks pilihan Level 0 sampai 5 dan pilihan bebas operasi yang membingungkan mahasiswa.
   - Saat membuka topik apa pun, mahasiswa langsung masuk ke jalur linear berisi **3 sampai 4 operasi inti** per topik secara berurutan (konsep, poin penting, pemutar visualisasi interaktif, contoh kode Java, dan 3 soal grinding per operasi).
   - Setelah seluruh operasi inti pada topik tuntas, mahasiswa langsung diarahkan ke **Uji Akhir 6 Tahapan** (`/uji-akhir/[kode]`).

2. **Seluruh 5 Kelompok & 17 Topik Siap Penuh (0 "Segera hadir")**
   - **Linked List**: Singly Linked List (4 operasi inti), Doubly Linked List (4), Circular Linked List (3).
   - **Queue**: Queue melingkar (3), Priority Queue (3).
   - **Stack**: Stack menggunakan Array (4), Stack menggunakan Linked List (3), Infix / Postfix (3).
   - **Tree**: Binary Tree (4), Complete Binary Tree (3), Heap Tree (3), Binary Search Tree (4), AVL Tree (4).
   - **Graph**: Adjacency Matrix (3), Adjacency List (3), Breadth-First Search (3), Depth-First Search (3).
   - Total **57 operasi inti** dan **17 Uji Akhir 6 Tahapan** (`1 Konsep`, `2 Visualisasi`, `3 Studi Kasus`, `4 Identifikasi`, `5 Pseudocode`, `6 Kode Java`).

3. **Visualizer Terpadu 7 Keluarga Struktur Data & Sandbox Uji Kode Java 17 Topik**
   - Menambahkan komponen `VisualStrukturTerpadu` yang merender Linked List (Singly/Doubly/Circular/Priority/Linked Stack), Circular Queue Array, Stack Array, Tabel Jejak Postfix, Binary Tree, Tree+Array sinkron (CBT/Heap), dan Graph SVG (Adjacency Matrix, Adjacency List, Queue BFS, Stack DFS).
   - Menambahkan pelaksana sandbox Java terpadu (`pelaksana-uji-topik.ts`) yang memvalidasi sintaks (I9) dan mengeksekusi kode Java terhadap kasus uji nyata (I7/I10); seluruh **17/17 topik lulus uji sandbox (0 gagal)**.

4. **Pengambilan Nilai Uji Coba Terbatas & Ekspor CSV di Panel Admin (`/admin`, `/progres`, `/evaluasi`)**
   - Seluruh aktivitas grinding operasi inti dan Uji Akhir 6 Tahapan tersimpan permanen di Supabase dan otomatis masuk ke **Rapor Pemecahan Masalah 2 Komponen** (`K1` Analisis & Algoritma `I1-I5`, `K2` Implementasi & Debugging `I6-I10`).
   - Bank 40 Soal Evaluasi (`/evaluasi`) kini menghitung **nilai proporsional terhadap soal/materi yang dikerjakan** sehingga adil untuk uji coba terbatas.
   - Panel Admin (`/admin`) kini dilengkapi **Tabel Rekap Nilai Peserta Uji Coba**, filter per topik, dan tombol **Unduh Rekap Nilai (CSV)** berformat UTF-8 BOM yang siap langsung diolah di Excel atau SPSS (memuat NIM, Nama, Kelas, Pemanasan, Grinding, Uji Akhir, K1, K2, I1 sampai I10, dan Bank Soal).

5. **Kualitas UI Tangram, Aksesibilitas, Build, & Uji Live**
   - Selaras penuh dengan template Tangram, 0 kemunculan `CPMK`, 0 tanda em dash, bahasa Indonesia ramah usia 18 tahun, penamaan variabel/fungsi sesuai KBBI, dan kontras WCAG AA (termasuk perbaikan kontras kode inline di tombol terpilih).
   - `npm run build` lulus dengan **0 error**.
   - Verifikasi klik langsung di browser pada `https://metacodeon.vercel.app` (desktop & mobile 390px): **0 console error**, **0 error 5xx**, **0 overflow horizontal**.

6. **Revisi Pedagogis & UX Fokus Membaca Materi (`/topik/[kode]`, `lib/konten/pengantar-materi.ts`, `app/globals.css`)**
   - Menambahkan **Langkah 0: Pengantar Materi** di setiap topik (5 kelompok dan 17 topik) sebelum masuk ke Operasi 1, menjelaskan pengertian kelompok (misalnya apa itu Linked List, Queue, Stack, Tree, Graph), pengertian topik spesifik (misalnya apa itu Singly Linked List), analogi sehari-hari, komponen pembentuk utama, waktu pemakaian, serta kerangka kelas Java tanpa ada tekanan soal.
   - Memisahkan tampilan **Materi & Visualisasi** dengan **Latihan Grinding** di dalam satu kotak operasi menjadi 2 sub-tahap terpisah (`1. Pahami Materi & Visualisasi` -> tombol Next -> `2. Latihan Penguatan`), lengkap dengan tombol `Baca Ulang Materi` agar siswa fokus memahami materi terlebih dulu tanpa terburu-buru menjawab soal.
   - Memperlebar jarak antar baris tulisan (`.tg-prosa` dan `.tg-teks-kode` dengan `line-height: 1.95`) serta merapikan padding dan proporsi `.tg-inline-code` agar highlight kode inline tidak bertabrakan atau memakan ruang baris tulisan di atas/bawahnya.

7. **Akun Simulasi Uji Coba Terbatas & Tur Panduan Pengenalan Panel (`components/panduan/PanduanPemula.tsx`, `KerangkaAplikasi.tsx`)**
   - Membuat akun peserta simulasi uji coba terbatas pada Supabase produksi (`username: adin`, kelas `Uji Coba Terbatas`) dan memverifikasi login berhasil (`HTTP 200`).
   - Menambahkan **Panduan Pemula Metacodeon** 5 langkah yang muncul otomatis saat siswa baru masuk pertama kali (tersimpan per akun di `localStorage`) serta dapat diputar ulang kapan saja lewat tombol **Panduan Panel & Alur** di bilah samping atau ikon `?` di header seluler.
   - Panduan mengenalkan alur belajar, 4 panel menu utama (Daftar Materi, Pemanasan Pointer, Bank 40 Soal, Progres & Rapor), cara belajar tenang di dalam topik, serta kontrol progres dan tema dengan sorotan visual langsung pada bilah samping desktop.

8. **Refactoring Seluruh Narasi & Dialektika Materi Pembelajaran (26 Desember 2026)**
   - Merefactor seluruh teks edukatif pada 26 berkas: `lib/konten/pengantar-materi.ts` (5 kelompok & 17 topik), `lib/konten/katalog-jalur-lengkap.ts`, seluruh 17 berkas topik `lib/konten/topik/tp-*.ts` (57 operasi inti & 17 Uji Akhir 6 Tahap), `lib/pemanasan/katalog-pemanasan.ts`, `lib/evaluasi/soal-pg.ts` (20 PG), `lib/evaluasi/soal-uraian-kinerja.ts` (10 uraian & 10 kinerja), `lib/konten/katalog-operasi.ts`, serta teks instruksi di `app/page.tsx`, `app/(mahasiswa)/topik/[kode]/page.tsx`, dan `components/panduan/PanduanPemula.tsx`.
   - Menerapkan pendekatan **Sebab-Akibat (Causal-Explanatory)** sebagai pola dominan dan **Komparatif-Kontradiktif (Comparative-Contrastive)** sebagai pola pendukung, menjembatani Lapisan Konseptual, Mekanisme Komputasi, dan Implementasi Java dengan bahasa Indonesia baku (EYD V, KBBI) yang komunikatif.
   - Verifikasi otomatis memastikan **100% integritas struktur & kunci jawaban identik dengan baseline**, **17/17 tes sandbox Java lulus (0 gagal)**, **`0` em dash**, **`0` CPMK**, **`0` kata slang non-baku**, dan `npm run build` lulus **0 error**.
