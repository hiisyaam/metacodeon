-- Skema awal Metacodeon (sesuai 05-model-data.md + Supabase RLS & Postgres Best Practices)

create schema if not exists private;
grant usage on schema private to authenticated, service_role;

create or replace function private.perbarui_diubah_pada()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.diubah_pada = now();
  return new;
end;
$$;

-- 1. Roles
create table public.roles (
  id smallint primary key,
  nama text not null unique,
  dibuat_pada timestamptz not null default now(),
  diubah_pada timestamptz not null default now()
);

-- 2. Users (terhubung 1-1 dengan auth.users Supabase)
create table public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique,
  role_id smallint not null default 2 references public.roles(id) on delete restrict,
  aktif boolean not null default true,
  login_terakhir timestamptz,
  dibuat_pada timestamptz not null default now(),
  diubah_pada timestamptz not null default now()
);
create index users_role_id_idx on public.users (role_id);

-- 3. Mahasiswa
create table public.mahasiswa (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.users(id) on delete cascade,
  nim text not null unique,
  nama text not null,
  kelas text,
  dibuat_pada timestamptz not null default now(),
  diubah_pada timestamptz not null default now()
);

-- Fungsi helper otorisasi di skema private (tidak terekspos ke Data API)
create or replace function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.users u
    where u.id = (select auth.uid())
      and u.role_id = 1
      and u.aktif = true
  );
$$;

create or replace function private.current_mahasiswa_id()
returns uuid
language sql
stable
security definer
set search_path = ''
as $$
  select m.id
  from public.mahasiswa m
  where m.user_id = (select auth.uid());
$$;

-- 4. Kelompok Materi
create table public.kelompok_materi (
  id uuid primary key default gen_random_uuid(),
  kode text not null unique,
  nama text not null,
  deskripsi text not null default '',
  urutan smallint not null,
  dibuat_pada timestamptz not null default now(),
  diubah_pada timestamptz not null default now()
);

-- 5. Topik
create table public.topik (
  id uuid primary key default gen_random_uuid(),
  kelompok_id uuid not null references public.kelompok_materi(id) on delete restrict,
  kode text not null unique,
  nama text not null,
  deskripsi text not null default '',
  renderer text not null default 'singly-list',
  kerangka_kelas text not null default '',
  urutan smallint not null default 1,
  mode_level text not null default 'bertahap' check (mode_level in ('bertahap', 'bebas')),
  level_buka_operasi_berikut smallint not null default 1 check (level_buka_operasi_berikut between 0 and 5),
  status text not null default 'draf' check (status in ('draf', 'terbit')),
  dibuat_pada timestamptz not null default now(),
  diubah_pada timestamptz not null default now()
);
create index topik_kelompok_id_idx on public.topik (kelompok_id);

-- 6. Operasi
create table public.operasi (
  id uuid primary key default gen_random_uuid(),
  topik_id uuid not null references public.topik(id) on delete cascade,
  kode text not null unique,
  nama text not null,
  signature text not null default '',
  ringkasan text not null default '',
  urutan smallint not null default 1,
  wajib boolean not null default true,
  prasyarat_id uuid references public.operasi(id) on delete set null,
  tag_kasus text[] not null default '{normal}'::text[],
  catatan_konvensi text,
  simulator_kode text not null default '',
  status text not null default 'draf' check (status in ('draf', 'terbit')),
  dibuat_pada timestamptz not null default now(),
  diubah_pada timestamptz not null default now()
);
create index operasi_topik_id_idx on public.operasi (topik_id);
create index operasi_prasyarat_id_idx on public.operasi (prasyarat_id);

-- 7. Level Kesulitan (0..5)
create table public.level_kesulitan (
  id smallint primary key check (id between 0 and 5),
  kode text not null unique,
  nama text not null,
  julukan text not null,
  deskripsi text not null,
  aturan jsonb not null default '{}'::jsonb,
  dibuat_pada timestamptz not null default now(),
  diubah_pada timestamptz not null default now()
);

