# How to Use — Admin Panel & Static Website

**What you have** (all in this folder):

| File | What it is |
|---|---|
| **admin.html** | The **admin panel** — open this in your browser to edit everything (text, images, articles) and generate the website |
| **generator.js** | The engine — must stay in the SAME folder as admin.html (admin loads it automatically) |
| **rumah-jahit-site.html** | The **generated static website** — the file you upload to the internet. Already built with your default content |

---

## The 3-step workflow

### 1. Open the admin panel
- Keep `admin.html` and `generator.js` in the same folder.
- Double-click **admin.html** to open it in your browser.
- Log in with the password: **jahit2026** (you can change it later in Pengaturan).

### 2. Edit everything in the 4 tabs

**⚙️ Pengaturan (Settings)**
- Edit all text: site name, WhatsApp number, hero title, service text, about, footer
- Manage the navigation menu (add, delete, reorder, hide menu items)
- Change the admin password

**🖼️ Galeri (Gallery)**
- Upload the **hero image** (the big picture on the home page)
- Upload **gallery images** (click the zone, pick one or many images at once) — each can have a caption
- Delete, reorder, or add captions

**📝 Artikel (Articles)**
- Click **"+ Tambah artikel baru"** to post a new article
- Fill in: judul (title), ringkasan (excerpt), tanggal (date), gambar (image), isi (body)
- Edit or delete existing articles
- The link (slug) auto-generates from the title; you can change it

**🚀 Generate**
- Click **"BUAT WEBSITE & UNDUH FILE"**
- A file called **rumah-jahit-site.html** downloads to your computer
- That file is your complete website — everything (text, images, articles) is baked inside it

### 3. Put the website online
- Upload the downloaded **rumah-jahit-site.html** to your hosting:
  - Cloudflare Workers, Netlify, GitHub Pages, or your own server
  - It's ONE file — upload it and you're done
- Visit the live URL — your website is there, fully working

## To edit again later
1. Open admin.html again
2. Make changes (text/images/articles) — everything saves automatically in the browser
3. Generate again → download the new file → upload it again (replaces the old one)

## Backup
- In the **Generate** tab: **"Backup data"** downloads all your content as a JSON file
- **"Pulihkan dari backup"** loads it back (useful if you change computers)
- Do a backup before "Hapus semua data"

## Notes & tips

- **Images are auto-compressed** when uploaded (max 1280px) so the website stays fast.
- The generated site has its own navigation: **Beranda · Layanan · Konsultasi · Artikel · Galeri · Tentang** — each opens instantly (no page loading).
- The WhatsApp consultation form and the floating 📲 button point to the number you set in Pengaturan.
- The admin panel is a local tool — it's NOT uploaded to the website. Only the generated `rumah-jahit-site.html` goes live.
- If the admin panel warns "penyimpanan penuh" (storage full): browsers have limited space. Delete unused gallery images/articles or do a backup + generate, then clear.

## Already built for you
`rumah-jahit-site.html` is already generated with your default content, the hero image, 2 gallery images, and 1 sample article. You can deploy it right now, or edit first and regenerate.
