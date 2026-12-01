-- Data awal (seed) kurikulum ASD, 6 level kesulitan, 10 indikator penilaian, dan operasi Singly Linked List

-- 1. Roles
insert into public.roles (id, nama) values
  (1, 'admin'),
  (2, 'mahasiswa')
on conflict (id) do update set nama = excluded.nama;

-- 2. Level Kesulitan (0..5)
insert into public.level_kesulitan (id, kode, nama, julukan, deskripsi, aturan) values
  (0, 'L0', 'Level 0', 'Panduan Penuh',
   'Kamu dibantu penuh di tiap langkah agar cepat paham alur dasarnya.',
   '{"konsep":"Materi konsep tampil utuh saat latihan pertama.","visualisasi":"Animasi jalan otomatis lengkap dengan penjelasan tiap tahap.","studiKasus":"Data awal dan hasil akhir sudah tampil, tinggal kelompokkan bagian soalnya.","identifikasi":"Urutan langkah sudah jadi, cukup lengkapi 1 bagian dari 2 pilihan.","pseudocode":"Lengkapi 1 sampai 2 baris kosong dengan indentasi siap pakai.","kodeJava":"Struktur kelas utuh, kamu cukup isi 1 sampai 2 celah kode.","petunjuk":"Tersedia 3 tingkat petunjuk bertahap dan tombol lihat solusi.","visibilitasUji":"Semua data uji ditampilkan lengkap.","targetSesiMandiri":2,"targetBeruntun":2,"batasPetunjukMandiri":"Bebas pakai petunjuk"}'::jsonb),
  (1, 'L1', 'Level 1', 'Bantuan Bertahap',
   'Bantuan mulai dikurangi agar kamu terbiasa mengisi logika dan sintaks sendiri.',
   '{"konsep":"Tampil sebagai panel ringkas.","visualisasi":"Animasi jalan otomatis dengan keterangan singkat per langkah.","studiKasus":"Data awal dan hasil akhir tampil agar kamu fokus menentukan aturan utamanya.","identifikasi":"Isi 2 sampai 3 langkah yang kosong di antara 1 kartu pengecoh.","pseudocode":"Lengkapi 2 sampai 3 baris logika yang masih kosong.","kodeJava":"Lengkapi 3 sampai 4 celah ekspresi di dalam method.","petunjuk":"Tersedia 3 tingkat petunjuk bertahap dan tombol lihat solusi.","visibilitasUji":"Semua kasus uji bisa kamu lihat jelas.","targetSesiMandiri":3,"targetBeruntun":2,"batasPetunjukMandiri":"Maksimal 2 petunjuk"}'::jsonb),
  (2, 'L2', 'Level 2', 'Mulai Mandiri',
   'Hasil akhir mulai kamu tebak sendiri dan sebagian logika ditulis dari komentar.',
   '{"konsep":"Tampil sebagai panel ringkas.","visualisasi":"Animasi kamu kontrol sendiri langkah demi langkah.","studiKasus":"Hasil akhir disembunyikan untuk kamu tebak lewat pilihan jawaban.","identifikasi":"Isi separuh urutan langkah di antara 2 kartu pengecoh.","pseudocode":"Lengkapi separuh baris kode lalu jawab soal cek logika cabang.","kodeJava":"Tulis 2 sampai 4 baris kode utuh mengikuti komentar panduan.","petunjuk":"Tersedia 2 petunjuk bertahap dan tombol lihat solusi.","visibilitasUji":"Semua kasus uji tampil jelas sebelum dikumpulkan.","targetSesiMandiri":3,"targetBeruntun":3,"batasPetunjukMandiri":"Maksimal 1 petunjuk"}'::jsonb),
  (3, 'L3', 'Level 3', 'Rangkai Logika',
   'Kamu menyusun seluruh langkah dari awal dan menulis isi method berbekal komentar alur.',
   '{"konsep":"Tampil sebagai panel ringkas.","visualisasi":"Hanya kondisi awal dan hasil akhir yang tampil sebagai acuan.","studiKasus":"Tebak hasil akhir dan tentukan aturan batasnya secara mandiri.","identifikasi":"Susun semua urutan langkah dari awal di antara 2 kartu pengecoh.","pseudocode":"Rangkai semua baris logika ke dalam blok `JIKA` dan `SELAIN ITU`.","kodeJava":"Isi badan method yang masih kosong berpanduan komentar alur.","petunjuk":"Tersedia 2 tingkat petunjuk tanpa tombol lihat solusi.","visibilitasUji":"Kasus normal tampil terbuka, sedangkan kasus khusus hanya tampil namanya.","targetSesiMandiri":3,"targetBeruntun":3,"batasPetunjukMandiri":"Maksimal 1 petunjuk"}'::jsonb),
  (4, 'L4', 'Level 4', 'Kasus Cerita',
   'Tanpa komentar panduan, kamu memilih operasi yang tepat langsung dari cerita kasus.',
   '{"konsep":"Hanya menampilkan definisi singkat.","visualisasi":"Hanya menampilkan kondisi awal struktur data.","studiKasus":"Baca cerita kasus tanpa nama method, lalu pilih operasinya dan tebak hasilnya.","identifikasi":"Susun semua langkah ringkas di tengah 3 kartu pengecoh.","pseudocode":"Susun semua baris sekaligus struktur cabangnya bersama 2 pengecoh.","kodeJava":"Disediakan kepala method dan satu komentar tujuan saja.","petunjuk":"Hanya tersedia 1 petunjuk singkat tanpa lihat solusi.","visibilitasUji":"Satu contoh uji terlihat, sisanya hanya tampil nama kasusnya.","targetSesiMandiri":3,"targetBeruntun":3,"batasPetunjukMandiri":"Tanpa petunjuk"}'::jsonb),
  (5, 'L5', 'Level 5', 'Mandiri Penuh',
   'Tantangan penuh tanpa bantuan dengan pengujian kasus tersembunyi.',
   '{"konsep":"Konsep disembunyikan agar kamu menguji ingatan secara penuh.","visualisasi":"Hanya menampilkan kondisi awal untuk dianalisis sendiri.","studiKasus":"Tentukan operasi, hasil akhir, dan semua aturan batas langsung dari cerita.","identifikasi":"Susun semua langkah tanpa bantuan nomor urut bersama pengecoh lengkap.","pseudocode":"Susun baris logika, percabangan, hingga indentasinya secara mandiri.","kodeJava":"Hanya tersedia kepala method dan spesifikasi singkat soal.","petunjuk":"Tanpa petunjuk, cek kesalahan lewat pesan kompilasi dan hasil uji.","visibilitasUji":"Satu contoh uji tampil, sedangkan kasus lainnya dirahasiakan.","targetSesiMandiri":3,"targetBeruntun":3,"batasPetunjukMandiri":"Tanpa petunjuk"}'::jsonb)
