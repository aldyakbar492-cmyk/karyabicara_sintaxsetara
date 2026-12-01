# KaryaBicara

**Ruang apresiasi karya anak berkebutuhan khusus (ABK) dan wadah belajar untuk memahami mereka.**

> *Setiap karya layak dilihat. Setiap kreativitas layak dihargai.*

Website responsif untuk kompetisi **Horizon 2026, Web Development (Crack the Egg)**.
Sub-tema: **Minimnya Akses Pendidikan Inklusif bagi Anak Berkebutuhan Khusus** dan **Platform Pembelajaran Digital Interaktif melalui Visualisasi dan Simulasi**. Mendukung **SDG 4 (Quality Education)**.

---

## Latar Belakang

Anak berkebutuhan khusus sering dinilai dari hal yang tidak bisa mereka lakukan, bukan dari hal yang mampu mereka hasilkan. Di sekolah dan di lingkungan sekitar, banyak yang masih menerima label merendahkan, ejekan, bahkan perundungan (*bullying*). Akibatnya, bakat mereka tidak terlihat, rasa percaya diri menurun, dan semangat belajar ikut terganggu.

Padahal banyak tokoh dan seniman yang justru berkarya luar biasa dari keterbatasan yang mereka miliki. Mereka tidak butuh dikasihani, mereka butuh **kesempatan, ruang, dan apresiasi** yang setara.

Di sisi lain, sebagian besar orang di sekitar ABK (teman sebaya, guru, bahkan keluarga) belum benar-benar memahami hambatan yang mereka hadapi sehari-hari. Kurangnya pemahaman ini membuat lingkungan belajar belum inklusif dan sulit melahirkan empati.

## Mereka Membuktikan Bahwa Keterbatasan Bukan Batas Berkarya

Berikut beberapa tokoh nyata yang hidup dengan disabilitas, tetapi berkarya dan memberi dampak besar. Mereka tidak butuh dikasihani, mereka butuh kesempatan.

| Tokoh | Kondisi | Kiprah |
|---|---|---|
| **Stevie Wonder** | Netra sejak bayi | Musisi dan penyanyi dunia dengan banyak penghargaan Grammy |
| **Ludwig van Beethoven** | Kehilangan pendengaran secara bertahap | Menciptakan karya-karya terbesar musik klasik, termasuk saat pendengarannya hampir hilang |
| **Helen Keller** | Tuli dan netra | Penulis, aktivis, dan pendidik yang memperjuangkan hak penyandang disabilitas |
| **Stephen Hawking** | Penyakit neuron motorik (ALS), memakai kursi roda dan alat bantu bicara | Fisikawan teoretis yang mengubah cara dunia memahami alam semesta |
| **Nick Vujicic** | Lahir tanpa lengan dan kaki (daksa) | Pembicara motivasi yang menginspirasi jutaan orang |
| **Temple Grandin** | Spektrum autisme | Ilmuwan hewan dan profesor yang merancang fasilitas peternakan yang lebih manusiawi |
| **Pablo Pineda** | Down syndrome | Orang Eropa pertama dengan Down syndrome yang lulus kuliah, kemudian menjadi aktor dan pembicara |
| **Steven Spielberg** | Disleksia | Sutradara film yang meraih banyak penghargaan internasional |
| **Angkie Yudistia** | Tuli | Pendiri Thisable Enterprise dan pernah menjadi Staf Khusus Presiden RI (2019-2024) |

*Daftar ini diambil dari informasi publik yang banyak dipublikasikan. Sumber lengkap dapat ditelusuri lewat biografi resmi masing-masing tokoh.*

## Tujuan

1. **Memberi wadah** bagi ABK untuk menampilkan bakat dan karya mereka, dengan pendampingan orang tua atau guru.
2. **Menumbuhkan apresiasi**, karena setiap karya punya cerita dan layak dihargai.
3. **Menumbuhkan empati** lewat edukasi dan simulasi interaktif, supaya orang lain bisa membayangkan hambatan yang dialami teman-teman ABK.
4. **Mendorong pendidikan yang inklusif**: menunjukkan cara bersikap yang tepat dan kata yang pantas digunakan.

