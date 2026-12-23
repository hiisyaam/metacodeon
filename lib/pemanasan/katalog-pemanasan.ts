/**
 * Modul Trial Pemahaman Awal (Pemanasan Pointer, Referensi, dan Node)
 * Memastikan pelajar paham cara kerja pointer/referensi di Java sebelum masuk ke latihan operasi Linked List.
 * Bahasa dibuat santai, jelas, dan mudah dipahami anak umur 18 tahun.
 */

export interface SimulasiPointerMini {
  id: string;
  judul: string;
  barisKode: string;
  penjelasanSingkat: string;
  node: { id: string; label: string; sorot?: boolean }[];
  panah: { dari: string; ke: string | null }[];
  penunjuk: { nama: string; target: string | null; warna: "utama" | "aksen" | "netral" }[];
}

export interface SoalPemanasan {
  id: string;
  judul: string;
  konteks: string;
  potonganKode: string;
  pertanyaan: string;
  opsi: { id: string; teks: string; alasan: string }[];
  kunciId: string;
  tipsBelajar: string;
}

export interface ModulPemanasan {
  kode: string;
  judul: string;
  ringkasan: string;
  targetKelompok: string;
  durasiMenit: number;
  simulasiMini: SimulasiPointerMini[];
  daftarSoal: SoalPemanasan[];
}