on conflict (id) do update set
  kode = excluded.kode,
  nama = excluded.nama,
  julukan = excluded.julukan,
  deskripsi = excluded.deskripsi,
  aturan = excluded.aturan;

-- 3. Sepuluh Indikator Penilaian (I1-I10)
insert into public.indikator_penilaian (id, komponen, nama_komponen, aspek, nama_aspek, deskripsi, pertanyaan_pemandu) values
  ('I1', 'K1', 'Menganalisis dan menentukan spesifikasi program', 'A1.1', 'Memahami masalah',
   'Menentukan input dan output yang benar dari sebuah masalah.',
   'Kondisi struktur data apa yang tersedia di awal, dan bagaimana kondisi akhirnya setelah operasi selesai?'),
  ('I2', 'K1', 'Menganalisis dan menentukan spesifikasi program', 'A1.1', 'Memahami masalah',
   'Menentukan komponen input dan output beserta tipe data, batasan, dan kondisi.',
   'Kondisi batas seperti list kosong atau satu elemen apa yang wajib diperiksa lebih dulu?'),
  ('I3', 'K1', 'Menganalisis dan menentukan spesifikasi program', 'A1.2', 'Menentukan solusi dalam bentuk algoritmik',
   'Menentukan algoritma yang benar untuk menyelesaikan masalah.',
   'Urutan langkah pointer mana yang harus diamankan sebelum memutus atau menggeser referensi?'),
  ('I4', 'K1', 'Menganalisis dan menentukan spesifikasi program', 'A1.3', 'Mengevaluasi algoritma',
   'Menelusuri jalannya algoritma penyelesaian masalah.',
   'Pada langkah ini, variabel pointer head, tail, dan temp masing-masing sedang menunjuk ke node mana?'),
  ('I5', 'K1', 'Menganalisis dan menentukan spesifikasi program', 'A1.3', 'Mengevaluasi algoritma',
   'Mengevaluasi kebenaran atau efisiensi algoritma yang diberikan.',
   'Coba uji alur cabang ini dengan list kosong dan list satu elemen, apakah ada pointer yang tertinggal?'),
  ('I6', 'K2', 'Mengimplementasikan algoritma ke dalam program', 'A2.1', 'Menulis program berdasarkan algoritma',
   'Menentukan variabel yang benar beserta tipe datanya.',
   'Tipe data apa yang tepat untuk menampung referensi node sebelum dihapus dari list?'),
  ('I7', 'K2', 'Mengimplementasikan algoritma ke dalam program', 'A2.1', 'Menulis program berdasarkan algoritma',
   'Menulis program berdasarkan algoritma.',
   'Pastikan setiap langkah pseudocode sudah diterjemahkan menjadi pernyataan Java yang utuh.'),
  ('I8', 'K2', 'Mengimplementasikan algoritma ke dalam program', 'A2.2', 'Menguji program',
   'Menelusuri hasil eksekusi dari program yang diberikan.',
   'Ikuti pemanggilan method baris demi baris dan catat isi list setiap kali operasi selesai.'),
  ('I9', 'K2', 'Mengimplementasikan algoritma ke dalam program', 'A2.2', 'Menguji program',
   'Mengevaluasi kesalahan sintaks program.',
   'Periksa tanda titik koma, kurung kurawal, tipe kembalian, dan nama atribut pada baris yang ditandai kompilator.'),
  ('I10', 'K2', 'Mengimplementasikan algoritma ke dalam program', 'A2.2', 'Menguji program',
   'Mengevaluasi kesalahan logika program.',
   'Bandingkan hasil uji yang gagal dengan kondisi akhir yang diharapkan pada pointer head, tail, dan size.')