-- 8. Materi Konsep
create table public.materi_konsep (
  id uuid primary key default gen_random_uuid(),
  topik_id uuid not null references public.topik(id) on delete cascade,
  operasi_id uuid references public.operasi(id) on delete cascade,
  isi_md text not null default '',
  ringkasan_md text not null default '',
  definisi_md text not null default '',
  dibuat_pada timestamptz not null default now(),
  diubah_pada timestamptz not null default now()
);
create index materi_konsep_topik_id_idx on public.materi_konsep (topik_id);
create index materi_konsep_operasi_id_idx on public.materi_konsep (operasi_id);

-- 9. Visualisasi
create table public.visualisasi (
  id uuid primary key default gen_random_uuid(),
  operasi_id uuid not null unique references public.operasi(id) on delete cascade,
  renderer text not null,
  narasi_langkah jsonb not null default '{}'::jsonb,
  konfigurasi jsonb not null default '{}'::jsonb,
  dibuat_pada timestamptz not null default now(),
  diubah_pada timestamptz not null default now()
);

-- 10. Studi Kasus (varian latihan)
create table public.studi_kasus (
  id uuid primary key default gen_random_uuid(),
  operasi_id uuid not null references public.operasi(id) on delete cascade,
  kode text not null unique,
  tag_kasus text not null,
  konteks text not null,
  narasi_template text not null,
  parametrik boolean not null default false,
  params jsonb not null default '{}'::jsonb,
  prediksi jsonb not null default '{}'::jsonb,
  aktif boolean not null default true,
  dibuat_pada timestamptz not null default now(),
  diubah_pada timestamptz not null default now()
);
create index studi_kasus_operasi_id_idx on public.studi_kasus (operasi_id);

-- 11. Latihan Identifikasi (Tahap 4)
create table public.latihan_identifikasi (
  id uuid primary key default gen_random_uuid(),
  operasi_id uuid not null references public.operasi(id) on delete cascade,
  level_id smallint not null references public.level_kesulitan(id) on delete restrict,
  item jsonb not null default '[]'::jsonb,
  distraktor jsonb not null default '[]'::jsonb,
  slot jsonb not null default '[]'::jsonb,
  hint jsonb not null default '[]'::jsonb,
  dibuat_pada timestamptz not null default now(),
  diubah_pada timestamptz not null default now(),
  unique (operasi_id, level_id)
);
create index latihan_identifikasi_level_id_idx on public.latihan_identifikasi (level_id);

-- 12. Latihan Pseudocode (Tahap 5)
create table public.latihan_pseudocode (
  id uuid primary key default gen_random_uuid(),
  operasi_id uuid not null references public.operasi(id) on delete cascade,
  level_id smallint not null references public.level_kesulitan(id) on delete restrict,
  item jsonb not null default '[]'::jsonb,
  distraktor jsonb not null default '[]'::jsonb,
  slot jsonb not null default '[]'::jsonb,
  hint jsonb not null default '[]'::jsonb,
  dibuat_pada timestamptz not null default now(),
  diubah_pada timestamptz not null default now(),
  unique (operasi_id, level_id)
);
create index latihan_pseudocode_level_id_idx on public.latihan_pseudocode (level_id);

-- 13. Latihan Kode Java (Tahap 6) & Kunci Solusi Referensi
create table public.latihan_kode_java (
  id uuid primary key default gen_random_uuid(),
  operasi_id uuid not null references public.operasi(id) on delete cascade,
  level_id smallint not null references public.level_kesulitan(id) on delete restrict,
  nama_berkas text not null,
  mode text not null check (mode in ('isian', 'editor')),
  template text not null,
  kelas_pendukung jsonb not null default '[]'::jsonb,
  uji jsonb not null default '[]'::jsonb,
  periksa text[] not null default '{}'::text[],
  hint jsonb not null default '[]'::jsonb,
  pola_salah jsonb not null default '[]'::jsonb,
  dibuat_pada timestamptz not null default now(),
  diubah_pada timestamptz not null default now(),
  unique (operasi_id, level_id)
);
create index latihan_kode_java_level_id_idx on public.latihan_kode_java (level_id);

