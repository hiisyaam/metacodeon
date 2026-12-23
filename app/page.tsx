import Link from "next/link";
import { redirect } from "next/navigation";
import { ambilSesiPengguna } from "@/lib/otentikasi/sesi";
import { LogoMetacodeon } from "@/components/tata-letak/KerangkaAplikasi";

export default async function HalamanUtama() {
  const sesi = await ambilSesiPengguna();
  if (sesi) {
    redirect(sesi.peran === "admin" ? "/admin" : "/materi");
  }

  return (
    <div className="min-h-screen bg-[#164435] px-4 py-6 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-6xl">
        <header className="flex items-center justify-between rounded-2xl bg-[#F6F3EB] px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <LogoMetacodeon />
            <span className="text-lg font-extrabold tracking-tight text-[#11241E]">
              Metacodeon
            </span>
          </div>
          <Link
            href="/login"
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#164435] px-5 text-sm font-bold text-[#F6F3EB] transition-colors hover:bg-[#1E5945]"
          >
            Masuk Akun
          </Link>
        </header>

        <main className="mt-6 grid gap-5 lg:grid-cols-12">
          {/* Kolom kiri: Narasi utama */}
          <section className="flex flex-col justify-between rounded-[28px] bg-[#F6F3EB] p-7 sm:p-10 lg:col-span-7">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#164435]">
                Ruang Latihan Struktur Data & Java
              </p>
              <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-[#11241E] sm:text-5xl">
                Paham alur pointer dulu, baru tulis kode Java tanpa bingung.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#42544D]">
                Banyak orang ngerti gambar Linked List atau Stack di kelas, tapi
                langsung mentok pas disuruh ngoding sendiri. Metacodeon memecah
                setiap operasi jadi enam langkah bertahap, mulai dari pemanasan
                pointer, simulasi visual 2D, menyusun logika, sampai uji kode
                Java otomatis.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/login"
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#F6D34B] px-6 text-sm font-extrabold text-[#11241E] transition-colors hover:bg-[#EBC435]"
              >
                Masuk ke Ruang Belajar
              </Link>
              <a
                href="#alur-enam-tahap"
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#CFC8B6] bg-[#EFECE3] px-5 text-sm font-bold text-[#11241E] transition-colors hover:bg-[#E5DFCF]"
              >
                Lihat Cara Belajarnya
              </a>
            </div>
          </section>

          {/* Kolom kanan: Pratinjau nyata diagram pointer Linked List */}
          <section
            aria-label="Contoh visualisasi Singly Linked List"
            className="flex flex-col justify-between rounded-[28px] bg-[#CBEAD5] p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-[#164435]">
                <span>CONTOH VISUALISASI NYATA</span>
                <span className="font-mono">removeFirst()</span>
              </div>
              <p className="mt-2 text-lg font-extrabold text-[#11241E]">
                Lihat ke mana head, tail, dan temp bergerak di setiap baris kode.
              </p>
            </div>

            <div className="my-6 rounded-2xl bg-[#F6F3EB] p-5">
              <div className="flex items-center justify-between text-xs font-semibold text-[#42544D]">
                <span>Antrean Cetak</span>
                <span className="font-mono">size = 3</span>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <div className="flex flex-col items-center">
                  <span className="mb-1.5 rounded-md bg-[#F6D34B] px-2 py-0.5 font-mono text-[11px] font-bold text-[#11241E]">
                    temp
                  </span>
                  <div className="rounded-xl border-2 border-[#11241E] bg-[#F6D34B]/30 px-3.5 py-2.5 text-center">
                    <div className="text-xs font-extrabold text-[#11241E]">
                      Laporan
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] text-[#42544D]">
                      next: -&gt;
                    </div>
                  </div>
                </div>
                <span className="font-mono text-sm font-bold text-[#164435]" aria-hidden="true">
                  -&gt;
                </span>
                <div className="flex flex-col items-center">
                  <span className="mb-1.5 rounded-md bg-[#11241E] px-2 py-0.5 font-mono text-[11px] font-bold text-[#F6F3EB]">
                    head
                  </span>
                  <div className="rounded-xl border-2 border-[#164435] bg-[#CBEAD5] px-3.5 py-2.5 text-center">
                    <div className="text-xs font-extrabold text-[#11241E]">
                      Tugas
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] text-[#42544D]">
                      next: -&gt;
                    </div>
                  </div>
                </div>
                <span className="font-mono text-sm font-bold text-[#164435]" aria-hidden="true">
                  -&gt;
                </span>
                <div className="flex flex-col items-center">
                  <span className="mb-1.5 rounded-md bg-[#164435] px-2 py-0.5 font-mono text-[11px] font-bold text-[#F6F3EB]">
                    tail
                  </span>
                  <div className="rounded-xl border border-[#CFC8B6] bg-[#EFECE3] px-3.5 py-2.5 text-center">
                    <div className="text-xs font-extrabold text-[#11241E]">
                      Surat
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] text-[#42544D]">
                      next: null
                    </div>
                  </div>
                </div>
              </div>
              <p className="mt-4 rounded-xl bg-[#EFECE3] px-3 py-2 font-mono text-xs text-[#11241E]">
                head = head.next; // geser ke &quot;Tugas&quot;
              </p>
            </div>

            <p className="text-xs leading-relaxed text-[#244136]">
              Setiap ronde mengganti data dan cerita kasus supaya kamu benar-benar
              paham polanya, bukan sekadar hafal posisi baris kode.
            </p>
          </section>
        </main>

        <section
          id="alur-enam-tahap"
          className="mt-5 rounded-[28px] bg-[#F6F3EB] p-7 sm:p-9"
        >
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-extrabold text-[#11241E]">
                Enam tahap di setiap ronde latihan
              </h2>
              <p className="mt-1 text-sm text-[#42544D]">
                Dimulai dari panduan penuh di Level 0, lalu bantuan dikurangi pelan-pelan sampai kamu menulis kode Java mandiri di Level 5.
              </p>
            </div>
            <span className="font-mono text-xs font-semibold text-[#164435]">
              5 kelompok struktur data · Level 0 sampai 5
            </span>
          </div>

          <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                no: "01",
                judul: "Konsep Singkat",
                isi: "Pahami inti cara kerja operasi tanpa bahasa buku teks yang kaku, ditutup satu cek konsep singkat.",
              },
              {
                no: "02",
                judul: "Visualisasi Pointer 2D",
                isi: "Amati pergerakan node, head, tail, dan size langkah demi langkah lalu jawab pertanyaan jejak.",
              },
              {
                no: "03",
                judul: "Studi Kasus Nyata",
                isi: "Tentukan input, output, dan kondisi batas dari kasus sehari-hari seperti antrean cetak atau playlist.",
              },
              {
                no: "04",
                judul: "Susun Langkah Solusi",
                isi: "Urutkan langkah penyelesaian lewat kartu interaktif sambil menyaring langkah pengecoh.",
              },
              {
                no: "05",
                judul: "Rangkai Pseudocode",
                isi: "Ubah langkah cerita menjadi blok logika JIKA/SELAIN ITU sebelum menyentuh sintaks Java.",
              },
              {
                no: "06",
                judul: "Tulis & Uji Kode Java",
                isi: "Lengkapi atau tulis method Java lalu uji otomatis pada kasus normal, kosong, dan satu elemen.",
              },
            ].map((tahap) => (
              <li
                key={tahap.no}
                className="rounded-2xl border border-[#DDD7C7] bg-[#EFECE3] p-4"
              >
                <span className="font-mono text-xs font-bold text-[#164435]">
                  TAHAP {tahap.no}
                </span>
                <h3 className="mt-1 text-base font-extrabold text-[#11241E]">
                  {tahap.judul}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#42544D]">
                  {tahap.isi}
                </p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