## Kaitan dengan Tema Lomba

| Sub-tema | Wujud di KaryaBicara |
|---|---|
| Minimnya akses pendidikan inklusif bagi ABK | Galeri karya sebagai ruang berekspresi, dengan akses yang ramah (font disleksia, teks besar, kecerahan), serta panduan sikap inklusif. |
| Platform pembelajaran digital interaktif melalui visualisasi dan simulasi | Halaman **Edukasi** berisi 7 profil dan 7 simulasi interaktif dengan nama yang sama, yang bisa dicoba langsung. |
| SDG 4: Quality Education | Pendidikan yang inklusif dan merata dimulai dari pemahaman dan penghargaan terhadap perbedaan. |

---

## Fitur

### Galeri karya
- Galeri karya dengan filter jenis karya (Seni Lukis, Kerajinan Tangan, Karya Digital, Puisi & Cerita) dan pencarian.
- Detail karya lengkap dengan foto, video proses, dan **cerita di balik karya**.
- **Pesan apresiasi** dari pengunjung untuk setiap karya.
- **Formulir pengajuan karya** untuk orang tua atau guru pendamping (pilihan Profil Anak sama dengan 7 profil di halaman Edukasi), dengan pernyataan izin wali. Foto dan video diunggah ke Cloudinary.
- Karya baru berstatus *menunggu* dan **hanya tampil di galeri setelah disetujui admin**.

### Halaman Edukasi
- **7 profil**: Tunanetra, Tunarungu, Tunadaksa, Spektrum Autisme, Down Syndrome, Disleksia, dan Buta Warna, masing-masing dengan dampak sehari-hari, "rasanya seperti…", hal yang membantu, dan hal yang sebaiknya dihindari.
- **7 simulasi interaktif**, satu untuk tiap profil dan memakai nama yang sama: **Simulasi Tunanetra, Tunarungu, Tunadaksa, Spektrum Autisme, Down Syndrome, Disleksia, dan Buta Warna**.
- Panduan **Lakukan dan Hindari**, serta **Kata yang Tepat** untuk menyebut penyandang disabilitas.

### Aksesibilitas
- Mode **font ramah disleksia**, **teks besar**, dan pengaturan **kecerahan** langsung dari bilah di atas halaman.
- Tampilan responsif untuk HP, tablet, dan desktop.
- Mendukung `prefers-reduced-motion` untuk mengurangi animasi.

### Dashboard Admin (`/admin/admin.html`)
- Login dengan email/kata sandi atau akun Google, dibatasi hanya untuk akun yang terdaftar sebagai admin.
- Moderasi karya: **Setujui, Tolak, Tarik dari galeri, Hapus**, serta pencarian dan statistik karya.
- Mengelola pesan apresiasi (hapus pesan yang tidak pantas).

---

## Tech Stack

| Bagian | Teknologi |
|---|---|
| Antarmuka | HTML5, CSS3, JavaScript (vanilla, tanpa framework) |
| Basis data | Firebase Cloud Firestore |
| Autentikasi admin | Firebase Authentication |
| Penyimpanan foto dan video | Cloudinary |
| Font | Google Fonts (Inter, Atkinson Hyperlegible) |
| Hosting | `ISI_PLATFORM_HOSTING` (Vercel / Netlify / GitHub Pages) |

## Struktur Proyek

```
├── index.html           # Halaman utama dan galeri karya
├── script.js            # Logika galeri, form pengajuan, aksesibilitas
├── styles.css           # Gaya utama
├── firebase-config.js   # Konfigurasi Firebase dan Cloudinary
├── tentang/             # Halaman Tentang Kami (isinya berdasarkan README ini)
│   ├── tentang.html
│   ├── tentang.css
│   └── tentang.js
├── edukasi/             # Halaman edukasi dan simulasi
│   ├── edukasi.html
│   ├── edukasi.css
│   └── edukasi.js
└── admin/               # Dashboard admin
    ├── admin.html
    ├── admin.css
    └── admin.js
```

