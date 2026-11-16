# 🚀 Portofolio Modern — Mardana Putra

Portofolio web modern, interaktif, dan responsif yang dirancang khusus untuk mahasiswa IT / Software Engineer yang memiliki bakat di bidang **Fotografi & Videografi** serta pengalaman aktif dalam **Kepemimpinan & Organisasi**.

Desain website ini mengusung tema **Luxury Monochrome / Deep Black & White Glassmorphism** (hitam pekat yang elegan dengan aksen putih bersih, frosted glass, dan ambient glow putih).

---

## 🌟 Fitur Utama & Motion Interaktif

1. **Floating Glassmorphic Navbar**
   - Efek navbar melayang kapsul (*pill shape*) dengan `backdrop-filter: blur(20px)`.
   - Otomatis beradaptasi dan menambahkan bayangan glow saat di-scroll.
   - Active scroll-spy yang menandai menu yang sedang aktif.
   - Menu dropdown responsif untuk layar handphone/mobile.

2. **Dynamic Cosmic Particle Canvas (Latar Belakang Bintang)**
   - Menggunakan HTML5 Canvas murni yang ringan dan sangat halus.
   - Partikel bintang berkelap-kelip dengan efek interaksi magnetik lembut terhadap gerakan kursor mouse.
   - Garis rasi bintang tipis yang terhubung secara otomatis di latar belakang.

3. **3D Tilt & Glow Hover Motion**
   - Kartu proyek dan showcase memiliki efek perspektif 3D yang dinamis mengikuti sudut datang mouse pengguna.

4. **Showcase Hero & Filter Kategori Proyek**
   - Filter instan untuk memilah karya:
     - 💻 **Software & IT**: Proyek website, sistem informasi, dashboard, dan aplikasi kampus.
     - 📸 **Foto & Video**: Liputan fotografi event, pemotretan potret, dan video teaser sinematik.
     - 👥 **Organisasi**: Kampanye media sosial, branding publikasi, dan event manajemen.

5. **Interactive Lightbox Modal**
   - Mengklik tombol pratinjau pada karya akan memunculkan modal lightbox beresolusi tinggi beserta deskripsi lengkapnya.
   - Mendukung penayangan gambar maupun video preview.

6. **Animated Counter (Statistik Interaktif)**
   - Angka pencapaian (jumlah proyek, organisasi, dan karya media) bergerak naik otomatis saat pengguna men-scroll ke bagian *About Me*.

7. **Timeline Edukasi & Jejak Organisasi (Berdasarkan Jenjang Pendidikan)**
   - Mengelompokkan riwayat organisasi berdasarkan jenjang pendidikan (**Perguruan Tinggi / Kuliah** & **SMA / SMK**).
   - Dilengkapi filter interaktif tab (*Semua Jenjang*, *Perguruan Tinggi*, *SMA / SMK*), badge jenjang bercahaya, serta tag keterampilan kunci di setiap peran.

8. **Glassmorphic Contact Card & Form Interaktif**
   - Kartu kontak modern lengkap dengan tombol cepat WhatsApp, Email, GitHub, LinkedIn, dan Instagram.
   - Form pesan interaktif dengan animasi status pengiriman.

---

## 📁 Struktur Direktori

```text
portofolio-mardanaputra/
│
├── index.html          # Struktur utama halaman web (HTML5 Semantik & SEO friendly)
├── css/
│   └── style.css       # Desain visual, Glassmorphism, Neon glow, & Responsif
├── js/
│   └── main.js         # Logika motion: Canvas partikel, 3D Tilt, Filter, Modal, & Counter
├── assets/
│   └── images/         # Tempat menyimpan foto profil, karya foto, dan tangkapan layar proyek Anda
└── README.md           # Panduan penggunaan dan kustomisasi
```

---

## 🛠️ Cara Menjalankan

Website ini dibuat dengan **Pure HTML, Modern CSS, dan Vanilla JavaScript**, sehingga **tidak memerlukan install NodeJS ataupun build tool apapun**:

1. **Buka Langsung**: Cukup klik dua kali file [index.html](file:///d:/portofolio-mardanaputra/index.html) di file explorer komputer Anda untuk membukanya di browser (Google Chrome, Edge, Safari, Firefox).
2. **Menggunakan Live Server**: Jika menggunakan VS Code / Antigravity, klik kanan [index.html](file:///d:/portofolio-mardanaputra/index.html) dan pilih **"Open with Live Server"**.

---

## 🎨 Panduan Kustomisasi

### 1. Mengganti Foto Profil
- Simpan foto Anda di folder `assets/images/foto-profil.jpg`.
- Buka [index.html](file:///d:/portofolio-mardanaputra/index.html), cari tag `<img>` pada bagian `<div class="avatar-circle">` dan ganti `src`-nya ke:
  ```html
  <img src="assets/images/foto-profil.jpg" alt="Mardana Putra" class="avatar-img">
  ```

### 2. Menambahkan / Mengganti Proyek
- Setiap kartu proyek di dalam `<div class="projects-grid">` memiliki atribut `data-category`:
  - `data-category="tech"` untuk proyek IT/Software
  - `data-category="media"` untuk fotografi / videografi
  - `data-category="org"` untuk kepanitiaan / organisasi
- Anda dapat mengubah gambar pratinjau, judul, tag keahlian, dan tautan GitHub/Demo dengan mudah.

### 3. Mengubah Kontak & Media Sosial
- Buka bagian `<section id="contact">` pada [index.html](file:///d:/portofolio-mardanaputra/index.html) dan perbarui alamat email, nomor WhatsApp (`https://wa.me/6281xxxx`), serta username LinkedIn, GitHub, dan Instagram Anda.

---

Selamat berkreasi! Website ini siap digunakan untuk melamar magang, pekerjaan impian, freelance, maupun portofolio akademik! ✨
