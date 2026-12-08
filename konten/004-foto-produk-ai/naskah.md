# 004 — Foto Produk AI

- Pilar: AI untuk UMKM
- Seri: FOTO PRODUK AI
- Target: pemilik UMKM yang memotret produk sendiri pakai HP
- Masalah: foto produk dari HP terlihat seadanya dan sewa studio mahal.
- Hasil: satu foto HP jadi beberapa gaya latar tanpa biaya studio.
- Pemicu: komen kata kunci (FOTO)
- Status: slide (feed 5 slide + story 3 frame, export/hd). Tunggu: caption disetujui

## Slide

| No | Tema | Komponen | Teks |
| --- | --- | --- | --- |
| 1 | oranye | kicker + photo (BEFORE) | Kicker: FOTO PAKAI HP, DI MEJA DAPUR. Foto BEFORE + label "Foto contoh". |
| 2 | terang | kicker + photo (AFTER) | Kicker: SATU PROMPT KEMUDIAN. Foto AFTER (kayu dan daun) + label "Foto contoh". |
| 3 | terang | title + grid3 | Judul: "Satu foto. *Tiga gaya*. Nol biaya studio." Grid3: Kayu dan daun / Marmer putih / Suasana kafe. Paragraf: "Foto contoh. Hasil asli dari prompt di slide berikutnya." |
| 4 | terang | kicker + prompt + paragraph | Kicker: PROMPT-NYA. Prompt: "Ganti latar jadi [suasana]. Pertahankan bentuk, warna, dan tulisan produk persis seperti aslinya." Paragraf: "Kalimat terakhir itu kuncinya. Tanpa itu, produkmu bisa berubah." |
| 5 | oranye | title + paragraph | Judul: "Punya jualan? Komen *FOTO*." Paragraf: "Saya kirim 10 prompt latar foto produk lewat DM." |

**Foto (sudah ada di `foto/`):**

- `before.jpg`: foto contoh buatan AI, meniru foto HP di meja dapur (nastar dalam toples, produk fiktif). Karena bukan foto asli, slide 1 dan 2 diberi label "Foto contoh".
- `kayu-daun.jpg`, `marmer-putih.jpg`, `suasana-kafe.jpg`: hasil edit `before.jpg` memakai prompt slide 4 apa adanya (hanya [suasana] diisi). Ini sekaligus tes prompt: bentuk toples, tutup merah, dan isi tetap sama di ketiga hasil.
- `kayu-daun.jpg` dipakai sebagai foto AFTER di slide 2.

Kicker slide 2 diganti dari "30 DETIK DI AI" menjadi "SATU PROMPT KEMUDIAN" karena waktunya tidak diukur.
Kalau nanti ada foto produk asli (dengan izin pemiliknya), ganti file di `foto/`, hapus label "Foto contoh", lalu export ulang.

## Prompt yang dipakai

Ganti latar jadi [suasana]. Pertahankan bentuk, warna, dan tulisan produk persis seperti aslinya.

(Sudah dites pada foto contoh untuk 3 latar. Hasil bisa berbeda tiap kali dicoba.)

## Caption

> Draf, belum disetujui.

Foto produk dari HP, di meja dapur. Latarnya diganti pakai AI. (Foto di postingan ini adalah foto contoh.)

Prompt yang dipakai:
"Ganti latar jadi [suasana]. Pertahankan bentuk, warna, dan tulisan produk persis seperti aslinya."

Kalimat terakhir itu kuncinya. Tanpa itu, bentuk atau tulisan produkmu bisa ikut berubah.

Punya jualan? Komen FOTO, saya kirim 10 prompt latar foto produk lewat DM.

#trikai #promptai #belajarai #fotoproduk #umkm

## Bonus

10 prompt latar foto produk, sudah ada di `bonus.md`.