const MODUL_POINTER_NODE: ModulPemanasan = {
  kode: "PEMANASAN-POINTER-NODE",
  judul: "Pemanasan: Paham Pointer & Node",
  ringkasan:
    "Sebelum ngoding Linked List, cek dulu pemahamanmu soal cara kerja referensi (pointer) di Java. Ini bagian yang paling sering bikin bingung kalau langsung lompat ke kode.",
  targetKelompok: "Linked List",
  durasiMenit: 4,
  simulasiMini: [
    {
      id: "sim-1",
      judul: "1. Variabel objek itu bukan kotaknya, tapi petunjuk arahnya",
      barisKode: 'Node a = new Node("Kopi");\nNode b = a;',
      penjelasanSingkat:
        'Saat kamu tulis `Node b = a;`, Java tidak bikin kotak baru. Baik `a` maupun `b` sama-sama nunjuk kotak "Kopi" yang persis sama.',
      node: [{ id: "n0", label: "Kopi", sorot: true }],
      panah: [{ dari: "n0", ke: null }],
      penunjuk: [
        { nama: "a", target: "n0", warna: "utama" },
        { nama: "b", target: "n0", warna: "aksen" },
      ],
    },
    {
      id: "sim-2",
      judul: "2. Nyambungin dua node pakai `next`",
      barisKode: 'Node pertama = new Node("Lagu 1");\nNode kedua = new Node("Lagu 2");\npertama.next = kedua;',
      penjelasanSingkat:
        "Tiap node punya dua bagian: isi `data` dan panah `next`. Panah `next` dari Lagu 1 sekarang mengarah ke Lagu 2, sedangkan Lagu 2 mengarah ke `null` (tanda habis).",
      node: [
        { id: "n0", label: "Lagu 1" },
        { id: "n1", label: "Lagu 2", sorot: true },
      ],
      panah: [
        { dari: "n0", ke: "n1" },
        { dari: "n1", ke: null },
      ],
      penunjuk: [
        { nama: "head", target: "n0", warna: "utama" },
        { nama: "tail", target: "n1", warna: "netral" },
      ],
    },
    {
      id: "sim-3",
      judul: "3. Menggeser `head` tanpa kehilangan node lama",
      barisKode: "Node temp = head;\nhead = head.next;",
      penjelasanSingkat:
        "Kalau `head` langsung digeser ke `head.next` tanpa dititipkan ke `temp`, node pertama jadi tidak punya penunjuk lagi dan hilang dari jangkauan program.",
      node: [
        { id: "n0", label: "Lagu 1" },
        { id: "n1", label: "Lagu 2", sorot: true },
      ],
      panah: [
        { dari: "n0", ke: "n1" },
        { dari: "n1", ke: null },
      ],
      penunjuk: [
        { nama: "temp", target: "n0", warna: "aksen" },
        { nama: "head", target: "n1", warna: "utama" },
        { nama: "tail", target: "n1", warna: "netral" },
      ],
    },
    {
      id: "sim-4",
      judul: "4. Bahaya mengakses `.next` saat pointer bernilai `null`",
      barisKode: "Node p = null;\n// p.next -> NullPointerException!",
      penjelasanSingkat:
        "`null` artinya panah ini lagi tidak nunjuk ke mana-mana. Makanya di Linked List kita hampir selalu cek `if (head == null)` dulu sebelum akses `head.next`.",
      node: [],
      panah: [],
      penunjuk: [
        { nama: "head", target: null, warna: "utama" },
        { nama: "tail", target: null, warna: "netral" },
      ],
    },
  ],
  daftarSoal: [
    {
      id: "p1",
      judul: "Dua variabel menunjuk node yang sama",
      konteks: "Bayangkan `head` lagi menunjuk node berisi \"Espresso\".",
      potonganKode: 'Node temp = head;\ntemp.data = "Matcha";\nSystem.out.println(head.data);',
      pertanyaan: "Apa yang tercetak di layar setelah kode di atas jalan?",
      opsi: [
        {
          id: "a",
          teks: '"Matcha", karena temp dan head menunjuk objek Node yang sama.',
          alasan: "Tepat. Assignment objek di Java menyalin alamat referensinya, bukan menggandakan kotaknya.",
        },
        {
          id: "b",
          teks: '"Espresso", karena temp cuma salinan terpisah dari head.',
          alasan: "Belum pas. Untuk tipe objek seperti Node, `temp = head` membuat keduanya nunjuk node yang sama persis.",
        },
        {
          id: "c",
          teks: "null, karena data lama terhapus saat disalin.",
          alasan: "Data tidak jadi null. Mengubah `temp.data` langsung mengubah isi node yang juga ditunjuk `head`.",
        },
      ],
      kunciId: "a",
      tipsBelajar: "Ingat: di Java, variabel Node itu kayak pin lokasi di peta. Dua pin ke lokasi yang sama berarti tempatnya cuma satu.",
    },
    {
      id: "p2",
      judul: "Menggeser pointer ke node berikutnya",
      konteks: 'Ada antrean node: "Andi" -> "Budi" -> "Citra" -> null. Awalnya `head` di "Andi".',
      potonganKode: "Node cur = head;\ncur = cur.next;",
      pertanyaan: 'Setelah dua baris itu jalan, sekarang `head` dan `cur` masing-masing menunjuk siapa?',
      opsi: [
        {
          id: "a",
          teks: 'head tetap di "Andi", cur pindah ke "Budi".',
          alasan: "Benar! Menggeser `cur` tidak ikut menggeser `head`. Ini trik dasar traversal (menelusuri list).",
        },
        {
          id: "b",
          teks: 'head dan cur sama-sama pindah ke "Budi".',
          alasan: "Coba cek lagi: yang diubah cuma `cur = cur.next`, variabel `head` tidak disentuh sama sekali.",
        },
        {
          id: "c",
          teks: 'head pindah ke "Budi", cur tetap di "Andi".',
          alasan: "Kebalik. Variabel di sisi kiri tanda `=` (`cur`) yang pindah arah.",
        },
      ],
      kunciId: "a",
      tipsBelajar: "Saat mau jalan-jalan menyusuri list, selalu pakai pointer pembantu seperti `cur` supaya `head` tidak hilang.",
    },
    {
      id: "p3",
      judul: "Urutan memutus sambungan yang aman",
      konteks: 'List berisi "A" -> "B" -> "C". Kamu mau melepas node "A" tapi tetap menyimpan list "B" -> "C".',
      potonganKode: "// Urutan mana yang aman?",
      pertanyaan: "Apa yang terjadi kalau kamu tulis `head.next = null;` DULUAN sebelum `head = head.next;`?",
      opsi: [
        {
          id: "a",
          teks: 'Sisa list ("B" -> "C") langsung terputus dan hilang dari head.',
          alasan: "Persis! Begitu `head.next` di-null-kan duluan, `head = head.next` malah bikin `head` jadi `null`.",
        },
        {
          id: "b",
          teks: 'Node "B" otomatis jadi head baru tanpa masalah.',
          alasan: "Tidak otomatis. Kalau jembatan `head.next` sudah diputus jadi `null`, kita kehilangan akses ke node \"B\".",
        },
        {
          id: "c",
          teks: "List jadi terbalik urutannya.",
          alasan: "Mengisi `null` cuma memutus panah, bukan membalik list.",
        },
      ],
      kunciId: "a",
      tipsBelajar: "Pegang dulu node tujuan atau simpan node lama ke `temp`, baru putus panahnya.",
    },
    {
      id: "p4",
      judul: "Kondisi saat list cuma punya satu node",
      konteks: 'List cuma berisi satu node: "Tiket-1". Jadi `head` dan `tail` menunjuk node yang sama.',
      potonganKode: "if (head == tail) {\n    head = null;\n    // baris apa yang wajib ada di sini?\n}",
      pertanyaan: "Kalau satu-satunya node itu dihapus, kenapa `tail = null;` juga wajib ditulis?",
      opsi: [
        {
          id: "a",
          teks: "Supaya `tail` tidak nyangkut menunjuk node lama padahal list sudah kosong.",
          alasan: "Tepat sekali! Kalau `tail` lupa di-null-kan, list kelihatan kosong dari `head`, tapi `tail` masih pegang node yang sudah dihapus.",
        },
        {
          id: "b",
          teks: "Karena Java melarang `head` bernilai null tanpa `tail`.",
          alasan: "Java tidak melarangnya saat compile, tapi secara logika struktur data list-nya jadi tidak konsisten.",
        },
        {
          id: "c",
          teks: "Supaya nilai `size` otomatis jadi 0.",
          alasan: "Mengubah `tail` tidak otomatis mengubah `size`. Kamu tetap perlu mengurangi `size--` secara terpisah.",
        },
      ],
      kunciId: "a",
      tipsBelajar: "Kasus tepi (list kosong dan list 1 node) selalu jadi sumber bug paling sering di Linked List. Biasakan langsung cek keduanya.",
    },
  ],
};

