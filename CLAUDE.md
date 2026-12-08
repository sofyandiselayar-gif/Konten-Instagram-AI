# Proyek Konten Instagram Trik AI (@kerjapakai_ai_01)

File ini adalah kerangka kerja proyek. Claude Code membaca file ini setiap kali dijalankan di folder proyek, jadi semua aturan di sini berlaku untuk setiap konten yang dibuat.

> Nama akun **@kerjapakai_ai_01** (ditetapkan 8 Des 2026). Kalau berganti, ubah di bagian "Identitas", di `template/config.json`, dan di semua file HTML konten, lalu export ulang.

---

## 1. Identitas

| Item | Isi |
| --- | --- |
| Nama akun | @kerjapakai_ai_01 |
| Nama tampilan | Trik AI untuk Kerja |
| Logo (foto profil) | F. Piksel LED: huruf AI dari kotak clay + kursor cream di latar ink (`profil/export/hd/logo-06.png`). Sampul sorotan memakai gaya piksel yang sama. |
| Bahasa konten | Bahasa Indonesia santai, tetap sopan (pakai "kamu") |
| Format | Foto saja: carousel 1080 × 1350 px. Tidak ada video. |
| Alat AI yang dipakai di konten | Claude (claude.ai) |

**Bio:**

```
> Belajar AI buat kerja nyata
> Prompt siap salin, semua dari HP
> Satu trik baru setiap hari
> Mulai belajar AI di sini_
```

Gaya terminal, serasi dengan logo F (dipilih 8 Des 2026, 121 karakter). Pilihan lain dan catatannya ada di `profil/profil.md`.

**Penting:** akun ini memakai warna yang terinspirasi Claude, tapi bukan akun resmi Claude. Jangan pakai logo Claude (ikon bintang oranye) atau tulisan "Claude" sebagai logo atau identitas akun.

---

## 2. Tujuan dan audiens

**Tujuan akun:** membangun brand edukasi "AI untuk kerja sehari-hari", lalu menghasilkan uang dari produk digital, jasa, dan endorse.

**Audiens utama:**

- Pekerja kantoran dan admin
- Pemilik dan pegawai UMKM
- Freelancer dan pekerja jarak jauh

**Pembeda dari akun AI lain:**

1. AI untuk kerja nyata, bukan teori atau berita AI.
2. Semua bisa dilakukan dari HP.
3. Prompt selalu bisa langsung disalin dan dipakai.
4. Tidak ada janji "cuan jutaan pakai AI".

---

## 3. Pilar konten

| Pilar | Isi | Porsi |
| --- | --- | --- |
| Trik cepat | Satu trik, satu hasil | 40% |
| Prompt siap salin | Kumpulan prompt untuk satu pekerjaan | 25% |
| Before-after | Kerjaan lama vs. pakai AI | 20% |
| AI untuk UMKM | Caption jualan, foto produk, balas pelanggan | 15% |

---

## 4. Rumus konten viral (wajib diikuti)

Setiap carousel mengikuti alur **Hook → Salah → Masalah → Solusi → Hasil → Pemicu**.

| Slide | Fungsi | Pola yang dipakai |
| --- | --- | --- |
| 1. Hook | Menghentikan jempol | Larangan ("Berhenti pakai AI kayak gini"), hasil cepat ("Beres 10 detik"), manfaat pribadi ("bikin admin pulang tepat waktu"), atau pertanyaan relate ("catatanmu kayak gini?") |
| 2. Salah | Penonton merasa "itu aku banget" | Tunjukkan cara yang biasa orang lakukan, dengan label "YANG BIASA ORANG LAKUKAN" |
| 3. Masalah | Menjelaskan kenapa gagal | Satu kalimat tegas, kata kuncinya distabilo |
| 4. Solusi | Bagian yang di-save | Prompt dalam kotak gelap + "Screenshot slide ini" |
| 5. Hasil | Bukti | Perbandingan SEBELUM vs SESUDAH, atau tabel hasil + label "10 DETIK KEMUDIAN" |
| 6. Pemicu | Mendorong algoritma | Satu ajakan: komen kata kunci, tag teman, kirim ke teman, atau save |

