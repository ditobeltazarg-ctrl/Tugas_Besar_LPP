# Barista Quest

Aplikasi web perencanaan produksi kopi dengan gamifikasi (XP, level, misi, papan peringkat).
Proyek besar pengganti UAS **Logika Pemrograman**: Node.js, OOP, Express, Sequelize ORM, EJS, Promise/async-await.

# Anggota Kelompok
Panji Aditama Anugrah 		(2610312038)      Backend dan Database
Asyiffa Zahira Meidy			(2610312043)      Algoritma dan OOP
Dito Beltazar Ginting     (2610312050)      Tampilan dan Dokumen

## Cara menjalankan
Prasyarat: Node.js 18 atau lebih baru.

```bash
npm install
node app.js
```
Buka http://localhost:3000. Database SQLite (`barista.sqlite`) dan data contoh dibuat otomatis saat pertama dijalankan.
Laporan hasil optimasi tersimpan di folder `reports/`.

## Pemenuhan ketentuan proyek
| Ketentuan | Letak di kode |
|---|---|
| OOP, minimal 2 class dengan properti dan method | `classes.js`: `Coffee`, `Arabica`, `Robusta`, `Inspector`, `Planner`, `Recommender`, `Game` |
| Inheritance / polymorphism | `Arabica` dan `Robusta` mewarisi `Coffee` dan meng-override `quality()` / `defectRate()`; `make()` memilih class sesuai tipe biji |
| Algoritma matematis (CPMK-1) | `Planner.optimize` (greedy fractional knapsack + normalisasi min-max), `Planner.movingAverage`, `Planner.growth`, `Planner.regression` (kuadrat terkecil), `Inspector.poisson` |
| Teknologi AI (CPMK-2) | `Recommender.recommend` (content-based filtering / k-NN, halaman Asisten AI), `Planner.regression` (model prediksi pembanding), dan penggunaan alat bantu pemrograman berbasis AI (lihat bagian di bawah) |
| Promise / async-await (min. 2) | `app.js`: query Sequelize tiap request (`Batch.findAll`, `Bean.findAll`), tulis laporan JSON dengan `fs/promises` (`mkdir`, `writeFile`), `fetch` async di halaman |
| EJS, min. 3 halaman | `views/`: home, beans, bean_form, batches, optimizer, results, forecast, recommend |
| Template inheritance | `views/layout.ejs` dengan `express-ejs-layouts` |
| Sequelize, min. 2 tabel relasi | `models.js`: `Bean` 1 - N `Batch` (`hasMany` / `belongsTo`) |
| CRUD lengkap satu model | Model `Bean`: `/beans` (lihat), `/beans/new` (tambah), `/beans/:id/edit` (ubah), `/beans/:id/delete` (hapus) |

## Halaman
| Halaman | Isi |
|---|---|
| Beranda | Maskot, level, XP, tantangan harian, papan peringkat, pin pencapaian |
| Koleksi Biji (CRUD) | Gudang kopi: tiap biji adalah karung dengan label kelangkaan |
| Catat Batch | Dapur kopi: mesin sangrai, hasil cacat diundi QC (Poisson) |
| Optimasi | Ruang muat: slider anggaran, kapasitas, dan batas porsi per biji; truk terisi secara langsung. Hasil menampilkan truk berangkat. |
| Prediksi | Warung peramal: tumpukan karung harian, rata-rata bergerak 3 hari, regresi linear, dan cangkir ramalan |
| Asisten AI | Meja barista: rekomendasi biji berdasarkan selera (aroma, body, untung, modal maksimal) |

## Algoritma singkat
- **Optimasi:** skor biji = (margin x kualitas/100) / modal per kg, dinormalisasi min-max. Biji diisi mulai dari skor tertinggi sampai uang atau kapasitas habis, dibatasi `maxShare x kapasitas` per biji agar muatan beragam.
- **Prediksi:** rata-rata bergerak `MA_t = (y_t + y_(t-1) + y_(t-2)) / 3` sebagai ramalan utama; regresi linear `y = a + b x` (kuadrat terkecil) sebagai pembanding, dengan R^2.
- **Asisten AI:** setiap biji menjadi vektor `[aroma, body, rasio margin]` (min-max 0-1). Selera pengguna (slider 0-10) menjadi vektor yang sama. Kemiripan = `1 - jarak Euclidean / sqrt(3)`.
- **QC:** jumlah cacat per batch ~ Poisson(lambda), lambda = defectRate x kg.

## Diagram
Diagram class (`docs/class-diagram.mmd`):

```mermaid
classDiagram
  direction LR
  class Coffee { +name +type +cost +price +aroma +body +margin() +quality() +defectRate() }
  class Arabica { +quality() }
  class Robusta { +quality() +defectRate() }
  class Inspector { +poisson(lambda)$ +inspect(bean, kg)$ }
  class Planner { +optimize()$ +movingAverage()$ +forecast()$ +regression()$ +forecastLR()$ +growth()$ }
  class Recommender { +recommend(beans, pref)$ }
  class Game { +xp +level +streak +quests +board +xpOf()$ +levelOf()$ }
  Coffee <|-- Arabica
  Coffee <|-- Robusta
  Inspector ..> Coffee
  Planner ..> Coffee
  Game ..> Coffee
  Recommender ..> Coffee
```

ERD (`docs/erd.mmd`):

```mermaid
erDiagram
  BEAN ||--o{ BATCH : memiliki
  BEAN { INTEGER id PK  STRING name  STRING type  FLOAT cost  FLOAT price  INTEGER aroma  INTEGER body }
  BATCH { INTEGER id PK  INTEGER BeanId FK  FLOAT kg  INTEGER defects  STRING note }
```
Gambar siap pakai ada di `docs/class-diagram.png` dan `docs/erd.png`; screenshot halaman di `docs/screenshots/`.

## Struktur folder
```
barista-quest/
  app.js          server Express, rute, seed data
  models.js       model Sequelize (Bean, Batch) dan relasinya
  classes.js      class OOP dan algoritma
  views/          template EJS (layout.ejs + halaman)
  public/         style.css, truck.js (animasi truk)
  docs/           diagram class, ERD, screenshot
  reports/        laporan optimasi JSON (dibuat otomatis)
```

## Penggunaan alat bantu AI
Penggunaan AI dalam Tugas Besar ini untuk membantu mengidentifikasi error dalam pemrograman ini dan memberikan materi ilmu yang dapat membantu kami dalam memcahkan masalah.Tambahan juga,AI dalam Tugas Besar ini diterapkan juga dalam pemrograman ini di halaman Asisten AI
