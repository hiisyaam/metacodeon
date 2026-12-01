/**
 * Data Ruang Latihan Tahap 6: Penyunting Kode Java dan Panel Hasil Pengujian.
 * Mendukung tampilan kode rumpang Level 0, baris kosong dengan komentar Level 2, serta kosong penuh Level 5.
 */

import { type ButirAsesmen, type NodeVisualSll } from './dataLatihanVisualisasi';

export type ModeLevelJava = 'L0' | 'L2' | 'L5';

export interface KasusUjiJava {
  id: string;
  nama: string;
  lulus: boolean;
  tersembunyi?: boolean;
  perbandinganField?: {
    field: string;
    diharapkan: string;
    hasilKode: string;
    berbeda?: boolean;
  }[];
  polaSalah?: string;
  visualDiharapkan?: {
    daftarNode: NodeVisualSll[];
    pointerHead: string | null;
    pointerTail: string | null;
    ukuran: number;
  };
  visualKodemu?: {
    daftarNode: NodeVisualSll[];
    pointerHead: string | null;
    pointerTail: string | null;
    ukuran: number;
  };
}

export interface HasilEksekusiJava {
  status: 'berhasil' | 'gagal_uji' | 'gagal_kompilasi';
  waktuDetik: string;
  jumlahLulus: number;
  totalUji: number;
  ringkasanMasalah?: string;
  pesanKompilasi?: { baris: number; pesan: string }[];
  daftarUji: KasusUjiJava[];
  outputProgram: string;
}

export const KODE_NODE_JAVA_REFERENSI = `public class Node {
    Object data;
    Node next;

    public Node(Object data) {
        this.data = data;
        this.next = null;
    }
}`;

export const TEMPLATE_KODE_L2_AWAL = `        // 1. Jika list kosong, kembalikan null
        if (head == null) {
            return null;
        }
        // 2. Simpan node pertama ke variabel temp
        Node temp = head;
        // 3. Jika hanya satu node, kosongkan head dan tail
        if (head == tail) {
            head = null;
        } else {
            // 4. Geser head ke node berikutnya
            head = head.next;
        }
        // 5. Putuskan node lama dan kurangi size
        temp.next = null;
        size--;`;

export const TEMPLATE_KODE_L5_AWAL = `        // Tulis implementasi lengkap removeFirst() sesuai spesifikasi:
        // - Kembalikan null bila list kosong
        // - Pastikan head dan tail konsisten saat tersisa satu elemen
        // - Putuskan pointer next node lama lalu kurangi size
        `;

export const BUTIR_VARIABEL_TIPE: ButirAsesmen = {
  id: 'btr-java-variabel',
  labelTujuan: 'Pilih Variabel Penampung',
  pertanyaan:
    'Deklarasi variabel sementara manakah yang paling tepat untuk menyimpan node pertama sebelum pointer `head` digeser?',
  opsi: [
    {
      id: 'a',
      teks: '`Node temp = head;`',
      penjelasan:
        'Tepat! Tipe variabelnya adalah `Node` supaya bisa menyimpan referensi `head` sekaligus mengembalikannya.',
    },
    {
      id: 'b',
      teks: '`Object temp = head;`',
      penjelasan:
        'Kurang tepat: jika bertipe `Object`, kamu tidak bisa langsung mengakses `temp.next` atau mengembalikannya sebagai `Node`.',
    },
    {
      id: 'c',
      teks: '`int temp = size;`',
      penjelasan: 'Belum tepat: tipe `int` hanya menyimpan angka ukuran, bukan referensi node.',
    },
  ],
  kunciId: 'a',
  petunjukPemandu: 'Perhatikan tipe kembalian pada kepala method `public Node removeFirst()`.',
  pesanSalahRingkas: 'Cek kembali tipe data yang cocok untuk menampung referensi sebuah node.',
};