**Aturan hook:**

- Maksimal 8 kata.
- Satu atau dua kata kunci distabilo (ditulis `*kata*` di naskah).
- Boleh ditambah badge kecil di atasnya, misalnya "ADMIN WAJIB TAHU" atau "SAVE DULU, BACA NANTI".
- **Dilarang memakai statistik karangan**, misalnya "90% orang salah". Pakai kalimat yang jujur, misalnya "KESALAHAN PALING UMUM".

**Jenis pemicu di slide terakhir (pakai satu):**

| Pemicu | Contoh | Catatan |
| --- | --- | --- |
| Komen kata kunci | "Komen NATURAL, saya kirim 5 prompt gaya tulisan lainnya." | Isi yang dijanjikan harus sudah siap sebelum posting |
| Tag teman | "Tag teman yang selalu lupa tugas habis rapat." | Cocok untuk konten yang relate |
| Kirim ke teman | "Kirim ke teman kantor yang masih rapikan manual." | Mendorong share |
| Pilih nomor | "Kamu paling butuh nomor berapa?" | Cocok untuk konten daftar |
| Save | "Simpan sekarang. Kamu bakal butuh ini besok." | Cocok untuk konten prompt |

---

## 5. Aturan konten (wajib)

- Satu konten = satu masalah = satu solusi.
- Setiap prompt di konten harus sudah dicoba di Claude dan hasilnya benar.
- **Tanpa emoji** di slide maupun caption.
- Jangan pernah menampilkan data asli: data kantor, nama tamu atau pelanggan, nomor telepon, rekening. Selalu pakai data contoh.
- Tidak memakai logo, karakter, atau desain milik brand lain.
- Tidak ada klaim berlebihan ("pasti", "dijamin", "100%") dan tidak ada angka karangan.
- Kalimat pendek. Satu slide memuat satu ide.
- Kalau memakai pemicu "komen kata kunci", isi yang dijanjikan harus dibuat dulu dan disimpan di `konten/NNN-.../bonus.md`.

---

## 6. Design system

### Warna

Hanya memakai palet ini.

| Token | Hex | Dipakai untuk |
| --- | --- | --- |
| `clay` | `#D97757` | Latar slide sampul dan penutup, angka besar, stabilo judul di slide terang, label kecil (kicker), label "SESUDAH", bar progres aktif |
| `cream` | `#F4F3EE` | Latar slide isi |
| `gray` | `#B1ADA1` | Garis, bar progres belum aktif, kotak foto (garis putus-putus), header tabel "sebelum" |
| `white` | `#FFFFFF` | Kartu, tabel, teks di atas latar hitam |
| `ink` | `#141413` | Teks utama, kotak prompt, gelembung chat pengguna, header tabel, tombol |
| `ink-soft` | `#5E5D59` | Teks sekunder di slide terang (karena `gray` terlalu pucat untuk teks) |

**Dua tema slide:**

| Tema | Dipakai di | Latar | Teks | Stabilo | Tombol "Geser" |
| --- | --- | --- | --- | --- | --- |
| Oranye | Slide 1 (sampul) dan slide terakhir | `clay` | `ink` | Latar `ink`, teks `white` | Latar `ink`, teks `white` |
| Terang | Semua slide di tengah | `cream` | `ink` | Latar `clay`, teks `white` | Latar `ink`, teks `white` |

Di tema oranye, semua elemen yang biasanya `clay` (badge, bar progres aktif, stabilo) berubah jadi `ink`.

### Font

| Peran | Font | Sumber |
| --- | --- | --- |
| Judul | **Abril Fatface** (400) | Google Fonts |
| Isi, label, tombol | **Source Serif 4** (400, 600, 700) | Google Fonts. Pengganti Abril Text yang tidak tersedia gratis. |

Link Google Fonts:

```html
<link href="https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600;8..60,700&display=swap" rel="stylesheet">
```