create table public.latihan_kode_java_kunci (
  latihan_kode_java_id uuid primary key references public.latihan_kode_java(id) on delete cascade,
  solusi_referensi text not null,
  dibuat_pada timestamptz not null default now(),
  diubah_pada timestamptz not null default now()
);

-- 14. Indikator Penilaian (I1-I10)
create table public.indikator_penilaian (
  id text primary key check (id in ('I1','I2','I3','I4','I5','I6','I7','I8','I9','I10')),
  komponen text not null check (komponen in ('K1','K2')),
  nama_komponen text not null,
  aspek text not null,
  nama_aspek text not null,
  deskripsi text not null,
  pertanyaan_pemandu text not null,
  dibuat_pada timestamptz not null default now(),
  diubah_pada timestamptz not null default now()
);

-- 15. Butir Asesmen & Kunci Jawaban
create table public.butir_asesmen (
  id uuid primary key default gen_random_uuid(),
  operasi_id uuid not null references public.operasi(id) on delete cascade,
  kode text not null unique,
  indikator_id text not null references public.indikator_penilaian(id) on delete restrict,
  tahapan smallint not null check (tahapan between 1 and 6),
  jenis text not null,
  level_min smallint not null default 0 check (level_min between 0 and 5),
  level_max smallint not null default 5 check (level_max between 0 and 5),
  tag_kasus text,
  isi jsonb not null default '{}'::jsonb,
  status_validasi text not null default 'belum' check (status_validasi in ('belum', 'lulus', 'gagal', 'pending')),
  aktif boolean not null default true,
  dibuat_pada timestamptz not null default now(),
  diubah_pada timestamptz not null default now()
);
create index butir_asesmen_operasi_id_idx on public.butir_asesmen (operasi_id);
create index butir_asesmen_indikator_id_idx on public.butir_asesmen (indikator_id);

create table public.butir_asesmen_kunci (
  butir_asesmen_id uuid primary key references public.butir_asesmen(id) on delete cascade,
  kunci jsonb not null,
  dibuat_pada timestamptz not null default now(),
  diubah_pada timestamptz not null default now()
);

-- 16. Progres Belajar
create table public.progres_belajar (
  id uuid primary key default gen_random_uuid(),
  mahasiswa_id uuid not null references public.mahasiswa(id) on delete cascade,
  operasi_id uuid not null references public.operasi(id) on delete cascade,
  level_id smallint not null references public.level_kesulitan(id) on delete restrict,
  status text not null default 'terbuka' check (status in ('terbuka', 'berjalan', 'dikuasai')),
  ronde_selesai integer not null default 0,
  ronde_bersih integer not null default 0,
  streak integer not null default 0,
  kasus_terpenuhi text[] not null default '{}'::text[],
  dikuasai_pada timestamptz,
  dibuat_pada timestamptz not null default now(),
  diubah_pada timestamptz not null default now(),
  unique (mahasiswa_id, operasi_id, level_id)
);
create index progres_belajar_operasi_id_idx on public.progres_belajar (operasi_id);
create index progres_belajar_level_id_idx on public.progres_belajar (level_id);

-- 17. Ronde (Sesi Latihan)
create table public.ronde (
  id uuid primary key default gen_random_uuid(),
  mahasiswa_id uuid not null references public.mahasiswa(id) on delete cascade,
  operasi_id uuid not null references public.operasi(id) on delete cascade,
  level_id smallint not null references public.level_kesulitan(id) on delete restrict,
  studi_kasus_id uuid not null references public.studi_kasus(id) on delete restrict,
  seed integer not null default 1,
  status text not null default 'berjalan' check (status in ('berjalan', 'bersih', 'dibantu', 'ditinggalkan')),
  tahapan_sekarang smallint not null default 1 check (tahapan_sekarang between 1 and 6),
  hint_dibuka smallint not null default 0,
  solusi_dibuka boolean not null default false,
  snapshot jsonb not null default '{}'::jsonb,
  mulai_pada timestamptz not null default now(),
  selesai_pada timestamptz,
  dibuat_pada timestamptz not null default now(),
  diubah_pada timestamptz not null default now()
);
create unique index ronde_aktif_unik_idx on public.ronde (mahasiswa_id, operasi_id, level_id) where status = 'berjalan';
create index ronde_mahasiswa_id_idx on public.ronde (mahasiswa_id);
create index ronde_operasi_id_idx on public.ronde (operasi_id);
create index ronde_level_id_idx on public.ronde (level_id);
create index ronde_studi_kasus_id_idx on public.ronde (studi_kasus_id);

