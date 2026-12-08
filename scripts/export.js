#!/usr/bin/env node
// Ubah HTML di satu folder konten jadi PNG (CLAUDE.md bagian 9).
//
//   node scripts/export.js konten/001-tulisan-natural          -> PNG 1x
//   node scripts/export.js konten/001-tulisan-natural --hd     -> PNG 1x + versi HD
//
// slides/NN.html -> export/NN.png        (feed 1080x1350)
// story/NN.html  -> export/story-NN.png  (story 1080x1920)
// bonus/NN.html  -> export/bonus-NN.png  (kartu bonus DM 1080x1920)
// logo/NN.html   -> export/logo-NN.png   (foto profil 1080x1080)
// sorotan/NN.html -> export/sorotan-NN.png (sampul sorotan 1080x1920)
// --hd: render 2x (2160 px), diperkecil ke 1080 px dengan Lanczos + penajaman ringan
//       lewat scripts/hd.py, disimpan di export/hd/ (butuh python3 + Pillow).

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');

const FORMAT = [
  { folder: 'slides', awalan: '', lebar: 1080, tinggi: 1350 },
  { folder: 'story', awalan: 'story-', lebar: 1080, tinggi: 1920 },
  { folder: 'bonus', awalan: 'bonus-', lebar: 1080, tinggi: 1920 },
  { folder: 'logo', awalan: 'logo-', lebar: 1080, tinggi: 1080 },
  { folder: 'sorotan', awalan: 'sorotan-', lebar: 1080, tinggi: 1920 },
];

async function siapkanHalaman(page, url) {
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

  const fontOk = await page.evaluate(
    () =>
      document.fonts.check('400 96px "Abril Fatface"') &&
      document.fonts.check('600 42px "Source Serif 4"')
  );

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

  return { fontOk, keluar };
}

async function main() {
  const args = process.argv.slice(2);
  const hd = args.includes('--hd');
  const folder = args.find((a) => !a.startsWith('--'));
  if (!folder) {
    console.error('Pemakaian: node scripts/export.js konten/NNN-judul-singkat [--hd]');
    process.exit(1);
  }

  const folderKonten = path.resolve(folder);
  const folderExport = path.join(folderKonten, 'export');
  const folderMentah = path.join(folderExport, 'hd', '_2x');

  const tugas = [];
  for (const f of FORMAT) {
    const dir = path.join(folderKonten, f.folder);
    if (!fs.existsSync(dir)) continue;
    const files = fs
      .readdirSync(dir)
      .filter((x) => x.endsWith('.html'))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    for (const file of files) tugas.push({ ...f, dir, file });
  }

  if (tugas.length === 0) {
    console.error(`Tidak ada file .html di ${folderKonten}/slides atau /story`);
    process.exit(1);
  }

  fs.mkdirSync(folderExport, { recursive: true });
  if (hd) fs.mkdirSync(folderMentah, { recursive: true });

  const browser = await chromium.launch();
  const hasil = [];
  const halaman = {};

  for (const t of tugas) {
    for (const skala of hd ? [1, 2] : [1]) {
      const kunci = `${t.lebar}x${t.tinggi}@${skala}`;
      if (!halaman[kunci]) {
        halaman[kunci] = await browser.newPage({
          viewport: { width: t.lebar, height: t.tinggi },
          deviceScaleFactor: skala,
        });
      }
      const page = halaman[kunci];
      const { fontOk, keluar } = await siapkanHalaman(page, 'file://' + path.join(t.dir, t.file));

      const nama = t.awalan + path.basename(t.file, '.html') + '.png';
      const tujuan = path.join(skala === 1 ? folderExport : folderMentah, nama);
      await page.screenshot({ path: tujuan, clip: { x: 0, y: 0, width: t.lebar, height: t.tinggi } });

      if (skala === 1) {
        hasil.push(`${path.relative(process.cwd(), tujuan)}  (${t.lebar}x${t.tinggi})`);
        if (!fontOk) console.warn(`  ! ${t.folder}/${t.file}: font belum termuat, cek koneksi ke Google Fonts`);
        if (keluar.length) console.warn(`  ! ${t.folder}/${t.file}: elemen keluar kotak -> ${keluar.join(', ')}`);
      }
    }
  }

  await browser.close();

  console.log(`Selesai. ${hasil.length} PNG:`);
  for (const f of hasil) console.log('  ' + f);

  if (hd) {
    const out = execFileSync('python3', ['-I', path.join(__dirname, 'hd.py'), folderMentah, path.join(folderExport, 'hd')], {
      encoding: 'utf8',
    });
    fs.rmSync(folderMentah, { recursive: true, force: true });
    console.log('Versi HD:');
    process.stdout.write(out);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