on conflict (id) do update set
  komponen = excluded.komponen,
  nama_komponen = excluded.nama_komponen,
  aspek = excluded.aspek,
  nama_aspek = excluded.nama_aspek,
  deskripsi = excluded.deskripsi,
  pertanyaan_pemandu = excluded.pertanyaan_pemandu;

-- 4. Kelompok Materi (5 kelompok)
insert into public.kelompok_materi (kode, nama, deskripsi, urutan) values
  ('LL', 'Linked List', 'Struktur data linier dinamis berbasis node dan manipulasi referensi pointer.', 1),
  ('QUE', 'Queue', 'Antrean elemen berprinsip FIFO serta variasi antrean berprioritas.', 2),
  ('STK', 'Stack', 'Tumpukan elemen berprinsip LIFO berbasis array, linked list, dan evaluasi ekspresi.', 3),
  ('TREE', 'Tree', 'Struktur data hierarkis untuk pencarian, pengurutan, dan penyeimbangan simpul.', 4),
  ('GRAPH', 'Graph', 'Representasi hubungan antarsimpul serta algoritma penelusuran melebar dan mendalam.', 5)
on conflict (kode) do update set
  nama = excluded.nama,
  deskripsi = excluded.deskripsi,
  urutan = excluded.urutan;

-- 5. Topik (17 topik sesuai 02-peta-materi-dan-operasi.md)
insert into public.topik (kelompok_id, kode, nama, deskripsi, renderer, kerangka_kelas, urutan, status) values
  ((select id from public.kelompok_materi where kode = 'LL'), 'TP-SLL', 'Singly Linked List',
   'Manipulasi pointer satu arah pada node berantai dengan penanda `head` dan `tail`.',
   'singly-list', 'class Node { Object data; Node next; } class SinglyLinkedList { Node head; Node tail; int size; }', 1, 'terbit'),
  ((select id from public.kelompok_materi where kode = 'LL'), 'TP-DLL', 'Doubly Linked List',
   'Senarai berantai dua arah dengan pointer `next` dan `prev` yang harus dijaga tetap sinkron.',
   'doubly-list', 'class Node2P { Object data; Node2P next; Node2P prev; } class DoublyLinkedList { Node2P head; Node2P tail; int size; }', 2, 'terbit'),
  ((select id from public.kelompok_materi where kode = 'LL'), 'TP-CLL', 'Circular Linked List',
   'Senarai melingkar yang menghubungkan kembali `tail.next` ke `head` tanpa ujung `null`.',
   'circular-list', 'class CircularSinglyLinkedList { Node head; Node tail; int size; }', 3, 'terbit'),
  ((select id from public.kelompok_materi where kode = 'QUE'), 'TP-QUE', 'Queue',
   'Operasi `enqueue` dan `dequeue` berbasis array melingkar serta senarai berantai.',
   'queue-array', 'class ArrayQueue { Object[] data; int front; int rear; int size; }', 1, 'terbit'),
  ((select id from public.kelompok_materi where kode = 'QUE'), 'TP-PQ', 'Priority Queue',
   'Penyisipan terurut berdasarkan nilai prioritas elemen dan pengambilan elemen terdepan.',
   'priority-list', 'class PriorityNode { Object data; int priority; PriorityNode next; }', 2, 'terbit'),
  ((select id from public.kelompok_materi where kode = 'STK'), 'TP-STKA', 'Stack menggunakan Array',
   'Operasi `push`, `pop`, dan `peek` menggunakan indeks puncak `top` pada array berkapasitas tetap.',
   'stack-array', 'class ArrayStack { Object[] data; int top; }', 1, 'terbit'),
  ((select id from public.kelompok_materi where kode = 'STK'), 'TP-STKL', 'Stack menggunakan Linked List',
   'Implementasi tumpukan dinamis melalui penyisipan dan penghapusan pada ujung `top`.',
   'stack-list', 'class LinkedStack { Node top; int size; }', 2, 'terbit'),
  ((select id from public.kelompok_materi where kode = 'STK'), 'TP-PFX', 'Infix / Postfix',
   'Konversi ekspresi infiks ke postfiks dan evaluasi nilai postfiks memakai bantuan tumpukan.',
   'trace-table', 'class PostfixEvaluator { /* konversi dan evaluasi ekspresi */ }', 3, 'terbit'),
  ((select id from public.kelompok_materi where kode = 'TREE'), 'TP-BT', 'Binary Tree',
   'Penelusuran `preorder`, `inorder`, `postorder`, serta perhitungan tinggi dan jumlah simpul.',
   'binary-tree', 'class TreeNode { int key; TreeNode left; TreeNode right; }', 1, 'terbit'),
  ((select id from public.kelompok_materi where kode = 'TREE'), 'TP-CBT', 'Complete Binary Tree',
   'Representasi pohon biner lengkap pada array menggunakan rumus indeks induk dan anak.',
   'tree-array', 'class CompleteBinaryTree { int[] tree; int size; }', 2, 'terbit'),
  ((select id from public.kelompok_materi where kode = 'TREE'), 'TP-HEAP', 'Heap Tree',
   'Pemeliharaan properti heap saat `insert` dan pengambilan akar melalui `siftUp` serta `siftDown`.',
   'binary-tree', 'class MaxHeap { int[] heap; int size; }', 3, 'terbit'),
  ((select id from public.kelompok_materi where kode = 'TREE'), 'TP-BST', 'Binary Search Tree',
   'Pencarian, penyisipan, dan penghapusan simpul beranak nol, satu, atau dua dengan suksesor.',
   'binary-tree', 'class BinarySearchTree { TreeNode root; }', 4, 'terbit'),
  ((select id from public.kelompok_materi where kode = 'TREE'), 'TP-AVL', 'AVL Tree',
   'Perhitungan faktor keseimbangan dan rotasi tunggal maupun ganda untuk menjaga tinggi pohon.',
   'binary-tree', 'class AvlNode { int key; int height; AvlNode left; AvlNode right; }', 5, 'terbit'),
  ((select id from public.kelompok_materi where kode = 'GRAPH'), 'TP-ADJM', 'Adjacency Matrix',
   'Representasi graf berarah, tak berarah, berbobot, dan perhitungan derajat simpul.',
   'graph', 'class GraphMatrix { int[][] adj; int numVertices; }', 1, 'terbit'),
  ((select id from public.kelompok_materi where kode = 'GRAPH'), 'TP-ADJL', 'Adjacency List',
   'Representasi daftar ketetanggaan hemat memori untuk graf jarang beserta penelusuran tetangga.',
   'adj-list', 'class GraphList { Node[] adj; int numVertices; }', 2, 'terbit'),
  ((select id from public.kelompok_materi where kode = 'GRAPH'), 'TP-BFS', 'Breadth-First Search',
   'Penelusuran graf melebar lapis demi lapis menggunakan antrean dan penanda simpul dikunjungi.',
   'graph', 'class GraphBFS { /* penelusuran melebar */ }', 3, 'terbit'),
  ((select id from public.kelompok_materi where kode = 'GRAPH'), 'TP-DFS', 'Depth-First Search',
   'Penelusuran graf mendalam menggunakan tumpukan maupun rekursi beserta urutan kunjungannya.',
   'graph', 'class GraphDFS { /* penelusuran mendalam */ }', 4, 'terbit')