create or replace function private.owns_ronde(target_ronde_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.ronde r
    where r.id = $1
      and r.mahasiswa_id = (select private.current_mahasiswa_id())
  );
$$;

-- 18. Riwayat Pengerjaan
create table public.riwayat_pengerjaan (
  id uuid primary key default gen_random_uuid(),
  ronde_id uuid not null references public.ronde(id) on delete cascade,
  tahapan smallint not null check (tahapan between 1 and 6),
  jenis text not null check (jenis in ('lihat', 'jawaban', 'hint', 'solusi', 'skor_butir', 'skor_kinerja')),
  butir_id uuid references public.butir_asesmen(id) on delete set null,
  butir_kode text,
  indikator_id text references public.indikator_penilaian(id) on delete restrict,
  percobaan_ke smallint not null default 1,
  jawaban jsonb not null default '{}'::jsonb,
  benar boolean,
  skor numeric(4,3) check (skor is null or (skor >= 0 and skor <= 1)),
  durasi_ms integer not null default 0,
  dibuat_pada timestamptz not null default now(),
  diubah_pada timestamptz not null default now()
);
create index riwayat_pengerjaan_ronde_id_idx on public.riwayat_pengerjaan (ronde_id);
create index riwayat_pengerjaan_butir_id_idx on public.riwayat_pengerjaan (butir_id);
create index riwayat_pengerjaan_indikator_waktu_idx on public.riwayat_pengerjaan (indikator_id, dibuat_pada);

-- 19. Eksekusi Kode
create table public.eksekusi_kode (
  id uuid primary key default gen_random_uuid(),
  ronde_id uuid not null references public.ronde(id) on delete cascade,
  kode_sumber text not null,
  status text not null,
  compile_output text,
  stdout_mahasiswa text not null default '',
  hasil_uji jsonb not null default '[]'::jsonb,
  lulus boolean not null default false,
  waktu_ms integer not null default 0,
  dibuat_pada timestamptz not null default now(),
  diubah_pada timestamptz not null default now()
);
create index eksekusi_kode_ronde_id_idx on public.eksekusi_kode (ronde_id);

-- Trigger diubah_pada untuk seluruh tabel
do $$
declare
  tbl text;
begin
  foreach tbl in array array[
    'roles', 'users', 'mahasiswa', 'kelompok_materi', 'topik', 'operasi',
    'level_kesulitan', 'materi_konsep', 'visualisasi', 'studi_kasus',
    'latihan_identifikasi', 'latihan_pseudocode', 'latihan_kode_java',
    'latihan_kode_java_kunci', 'indikator_penilaian', 'butir_asesmen',
    'butir_asesmen_kunci', 'progres_belajar', 'ronde', 'riwayat_pengerjaan',
    'eksekusi_kode'
  ]
  loop
    execute format(
      'create trigger trg_%I_diubah_pada before update on public.%I for each row execute function private.perbarui_diubah_pada()',
      tbl, tbl
    );
  end loop;
end;
$$;

-- Aktifkan RLS di semua tabel skema public
alter table public.roles enable row level security;
alter table public.users enable row level security;
alter table public.mahasiswa enable row level security;
alter table public.kelompok_materi enable row level security;
alter table public.topik enable row level security;
alter table public.operasi enable row level security;
alter table public.level_kesulitan enable row level security;
alter table public.materi_konsep enable row level security;
alter table public.visualisasi enable row level security;
alter table public.studi_kasus enable row level security;
alter table public.latihan_identifikasi enable row level security;
alter table public.latihan_pseudocode enable row level security;
alter table public.latihan_kode_java enable row level security;
alter table public.latihan_kode_java_kunci enable row level security;
alter table public.indikator_penilaian enable row level security;
alter table public.butir_asesmen enable row level security;
alter table public.butir_asesmen_kunci enable row level security;
alter table public.progres_belajar enable row level security;
alter table public.ronde enable row level security;
alter table public.riwayat_pengerjaan enable row level security;
alter table public.eksekusi_kode enable row level security;