---

## Cara Penggunaan

**Pengunjung**
1. Buka halaman utama, lalu telusuri **Galeri Karya**. Gunakan filter atau kolom pencarian.
2. Klik sebuah karya untuk membaca ceritanya, lalu tulis **pesan apresiasi**.
3. Buka menu **Edukasi** untuk mengenal tiap profil dan mencoba simulasinya.
4. Aktifkan **Bantuan Aksesibilitas** di bagian atas bila perlu.

**Orang tua / guru pendamping**
1. Klik **+ Ajukan Karya**.
2. Isi data anak (boleh memakai nama samaran), unggah foto karya (video opsional), tulis ceritanya, lalu centang pernyataan izin wali.
3. Karya akan tampil di galeri setelah disetujui admin.

**Admin**
1. Buka `/admin/admin.html` (atau tombol **Admin**), lalu masuk dengan akun admin.
2. Tinjau karya di tab *Menunggu*, lalu **Setujui** atau **Tolak**.

## Menjalankan Secara Lokal

1. Unduh atau *clone* repositori ini.
2. Buka folder di VS Code, lalu jalankan dengan ekstensi **Live Server** (klik kanan `index.html` → *Open with Live Server*). Jangan dibuka langsung lewat `file://`, karena Firebase Auth memerlukan server.
3. Untuk memakai project Firebase dan Cloudinary milik sendiri, ubah nilai di `firebase-config.js`:
   - Aktifkan **Authentication** (Email/Password dan Google).
   - Buat database **Cloud Firestore**, lalu pasang aturan keamanan.
   - Buat koleksi `admins` di akar database dengan ID dokumen berupa UID akun admin dan field `aktif: true`.
   - Tambahkan domain hosting ke **Authorized domains** di Firebase Authentication.
   - Isi `cloudName` dan `uploadPreset` Cloudinary.

## Akses Demo untuk Juri (Dashboard Admin)

Dashboard admin dapat dicoba lewat `/admin/admin.html` (atau tombol **Admin** di halaman utama) dengan akun demo berikut:

- **Email:** `Admin.sintaxsetara@gmail.com`
- **Kata sandi:** `admin123`

Akun ini khusus untuk penjurian. Mohon tidak menghapus data karya yang sudah ada.

## Privasi dan Keamanan

- Karya anak hanya diajukan oleh orang tua atau guru pendamping, dengan pernyataan izin wali. Nama anak boleh berupa nama samaran.
- Setiap karya **dimoderasi admin** sebelum tampil di galeri.
- Aturan Firestore membatasi baca, ubah, dan hapus data karya hanya untuk admin yang terdaftar. Pengunjung hanya bisa mengirim karya (berstatus menunggu) dan pesan apresiasi.
- Akun admin demo hanya untuk penjurian, dan kata sandinya akan diganti setelah penjurian selesai.

## Penggunaan AI

Pengembangan website ini dibantu kecerdasan buatan (AI) sebagai asisten penulisan dan peninjauan kode. Seluruh konsep, keputusan, pengujian, dan tanggung jawab atas hasil akhir ada pada tim, termasuk pengecekan keamanan, perlindungan data pengguna, dan hak cipta.

## Catatan

Informasi di halaman Edukasi bersifat umum dan edukatif, bukan diagnosis. Simulasi hanyalah gambaran kasar untuk menumbuhkan pemahaman, bukan pengganti pengalaman nyata penyandang disabilitas.

## Tim

- Aldy Muhammad Akbar
- Muhammad Ihsan Kamil

---

*KaryaBicara dibangun dengan semangat inklusivitas. Bukan untuk dikasihani, tetapi untuk dihargai.*