### Ukuran

| Elemen | Ukuran |
| --- | --- |
| Judul sampul | 116–132 px, line-height 1.12 |
| Judul slide isi | 88–104 px |
| Subjudul | 68–76 px |
| Paragraf | 42–46 px, line-height 1.45 |
| Teks prompt | 42 px, tebal 600 |
| Teks chat dan tabel | 32–38 px |
| Label kecil (kicker, badge) | 26–30 px, huruf kapital, letter-spacing 3 px, tebal 700 |
| Angka besar | 180 px, Abril Fatface, warna `clay` |
| Padding slide | 64 px atas, 72 px bawah, 80 px kiri-kanan |
| Jarak antar blok | 44 px |
| Sudut kotak | 28–36 px |

---

## 7. Tata letak slide

```
┌───────────────────────────────┐
| ==== ==== ==== ==== ==== ==== |  bar progres (1 segmen per slide)
| TRIK AI #01      @kerjapakai_ai_01|  nama seri (kiri), akun (kanan)
|                               |
|                               |
|       ISI SLIDE               |  rata tengah vertikal
|       (komponen)              |
|                               |
|                               |
| 2/6                [ Geser > ]|  nomor slide, tombol pil
└───────────────────────────────┘
```

- **Bar progres:** satu segmen per slide, tinggi 8 px. Segmen sampai slide saat ini berwarna aktif.
- **Nama seri:** misalnya `TRIK AI #01`, `PROMPT ADMIN`, `FOTO PRODUK AI`.
- **Slide terakhir:** tombol berubah jadi "Follow untuk trik besok".

### Komponen

| Komponen | Isi dan gaya |
| --- | --- |
| `badge` | Pil bergaris 3 px, teks kapital. Dipakai di atas judul sampul. |
| `kicker` | Label kapital kecil di atas konten. Warna `clay` (positif) atau `ink` (untuk "salah"). |
| `title` | Judul Abril Fatface, kata kunci distabilo. |
| `paragraph` | Source Serif 4, warna `ink-soft` atau `ink`. |
| `prompt` | Kotak `ink`, label "SALIN PROMPT INI" warna `clay`, teks prompt putih. |
| `chat` | Gelembung pengguna (`ink`, kanan) + gelembung AI (`white`, kiri, bergaris `gray`). |
| `compare` | Dua kartu putih: "X SEBELUM" (label `ink`, garis `gray`) dan "✓ SESUDAH" (label dan garis `clay`). |
| `table` | Header `ink` dengan teks putih. Untuk data "sebelum", header `gray` dengan teks `ink`. |
| `notes` | Kartu catatan sedikit miring (-1.5°), berisi teks acak seperti catatan HP. |
| `number` | Angka besar `clay` (01, 02, ...) + subjudul + prompt. |
| `photo` | Kotak foto dengan label pil BEFORE/AFTER di pojok kiri atas. |
| `grid3` | Tiga kotak foto berjajar untuk variasi. |

Contoh HTML setiap komponen ada di `template/komponen.html`. Gaya bersama ada di `template/slide.css`.

---

## 8. Struktur folder

```
kerjapakai-ai/
├── CLAUDE.md                 # file ini
├── kalender.md               # jadwal posting dan status konten
├── performa.md               # catatan save, share, komentar, follow
├── profil/                   # kit profil: logo, sampul sorotan, story "Mulai di sini", profil.md
├── template/
│   ├── config.json           # nama akun, warna, font
│   ├── slide.css             # gaya bersama semua slide
│   └── komponen.html         # contoh HTML tiap komponen
├── konten/
│   └── 001-tulisan-natural/
│       ├── naskah.md         # isi tiap slide + caption
│       ├── bonus.md          # isi yang dikirim lewat DM (kalau ada pemicu komen)
│       ├── slides/
│       │   ├── 01.html
│       │   └── 02.html ...
│       └── export/
│           ├── 01.png
│           └── 02.png ...
└── scripts/
    └── export.js             # ubah HTML jadi PNG 1080x1350
```