on conflict (kode) do update set
  nama = excluded.nama,
  deskripsi = excluded.deskripsi,
  renderer = excluded.renderer,
  kerangka_kelas = excluded.kerangka_kelas,
  urutan = excluded.urutan,
  status = excluded.status;

-- 6. Operasi TP-SLL & TP-STKA
insert into public.operasi (topik_id, kode, nama, signature, ringkasan, urutan, wajib, tag_kasus, simulator_kode, status) values
  ((select id from public.topik where kode = 'TP-SLL'), 'OP-SLL-DASAR', '`inisialisasi()`, `isEmpty()`, `size()`',
   'public boolean isEmpty()', 'Membuat list kosong dan memeriksa apakah `head` bernilai `null` serta menghitung `size`.',
   1, true, '{normal,kosong}', 'sll-dasar', 'terbit'),
  ((select id from public.topik where kode = 'TP-SLL'), 'OP-SLL-ADD-FIRST', '`addFirst(Node)`',
   'public void addFirst(Node input)', 'Menyisipkan node baru di posisi paling depan dan memperbarui pointer `head` serta `tail` bila tadinya kosong.',
   2, true, '{normal,kosong,satu_elemen}', 'sll-add-first', 'terbit'),
  ((select id from public.topik where kode = 'TP-SLL'), 'OP-SLL-ADD-LAST', '`addLast(Node)`',
   'public void addLast(Node input)', 'Menambahkan node baru setelah `tail` dan memindahkan `tail` ke node terakhir.',
   3, true, '{normal,kosong,satu_elemen}', 'sll-add-last', 'terbit'),
  ((select id from public.topik where kode = 'TP-SLL'), 'OP-SLL-CETAK', '`cetakLinkedList()`',
   'public void cetakLinkedList()', 'Menelusuri node dari `head` sampai `null` menggunakan pointer bantu `current`.',
   4, true, '{normal,kosong,satu_elemen}', 'sll-cetak', 'terbit'),
  ((select id from public.topik where kode = 'TP-SLL'), 'OP-SLL-REMOVE-FIRST', '`removeFirst()`',
   'public Node removeFirst()', 'Menghapus dan mengembalikan node terdepan dengan menjaga kondisi list kosong dan satu elemen.',
   5, true, '{normal,kosong,satu_elemen}', 'sll-remove-first', 'terbit'),
  ((select id from public.topik where kode = 'TP-SLL'), 'OP-SLL-REMOVE-LAST', '`removeLast()`',
   'public Node removeLast()', 'Menelusuri hingga node sebelum `tail`, memutus sambungan terakhir, dan memperbarui `tail`.',
   6, true, '{normal,kosong,satu_elemen,dua_elemen}', 'sll-remove-last', 'terbit'),
  ((select id from public.topik where kode = 'TP-SLL'), 'OP-SLL-INSERT-AFTER', '`insertAfter(key, Node)`',
   'public boolean insertAfter(Object key, Node input)', 'Mencari node bernilai `key` lalu menyambungkan node baru tepat setelahnya.',
   7, true, '{normal,key_di_tail,key_tidak_ada}', 'sll-insert-after', 'terbit'),
  ((select id from public.topik where kode = 'TP-SLL'), 'OP-SLL-INSERT-BEFORE', '`insertBefore(key, Node)`',
   'public boolean insertBefore(Object key, Node input)', 'Menyisipkan node baru tepat sebelum node bernilai `key` dengan menjaga kasus di posisi `head`.',
   8, true, '{normal,key_di_head,key_tidak_ada}', 'sll-insert-before', 'terbit'),
  ((select id from public.topik where kode = 'TP-SLL'), 'OP-SLL-REMOVE-KEY', '`remove(key)`',
   'public Node remove(Object key)', 'Menghapus node pertama yang cocok dengan `key` pada posisi awal, tengah, maupun akhir.',
   9, true, '{normal,key_di_head,key_di_tail,key_tidak_ada,kosong}', 'sll-remove-key', 'terbit'),
  ((select id from public.topik where kode = 'TP-SLL'), 'OP-SLL-GET', '`get(index)`',
   'public Object get(int index)', 'Memeriksa batas indeks lalu menelusuri list untuk mengambil data pada posisi `index`.',
   10, true, '{normal,indeks_0,indeks_terakhir,indeks_tidak_valid}', 'sll-get', 'terbit'),
  ((select id from public.topik where kode = 'TP-SLL'), 'OP-SLL-INDEX-OF', '`indexOf(element)`',
   'public int indexOf(Object element)', 'Mencari indeks kemunculan pertama elemen dari `head` atau mengembalikan `-1` bila tidak ditemukan.',
   11, true, '{normal,di_head,tidak_ada}', 'sll-index-of', 'terbit'),
  ((select id from public.topik where kode = 'TP-SLL'), 'OP-SLL-ADD-INDEX', '`add(index, element)`',
   'public void add(int index, Object element)', 'Menyisipkan elemen baru pada posisi `index` dengan validasi rentang `0` sampai `size`.',
   12, true, '{normal,indeks_0,indeks_size,indeks_tidak_valid}', 'sll-add-index', 'terbit'),
  ((select id from public.topik where kode = 'TP-SLL'), 'OP-SLL-REMOVE-INDEX', '`remove(index)`',
   'public Object remove(int index)', 'Menghapus node pada posisi `index` dan menyesuaikan `head`, `tail`, serta `size`.',
   13, true, '{normal,indeks_0,indeks_terakhir,indeks_tidak_valid}', 'sll-remove-index', 'terbit'),
  ((select id from public.topik where kode = 'TP-STKA'), 'OP-STKA-PUSH', '`push(data)`',
   'public boolean push(Object item)', 'Menaikkan indeks `top` dan menyimpan elemen di puncak selama kapasitas belum penuh.',
   1, true, '{normal,belum_penuh,penuh}', 'stka-push', 'terbit'),
  ((select id from public.topik where kode = 'TP-STKA'), 'OP-STKA-POP', '`pop()`',
   'public Object pop()', 'Mengambil elemen pada posisi `top` dan menurunkan nilai `top` bila stack tidak kosong.',
   2, true, '{normal,kosong,satu_elemen}', 'stka-pop', 'terbit'),
  ((select id from public.topik where kode = 'TP-STKA'), 'OP-STKA-PEEK', '`peek()`',
   'public Object peek()', 'Membaca elemen puncak tanpa mengubah posisi `top`.',
   3, true, '{normal,kosong}', 'stka-peek', 'terbit'),
  ((select id from public.topik where kode = 'TP-STKA'), 'OP-STKA-EMPTY', '`isEmpty()` & `isFull()`',
   'public boolean isEmpty()', 'Memeriksa apakah `top == -1` atau sudah mencapai batas `data.length - 1`.',
   4, true, '{normal,kosong,penuh}', 'stka-empty', 'terbit')