export function ambilModulPemanasan(kode = "PEMANASAN-POINTER-NODE"): ModulPemanasan {
  if (kode === MODUL_POINTER_NODE.kode) {
    return MODUL_POINTER_NODE;
  }
  return MODUL_POINTER_NODE;
}

export function periksaJawabanPemanasan(
  kode: string,
  jawabanPengguna: Record<string, string>,
) {
  const modul = ambilModulPemanasan(kode);
  let jumlahBenar = 0;

  const rincian = modul.daftarSoal.map((soal) => {
    const pilihan = jawabanPengguna[soal.id] || "";
    const benar = pilihan === soal.kunciId;
    if (benar) jumlahBenar += 1;

    const opsiDipilih = soal.opsi.find((o) => o.id === pilihan);
    const opsiBenar = soal.opsi.find((o) => o.id === soal.kunciId);

    return {
      soalId: soal.id,
      benar,
      pilihanPengguna: pilihan,
      alasan: opsiDipilih?.alasan || "Kamu belum memilih jawaban untuk soal ini.",
      tipsBelajar: soal.tipsBelajar,
      kunciTeks: benar ? opsiBenar?.teks : undefined,
    };
  });

  const skor = Math.round((jumlahBenar / modul.daftarSoal.length) * 100);
  const lulus = skor >= 75;

  return {
    modulKode: modul.kode,
    jumlahBenar,
    totalSoal: modul.daftarSoal.length,
    skor,
    lulus,
    pesanRingkas: lulus
      ? "Mantap, logika pointer dan node kamu sudah kebayang. Kamu siap mulai latihan operasi Linked List."
      : "Masih ada konsep pointer yang kepleset sedikit. Baca lagi catatan di tiap nomor lalu coba ulangi ya.",
    rincian,
  };
}