**Penamaan folder konten:** `NNN-judul-singkat`, nomor urut 3 digit, huruf kecil, pakai tanda hubung.

---

## 9. Alur kerja per konten

1. **Ide:** ambil dari Backlog (bagian 13) atau dari permintaan.
2. **Naskah:** buat `naskah.md` dengan template di bagian 10, ikuti rumus di bagian 4. Tunggu persetujuan sebelum lanjut.
3. **Bonus:** kalau slide terakhir memakai pemicu "komen kata kunci", buat `bonus.md`.
4. **Slide:** buat satu file HTML per slide di `slides/`, memakai `template/slide.css` dan komponen di bagian 7.
5. **Export:** jalankan `node scripts/export.js konten/NNN-...` untuk menghasilkan PNG di `export/`.
6. **Cek:** buka setiap PNG hasil export dan jalankan checklist di bagian 11.
7. **Kalender:** tambahkan ke `kalender.md` dengan status `siap posting`.
8. **Setelah posting:** setelah 7 hari, catat save, share, komentar, dan follower baru di `performa.md`.

### Spesifikasi `scripts/export.js`

- Memakai Playwright (Chromium).
- Input: path folder konten.
- Membuka setiap `slides/*.html` berurutan dengan viewport 1080 × 1350 dan `deviceScaleFactor: 1`.
- Menunggu font selesai dimuat (`document.fonts.ready`) sebelum screenshot.
- Menyimpan ke `export/01.png`, `export/02.png`, dan seterusnya.
- Menampilkan daftar file yang dihasilkan.

---

## 10. Template naskah.md

```markdown
# NNN — [Judul konten]

- Pilar: [Trik cepat / Prompt siap salin / Before-after / AI untuk UMKM]
- Seri: [TRIK AI #NN / PROMPT ADMIN / FOTO PRODUK AI]
- Target: [siapa yang paling butuh]
- Masalah: [satu kalimat]
- Hasil: [satu kalimat]
- Pemicu: [komen kata kunci / tag teman / kirim ke teman / pilih nomor / save]

## Slide

| No | Tema | Komponen | Teks |
| --- | --- | --- | --- |
| 1 | oranye | badge + title + paragraph | ... |
| 2 | terang | ... | ... |
| … | … | … | … |
| akhir | oranye | title + paragraph | ... |

## Prompt yang dipakai

[prompt lengkap, sudah dites di Claude]

## Caption

[kalimat pembuka yang menyebut masalah]

[prompt siap salin, kalau ada]

[ajakan yang sama dengan slide terakhir]

[5 hashtag]
```

**Hashtag dasar:** `#trikai #promptai #belajarai #claudeai #kerjacerdas`. Ganti 1–2 tag sesuai topik.

---

## 11. Checklist sebelum posting

- [ ] Hook di slide 1 maksimal 8 kata dan ada kata yang distabilo
- [ ] Alur Hook → Salah → Masalah → Solusi → Hasil → Pemicu terpenuhi
- [ ] Slide pertama dan terakhir bertema oranye, sisanya terang
- [ ] Hanya memakai warna di bagian 6
- [ ] Semua teks terbaca di layar HP, tidak ada yang terpotong atau keluar kotak
- [ ] Prompt sudah dites di Claude dan hasilnya sesuai
- [ ] Tidak ada data asli, nama asli, atau nomor telepon
- [ ] Tidak ada emoji dan tidak ada angka karangan
- [ ] Bar progres dan nomor slide benar
- [ ] Kalau ada pemicu komen, `bonus.md` sudah siap
- [ ] Caption memuat prompt (kalau ada), ajakan, dan 5 hashtag
- [ ] Semua PNG berukuran 1080 × 1350

---

## 12. Lima konten pertama (naskah final)

Kelima konten ini sudah didesain di claude.ai. Pakai naskah di bawah untuk membuatnya ulang sebagai HTML dan PNG. Kata di antara `*...*` distabilo. Naskah lengkap per konten juga disalin ke `konten/NNN-.../naskah.md`.

