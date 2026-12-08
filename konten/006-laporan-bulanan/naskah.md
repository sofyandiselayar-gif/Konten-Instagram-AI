# 006 — Laporan Bulanan

- Pilar: Before-after
- Seri: TRIK AI #06
- Target: pekerja kantoran dan admin yang wajib setor laporan bulanan
- Masalah: catatan sebulan sudah ada, tapi bingung menyusunnya jadi laporan.
- Hasil: catatan harian tersusun jadi laporan bulanan rapi (ringkasan, capaian, kendala, rencana).
- Pemicu: save
- Jadwal: Minggu 13 Des 2026 (akhir bulan sudah dekat)
- Status: slide (feed 6 slide + story 3 frame, export/hd). Naskah dan caption disetujui 8 Des 2026. Tunggu: prompt dites di Claude

Catatan: backlog menulis "dalam 3 menit". Angka itu tidak dipakai di slide sampai prompt dites dan waktunya terbukti.

## Slide

| No | Tema | Komponen | Teks |
| --- | --- | --- | --- |
| 1 | oranye | badge + title + paragraph | Badge: AKHIR BULAN WAJIB TAHU. Judul: "Laporan bulanan *tanpa begadang*." Paragraf: "Cukup catatan harianmu. AI yang menyusun." |
| 2 | terang | kicker (ink) + notes + paragraph | Kicker: YANG BIASA ORANG LAKUKAN. Notes: "1/12 meeting klien A / 3/12 kirim penawaran / 9/12 stok kertas habis, pesan ulang / 15/12 klien A setuju / 20/12 printer rusak lagi". Paragraf: "Catatan sebulan ada. Tapi bingung mulai nulis dari mana." |
| 3 | terang | title + paragraph | Judul: "Masalahnya bukan isi, tapi *susunannya*." Paragraf: "Laporan butuh urutan: ringkasan, capaian, kendala, rencana." |
| 4 | terang | kicker + prompt + paragraph | Kicker: TAMBAHKAN INI. Prompt: "Ini catatan kegiatan saya bulan [bulan]: [tempel catatan]. Susun jadi laporan bulanan: ringkasan, capaian, kendala, dan rencana bulan depan. Bahasa formal, maksimal satu halaman." Paragraf: "Screenshot slide ini." |
| 5 | terang | kicker + compare | Kicker: HASILNYA. Sebelum: "15/12 klien A setuju / 20/12 printer rusak lagi". Sesudah: "Capaian: Klien A menyetujui kerja sama pada 15 Desember. Kendala: printer kantor rusak berulang dan perlu diganti." |
| 6 | oranye | title + paragraph | Judul: "Simpan sekarang. Akhir bulan kamu *butuh ini*." Paragraf: "Tinggal salin, tempel catatan, beres." |

## Prompt yang dipakai

Ini catatan kegiatan saya bulan [bulan]: [tempel catatan]. Susun jadi laporan bulanan: ringkasan, capaian, kendala, dan rencana bulan depan. Bahasa formal, maksimal satu halaman.

(Tes di Claude sebelum posting.)

## Caption

Catatan kegiatan sebulan sudah ada, tapi tiap akhir bulan tetap bingung menyusun laporannya?

Tempel semua catatanmu ke AI, lalu tambahkan:
"Susun jadi laporan bulanan: ringkasan, capaian, kendala, dan rencana bulan depan. Bahasa formal, maksimal satu halaman."

Jangan tempel data rahasia kantor. Ganti nama klien dengan kode, misalnya "klien A".

Simpan sekarang. Akhir bulan kamu butuh ini.

#trikai #promptai #belajarai #claudeai #laporankerja

## Story (3 frame)

| Frame | Tema | Isi | Stiker |
| --- | --- | --- | --- |
| 1 | oranye | Badge: POSTINGAN BARU. Judul: "Laporan bulanan *tanpa begadang*." | Bagikan postingan feed |
| 2 | terang | Kicker: JUJUR AJA. Judul: "Laporan bulananmu *sudah beres?*" | Polling: "Sudah dong" / "Belum mulai" |
| 3 | oranye | Badge: SIMPAN DULU. Judul: "Promptnya ada di *postingan terbaru*." | Bagikan postingan feed |