on conflict (kode) do update set
  nama = excluded.nama,
  signature = excluded.signature,
  ringkasan = excluded.ringkasan,
  urutan = excluded.urutan,
  wajib = excluded.wajib,
  tag_kasus = excluded.tag_kasus,
  simulator_kode = excluded.simulator_kode,
  status = excluded.status;

with rantai(kode_op, kode_pra) as (
  values
    ('OP-SLL-ADD-FIRST', 'OP-SLL-DASAR'),
    ('OP-SLL-ADD-LAST', 'OP-SLL-ADD-FIRST'),
    ('OP-SLL-CETAK', 'OP-SLL-ADD-LAST'),
    ('OP-SLL-REMOVE-FIRST', 'OP-SLL-CETAK'),
    ('OP-SLL-REMOVE-LAST', 'OP-SLL-REMOVE-FIRST'),
    ('OP-SLL-INSERT-AFTER', 'OP-SLL-REMOVE-LAST'),
    ('OP-SLL-INSERT-BEFORE', 'OP-SLL-INSERT-AFTER'),
    ('OP-SLL-REMOVE-KEY', 'OP-SLL-INSERT-BEFORE'),
    ('OP-SLL-GET', 'OP-SLL-REMOVE-KEY'),
    ('OP-SLL-INDEX-OF', 'OP-SLL-GET'),
    ('OP-SLL-ADD-INDEX', 'OP-SLL-INDEX-OF'),
    ('OP-SLL-REMOVE-INDEX', 'OP-SLL-ADD-INDEX'),
    ('OP-STKA-POP', 'OP-STKA-PUSH'),
    ('OP-STKA-PEEK', 'OP-STKA-POP'),
    ('OP-STKA-EMPTY', 'OP-STKA-PEEK')
)
update public.operasi o
set prasyarat_id = p.id
from rantai r
join public.operasi p on p.kode = r.kode_pra
where o.kode = r.kode_op;