### 001 — Tulisan Natural (seri: TRIK AI #01, 6 slide)

| No | Tema | Isi |
| --- | --- | --- |
| 1 | oranye | Badge: KESALAHAN PALING UMUM. Judul: "Berhenti pakai AI *kayak gini*." Paragraf: "Tulisanmu jadi kaku kayak robot. Satu kalimat ini mengubah semuanya." |
| 2 | terang | Kicker (ink): YANG BIASA ORANG LAKUKAN. Chat, pengguna: "Buatkan caption promosi kopi." AI: "Nikmati kopi terbaik kami yang dijamin memberikan pengalaman tak terlupakan! Solusi sempurna untuk hari Anda." Paragraf: "Kaku. Lebay. Ketahuan banget buatan AI." |
| 3 | terang | Judul: "AI-nya nggak salah. *Perintahmu* yang kurang." Paragraf: "AI nggak tahu gaya bicaramu. Jadi dia pakai gaya iklan paling pasaran." |
| 4 | terang | Kicker: TAMBAHKAN INI. Prompt: "Tulis seperti ngobrol dengan teman. Kalimat pendek. Jangan pakai kata 'dijamin', 'terbaik', atau 'solusi'. Masukkan satu detail nyata." Paragraf: "Screenshot slide ini." |
| 5 | terang | Kicker: HASILNYA. Compare. Sebelum: "Nikmati kopi terbaik kami yang dijamin memberikan pengalaman tak terlupakan!" Sesudah: "Pagi ini kami seduh pakai gula aren. Manisnya pas, nggak bikin eneg. Mampir sebelum jam 9, masih hangat." |
| 6 | oranye | Judul: "Simpan sekarang. Kamu bakal *butuh ini* besok." Paragraf: "Komen NATURAL, saya kirim 5 prompt gaya tulisan lainnya." |

Bonus: 5 prompt gaya tulisan (santai, profesional, lucu, persuasif, singkat untuk WhatsApp).

### 002 — Rapikan Excel (seri: TRIK AI #02, 6 slide)

| No | Tema | Isi |
| --- | --- | --- |
| 1 | oranye | Badge: ADMIN WAJIB TAHU. Judul: "Data Excel berantakan? *Beres 10 detik*." Paragraf: "Tanpa rumus. Tanpa ketik ulang satu per satu." |
| 2 | terang | Kicker (ink): PASTI PERNAH DAPAT DATA KAYAK GINI. Tabel "sebelum" (Nama, Tanggal, Total): budi santoso, 3-12-26, 150.000 / SITI aminah, 2026/12/04, 75000 / andi, 5 Des 2026, 1.200.000. Paragraf: "Biasanya habis satu jam cuma buat merapikan." |
| 3 | terang | Angka: 1. Judul: "Copy semua datanya. Tempel ke AI." Paragraf: "Nggak perlu dirapikan dulu. Biar AI yang kerja." |
| 4 | terang | Angka: 2. Prompt: "Rapikan jadi tabel. Nama huruf kapital di awal, tanggal format DD/MM/YYYY, angka tanpa titik. Tambahkan baris jumlah di akhir." |
| 5 | terang | Kicker (clay): 10 DETIK KEMUDIAN. Tabel: Budi Santoso, 03/12/2026, 150000 / Siti Aminah, 04/12/2026, 75000 / Andi, 05/12/2026, 1200000 / Jumlah, -, 1425000. Paragraf: "Copy balik ke Excel. Selesai." |
| 6 | oranye | Judul: "Kirim ke teman kantor yang *masih rapikan manual*." Paragraf: "Ingat: jangan tempel data rahasia ke AI. Pakai data contoh." |

### 003 — 5 Prompt Admin (seri: PROMPT ADMIN, 7 slide)

