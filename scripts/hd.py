"""Perkecil render 2x jadi 1080 px lebar dengan Lanczos + penajaman ringan.

Dipanggil oleh scripts/export.js --hd:
    python3 scripts/hd.py <folder_render_2x> <folder_tujuan>
Hasil PNG sRGB, ukuran pas Instagram (feed 1080x1350, story 1080x1920).
"""
import os
import sys

from PIL import Image, ImageCms, ImageFilter

sumber, tujuan = sys.argv[1], sys.argv[2]
os.makedirs(tujuan, exist_ok=True)
srgb = ImageCms.ImageCmsProfile(ImageCms.createProfile('sRGB')).tobytes()

for nama in sorted(os.listdir(sumber)):
    if not nama.endswith('.png'):
        continue
    im = Image.open(os.path.join(sumber, nama)).convert('RGB')
    w, h = im.size
    kecil = im.resize((w // 2, h // 2), Image.LANCZOS)
    kecil = kecil.filter(ImageFilter.UnsharpMask(radius=0.8, percent=45, threshold=2))
    path = os.path.join(tujuan, nama)
    kecil.save(path, 'PNG', optimize=True, icc_profile=srgb)
    print(f'  {path}  ({kecil.size[0]}x{kecil.size[1]})')