export const BUTIR_UJI_PROGRAM: ButirAsesmen = {
  id: 'btr-java-bug',
  labelTujuan: 'Temukan Penyebab Bug',
  pertanyaan:
    'Pada hasil pengujian kasus `satu_elemen`, bagian kode manakah yang menyebabkan pointer `tail` masih menunjuk node lama?',
  opsi: [
    {
      id: 'a',
      teks: 'Baris `if (head == null) return null;`',
      penjelasan: 'Baris tersebut sudah benar untuk menangani list yang kosong.',
    },
    {
      id: 'b',
      teks: 'Cabang `if (head == tail)` hanya mengisi `head = null;` tanpa menambahkan `tail = null;`',
      penjelasan:
        'Tepat! Menambahkan `tail = null;` di dalam cabang `if (head == tail)` membuat `head` dan `tail` sama-sama kosong.',
    },
    {
      id: 'c',
      teks: 'Baris `temp.next = null;` sebelum mengembalikan nilai',
      penjelasan: 'Baris tersebut justru penting agar node yang dihapus tidak lagi tersambung ke list.',
    },
  ],
  kunciId: 'b',
  petunjukPemandu: 'Bandingkan nilai `tail` pada kolom Diharapkan dan Hasil Kodemu di panel hasil uji.',
  pesanSalahRingkas: 'Periksa cabang kode yang seharusnya berjalan saat list hanya berisi satu node.',
};

/**
 * Evaluator simulasi untuk kode Java mahasiswa pada method `removeFirst()`.
 */
