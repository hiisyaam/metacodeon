/* eslint-disable @typescript-eslint/consistent-type-definitions, @typescript-eslint/consistent-indexed-object-style, @typescript-eslint/no-redundant-type-constituents */
// Berkas tipe otomatis dari skema Supabase proyek lxikxsoqqjlrzgihmggs.

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      butir_asesmen: {
        Row: {
          aktif: boolean
          dibuat_pada: string
          diubah_pada: string
          id: string
          indikator_id: string
          isi: NonNullable<Json>
          jenis: string
          kode: string
          level_max: number
          level_min: number
          operasi_id: string
          status_validasi: string
          tag_kasus: string | null
          tahapan: number
        }
        ComputedFields: never
        Insert: {
          aktif?: boolean
          dibuat_pada?: string
          diubah_pada?: string
          id?: string
          indikator_id: string
          isi?: NonNullable<Json>
          jenis: string
          kode: string
          level_max?: number
          level_min?: number
          operasi_id: string
          status_validasi?: string
          tag_kasus?: string | null
          tahapan: number
        }
        Update: {
          aktif?: boolean
          dibuat_pada?: string
          diubah_pada?: string
          id?: string
          indikator_id?: string
          isi?: NonNullable<Json>
          jenis?: string
          kode?: string
          level_max?: number
          level_min?: number
          operasi_id?: string
          status_validasi?: string
          tag_kasus?: string | null
          tahapan?: number
        }
        Relationships: [
          {
            foreignKeyName: "butir_asesmen_indikator_id_fkey"
            columns: ["indikator_id"]
            isOneToOne: false
            referencedRelation: "indikator_penilaian"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "butir_asesmen_operasi_id_fkey"
            columns: ["operasi_id"]
            isOneToOne: false
            referencedRelation: "operasi"
            referencedColumns: ["id"]
          },
        ]
      }
      butir_asesmen_kunci: {
        Row: {
          butir_asesmen_id: string
          dibuat_pada: string
          diubah_pada: string
          kunci: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          butir_asesmen_id: string
          dibuat_pada?: string
          diubah_pada?: string
          kunci: NonNullable<Json>
        }
        Update: {
          butir_asesmen_id?: string
          dibuat_pada?: string
          diubah_pada?: string
          kunci?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "butir_asesmen_kunci_butir_asesmen_id_fkey"
            columns: ["butir_asesmen_id"]
            isOneToOne: true
            referencedRelation: "butir_asesmen"
            referencedColumns: ["id"]
          },
        ]
      }
      eksekusi_kode: {
        Row: {
          compile_output: string | null
          dibuat_pada: string
          diubah_pada: string
          hasil_uji: NonNullable<Json>
          id: string
          kode_sumber: string
          lulus: boolean
          ronde_id: string
          status: string
          stdout_mahasiswa: string
          waktu_ms: number
        }
        ComputedFields: never
        Insert: {
          compile_output?: string | null
          dibuat_pada?: string
          diubah_pada?: string
          hasil_uji?: NonNullable<Json>
          id?: string
          kode_sumber: string
          lulus?: boolean
          ronde_id: string
          status: string
          stdout_mahasiswa?: string
          waktu_ms?: number
        }
        Update: {
          compile_output?: string | null
          dibuat_pada?: string
          diubah_pada?: string
          hasil_uji?: NonNullable<Json>
          id?: string
          kode_sumber?: string
          lulus?: boolean
          ronde_id?: string
          status?: string
          stdout_mahasiswa?: string
          waktu_ms?: number
        }
        Relationships: [
          {
            foreignKeyName: "eksekusi_kode_ronde_id_fkey"
            columns: ["ronde_id"]
            isOneToOne: false
            referencedRelation: "ronde"
            referencedColumns: ["id"]
          },
        ]
      }
      indikator_penilaian: {
        Row: {
          aspek: string
          deskripsi: string
          dibuat_pada: string
          diubah_pada: string
          id: string
          komponen: string
          nama_aspek: string
          nama_komponen: string
          pertanyaan_pemandu: string
        }
        ComputedFields: never
        Insert: {
          aspek: string
          deskripsi: string
          dibuat_pada?: string
          diubah_pada?: string
          id: string
          komponen: string
          nama_aspek: string
          nama_komponen: string
          pertanyaan_pemandu: string
        }
        Update: {
          aspek?: string
          deskripsi?: string
          dibuat_pada?: string
          diubah_pada?: string
          id?: string
          komponen?: string
          nama_aspek?: string
          nama_komponen?: string
          pertanyaan_pemandu?: string
        }
        Relationships: []
      }
      kelompok_materi: {
        Row: {
          deskripsi: string
          dibuat_pada: string
          diubah_pada: string
          id: string
          kode: string
          nama: string
          urutan: number
        }
        ComputedFields: never
        Insert: {
          deskripsi?: string
          dibuat_pada?: string
          diubah_pada?: string
          id?: string
          kode: string
          nama: string
          urutan: number
        }
        Update: {
          deskripsi?: string
          dibuat_pada?: string
          diubah_pada?: string
          id?: string
          kode?: string
          nama?: string
          urutan?: number
        }
        Relationships: []
      }
      latihan_identifikasi: {
        Row: {
          dibuat_pada: string
          distraktor: NonNullable<Json>
          diubah_pada: string
          hint: NonNullable<Json>
          id: string
          item: NonNullable<Json>
          level_id: number
          operasi_id: string
          slot: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          dibuat_pada?: string
          distraktor?: NonNullable<Json>
          diubah_pada?: string
          hint?: NonNullable<Json>
          id?: string
          item?: NonNullable<Json>
          level_id: number
          operasi_id: string
          slot?: NonNullable<Json>
        }
        Update: {
          dibuat_pada?: string
          distraktor?: NonNullable<Json>
          diubah_pada?: string
          hint?: NonNullable<Json>
          id?: string
          item?: NonNullable<Json>
          level_id?: number
          operasi_id?: string
          slot?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "latihan_identifikasi_level_id_fkey"
            columns: ["level_id"]
            isOneToOne: false
            referencedRelation: "level_kesulitan"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "latihan_identifikasi_operasi_id_fkey"
            columns: ["operasi_id"]
            isOneToOne: false
            referencedRelation: "operasi"
            referencedColumns: ["id"]
          },
        ]
      }
      latihan_kode_java: {
        Row: {
          dibuat_pada: string
          diubah_pada: string
          hint: NonNullable<Json>
          id: string
          kelas_pendukung: NonNullable<Json>
          level_id: number
          mode: string
          nama_berkas: string
          operasi_id: string
          periksa: string[]
          pola_salah: NonNullable<Json>
          template: string
          uji: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          dibuat_pada?: string
          diubah_pada?: string
          hint?: NonNullable<Json>
          id?: string
          kelas_pendukung?: NonNullable<Json>
          level_id: number
          mode: string
          nama_berkas: string
          operasi_id: string
          periksa?: string[]
          pola_salah?: NonNullable<Json>
          template: string
          uji?: NonNullable<Json>
        }
        Update: {
          dibuat_pada?: string
          diubah_pada?: string
          hint?: NonNullable<Json>
          id?: string
          kelas_pendukung?: NonNullable<Json>
          level_id?: number
          mode?: string
          nama_berkas?: string
          operasi_id?: string
          periksa?: string[]
          pola_salah?: NonNullable<Json>
          template?: string
          uji?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "latihan_kode_java_level_id_fkey"
            columns: ["level_id"]
            isOneToOne: false
            referencedRelation: "level_kesulitan"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "latihan_kode_java_operasi_id_fkey"
            columns: ["operasi_id"]
            isOneToOne: false
            referencedRelation: "operasi"
            referencedColumns: ["id"]
          },
        ]
      }
      latihan_kode_java_kunci: {
        Row: {
          dibuat_pada: string
          diubah_pada: string
          latihan_kode_java_id: string
          solusi_referensi: string
        }
        ComputedFields: never
        Insert: {
          dibuat_pada?: string
          diubah_pada?: string
          latihan_kode_java_id: string
          solusi_referensi: string
        }
        Update: {
          dibuat_pada?: string
          diubah_pada?: string
          latihan_kode_java_id?: string
          solusi_referensi?: string
        }
        Relationships: [
          {
            foreignKeyName: "latihan_kode_java_kunci_latihan_kode_java_id_fkey"
            columns: ["latihan_kode_java_id"]
            isOneToOne: true
            referencedRelation: "latihan_kode_java"
            referencedColumns: ["id"]
          },
        ]
      }
      latihan_pseudocode: {
        Row: {
          dibuat_pada: string
          distraktor: NonNullable<Json>
          diubah_pada: string
          hint: NonNullable<Json>
          id: string
          item: NonNullable<Json>
          level_id: number
          operasi_id: string
          slot: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          dibuat_pada?: string
          distraktor?: NonNullable<Json>
          diubah_pada?: string
          hint?: NonNullable<Json>
          id?: string
          item?: NonNullable<Json>
          level_id: number
          operasi_id: string
          slot?: NonNullable<Json>
        }
        Update: {
          dibuat_pada?: string
          distraktor?: NonNullable<Json>
          diubah_pada?: string
          hint?: NonNullable<Json>
          id?: string
          item?: NonNullable<Json>
          level_id?: number
          operasi_id?: string
          slot?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "latihan_pseudocode_level_id_fkey"
            columns: ["level_id"]
            isOneToOne: false
            referencedRelation: "level_kesulitan"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "latihan_pseudocode_operasi_id_fkey"
            columns: ["operasi_id"]
            isOneToOne: false
            referencedRelation: "operasi"
            referencedColumns: ["id"]
          },
        ]
      }
      level_kesulitan: {
        Row: {
          aturan: NonNullable<Json>
          deskripsi: string
          dibuat_pada: string
          diubah_pada: string
          id: number
          julukan: string
          kode: string
          nama: string
        }
        ComputedFields: never
        Insert: {
          aturan?: NonNullable<Json>
          deskripsi: string
          dibuat_pada?: string
          diubah_pada?: string
          id: number
          julukan: string
          kode: string
          nama: string
        }
        Update: {
          aturan?: NonNullable<Json>
          deskripsi?: string
          dibuat_pada?: string
          diubah_pada?: string
          id?: number
          julukan?: string
          kode?: string
          nama?: string
        }
        Relationships: []
      }
      mahasiswa: {
        Row: {
          dibuat_pada: string
          diubah_pada: string
          id: string
          kelas: string | null
          nama: string
          nim: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          dibuat_pada?: string
          diubah_pada?: string
          id?: string
          kelas?: string | null
          nama: string
          nim: string
          user_id: string
        }
        Update: {
          dibuat_pada?: string
          diubah_pada?: string
          id?: string
          kelas?: string | null
          nama?: string
          nim?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mahasiswa_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      materi_konsep: {
        Row: {
          definisi_md: string
          dibuat_pada: string
          diubah_pada: string
          id: string
          isi_md: string
          operasi_id: string | null
          ringkasan_md: string
          topik_id: string
        }
        ComputedFields: never
        Insert: {
          definisi_md?: string
          dibuat_pada?: string
          diubah_pada?: string
          id?: string
          isi_md?: string
          operasi_id?: string | null
          ringkasan_md?: string
          topik_id: string
        }
        Update: {
          definisi_md?: string
          dibuat_pada?: string
          diubah_pada?: string
          id?: string
          isi_md?: string
          operasi_id?: string | null
          ringkasan_md?: string
          topik_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "materi_konsep_operasi_id_fkey"
            columns: ["operasi_id"]
            isOneToOne: false
            referencedRelation: "operasi"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "materi_konsep_topik_id_fkey"
            columns: ["topik_id"]
            isOneToOne: false
            referencedRelation: "topik"
            referencedColumns: ["id"]
          },
        ]
      }
      operasi: {
        Row: {
          catatan_konvensi: string | null
          dibuat_pada: string
          diubah_pada: string
          id: string
          kode: string
          nama: string
          prasyarat_id: string | null
          ringkasan: string
          signature: string
          simulator_kode: string
          status: string
          tag_kasus: string[]
          topik_id: string
          urutan: number
          wajib: boolean
        }
        ComputedFields: never
        Insert: {
          catatan_konvensi?: string | null
          dibuat_pada?: string
          diubah_pada?: string
          id?: string
          kode: string
          nama: string
          prasyarat_id?: string | null
          ringkasan?: string
          signature?: string
          simulator_kode?: string
          status?: string
          tag_kasus?: string[]
          topik_id: string
          urutan?: number
          wajib?: boolean
        }
        Update: {
          catatan_konvensi?: string | null
          dibuat_pada?: string
          diubah_pada?: string
          id?: string
          kode?: string
          nama?: string
          prasyarat_id?: string | null
          ringkasan?: string
          signature?: string
          simulator_kode?: string
          status?: string
          tag_kasus?: string[]
          topik_id?: string
          urutan?: number
          wajib?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "operasi_prasyarat_id_fkey"
            columns: ["prasyarat_id"]
            isOneToOne: false
            referencedRelation: "operasi"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "operasi_topik_id_fkey"
            columns: ["topik_id"]
            isOneToOne: false
            referencedRelation: "topik"
            referencedColumns: ["id"]
          },
        ]
      }
      progres_belajar: {
        Row: {
          dibuat_pada: string
          dikuasai_pada: string | null
          diubah_pada: string
          id: string
          kasus_terpenuhi: string[]
          level_id: number
          mahasiswa_id: string
          operasi_id: string
          ronde_bersih: number
          ronde_selesai: number
          status: string
          streak: number
        }
        ComputedFields: never
        Insert: {
          dibuat_pada?: string
          dikuasai_pada?: string | null
          diubah_pada?: string
          id?: string
          kasus_terpenuhi?: string[]
          level_id: number
          mahasiswa_id: string
          operasi_id: string
          ronde_bersih?: number
          ronde_selesai?: number
          status?: string
          streak?: number
        }
        Update: {
          dibuat_pada?: string
          dikuasai_pada?: string | null
          diubah_pada?: string
          id?: string
          kasus_terpenuhi?: string[]
          level_id?: number
          mahasiswa_id?: string
          operasi_id?: string
          ronde_bersih?: number
          ronde_selesai?: number
          status?: string
          streak?: number
        }
        Relationships: [
          {
            foreignKeyName: "progres_belajar_level_id_fkey"
            columns: ["level_id"]
            isOneToOne: false
            referencedRelation: "level_kesulitan"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "progres_belajar_mahasiswa_id_fkey"
            columns: ["mahasiswa_id"]
            isOneToOne: false
            referencedRelation: "mahasiswa"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "progres_belajar_operasi_id_fkey"
            columns: ["operasi_id"]
            isOneToOne: false
            referencedRelation: "operasi"
            referencedColumns: ["id"]
          },
        ]
      }
      riwayat_pengerjaan: {
        Row: {
          benar: boolean | null
          butir_id: string | null
          butir_kode: string | null
          dibuat_pada: string
          diubah_pada: string
          durasi_ms: number
          id: string
          indikator_id: string | null
          jawaban: NonNullable<Json>
          jenis: string
          percobaan_ke: number
          ronde_id: string
          skor: number | null
          tahapan: number
        }
        ComputedFields: never
        Insert: {
          benar?: boolean | null
          butir_id?: string | null
          butir_kode?: string | null
          dibuat_pada?: string
          diubah_pada?: string
          durasi_ms?: number
          id?: string
          indikator_id?: string | null
          jawaban?: NonNullable<Json>
          jenis: string
          percobaan_ke?: number
          ronde_id: string
          skor?: number | null
          tahapan: number
        }
        Update: {
          benar?: boolean | null
          butir_id?: string | null
          butir_kode?: string | null
          dibuat_pada?: string
          diubah_pada?: string
          durasi_ms?: number
          id?: string
          indikator_id?: string | null
          jawaban?: NonNullable<Json>
          jenis?: string
          percobaan_ke?: number
          ronde_id?: string
          skor?: number | null
          tahapan?: number
        }
        Relationships: [
          {
            foreignKeyName: "riwayat_pengerjaan_butir_id_fkey"
            columns: ["butir_id"]
            isOneToOne: false
            referencedRelation: "butir_asesmen"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "riwayat_pengerjaan_indikator_id_fkey"
            columns: ["indikator_id"]
            isOneToOne: false
            referencedRelation: "indikator_penilaian"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "riwayat_pengerjaan_ronde_id_fkey"
            columns: ["ronde_id"]
            isOneToOne: false
            referencedRelation: "ronde"
            referencedColumns: ["id"]
          },
        ]
      }
      roles: {
        Row: {
          dibuat_pada: string
          diubah_pada: string
          id: number
          nama: string
        }
        ComputedFields: never
        Insert: {
          dibuat_pada?: string
          diubah_pada?: string
          id: number
          nama: string
        }
        Update: {
          dibuat_pada?: string
          diubah_pada?: string
          id?: number
          nama?: string
        }
        Relationships: []
      }
      ronde: {
        Row: {
          dibuat_pada: string
          diubah_pada: string
          hint_dibuka: number
          id: string
          level_id: number
          mahasiswa_id: string
          mulai_pada: string
          operasi_id: string
          seed: number
          selesai_pada: string | null
          snapshot: NonNullable<Json>
          solusi_dibuka: boolean
          status: string
          studi_kasus_id: string
          tahapan_sekarang: number
        }
        ComputedFields: never
        Insert: {
          dibuat_pada?: string
          diubah_pada?: string
          hint_dibuka?: number
          id?: string
          level_id: number
          mahasiswa_id: string
          mulai_pada?: string
          operasi_id: string
          seed?: number
          selesai_pada?: string | null
          snapshot?: NonNullable<Json>
          solusi_dibuka?: boolean
          status?: string
          studi_kasus_id: string
          tahapan_sekarang?: number
        }
        Update: {
          dibuat_pada?: string
          diubah_pada?: string
          hint_dibuka?: number
          id?: string
          level_id?: number
          mahasiswa_id?: string
          mulai_pada?: string
          operasi_id?: string
          seed?: number
          selesai_pada?: string | null
          snapshot?: NonNullable<Json>
          solusi_dibuka?: boolean
          status?: string
          studi_kasus_id?: string
          tahapan_sekarang?: number
        }
        Relationships: [
          {
            foreignKeyName: "ronde_level_id_fkey"
            columns: ["level_id"]
            isOneToOne: false
            referencedRelation: "level_kesulitan"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ronde_mahasiswa_id_fkey"
            columns: ["mahasiswa_id"]
            isOneToOne: false
            referencedRelation: "mahasiswa"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ronde_operasi_id_fkey"
            columns: ["operasi_id"]
            isOneToOne: false
            referencedRelation: "operasi"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ronde_studi_kasus_id_fkey"
            columns: ["studi_kasus_id"]
            isOneToOne: false
            referencedRelation: "studi_kasus"
            referencedColumns: ["id"]
          },
        ]
      }
      studi_kasus: {
        Row: {
          aktif: boolean
          dibuat_pada: string
          diubah_pada: string
          id: string
          kode: string
          konteks: string
          narasi_template: string
          operasi_id: string
          parametrik: boolean
          params: NonNullable<Json>
          prediksi: NonNullable<Json>
          tag_kasus: string
        }
        ComputedFields: never
        Insert: {
          aktif?: boolean
          dibuat_pada?: string
          diubah_pada?: string
          id?: string
          kode: string
          konteks: string
          narasi_template: string
          operasi_id: string
          parametrik?: boolean
          params?: NonNullable<Json>
          prediksi?: NonNullable<Json>
          tag_kasus: string
        }
        Update: {
          aktif?: boolean
          dibuat_pada?: string
          diubah_pada?: string
          id?: string
          kode?: string
          konteks?: string
          narasi_template?: string
          operasi_id?: string
          parametrik?: boolean
          params?: NonNullable<Json>
          prediksi?: NonNullable<Json>
          tag_kasus?: string
        }
        Relationships: [
          {
            foreignKeyName: "studi_kasus_operasi_id_fkey"
            columns: ["operasi_id"]
            isOneToOne: false
            referencedRelation: "operasi"
            referencedColumns: ["id"]
          },
        ]
      }
      topik: {
        Row: {
          deskripsi: string
          dibuat_pada: string
          diubah_pada: string
          id: string
          kelompok_id: string
          kerangka_kelas: string
          kode: string
          level_buka_operasi_berikut: number
          mode_level: string
          nama: string
          renderer: string
          status: string
          urutan: number
        }
        ComputedFields: never
        Insert: {
          deskripsi?: string
          dibuat_pada?: string
          diubah_pada?: string
          id?: string
          kelompok_id: string
          kerangka_kelas?: string
          kode: string
          level_buka_operasi_berikut?: number
          mode_level?: string
          nama: string
          renderer?: string
          status?: string
          urutan?: number
        }
        Update: {
          deskripsi?: string
          dibuat_pada?: string
          diubah_pada?: string
          id?: string
          kelompok_id?: string
          kerangka_kelas?: string
          kode?: string
          level_buka_operasi_berikut?: number
          mode_level?: string
          nama?: string
          renderer?: string
          status?: string
          urutan?: number
        }
        Relationships: [
          {
            foreignKeyName: "topik_kelompok_id_fkey"
            columns: ["kelompok_id"]
            isOneToOne: false
            referencedRelation: "kelompok_materi"
            referencedColumns: ["id"]
          },
        ]
      }
      users: {
        Row: {
          aktif: boolean
          dibuat_pada: string
          diubah_pada: string
          id: string
          login_terakhir: string | null
          role_id: number
          username: string
        }
        ComputedFields: never
        Insert: {
          aktif?: boolean
          dibuat_pada?: string
          diubah_pada?: string
          id: string
          login_terakhir?: string | null
          role_id?: number
          username: string
        }
        Update: {
          aktif?: boolean
          dibuat_pada?: string
          diubah_pada?: string
          id?: string
          login_terakhir?: string | null
          role_id?: number
          username?: string
        }
        Relationships: [
          {
            foreignKeyName: "users_role_id_fkey"
            columns: ["role_id"]
            isOneToOne: false
            referencedRelation: "roles"
            referencedColumns: ["id"]
          },
        ]
      }
      visualisasi: {
        Row: {
          dibuat_pada: string
          diubah_pada: string
          id: string
          konfigurasi: NonNullable<Json>
          narasi_langkah: NonNullable<Json>
          operasi_id: string
          renderer: string
        }
        ComputedFields: never
        Insert: {
          dibuat_pada?: string
          diubah_pada?: string
          id?: string
          konfigurasi?: NonNullable<Json>
          narasi_langkah?: NonNullable<Json>
          operasi_id: string
          renderer: string
        }
        Update: {
          dibuat_pada?: string
          diubah_pada?: string
          id?: string
          konfigurasi?: NonNullable<Json>
          narasi_langkah?: NonNullable<Json>
          operasi_id?: string
          renderer?: string
        }
        Relationships: [
          {
            foreignKeyName: "visualisasi_operasi_id_fkey"
            columns: ["operasi_id"]
            isOneToOne: true
            referencedRelation: "operasi"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