| No | Tema | Isi |
| --- | --- | --- |
| 1 | oranye | Badge: SAVE DULU, BACA NANTI. Judul: "5 prompt yang bikin admin *pulang tepat waktu*." Paragraf: "Nomor 4 paling sering dipakai." |
| 2 | terang | 01 — Balas komplain tanpa emosi. Prompt: "Balas pesan pelanggan ini dengan sopan dan tenang. Akui masalahnya, beri solusi, maksimal 4 kalimat: [tempel pesan]" |
| 3 | terang | 02 — Rangkum chat 200 pesan. Prompt: "Rangkum percakapan ini jadi 5 poin penting dan daftar yang harus saya kerjakan: [tempel chat]" |
| 4 | terang | 03 — Surat resmi 1 menit. Prompt: "Buatkan surat resmi untuk [tujuan] kepada [penerima]. Bahasa formal, singkat, satu halaman." |
| 5 | terang | 04 — Rumus Excel tanpa hafal. Prompt: "Buatkan rumus Excel untuk [hasil yang diinginkan]. Data ada di kolom [A–D]. Jelaskan cara pakainya." |
| 6 | terang | 05 — Laporan harian instan. Prompt: "Ubah catatan ini jadi laporan harian rapi dengan judul, poin kegiatan, dan kendala: [tempel catatan]" |
| 7 | oranye | Judul: "Kamu paling butuh *nomor berapa?*" Paragraf: "Tulis angkanya di komentar. Yang paling banyak, saya bikin versi lengkapnya." |

Catatan: paragraf slide 1 sudah diganti menjadi "Tinggal salin. Ganti bagian dalam kurung." (8 Des 2026).

### 004 — Foto Produk AI (seri: FOTO PRODUK AI, 5 slide)

| No | Tema | Isi |
| --- | --- | --- |
| 1 | oranye | Kicker: FOTO PAKAI HP, DI MEJA DAPUR. Foto BEFORE (foto asli dari HP, tanpa edit). |
| 2 | terang | Kicker: 30 DETIK DI AI. Foto AFTER (hasil edit AI). |
| 3 | terang | Judul: "Satu foto. *Tiga gaya*. Nol biaya studio." Grid3: Kayu dan daun / Marmer putih / Suasana kafe. |
| 4 | terang | Kicker: PROMPT-NYA. Prompt: "Ganti latar jadi [suasana]. Pertahankan bentuk, warna, dan tulisan produk persis seperti aslinya." Paragraf: "Kalimat terakhir itu kuncinya. Tanpa itu, produkmu bisa berubah." |
| 5 | oranye | Judul: "Punya jualan? Komen *FOTO*." Paragraf: "Saya kirim 10 prompt latar foto produk lewat DM." |

Catatan: foto BEFORE, AFTER, dan tiga variasi harus diisi foto asli (produk teman atau UMKM, dengan izin). Simpan di `konten/004-.../foto/` lalu pasang di slide. Bonus: 10 prompt latar foto produk.

### 005 — Catatan Rapat (seri: TRIK AI #05, 5 slide)

| No | Tema | Isi |
| --- | --- | --- |
| 1 | oranye | Judul: "Habis rapat, catatanmu *kayak gini?*" Notes: "rapat 8/12 / - laporan bln ini -> dina, jumat? / - cek stok gudang (andi) / - vendor blm bls, follow up / - promo akhir thn?? tanya bos" |
| 2 | terang | Kicker: COPY, TEMPEL, KETIK INI. Prompt: "Ubah catatan rapat ini jadi tabel: tugas, penanggung jawab, tenggat. Urutkan dari yang paling mendesak." |
| 3 | terang | Kicker (clay): 10 DETIK KEMUDIAN. Tabel (Tugas, PJ, Tenggat): Follow up vendor, Belum ada, Segera / Laporan bulan ini, Dina, Jumat / Cek stok gudang, Andi, Belum ada / Konfirmasi promo akhir tahun, Atasan, Belum ada |
| 4 | terang | Judul: "Kirim ke grup. *Semua langsung paham*." Paragraf: "Nggak ada lagi "lho, itu tugas siapa?"" |
| 5 | oranye | Judul: "Tag teman yang *selalu lupa* tugas habis rapat." |

