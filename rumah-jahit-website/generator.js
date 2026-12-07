/* ============================================================
   GENERATOR — builds the complete static website from a config
   Used by admin.html (in browser) and by the Node default build.
   ============================================================ */
(function (global) {
  "use strict";

  /* ---------- helpers ---------- */

  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function mdToHtml(text) {
    const paras = String(text || "").split(/\n\s*\n/);
    return paras.map(function (p) {
      const safe = escapeHtml(p).replace(/\n/g, "<br>");
      return "<p>" + safe.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>") + "</p>";
    }).join("\n");
  }

  function fmtDate(d) {
    try {
      const dt = new Date(d + "T00:00:00");
      if (isNaN(dt)) return d || "";
      return dt.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
    } catch (e) { return d || ""; }
  }

  /* ---------- site CSS ---------- */

  function siteCss() {
    return `
/* ==============================
   BOUTIQUE LANDING PAGE
   ============================== */
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@1,500&family=Poppins:wght@300;400;500;600;700&family=Allura&display=swap');

* { margin: 0; padding: 0; box-sizing: border-box; }

body {
    font-family: 'Poppins', sans-serif;
    background: #c99fa0;
    padding: 45px 5%;
}

.landing-page {
    width: 100%;
    max-width: 1400px;
    min-height: 760px;
    margin: auto;
    background: #fffdfd;
    position: relative;
    overflow: hidden;
    box-shadow: 0 15px 35px rgba(0,0,0,0.12);
}

.navbar {
    min-height: 125px;
    padding: 35px 7%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 25px;
}
.logo { color: #635c59; font-size: 27px; font-weight: 700; text-decoration: none; }
.nav-menu { display: flex; align-items: center; gap: 55px; flex-wrap: wrap; }
.nav-menu a {
    text-decoration: none; color: #77716e; font-size: 17px; font-weight: 500;
    transition: 0.3s; white-space: nowrap;
}
.nav-menu a:hover { color: #c99fa0; }
.nav-menu a.active { color: #c99fa0; }
.nav-label {
    background: #e2e0df; color: #99918e; padding: 12px 30px; border-radius: 30px;
    font-size: 13px; font-style: italic; letter-spacing: 2px;
}
.login-btn {
    background: #80756e; color: white; padding: 17px 28px; min-width: 170px;
    text-decoration: none; border-radius: 35px 0 0 35px; font-weight: 600; text-align: center;
}
.login-btn span { margin-right: 12px; }

.hero {
    min-height: 620px;
    padding: 30px 7% 50px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    position: relative;
}
.hero-content { position: relative; z-index: 2; padding-right: 25px; }
.hero-content h1 {
    font-family: 'Allura', cursive;
    font-size: clamp(75px, 8vw, 125px);
    line-height: 1.1;
    color: #706967;
    font-weight: 400;
    margin-bottom: 5px;
}
.hero-content h2 {
    font-size: 30px; color: #c99fa0; font-weight: 400; letter-spacing: 5px;
    margin-bottom: 12px;
}
.hero-content p {
    font-size: 17px; line-height: 1.5; color: #aaa3a1;
    max-width: 350px; margin-bottom: 30px;
}
.search-box {
    width: 260px; height: 38px; background: #fff0ed; border-radius: 20px;
    display: flex; align-items: center; padding: 0 15px; margin-bottom: 35px;
}
.search-box span { color: #c99fa0; font-size: 24px; }
.search-box input {
    width: 100%; border: none; outline: none; background: transparent;
    padding-left: 10px; color: #777;
}
.search-box input::placeholder { color: #d5b5b5; }
.hero-content h3 { color: #c99fa0; font-size: 21px; letter-spacing: 3px; font-weight: 600; }
.hero-image { display: flex; justify-content: center; align-items: center; position: relative; z-index: 1; }
.image-frame {
    width: 95%; height: 470px; position: relative; margin: 0 0 15px 15px;
}
.image-frame::before {
    content: ""; position: absolute; top: -25px; right: -25px;
    width: 100%; height: 100%; background: #d6a5a7; z-index: -1;
}
.image-frame::after {
    content: ""; position: absolute; bottom: -25px; left: 0;
    width: 100%; height: 18px; background: #d6a5a7; z-index: -1;
}
.image-frame img {
    width: 100%; height: 100%; object-fit: cover;
    border: 8px solid white; display: block;
}
.flower { position: absolute; color: #d4a0a2; font-size: 45px; z-index: 3; }
.flower-one { top: -20px; left: -15px; }
.flower-two { top: 150px; right: 5px; }
.flower-three { bottom: 15px; right: 4%; }
.dots {
    position: absolute; top: -10px; right: 25%;
    width: 120px; height: 45px;
    background-image: radial-gradient(#777 2px, transparent 2px);
    background-size: 20px 16px;
}
.leaves {
    position: absolute; bottom: -160px; right: 5%;
    font-size: 170px; color: #d8d5d4; opacity: 0.65;
    transform: rotate(-25deg); pointer-events: none;
}

.sections { padding: 20px 7% 60px; }
.sections section { margin-bottom: 55px; }
.sections h2 {
    font-family: 'Playfair Display', serif;
    font-style: italic; font-weight: 500; font-size: 34px;
    color: #706967; margin-bottom: 22px; letter-spacing: 1px;
}
.sections h3 {
    font-family: 'Playfair Display', serif;
    font-style: italic; font-weight: 500; font-size: 22px;
    color: #80756e; margin-bottom: 12px;
}
.card {
    background: #fff; border-radius: 18px; padding: 30px;
    box-shadow: 0 6px 20px rgba(0,0,0,0.06); margin-bottom: 20px;
}
.card p { color: #8a8280; font-size: 15px; line-height: 1.7; }
.card-accent-green { border-top: 5px solid #25D366; }

.btn {
    display: inline-block; padding: 13px 30px; border-radius: 30px;
    text-decoration: none; font-weight: 600; border: none; cursor: pointer;
    font-size: 15px; transition: 0.3s; font-family: 'Poppins', sans-serif;
}
.btn-wa { background-color: #25D366; color: white; }
.btn-wa:hover { background-color: #1ebd59; }
.btn-primary { background-color: #80756e; color: white; }
.btn-primary:hover { background-color: #6b5e58; }
.btn-secondary { background-color: #e2e0df; color: #635c59; }
.btn-secondary:hover { background-color: #d3d1d0; }
.btn-block { width: 100%; text-align: center; }

input, select, textarea {
    width: 100%; padding: 13px 16px; margin: 6px 0 14px;
    border: 1px solid #e5d9d5; border-radius: 10px;
    font-size: 15px; font-family: 'Poppins', sans-serif;
    background: #fffdfd; color: #5f5956;
}
input:focus, select:focus, textarea:focus { outline: none; border-color: #c99fa0; }
label { font-weight: 500; color: #635c59; font-size: 14px; }

.gallery-grid {
    display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 20px;
}
.gallery-item {
    background: #fff; border-radius: 14px; overflow: hidden;
    box-shadow: 0 6px 20px rgba(0,0,0,0.06);
}
.gallery-item img { width: 100%; height: 200px; object-fit: cover; display: block; }
.gallery-item .cap { padding: 12px 14px; color: #8a8280; font-size: 14px; }

.article-grid {
    display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 25px;
}
.article-card {
    background: #fff; border-radius: 16px; overflow: hidden;
    box-shadow: 0 6px 20px rgba(0,0,0,0.06);
    text-decoration: none; color: inherit;
    transition: 0.25s;
    display: flex; flex-direction: column;
}
.article-card:hover { transform: translateY(-4px); box-shadow: 0 10px 28px rgba(0,0,0,0.1); }
.article-card img { width: 100%; height: 170px; object-fit: cover; display: block; }
.article-card .body { padding: 20px; flex: 1; }
.article-card .date { color: #c99fa0; font-size: 13px; letter-spacing: 1px; margin-bottom: 8px; }
.article-card h3 {
    font-family: 'Playfair Display', serif; font-style: italic;
    font-size: 19px; color: #706967; margin-bottom: 8px; line-height: 1.3;
}
.article-card p { color: #8a8280; font-size: 14px; line-height: 1.6; }
.article-full { max-width: 760px; margin: 0 auto; }
.article-full .back { display: inline-block; margin-bottom: 20px; color: #c99fa0; text-decoration: none; font-weight: 600; }
.article-full h1 {
    font-family: 'Playfair Display', serif; font-style: italic;
    font-size: 40px; color: #706967; margin-bottom: 8px; line-height: 1.25;
}
.article-full .date { color: #c99fa0; font-size: 14px; letter-spacing: 1px; margin-bottom: 22px; }
.article-full .lead-img { width: 100%; border-radius: 14px; margin-bottom: 26px; }
.article-full .content p { color: #5f5956; font-size: 16px; line-height: 1.8; margin-bottom: 14px; }
.article-full .content strong { color: #80756e; }
.empty-note { text-align: center; color: #aaa3a1; padding: 40px 0; font-style: italic; }

.page-footer {
    text-align: center; padding: 30px 7% 40px;
    color: #aaa3a1; font-size: 14px; border-top: 1px solid #f0e8e6;
}
.floating-wa { position: fixed; bottom: 24px; right: 24px; z-index: 99; }
.floating-wa a {
    background: #25D366; color: white; width: 60px; height: 60px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center; font-size: 30px;
    box-shadow: 0 6px 18px rgba(0,0,0,0.18); text-decoration: none;
}

@media (max-width: 1024px) {
    body { padding: 25px 3%; }
    .navbar { padding: 25px 5%; gap: 15px; }
    .nav-menu { gap: 20px; }
    .nav-menu a { font-size: 14px; }
    .nav-label { display: none; }
    .hero { padding: 35px 5%; }
    .image-frame { height: 390px; }
}
@media (max-width: 768px) {
    body { padding: 15px; }
    .navbar { flex-wrap: wrap; justify-content: space-between; min-height: auto; gap: 12px; }
    .nav-menu { order: 3; width: 100%; justify-content: space-between; gap: 10px; }
    .login-btn { min-width: auto; padding: 12px 18px; }
    .hero { grid-template-columns: 1fr; gap: 55px; padding: 40px 8%; }
    .hero-content { padding-right: 0; }
    .hero-content h1 { font-size: 85px; }
    .hero-content h2 { font-size: 23px; }
    .hero-image { width: 90%; margin: auto; }
    .image-frame { height: 380px; }
    .leaves { display: none; }
    .sections h2 { font-size: 28px; }
    .article-full h1 { font-size: 30px; }
}
@media (max-width: 480px) {
    body { padding: 10px; }
    .navbar { padding: 22px 6%; }
    .logo { font-size: 22px; }
    .nav-menu a { font-size: 11px; }
    .hero { padding: 30px 7%; }
    .hero-content h1 { font-size: 72px; }
    .hero-content h2 { font-size: 19px; letter-spacing: 3px; }
    .hero-content p { font-size: 14px; }
    .hero-content h3 { font-size: 15px; }
    .image-frame { height: 300px; }
}
`;
  }

  /* ---------- renderers (build HTML strings) ---------- */

  function renderNav(cfg) {
    const items = cfg.settings.nav
      .filter(function (n) { return n.enabled !== false; })
      .map(function (n) {
        return '<a href="' + escapeHtml(n.href) + '" data-nav="' + escapeHtml(n.href) + '">' + escapeHtml(n.label) + '</a>';
      }).join("");
    return '<nav class="navbar" id="beranda">' +
      '<a class="logo" href="#/">' + escapeHtml(cfg.settings.siteName) + '</a>' +
      '<div class="nav-menu">' + items + '</div>' +
      '<span class="nav-label">Jahitan Khusus</span>' +
      '<a class="login-btn" href="#/jalur1"><span>📲</span>Konsultasi WA</a>' +
      '</nav>';
  }

  function renderHero(cfg) {
    const h = cfg.settings.hero;
    const img = cfg.images.hero
      ? '<img src="' + cfg.images.hero + '" alt="' + escapeHtml(h.title) + '">'
      : '<div style="width:100%;height:100%;background:#f0e8e6;display:flex;align-items:center;justify-content:center;color:#c9b8b6;">🖼️ Gambar utama</div>';
    return '<section class="hero">' +
      '<div class="hero-content">' +
        '<h1>' + escapeHtml(h.title) + '</h1>' +
        '<h2>' + escapeHtml(h.subtitle) + '</h2>' +
        '<p>' + escapeHtml(h.description) + '</p>' +
        '<div class="search-box"><span>💬</span>' +
          '<input type="text" id="quick-tanya" placeholder="' + escapeHtml(h.searchPlaceholder) + '" onkeydown="if(event.key===\'Enter\'){kirimQuickWa()}"></div>' +
        '<h3>' + escapeHtml(h.ctaText) + '</h3>' +
      '</div>' +
      '<div class="hero-image"><div class="image-frame">' + img + '</div>' +
        '<div class="flower flower-one">🌸</div><div class="flower flower-two">🌷</div>' +
        '<div class="flower flower-three">🌸</div><div class="dots"></div><div class="leaves">🌿</div>' +
      '</div></section>';
  }

  function renderLayanan(cfg) {
    const l = cfg.settings.layanan;
    return '<section id="layanan"><h2>' + escapeHtml(l.title) + '</h2>' +
      '<div class="card card-accent-green">' +
        '<h3>🟢 Konsultasi Langsung via WhatsApp</h3>' +
        '<p>' + escapeHtml(l.body) + '</p>' +
        '<p style="color:#9a9290; font-size:14px; margin-top:10px;">📏 <strong>' + escapeHtml(l.note) + '</strong></p>' +
        '<br><a href="#/jalur1" class="btn btn-wa btn-block">' + escapeHtml(l.buttonText) + '</a>' +
      '</div></section>';
  }

  function renderKonsultasi() {
    return '<section id="jalur1"><h2>🟢 Konsultasi Langsung via WhatsApp</h2>' +
      '<div class="card">' +
        '<p style="color:#8a8280; margin-bottom:14px;">Isi data di bawah ini, lalu kirimkan langsung ke WhatsApp saya untuk mendiskusikan pesananmu.</p>' +
        '<label>Nama Lengkap:</label><input type="text" id="wa-nama" placeholder="Masukkan namamu">' +
        '<label>Nomor WhatsApp:</label><input type="text" id="wa-hp" placeholder="Contoh: 0812xxxxxxx">' +
        '<label>Jenis Busana:</label><select id="wa-jenis">' +
          '<option value="">-- Pilih jenis busana --</option>' +
          '<option>Kebaya</option><option>Seragam Pernikahan</option>' +
          '<option>Jas / Blazer Wanita</option><option>Kemeja Wanita</option>' +
          '<option>Baju Adat</option><option>Lainnya</option></select>' +
        '<label>Untuk Acara:</label><input type="text" id="wa-acara" placeholder="Contoh: Pernikahan, Resepsi, dll">' +
        '<label>Bahan yang diinginkan:</label><input type="text" id="wa-bahan" placeholder="Tulis \'Butuh saran\' jika belum yakin">' +
        '<label>Warna yang diinginkan:</label><input type="text" id="wa-warna" placeholder="Contoh: Putih, Biru Muda, dll">' +
        '<label>Tanggal dibutuhkan:</label><input type="date" id="wa-deadline">' +
        '<label>Catatan Tambahan & Foto Referensi:</label>' +
        '<textarea id="wa-catatan" rows="4" placeholder="Kamu bisa kirim foto referensi lewat chat WhatsApp setelah pesan ini terkirim"></textarea>' +
        '<button class="btn btn-wa btn-block" onclick="kirimKeWA()">📲 Kirim ke WhatsApp</button>' +
      '</div></section>';
  }

  function renderArticleCard(a) {
    const img = a.image ? '<img src="' + a.image + '" alt="' + escapeHtml(a.title) + '">' : '';
    return '<a class="article-card" href="#/artikel/' + encodeURIComponent(a.slug) + '">' +
      img +
      '<div class="body"><div class="date">' + escapeHtml(fmtDate(a.date)) + '</div>' +
      '<h3>' + escapeHtml(a.title) + '</h3>' +
      '<p>' + escapeHtml(a.excerpt) + '</p></div></a>';
  }

  function renderHome(cfg) {
    const articles = cfg.articles || [];
    let articleSection = "";
    if (articles.length) {
      const cards = articles.slice(0, 3).map(renderArticleCard).join("");
      articleSection = '<section id="artikel-ringkasan"><h2>Artikel Terbaru</h2>' +
        '<div class="article-grid">' + cards + '</div>' +
        '<p style="text-align:center; margin-top:22px;"><a class="btn btn-secondary" href="#/artikel">Lihat Semua Artikel</a></p></section>';
    }
    const t = cfg.settings.tentang;
    return renderHero(cfg) +
      '<div class="sections">' +
        renderLayanan(cfg) +
        renderKonsultasi() +
        articleSection +
        '<section id="tentang"><h2>' + escapeHtml(t.title) + '</h2>' +
          '<div class="card"><p>' + escapeHtml(t.body) + '</p></div></section>' +
      '</div>';
  }

  function renderArticleList(cfg) {
    const articles = cfg.articles || [];
    if (!articles.length) {
      return '<div class="sections"><section><h2>Artikel</h2><p class="empty-note">Belum ada artikel. Tambahkan artikel lewat panel admin.</p></section></div>';
    }
    return '<div class="sections"><section><h2>Artikel</h2><div class="article-grid">' +
      articles.map(renderArticleCard).join("") + '</div></section></div>';
  }

  function renderGallery(cfg) {
    const items = (cfg.images.gallery || []).map(function (g) {
      return '<div class="gallery-item"><img src="' + g.src + '" alt="' + escapeHtml(g.caption || "") + '">' +
        '<div class="cap">' + escapeHtml(g.caption || "") + '</div></div>';
    }).join("");
    const inner = items ? '<div class="gallery-grid">' + items + '</div>'
      : '<p class="empty-note">Belum ada gambar galeri. Tambahkan lewat panel admin.</p>';
    return '<div class="sections"><section><h2>Galeri Karya</h2>' + inner + '</section></div>';
  }

  /* ---------- app JS (runs inside the generated site) ---------- */

  function appJs(cfg, templates) {
    const wa = JSON.stringify(cfg.settings.waNumber);
    return `
function escapeHtml(s) {
    return String(s == null ? "" : s)
        .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function mdToHtml(text) {
    var paras = String(text || "").split(/\\n\\s*\\n/);
    return paras.map(function (p) {
        var safe = escapeHtml(p).replace(/\\n/g, "<br>");
        return "<p>" + safe.replace(/\\*\\*([^*]+)\\*\\*/g, "<strong>$1</strong>") + "</p>";
    }).join("\\n");
}
function fmtDate(d) {
    try {
        var dt = new Date(d + "T00:00:00");
        if (isNaN(dt)) return d || "";
        return dt.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
    } catch (e) { return d || ""; }
}
function getVal(id) {
    var el = document.getElementById(id);
    return el ? el.value.trim() : "";
}
function waLink(message) {
    return "https://wa.me/" + ${wa} + "?text=" + encodeURIComponent(message);
}
function showAlert(msg) { alert(msg); }

function kirimQuickWa() {
    var text = getVal("quick-tanya");
    if (!text) { document.getElementById("quick-tanya").focus(); return; }
    window.open(waLink("Halo, saya ingin bertanya mengenai jasa jahit: " + text), "_blank");
}

function kirimKeWA() {
    var nama = getVal("wa-nama");
    var hp = getVal("wa-hp");
    var jenis = getVal("wa-jenis");
    if (!nama) { showAlert("Tolong isi Nama Lengkap kamu."); return; }
    if (!hp) { showAlert("Tolong isi Nomor WhatsApp kamu."); return; }
    if (!jenis) { showAlert("Tolong pilih Jenis Busana."); return; }
    var message = [
        "Halo, saya ingin konsultasi pesanan di Rumah Jahit Custom.",
        "",
        "Nama: " + nama,
        "Nomor WA: " + hp,
        "Jenis busana: " + jenis,
        "Acara: " + (getVal("wa-acara") || "-"),
        "Bahan: " + (getVal("wa-bahan") || "Butuh saran"),
        "Warna: " + (getVal("wa-warna") || "Butuh saran"),
        "Tanggal dibutuhkan: " + (getVal("wa-deadline") || "Akan didiskusikan"),
        "",
        "Catatan: " + (getVal("wa-catatan") || "-")
    ].join("\\n");
    window.open(waLink(message), "_blank");
}

function renderArticlePageHtml(cfg, slug) {
    var a = (cfg.articles || []).find(function (x) { return x.slug === slug; });
    if (!a) return '<div class="sections"><section><h2>Artikel</h2><p class="empty-note">Artikel tidak ditemukan.</p></section></div>';
    var img = a.image ? '<img class="lead-img" src="' + a.image + '" alt="' + escapeHtml(a.title) + '">' : "";
    return '<div class="sections"><section><div class="article-full">' +
        '<a class="back" href="#/artikel">← Kembali ke Artikel</a>' +
        '<h1>' + escapeHtml(a.title) + '</h1>' +
        '<div class="date">' + fmtDate(a.date) + '</div>' +
        img +
        '<div class="content">' + mdToHtml(a.body) + '</div>' +
        '</div></section></div>';
}

var CFG = ${JSON.stringify(cfg)};
var TPL = ${JSON.stringify(templates)};

function render() {
    var hash = location.hash || "#/";
    var app = document.getElementById("app");
    var navLinks = document.querySelectorAll(".nav-menu a");

    if (hash.indexOf("#/artikel/") === 0) {
        var slug = decodeURIComponent(hash.replace("#/artikel/", ""));
        app.innerHTML = '<div class="landing-page" style="box-shadow:none;background:#fffdfd;">' + renderArticlePageHtml(CFG, slug) + '</div>';
        navLinks.forEach(function (a) {
            a.classList.toggle("active", a.getAttribute("data-nav") === "#/artikel");
        });
        window.scrollTo(0, 0);
        return;
    }
    if (hash === "#/artikel") {
        app.innerHTML = '<div class="landing-page" style="box-shadow:none;background:#fffdfd;">' + TPL.articleList + '</div>';
        navLinks.forEach(function (a) {
            a.classList.toggle("active", a.getAttribute("data-nav") === "#/artikel");
        });
        window.scrollTo(0, 0);
        return;
    }
    if (hash === "#/galeri") {
        app.innerHTML = '<div class="landing-page" style="box-shadow:none;background:#fffdfd;">' + TPL.gallery + '</div>';
        navLinks.forEach(function (a) {
            a.classList.toggle("active", a.getAttribute("data-nav") === "#/galeri");
        });
        window.scrollTo(0, 0);
        return;
    }

    app.innerHTML = '<div class="landing-page" style="box-shadow:none;background:#fffdfd;">' + TPL.home + '</div>';
    var section = hash.replace("#/", "");
    if (section && document.getElementById(section)) {
        setTimeout(function () {
            document.getElementById(section).scrollIntoView({ behavior: "smooth" });
        }, 60);
    } else {
        window.scrollTo(0, 0);
    }
    navLinks.forEach(function (a) {
        a.classList.toggle("active", a.getAttribute("data-nav") === "#/" + section);
    });
}

window.addEventListener("hashchange", render);
render();
`;
  }

  /* ---------- main entry ---------- */

  function generateSite(cfg) {
    cfg = cfg || {};
    cfg.settings = cfg.settings || {};
    cfg.settings.nav = cfg.settings.nav || [];
    cfg.settings.hero = cfg.settings.hero || {};
    cfg.settings.layanan = cfg.settings.layanan || {};
    cfg.settings.tentang = cfg.settings.tentang || {};
    cfg.images = cfg.images || { hero: "", gallery: [] };
    cfg.images.gallery = cfg.images.gallery || [];
    cfg.articles = cfg.articles || [];

    const templates = {
      home: renderHome(cfg),
      articleList: renderArticleList(cfg),
      gallery: renderGallery(cfg)
    };
    const appScript = appJs(cfg, templates);

    return '<!DOCTYPE html>\n<html lang="id">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1.0">\n<title>' +
      escapeHtml(cfg.settings.siteName) + '</title>\n' +
      '<meta name="description" content="' + escapeHtml(cfg.settings.metaDescription || "") + '">\n' +
      '<style>' + siteCss() + '</style>\n</head>\n<body>\n' +
      renderNav(cfg) +
      '<main id="app"></main>' +
      '<div class="page-footer"><p>' + escapeHtml(cfg.settings.footer || "") + '</p></div>' +
      '<div class="floating-wa"><a href="#/jalur1" aria-label="Chat WhatsApp">📲</a></div>\n' +
      '<script>' + appScript + '</script>\n' +
      '</body>\n</html>';
  }

  global.generateSite = generateSite;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { generateSite: generateSite };
  }
})(typeof window !== "undefined" ? window : globalThis);
