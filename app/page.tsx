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
    <div className="min-h-screen bg-[var(--tg-bg)] px-4 py-6 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-6xl space-y-5">
        <header className="flex items-center justify-between rounded-full bg-[var(--tg-surface)] px-5 py-2.5 text-[var(--tg-ink)]">
          <div className="flex items-center gap-2.5 pl-1">
            <LogoMetacodeon />
            <span className="font-display text-xl font-extrabold tracking-tight">
              Metacodeon
            </span>
          </div>
          <Link href="/login" className="tg-btn tg-btn--primary">
            Masuk Akun
          </Link>
        </header>

        <main className="tg-bento">
          {/* Kolom kiri: Ubin hero gading */}
          <section className="tg-tile col-span-12 justify-between p-7 sm:p-10 lg:col-span-7">
            <div>
              <span className="tg-chip tg-chip--primary">
                Ruang Latihan Struktur Data &amp; Java
              </span>
              <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.035em] text-[var(--tg-ink)] sm:text-5xl">
                Pahami alur pointer terlebih dahulu, lalu terjemahkan ke kode Java dengan tepat.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--tg-ink-2)]">
                Banyak mahasiswa memahami diagram Linked List atau Stack saat kuliah,
                tetapi mengalami kendala ketika harus mengubahnya menjadi kode program.
                Metacodeon menjembatani celah tersebut melalui penjelasan sebab-akibat,
                simulasi visual 2D, latihan operasi inti secara bertahap, bank 40 soal,
                hingga pengujian kode Java otomatis.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/login" className="tg-btn tg-btn--accent">
                Masuk ke Ruang Belajar
              </Link>
              <a href="#alur-enam-tahap" className="tg-btn tg-btn--soft">
                Lihat Cara Belajarnya
              </a>
            </div>
          </section>

          {/* Kolom kanan: Ubin mint pratinjau visualisasi */}
          <section
            aria-label="Contoh visualisasi Singly Linked List"
            className="tg-tile tg-tile--mint col-span-12 justify-between p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="tg-caps">Contoh Visualisasi Nyata</span>
                <span className="tg-chip tg-chip--ink font-mono">removeFirst()</span>
              </div>
              <p className="mt-3 font-display text-xl font-extrabold leading-tight text-[#12241E]">
                Lihat ke mana <code className="tg-inline-code">head</code>,{" "}
                <code className="tg-inline-code">tail</code>, dan{" "}
                <code className="tg-inline-code">temp</code> bergerak di setiap
                baris kode.
              </p>
            </div>

            <div className="my-4 rounded-[20px] bg-[#F5F1E8] p-5 text-[#12241E]">
              <div className="flex items-center justify-between text-xs font-bold text-[#4B6057]">
                <span>Antrean Cetak</span>
                <span className="font-mono">size = 3</span>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <div className="flex flex-col items-center">
                  <span className="mb-1.5 rounded-full bg-[#F6D75E] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#12241E]">
                    temp
                  </span>
                  <div className="rounded-[16px] bg-[#F5E5AA] px-3.5 py-2.5 text-center">
                    <div className="text-xs font-extrabold">Laporan</div>
                    <div className="mt-0.5 font-mono text-[10px] text-[#2D443C]">
                      next: -&gt;
                    </div>
                  </div>
                </div>
                <span className="font-mono text-sm font-bold text-[#0E4A3A]" aria-hidden="true">
                  -&gt;
                </span>
                <div className="flex flex-col items-center">
                  <span className="mb-1.5 rounded-full bg-[#12241E] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#F5F1E8]">
                    head
                  </span>
                  <div className="rounded-[16px] bg-[#C6E9D0] px-3.5 py-2.5 text-center">
                    <div className="text-xs font-extrabold">Tugas</div>
                    <div className="mt-0.5 font-mono text-[10px] text-[#2D443C]">
                      next: -&gt;
                    </div>
                  </div>
                </div>
                <span className="font-mono text-sm font-bold text-[#0E4A3A]" aria-hidden="true">
                  -&gt;
                </span>
                <div className="flex flex-col items-center">
                  <span className="mb-1.5 rounded-full bg-[#0E4A3A] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#F5F1E8]">
                    tail
                  </span>
                  <div className="rounded-[16px] bg-[#E9E3D5] px-3.5 py-2.5 text-center">
                    <div className="text-xs font-extrabold">Surat</div>
                    <div className="mt-0.5 font-mono text-[10px] text-[#4B6057]">
                      next: null
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-4 rounded-[12px] border border-[#333333] bg-[#1e1e1e] px-4 py-2.5 font-mono text-xs text-[#d4d4d4]">
                <span className="text-[#9cdcfe]">head</span> ={" "}
                <span className="text-[#9cdcfe]">head</span>.
                <span className="text-[#9cdcfe]">next</span>;{" "}
                <span className="italic text-[#7ec699]">
                  {"// geser ke \"Tugas\""}
                </span>
              </div>
            </div>

            <p className="text-xs font-medium leading-relaxed text-[#2D443C]">
              Setiap ronde mengganti data dan cerita kasus supaya kamu benar-benar
              paham polanya, bukan sekadar hafal posisi baris kode.
            </p>
          </section>
        </main>

        <section id="alur-enam-tahap" className="tg-tile p-7 sm:p-9">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-[var(--tg-ink)] sm:text-3xl">
                Latihan operasi inti lalu Uji Akhir 6 Tahapan
              </h2>
              <p className="mt-1 text-sm text-[var(--tg-ink-2)]">
                Setiap topik langsung membimbingmu melatih 3 sampai 4 operasi inti secara berurutan, lalu ditutup Uji Akhir 6 Tahapan sampai kode Java lulus pengujian otomatis.
              </p>
            </div>
            <span className="tg-chip font-mono">
              5 kelompok · 17 topik siap dipelajari
            </span>
          </div>

          <ol className="mt-4 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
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
              <li key={tahap.no} className="tg-inset p-5">
                <span className="tg-chip tg-chip--primary font-mono text-[11px]">
                  TAHAP {tahap.no}
                </span>
                <h3 className="mt-3 font-display text-base font-extrabold text-[var(--tg-ink)]">
                  {tahap.judul}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--tg-ink-2)]">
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