---

## 13. Backlog ide

| No | Ide | Pilar | Status |
| --- | --- | --- | --- |
| 001 | Prompt supaya AI menulis seperti manusia | Trik cepat | Feed, story, bonus selesai |
| 002 | Rapikan data Excel berantakan pakai AI | Trik cepat | Feed dan story selesai |
| 003 | 5 prompt wajib untuk admin | Prompt siap salin | Feed dan story selesai |
| 004 | Foto produk dari HP jadi seperti foto studio | AI untuk UMKM | Feed, story, bonus selesai (foto contoh AI) |
| 005 | Catatan rapat jadi daftar tugas | Trik cepat | Feed dan story selesai |
| 006 | Bikin laporan bulanan dalam 3 menit | Before-after | Feed dan story selesai |
| 007 | Caption jualan yang bikin orang mau beli | AI untuk UMKM | Feed dan story selesai |
| 008 | Balas komplain pelanggan tetap sopan | Prompt siap salin | Ide |
| 009 | Kesalahan orang saat pakai AI, dan cara benarnya | Trik cepat | Ide |
| 010 | Bikin CV yang lolos seleksi pakai AI | Before-after | Ide |
| 011 | Bikin rumus Excel tanpa hafal rumus | Trik cepat | Ide |
| 012 | Ubah chat panjang jadi ringkasan | Trik cepat | Ide |
| 013 | 5 prompt wajib untuk pemilik UMKM | Prompt siap salin | Ide |
| 014 | Bikin surat resmi dalam 1 menit | Before-after | Ide |
| 015 | Bikin jadwal kerja mingguan pakai AI | Trik cepat | Ide |

---

## 14. Jadwal posting

- **Target:** 4–5 carousel per minggu.
- **Produksi:** buat satu minggu konten sekaligus di hari libur.
- **Urutan minggu pertama:** 001 → 003 → 002 → 005 → 004.
- **Urutan mingguan berikutnya:** trik cepat → prompt siap salin → trik cepat → before-after → AI untuk UMKM.
- Setiap minggu, lihat `performa.md`. Topik dengan save dan share terbanyak dibuat lanjutannya.

---

## 15. Tahapan menghasilkan uang

| Tahap | Syarat | Langkah |
| --- | --- | --- |
| 1 | Mulai | Pasang file gratis "10 Prompt Wajib untuk Kerja" di link bio |
| 2 | ±1.000 pengikut | Jual paket prompt dan template (Rp29–99 ribu) lewat Lynk.id |
| 3 | ±5.000 pengikut | Endorse tools AI, affiliate, kelas online |
| Kapan saja | — | Tawarkan jasa yang dicontohkan di konten: foto produk AI, setup admin AI |

---

## 16. Cara meminta ke Claude Code

Contoh perintah:

- `Siapkan struktur folder dan template sesuai CLAUDE.md, termasuk slide.css, config.json, komponen.html, dan scripts/export.js.`
- `Buat konten 001 sampai 005 dari naskah di bagian 12 sebagai slide HTML, lalu export ke PNG.`
- `Buat bonus.md untuk konten 001 dan 004.`
- `Buat naskah konten 006 dari backlog. Tunggu persetujuan saya sebelum membuat slide.`
- `Naskah 006 oke. Buat slide HTML-nya, lalu export ke PNG.`
- `Buat naskah satu minggu: konten 007 sampai 011.`
- `Ganti nama akun di semua konten menjadi @namabaru.`
- `Cek semua PNG di konten/006 dengan checklist bagian 11.`

**Aturan untuk Claude Code:**

- Selalu buat naskah dulu. Slide dibuat setelah naskah disetujui.
- Pakai komponen, warna, dan font yang sama untuk semua konten. Jangan menambah warna baru.
- Setelah export, lihat setiap PNG dan perbaiki teks yang terpotong sebelum melapor selesai.
- Jangan mengubah konten yang statusnya sudah `diposting` tanpa diminta.
