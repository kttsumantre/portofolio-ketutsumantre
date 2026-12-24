# Portfolio — Ketut Sumantre

Website portofolio statis (HTML, CSS, JavaScript murni) dengan konsep scroll sinematik, pola topografi gelap/terang, folder kaca 3D, timeline bernomor, dan bilingual **EN / ID**.

### LINK : https://kttsumantre.github.io/portofolio-ketutsumantre/

## Menjalankan Secara Lokal

- **Langsung:** buka `index.html` di browser.
- **Dengan server lokal (disarankan):**
  ```bash
  python -m http.server 8000
  ```
  Lalu buka `http://localhost:8000`.

## Struktur File

```text
portfolio/
├── index.html                    # Struktur lengkap (Intro, About, Timeline, Folders, Portfolio, Contact)
├── css/
│   └── style.css                 # Tema topografi gelap & terang, animasi & responsif
├── js/
│   └── script.js                 # Scroll-zoom intro, pill + bot navbar, tab, modal, EN/ID, guestbook lokal
└── assets/
    ├── cv/Ketut-Sumantre-CV.pdf  # File CV untuk tombol View CV
    ├── icons/favicon.svg         # Ikon tab browser
    └── images/
        ├── intro.jpg             # Foto pantai (baju putih) untuk tampilan pembuka
        ├── intro-person.png      # Cutout transparan badan untuk efek teks di belakang orang
        ├── profile.jpg           # Foto sumber PDH (baju biru)
        └── profile-cutout.png    # Cutout transparan rapi untuk bagian Tentang Saya
```

## Kustomisasi Foto & Data Asli

- **Ganti Foto Profil / Intro:** cukup timpa `assets/images/profile.jpg` atau `assets/images/intro.jpg` dengan foto baru.
- **Ganti Screenshot Proyek:** simpan gambar di `assets/images/`, lalu isi properti `img` dan `url` pada array `projects` (bagian `en` dan `id`) di `js/script.js`.
- **Ganti Foto Polaroid/Galeri:** tambahkan gambar asli pada fungsi `renderPolaroids()` di `js/script.js`.
- **Guestbook / Komentar:** saat ini tersimpan lokal di `localStorage` browser sebagai demo tanpa backend.