export function jalankanEvaluasiJava(
  modeLevel: ModeLevelJava,
  kodeIsianL2AtauL5: string,
  tokenL0Satu: string,
  tokenL0Dua: string,
): HasilEksekusiJava {
  if (modeLevel === 'L0') {
    const t1 = tokenL0Satu.trim();
    const t2 = tokenL0Dua.trim();
    const lulusT1 = t1 === 'head.next';
    const lulusT2 = t2 === 'size--' || t2 === 'size = size - 1' || t2 === 'size -= 1';

    if (lulusT1 && lulusT2) {
      return {
        status: 'berhasil',
        waktuDetik: '0,8 dtk',
        jumlahLulus: 3,
        totalUji: 3,
        daftarUji: [
          { id: 'u1', nama: 'dari_varian', lulus: true },
          { id: 'u2', nama: 'kosong', lulus: true },
          { id: 'u3', nama: 'satu_elemen', lulus: true },
        ],
        outputProgram: 'Antrean setelah removeFirst(): [Tugas, Surat] · size = 2',
      };
    }

    return {
      status: 'gagal_uji',
      waktuDetik: '0,9 dtk',
      jumlahLulus: lulusT1 || lulusT2 ? 2 : 1,
      totalUji: 3,
      ringkasanMasalah: 'Ada bagian token kode rumpang yang belum sesuai.',
      daftarUji: [
        {
          id: 'u1',
          nama: 'dari_varian',
          lulus: false,
          perbandinganField: [
            {
              field: 'head',
              diharapkan: 'Node("Tugas")',
              hasilKode: lulusT1 ? 'Node("Tugas")' : 'Node("Laporan")',
              berbeda: !lulusT1,
            },
            {
              field: 'size',
              diharapkan: '2',
              hasilKode: lulusT2 ? '2' : '3',
              berbeda: !lulusT2,
            },
          ],
          polaSalah: !lulusT1
            ? 'Bagian pertama belum memindahkan `head` ke `head.next`.'
            : 'Bagian kedua belum mengurangi ukuran list dengan `size--`.',
          visualDiharapkan: {
            daftarNode: [
              { id: 'e2', data: 'Tugas', disorot: 'baik' },
              { id: 'e3', data: 'Surat' },
            ],
            pointerHead: 'e2',
            pointerTail: 'e3',
            ukuran: 2,
          },
          visualKodemu: {
            daftarNode: [
              { id: 'k1', data: 'Laporan', disorot: !lulusT1 ? 'peringatan' : undefined },
              { id: 'k2', data: 'Tugas' },
              { id: 'k3', data: 'Surat' },
            ],
            pointerHead: lulusT1 ? 'k2' : 'k1',
            pointerTail: 'k3',
            ukuran: lulusT2 ? 2 : 3,
          },
        },
        { id: 'u2', nama: 'kosong', lulus: true },
        { id: 'u3', nama: 'satu_elemen', lulus: true },
      ],
      outputProgram: 'Belum ada teks yang dicetak ke konsol.',
    };
  }

  const bersih = kodeIsianL2AtauL5.replace(/\/\/.*$/gm, '').trim();
  if (!bersih || bersih.length < 15) {
    return {
      status: 'gagal_kompilasi',
      waktuDetik: '0,4 dtk',
      jumlahLulus: 0,
      totalUji: 3,
      ringkasanMasalah: 'Kode belum bisa dikompilasi karena masih ada baris yang belum lengkap.',
      pesanKompilasi: [
        {
          baris: 14,
          pesan: 'error: cannot find symbol, variabel `temp` belum dideklarasikan sebelum `return temp;`',
        },
      ],
      daftarUji: [],
      outputProgram: 'Proses kompilasi berhenti karena ditemukan 1 kesalahan penulisan.',
    };
  }

  const adaCekKosong = /if\s*\(\s*head\s*==\s*null\s*\)/.test(bersih);
  const adaTailNull = /tail\s*=\s*null\s*;/.test(bersih);
  const adaGeserHead = /head\s*=\s*head\.next\s*;/.test(bersih);
  const adaPutusTemp = /temp\.next\s*=\s*null\s*;/.test(bersih);
  const adaKurangSize = /(size--|size\s*=\s*size\s*-\s*1|size\s*-=\s*1)/.test(bersih);

  const lulusVarian = adaGeserHead && adaPutusTemp && adaKurangSize;
  const lulusKosong = adaCekKosong;
  const lulusSatuElemen = adaTailNull && adaKurangSize;

  const daftarUji: KasusUjiJava[] = [
    {
      id: 'u1',
      nama: modeLevel === 'L5' ? 'contoh_varian' : 'dari_varian',
      lulus: lulusVarian,
      perbandinganField: lulusVarian
        ? undefined
        : [
            {
              field: 'head',
              diharapkan: 'Node("Tugas")',
              hasilKode: adaGeserHead ? 'Node("Tugas")' : 'Node("Laporan")',
              berbeda: !adaGeserHead,
            },
            {
              field: 'size',
              diharapkan: '2',
              hasilKode: adaKurangSize ? '2' : '3',
              berbeda: !adaKurangSize,
            },
          ],
      polaSalah: lulusVarian
        ? undefined
        : 'Pastikan baris `head = head.next;`, `temp.next = null;`, dan `size--;` sudah tertulis lengkap.',
    },
    {
      id: 'u2',
      nama: modeLevel === 'L5' ? 'Uji rahasia 1' : 'kosong',
      lulus: lulusKosong,
      tersembunyi: modeLevel === 'L5',
    },
    {
      id: 'u3',
      nama: modeLevel === 'L5' ? 'Uji rahasia 2' : 'satu_elemen',
      lulus: lulusSatuElemen,
      tersembunyi: modeLevel === 'L5',
      perbandinganField:
        lulusSatuElemen || modeLevel === 'L5'
          ? undefined
          : [
              { field: 'head', diharapkan: 'null', hasilKode: 'null', berbeda: false },
              {
                field: 'tail',
                diharapkan: 'null',
                hasilKode: 'Node("Pasien 017")',
                berbeda: true,
              },
              { field: 'size', diharapkan: '0', hasilKode: adaKurangSize ? '0' : '1', berbeda: !adaKurangSize },
            ],
      polaSalah:
        lulusSatuElemen || modeLevel === 'L5'
          ? undefined
          : 'Saat list tinggal satu node lalu dihapus, pointer `tail` masih menunjuk ke node lama. Tambahkan `tail = null;` di dalam cabang `if (head == tail)`.',
      visualDiharapkan:
        lulusSatuElemen || modeLevel === 'L5'
          ? undefined
          : {
              daftarNode: [],
              pointerHead: null,
              pointerTail: null,
              ukuran: 0,
            },
      visualKodemu:
        lulusSatuElemen || modeLevel === 'L5'
          ? undefined
          : {
              daftarNode: [{ id: 'p1', data: 'Pasien 017', disorot: 'peringatan' }],
              pointerHead: null,
              pointerTail: 'p1',
              ukuran: adaKurangSize ? 0 : 1,
            },
    },
  ];

  const jumlahLulus = daftarUji.filter((u) => u.lulus).length;
  return {
    status: jumlahLulus === daftarUji.length ? 'berhasil' : 'gagal_uji',
    waktuDetik: '1,2 dtk',
    jumlahLulus,
    totalUji: daftarUji.length,
    ringkasanMasalah:
      jumlahLulus === daftarUji.length
        ? undefined
        : 'Ada kasus uji yang belum sesuai dengan kondisi yang diharapkan.',
    daftarUji,
    outputProgram:
      jumlahLulus === daftarUji.length
        ? 'Semua uji lulus. Antrean cetak: [Tugas, Surat] · size = 2.'
        : 'Belum ada hasil cetak karena uji berhenti pada kasus yang gagal.',
  };
}
