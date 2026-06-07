# Dika Pratama — Portfolio Website

Website portofolio personal yang dibangun dengan HTML, CSS, dan JavaScript murni (vanilla).

## 📁 Struktur Folder

```
portfolio/
├── index.html              ← File utama HTML
├── css/
│   ├── style.css           ← Stylesheet utama
│   └── animations.css      ← Animasi & transisi
├── js/
│   └── main.js             ← JavaScript (interaktivitas)
├── assets/
│   ├── images/             ← Foto & gambar proyek
│   │   ├── hero-photo.png        ← ⚠️ Ganti dengan foto kamu!
│   │   ├── project-1-placeholder.svg
│   │   ├── project-2-placeholder.svg
│   │   └── ... (dst)
│   ├── icons/              ← Icon SVG teknologi & sosial media
│   │   ├── html5.svg
│   │   ├── css3.svg
│   │   ├── javascript.svg
│   │   └── ... (dst)
│   └── Dika-Pratama-CV.pdf ← ⚠️ Ganti dengan CV kamu!
└── README.md
```

## 🚀 Cara Pakai

1. **Buka langsung** — Double klik `index.html` di browser
2. **Atau pakai Live Server** (VS Code extension) untuk development

## 🖼️ Mengganti Foto & Gambar

### Foto Profil
Ganti file `assets/images/hero-photo.png` dengan foto kamu sendiri.
- Ukuran ideal: **400x500px** atau lebih besar
- Format: `.png` (dengan background transparan) atau `.jpg`

### Gambar Proyek
Ganti file `assets/images/project-1-placeholder.svg` s/d `project-6-placeholder.svg`
dengan screenshot proyek asli kamu. Rename jadi:
- `project-1.png`, `project-2.png`, dst.
- Lalu update `src` di `index.html`
- Ukuran ideal: **800x500px**, landscape

## ✏️ Cara Kustomisasi

### Ganti Nama & Info
Edit `index.html` — cari dan ganti:
- `Dika Pratama` → nama kamu
- `Web Developer & UI/UX Designer` → jabatan kamu
- Deskripsi, statistik, proyek, pengalaman

### Ganti Warna
Buka `css/style.css`, edit bagian `:root { ... }`:
```css
--accent: #5b5ef4;        /* Warna aksen utama (ungu-biru) */
--accent-light: #7b7ef7;  /* Warna aksen lebih terang */
```

### Tambah Proyek
Copy salah satu blok `.project-card` di `index.html` dan sesuaikan.

### Tambah Keahlian
Copy `.skill-item` di bagian keahlian dan tambahkan icon SVG baru ke `assets/icons/`.

## 🌐 Deploy

### Vercel (Gratis)
```bash
npm i -g vercel
vercel --prod
```

### Netlify
Drag & drop folder `portfolio/` ke [netlify.com/drop](https://netlify.com/drop)

### GitHub Pages
1. Upload ke repo GitHub
2. Settings → Pages → Deploy from branch

## 🛠️ Teknologi

- **HTML5** — Semantik & aksesibel
- **CSS3** — Custom properties, Flexbox, Grid, animasi
- **Vanilla JS** — Scroll animations, filter, typewriter, counter
- **Google Fonts** — Syne + DM Sans

## 📝 Catatan

- Tidak memerlukan framework atau build tools
- Responsive untuk mobile, tablet, dan desktop
- Mendukung dark mode secara default (tema gelap)
- Performa tinggi — tidak ada dependency eksternal besar

---
Made with ❤️ | Dika Pratama Portfolio
