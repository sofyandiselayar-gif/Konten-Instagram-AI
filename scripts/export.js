#!/usr/bin/env node
// Ubah slides/*.html di satu folder konten jadi PNG 1080x1350 (CLAUDE.md bagian 9).
// Pemakaian: node scripts/export.js konten/001-tulisan-natural

const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const LEBAR = 1080;
const TINGGI = 1350;

async function main() {
  const folder = process.argv[2];
  if (!folder) {
    console.error('Pemakaian: node scripts/export.js konten/NNN-judul-singkat');
    process.exit(1);
  }

  const folderKonten = path.resolve(folder);
  const folderSlides = path.join(folderKonten, 'slides');
  const folderExport = path.join(folderKonten, 'export');

  if (!fs.existsSync(folderSlides)) {
    console.error(`Folder tidak ditemukan: ${folderSlides}`);
    process.exit(1);
  }

  const slides = fs
    .readdirSync(folderSlides)
    .filter((f) => f.endsWith('.html'))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

  if (slides.length === 0) {
    console.error(`Tidak ada file .html di ${folderSlides}`);
    process.exit(1);
  }

  fs.mkdirSync(folderExport, { recursive: true });

  const browser = await chromium.launch();
  const page = await browser.newPage({
    viewport: { width: LEBAR, height: TINGGI },
    deviceScaleFactor: 1,
  });

  const hasil = [];
  for (const file of slides) {
    const url = 'file://' + path.join(folderSlides, file);
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.evaluate(async () => {
      await Promise.all([
        document.fonts.load('400 96px "Abril Fatface"'),
        document.fonts.load('400 44px "Source Serif 4"'),
        document.fonts.load('600 42px "Source Serif 4"'),
        document.fonts.load('700 28px "Source Serif 4"'),
      ]);
      await document.fonts.ready;
    });

    // Peringatan kalau font Google belum termuat (misalnya offline).
    const fontOk = await page.evaluate(
      () =>
        document.fonts.check('400 96px "Abril Fatface"') &&
        document.fonts.check('600 42px "Source Serif 4"')
    );

    // Peringatan kalau ada isi yang keluar dari kotak slide.
    const keluar = await page.evaluate(() => {
      const slide = document.querySelector('.slide') || document.body;
      const batas = slide.getBoundingClientRect();
      const masalah = [];
      for (const el of slide.querySelectorAll('*')) {
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) continue;
        if (r.right > batas.right + 1 || r.bottom > batas.bottom + 1 || r.left < batas.left - 1) {
          masalah.push(el.className || el.tagName.toLowerCase());
        }
        if (el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).overflow !== 'visible') {
          masalah.push((el.className || el.tagName.toLowerCase()) + ' (terpotong)');
        }
      }
      return [...new Set(masalah)];
    });

    const nama = path.basename(file, '.html') + '.png';
    const tujuan = path.join(folderExport, nama);
    await page.screenshot({ path: tujuan, clip: { x: 0, y: 0, width: LEBAR, height: TINGGI } });
    hasil.push(path.relative(process.cwd(), tujuan));

    if (!fontOk) console.warn(`  ! ${file}: font belum termuat, cek koneksi ke Google Fonts`);
    if (keluar.length) console.warn(`  ! ${file}: elemen keluar kotak -> ${keluar.join(', ')}`);
  }

  await browser.close();

  console.log(`Selesai. ${hasil.length} PNG (${LEBAR}x${TINGGI}):`);
  for (const f of hasil) console.log('  ' + f);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