-- Kebijakan RLS untuk katalog terbuka (baca publik, tulis khusus admin)
do $$
declare
  tbl text;
begin
  foreach tbl in array array[
    'roles', 'kelompok_materi', 'level_kesulitan', 'indikator_penilaian',
    'materi_konsep', 'visualisasi', 'latihan_identifikasi',
    'latihan_pseudocode', 'latihan_kode_java'
  ]
  loop
    execute format('create policy %I_select_publik on public.%I for select to anon, authenticated using (true)', tbl, tbl);
    execute format('create policy %I_insert_admin on public.%I for insert to authenticated with check ((select private.is_admin()))', tbl, tbl);
    execute format('create policy %I_update_admin on public.%I for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()))', tbl, tbl);
    execute format('create policy %I_delete_admin on public.%I for delete to authenticated using ((select private.is_admin()))', tbl, tbl);
  end loop;
end;
$$;

create policy topik_select_anon on public.topik for select to anon using (status = 'terbit');
create policy topik_select_auth on public.topik for select to authenticated using (status = 'terbit' or (select private.is_admin()));
create policy topik_insert_admin on public.topik for insert to authenticated with check ((select private.is_admin()));
create policy topik_update_admin on public.topik for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy topik_delete_admin on public.topik for delete to authenticated using ((select private.is_admin()));

create policy operasi_select_anon on public.operasi for select to anon using (status = 'terbit');
create policy operasi_select_auth on public.operasi for select to authenticated using (status = 'terbit' or (select private.is_admin()));
create policy operasi_insert_admin on public.operasi for insert to authenticated with check ((select private.is_admin()));
create policy operasi_update_admin on public.operasi for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy operasi_delete_admin on public.operasi for delete to authenticated using ((select private.is_admin()));

create policy studi_kasus_select_anon on public.studi_kasus for select to anon using (aktif = true);
create policy studi_kasus_select_auth on public.studi_kasus for select to authenticated using (aktif = true or (select private.is_admin()));
create policy studi_kasus_insert_admin on public.studi_kasus for insert to authenticated with check ((select private.is_admin()));
create policy studi_kasus_update_admin on public.studi_kasus for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy studi_kasus_delete_admin on public.studi_kasus for delete to authenticated using ((select private.is_admin()));

create policy butir_asesmen_select_anon on public.butir_asesmen for select to anon using (aktif = true);
create policy butir_asesmen_select_auth on public.butir_asesmen for select to authenticated using (aktif = true or (select private.is_admin()));
create policy butir_asesmen_insert_admin on public.butir_asesmen for insert to authenticated with check ((select private.is_admin()));
create policy butir_asesmen_update_admin on public.butir_asesmen for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy butir_asesmen_delete_admin on public.butir_asesmen for delete to authenticated using ((select private.is_admin()));

create policy latihan_kode_java_kunci_admin on public.latihan_kode_java_kunci
  for all to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

create policy butir_asesmen_kunci_admin on public.butir_asesmen_kunci
  for all to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

create policy users_select on public.users
  for select to authenticated
  using (id = (select auth.uid()) or (select private.is_admin()));
create policy users_insert_admin on public.users
  for insert to authenticated
  with check ((select private.is_admin()));
create policy users_update on public.users
  for update to authenticated
  using (id = (select auth.uid()) or (select private.is_admin()))
  with check ((id = (select auth.uid()) and role_id = 2) or (select private.is_admin()));
create policy users_delete_admin on public.users
  for delete to authenticated
  using ((select private.is_admin()));

create policy mahasiswa_select on public.mahasiswa
  for select to authenticated
  using (user_id = (select auth.uid()) or (select private.is_admin()));