-- 7. Konten lengkap OP-SLL-REMOVE-FIRST
insert into public.materi_konsep (topik_id, operasi_id, isi_md, ringkasan_md, definisi_md)
select
  t.id,
  o.id,
  'Operasi `removeFirst()` mengambil dan menghapus node paling depan pada Singly Linked List dalam waktu konstan `O(1)`. Tiga kondisi yang wajib dijaga adalah list kosong (`head == null`), list berisi tepat satu node (`head == tail`), dan list berisi lebih dari satu node.',
  'Simpan `head` ke `temp`, tangani cabang satu elemen dengan mengosongkan `head` serta `tail`, atau geser `head` ke `head.next`, putus `temp.next`, lalu kurangi `size`.',
  'Menghapus dan mengembalikan node terdepan dari Singly Linked List.'
from public.topik t
join public.operasi o on o.topik_id = t.id
where t.kode = 'TP-SLL' and o.kode = 'OP-SLL-REMOVE-FIRST'
  and not exists (
    select 1 from public.materi_konsep mk where mk.operasi_id = o.id
  );

insert into public.visualisasi (operasi_id, renderer, narasi_langkah, konfigurasi) values (
  (select id from public.operasi where kode = 'OP-SLL-REMOVE-FIRST'),
  'singly-list',
  '{"L0":"Keadaan awal antrean sebelum `removeFirst()` dipanggil.","L1":"Periksa apakah `head` bernilai `null`.","L2":"Simpan referensi node depan ke `temp`.","L3":"Geser `head` ke `head.next`.","L4":"Putus `temp.next` menjadi `null` dan kurangi `size`.","L5":"Kembalikan `temp`."}'::jsonb,
  '{"pointers":["head","tail","temp"]}'::jsonb
)
on conflict (operasi_id) do update set
  renderer = excluded.renderer,
  narasi_langkah = excluded.narasi_langkah,
  konfigurasi = excluded.konfigurasi;

