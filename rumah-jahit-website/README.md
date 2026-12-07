# Rumah Jahit Custom — Website & Admin Panel

Website statis untuk **Rumah Jahit Custom** (jasa jahit satuan: kebaya, seragam
pernikahan, busana formal, baju adat) dengan panel admin untuk mengedit isi,
upload gambar, dan posting artikel — semua tanpa coding.

## 📁 Berkas

| File | Keterangan |
|---|---|
| `admin.html` | **Panel admin** — buka di browser untuk mengedit isi website, upload gambar, dan membuat artikel. Login dengan kata sandi `jahit2026` (bisa diganti). |
| `generator.js` | Mesin generator — harus berada di **folder yang sama** dengan `admin.html`. |
| `rumah-jahit-site.html` | **Website statis** yang sudah jadi — satu file lengkap (teks, gambar, artikel). Upload file ini ke hosting untuk memublikasikan website. |
| `HOW-TO.md` | Panduan penggunaan lengkap (bahasa Indonesia). |

## 🚀 Cara pakai (ringkas)

1. Buka `admin.html` di browser → login (`jahit2026`)
2. Edit isi di tab **Pengaturan**, upload gambar di **Galeri**, buat artikel di **Artikel**
3. Klik **"BUAT WEBSITE & UNDUH FILE"** → file `rumah-jahit-site.html` terunduh
4. Upload file tersebut ke hosting (Cloudflare Workers, Netlify, GitHub Pages, dll.)

Detail langkah lengkap ada di `HOW-TO.md`.

## ✨ Fitur

- **Edit mudah** — semua teks dapat diubah lewat form di panel admin
- **Upload gambar** — gambar utama (hero) + galeri, otomatis terkompresi
- **Posting artikel** — tambah/edit/hapus artikel dengan gambar dan isi
- **Navigasi mudah** — menu Beranda · Layanan · Konsultasi · Artikel · Galeri · Tentang
- **Form WhatsApp** — form konsultasi dengan nomor WA yang dapat diatur
- **Website statis** — satu file HTML, bisa di-hosting di mana saja
- **Backup** — export/import data sebagai JSON

## 🔐 Catatan

- Panel admin adalah alat lokal — **tidak di-upload** ke website. Yang di-upload hanya `rumah-jahit-site.html`.
- Kata sandi admin awal: `jahit2026` (ubah di menu Pengaturan).
- Data admin tersimpan di browser (localStorage). Gunakan fitur Backup untuk memindahkan ke komputer lain.