create policy mahasiswa_insert_admin on public.mahasiswa
  for insert to authenticated
  with check ((select private.is_admin()));
create policy mahasiswa_update_admin on public.mahasiswa
  for update to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));
create policy mahasiswa_delete_admin on public.mahasiswa
  for delete to authenticated
  using ((select private.is_admin()));

create policy progres_belajar_select on public.progres_belajar
  for select to authenticated
  using (mahasiswa_id = (select private.current_mahasiswa_id()) or (select private.is_admin()));
create policy progres_belajar_insert on public.progres_belajar
  for insert to authenticated
  with check (mahasiswa_id = (select private.current_mahasiswa_id()) or (select private.is_admin()));
create policy progres_belajar_update on public.progres_belajar
  for update to authenticated
  using (mahasiswa_id = (select private.current_mahasiswa_id()) or (select private.is_admin()))
  with check (mahasiswa_id = (select private.current_mahasiswa_id()) or (select private.is_admin()));
create policy progres_belajar_delete_admin on public.progres_belajar
  for delete to authenticated
  using ((select private.is_admin()));

create policy ronde_select on public.ronde
  for select to authenticated
  using (mahasiswa_id = (select private.current_mahasiswa_id()) or (select private.is_admin()));
create policy ronde_insert on public.ronde
  for insert to authenticated
  with check (mahasiswa_id = (select private.current_mahasiswa_id()) or (select private.is_admin()));
create policy ronde_update on public.ronde
  for update to authenticated
  using (mahasiswa_id = (select private.current_mahasiswa_id()) or (select private.is_admin()))
  with check (mahasiswa_id = (select private.current_mahasiswa_id()) or (select private.is_admin()));
create policy ronde_delete_admin on public.ronde
  for delete to authenticated
  using ((select private.is_admin()));

create policy riwayat_pengerjaan_select on public.riwayat_pengerjaan
  for select to authenticated
  using ((select private.owns_ronde(ronde_id)) or (select private.is_admin()));
create policy riwayat_pengerjaan_insert on public.riwayat_pengerjaan
  for insert to authenticated
  with check ((select private.owns_ronde(ronde_id)) or (select private.is_admin()));
create policy riwayat_pengerjaan_update_admin on public.riwayat_pengerjaan
  for update to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));
create policy riwayat_pengerjaan_delete_admin on public.riwayat_pengerjaan
  for delete to authenticated
  using ((select private.is_admin()));

create policy eksekusi_kode_select on public.eksekusi_kode
  for select to authenticated
  using ((select private.owns_ronde(ronde_id)) or (select private.is_admin()));
create policy eksekusi_kode_insert on public.eksekusi_kode
  for insert to authenticated
  with check ((select private.owns_ronde(ronde_id)) or (select private.is_admin()));
create policy eksekusi_kode_update_admin on public.eksekusi_kode
  for update to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));
create policy eksekusi_kode_delete_admin on public.eksekusi_kode
  for delete to authenticated
  using ((select private.is_admin()));

grant usage on schema public to anon, authenticated;
grant select on
  public.roles,
  public.kelompok_materi,
  public.topik,
  public.operasi,
  public.level_kesulitan,
  public.materi_konsep,
  public.visualisasi,
  public.studi_kasus,
  public.latihan_identifikasi,
  public.latihan_pseudocode,
  public.latihan_kode_java,
  public.indikator_penilaian,
  public.butir_asesmen
to anon, authenticated;

grant select, insert, update, delete on
  public.users,
  public.mahasiswa,
  public.kelompok_materi,
  public.topik,
  public.operasi,
  public.level_kesulitan,
  public.materi_konsep,
  public.visualisasi,
  public.studi_kasus,
  public.latihan_identifikasi,
  public.latihan_pseudocode,
  public.latihan_kode_java,
  public.latihan_kode_java_kunci,
  public.indikator_penilaian,
  public.butir_asesmen,
  public.butir_asesmen_kunci,
  public.progres_belajar,
  public.ronde,
  public.riwayat_pengerjaan,
  public.eksekusi_kode
to authenticated;