insert into public.studi_kasus (operasi_id, kode, tag_kasus, konteks, narasi_template, parametrik, params, prediksi, aktif) values (
  (select id from public.operasi where kode = 'OP-SLL-REMOVE-FIRST'),
  'sll-rf-v01',
  'normal',
  'Antrean Cetak Dokumen',
  'Mesin cetak jurusan menyimpan antrean dokumen `["Laporan", "Tugas", "KRS"]`. Petugas memanggil `removeFirst()` satu kali untuk memproses dokumen paling depan.',
  false,
  '{"elemenAwal":["Laporan","Tugas","KRS"]}'::jsonb,
  '{"nilaiKembali":"Node(\"Laporan\")","elemenAkhir":["Tugas","KRS"],"sizeAkhir":2}'::jsonb,
  true
)
on conflict (kode) do update set
  konteks = excluded.konteks,
  narasi_template = excluded.narasi_template,
  params = excluded.params,
  prediksi = excluded.prediksi,
  aktif = excluded.aktif;

insert into public.latihan_identifikasi (operasi_id, level_id, item, distraktor, slot, hint) values (
  (select id from public.operasi where kode = 'OP-SLL-REMOVE-FIRST'),
  2,
  '[{"id":"L1","teks":"Periksa apakah list kosong melalui `head == null`. Jika kosong, kembalikan `null`."},{"id":"L2","teks":"Simpan referensi node paling depan `head` ke variabel sementara `temp`."},{"id":"L3","teks":"Jika list hanya memiliki satu node `head == tail`, ubah `head` dan `tail` menjadi `null`."},{"id":"L4","teks":"Jika list berisi lebih dari satu node, geser `head` ke `head.next`."},{"id":"L5","teks":"Putuskan sambungan `temp.next` menjadi `null` dan kurangi `size` sebesar 1."},{"id":"L6","teks":"Kembalikan node `temp` yang telah dilepas dari list."}]'::jsonb,
  '[{"id":"D1","teks":"Telusuri seluruh list dari `head` sampai `tail` sebelum melepas node pertama.","alasan":"`removeFirst()` cukup mengakses `head` secara langsung dalam `O(1)`."},{"id":"D2","teks":"Kosongkan `head.next` terlebih dahulu sebelum menyimpan `head` ke `temp`.","alasan":"Memutus `head.next` di awal membuat seluruh sisa list hilang."}]'::jsonb,
  '["L2","L4","L5","L6"]'::jsonb,
  '["Amankan node pertama ke `temp` sebelum menggeser `head` agar referensinya tidak hilang."]'::jsonb
)
on conflict (operasi_id, level_id) do update set
  item = excluded.item,
  distraktor = excluded.distraktor,
  slot = excluded.slot,
  hint = excluded.hint;

insert into public.latihan_pseudocode (operasi_id, level_id, item, distraktor, slot, hint) values (
  (select id from public.operasi where kode = 'OP-SLL-REMOVE-FIRST'),
  2,
  '[{"id":"P1","teks":"temp <- head"},{"id":"P2","teks":"JIKA head = null MAKA"},{"id":"P3","teks":"KEMBALIKAN null"},{"id":"P4","teks":"JIKA head = tail MAKA"},{"id":"P5","teks":"head <- null; tail <- null"},{"id":"P6","teks":"head <- head.next"},{"id":"P7","teks":"temp.next <- null"},{"id":"P8","teks":"size <- size - 1"},{"id":"P9","teks":"KEMBALIKAN temp"}]'::jsonb,
  '[{"id":"PD1","teks":"tail <- tail.next","alasan":"Pada penghapusan depan multi-elemen, pointer `tail` tetap di node paling belakang."},{"id":"PD2","teks":"head.next <- null","alasan":"Mengubah `head.next` menjadi `null` akan memutus rantai node berikutnya."}]'::jsonb,
  '["P1","P3","P5","P6","P7","P8"]'::jsonb,
  '["Periksa kasus `head = tail` agar `tail` ikut dikosongkan saat node tunggal dihapus."]'::jsonb
)
on conflict (operasi_id, level_id) do update set
  item = excluded.item,
  distraktor = excluded.distraktor,
  slot = excluded.slot,
  hint = excluded.hint;

with ins_java as (
  insert into public.latihan_kode_java (operasi_id, level_id, nama_berkas, mode, template, kelas_pendukung, uji, periksa, hint, pola_salah)
  values (
    (select id from public.operasi where kode = 'OP-SLL-REMOVE-FIRST'),
    2,
    'SinglyLinkedList.java',
    'editor',
    'if (head == null) { return null; }\nNode temp = head;\nif (head == tail) {\n    head = null;\n    tail = null;\n} else {\n    head = head.next;\n}\ntemp.next = null;\nsize--;\nreturn temp;',
    '[{"nama":"Node.java","isi":"public class Node { Object data; Node next; public Node(Object data) { this.data = data; } }"}]'::jsonb,
    '[{"nama":"dari_varian","visibilitas":"terbuka"},{"nama":"kosong","visibilitas":"terbuka"},{"nama":"satu_elemen","visibilitas":"terbuka"}]'::jsonb,
    '{return,state,head,tail,size}',
    '["Pastikan cabang `if (head == tail)` mengisi `head = null;` dan `tail = null;`."]'::jsonb,
    '[{"pola":"lupa_tail_null","pesan":"Saat list tinggal satu node lalu dihapus, `tail` harus ikut diisi `null`."}]'::jsonb
  )
  on conflict (operasi_id, level_id) do update set
    template = excluded.template,
    kelas_pendukung = excluded.kelas_pendukung,
    uji = excluded.uji,
    periksa = excluded.periksa,
    hint = excluded.hint,
    pola_salah = excluded.pola_salah
  returning id
)
insert into public.latihan_kode_java_kunci (latihan_kode_java_id, solusi_referensi)
select id,
  'public Node removeFirst() { if (head == null) return null; Node temp = head; if (head == tail) { head = null; tail = null; } else { head = head.next; } temp.next = null; size--; return temp; }'
from ins_java
on conflict (latihan_kode_java_id) do update set
  solusi_referensi = excluded.solusi_referensi;
