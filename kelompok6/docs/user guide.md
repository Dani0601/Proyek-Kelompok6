# User Guide — Sticky Milk

Versi: 2.0.0 (sama dengan `version` di `app.json`)
Tanggal: Sabtu, 05 Desember 2026
Kelompok: Kelas B Kelompok 6
Anggota: Dani Hidayat (2488010016), Dimas Faturohman (2488010003), Istafty Keva Yuftika (2488010007), Alfiah Lutfi Sabilah (2488010032)
Mata Kuliah: Pemrograman Mobile I
Dosen: Mohamad Firdaus, M.Kom
Universitas Islam Negeri Siber Syekh Nurjati Cirebon

> Panduan ini ditulis dari APK versi di atas. Bila versi aplikasi berubah,
> periksa kembali langkah di bawah — jangan mengikuti panduan dari versi
> lama. Label tombol ditulis persis seperti di layar.

## Daftar Isi

1. Pengantar (kegunaan, cara membaca, istilah)
2. Cara Instalasi
3. Akun & Peran
4. Panduan per Fitur
   - 4.1 Panduan Owner
     - 4.1.1 Dashboard Owner
     - 4.1.2 Produk (menu)
     - 4.1.3 Stok Bahan dan Pengadaan
     - 4.1.4 Laporan Keuangan
     - 4.1.5 Manajemen Kasir
     - 4.1.6 Prediksi Penjualan (Fitur AI)
   - 4.2 Panduan Kasir
     - 4.2.1 Dashboard Kasir
     - 4.2.2 Transaksi Penjualan
     - 4.2.3 Antrean Pesanan
     - 4.2.4 Riwayat Transaksi dan Struk
5. Troubleshooting
6. FAQ
7. Changelog
8. Video Demo

## 1. Pengantar

### 1.1 Aplikasi ini untuk apa?

**Sticky Milk** adalah aplikasi di HP Android untuk membantu usaha minuman Sticky Milk
bekerja lebih rapi. Dulu pencatatan penjualan, sisa bahan, dan uang dilakukan
dengan tulisan tangan atau perkiraan, sehingga mudah keliru dan bahan sering
habis tanpa disadari. Aplikasi ini menggantikannya dengan satu tempat yang
menghitung otomatis.

Dengan aplikasi ini:
- **Kasir** mencatat pesanan pembeli, menerima pembayaran, mengatur urutan pembuatan minuman, dan mencetak struk.
- **Stok bahan berkurang sendiri** setiap ada pesanan, sesuai takaran resep. Tidak perlu menghitung ulang.
- **Pemilik usaha (Owner)** bisa melihat penjualan, pemasukan, pengeluaran, dan bahan yang hampir habis kapan saja dari HP.
- Aplikasi **memperkirakan penjualan besok** supaya Owner tahu berapa bahan yang perlu disiapkan.

### 1.2 Siapa yang perlu membaca panduan ini?

| Anda adalah | Baca bagian |
| ----------- | ----------- |
| Siapa pun yang baru memakai aplikasi | 1, 2, dan 3 |
| **Owner** (pemilik usaha) | 4.1, lalu 5 dan 6 bila ada kendala |
| **Kasir** (petugas jaga) | 4.2, lalu 5 dan 6 bila ada kendala |

Anda tidak perlu paham pemrograman. Semua langkah ditulis satu per satu, dengan
nama tombol persis seperti yang tampil di layar.

### 1.3 Cara membaca panduan ini

- Tulisan **tebal** adalah nama tombol, tab, atau kolom yang ada di layar. Contoh: ketuk **Simpan Perubahan**.
- **Ketuk** artinya sentuh layar sekali dengan jari.
- **Geser** artinya sentuh lalu seret jari ke atas atau bawah.
- **Tab** adalah tombol menu di barisan bawah layar.
- Setiap panduan fitur punya urutan yang sama: *Tujuan*, *Sebelum mulai*, *Langkah*, *Yang akan Anda lihat*, dan *Bila ada masalah*.

### 1.4 Istilah yang dipakai

| Istilah | Artinya |
| ------- | ------- |
| Owner | Pemilik usaha; mengelola menu, stok, uang, dan akun |
| Kasir | Petugas yang melayani pembeli |
| Produk atau menu | Minuman atau topping yang dijual |
| Resep | Daftar bahan dan takaran untuk satu porsi produk |
| Bahan baku | Bahan untuk membuat produk, misalnya susu, sirup, atau gelas |
| Stok | Jumlah bahan yang masih ada |
| Batas minimum | Angka yang Anda tentukan; bila stok sama atau lebih kecil dari ini, bahan ditandai **Hampir habis** |
| Pengadaan atau stok masuk | Belanja bahan yang menambah stok |
| Antrean | Daftar pesanan yang menunggu dibuat |
| Struk | Bukti pembayaran untuk pembeli |
| Prediksi atau perkiraan | Tebakan penjualan besok berdasarkan penjualan sebelumnya; bukan kepastian |

## 2. Cara Instalasi

### 2.1 Sebelum mulai

Siapkan:
- HP Android dengan ruang penyimpanan yang cukup. Ukuran berkas APK 141 MB.
- Sambungan internet (Wi-Fi atau data seluler) untuk mengunduh dan untuk memakai aplikasi.
- Berkas APK Sticky Milk dari Google Drive : https://drive.google.com/drive/folders/1aFY2wRoUQ4q2BOyA3ZoxrJT3ca8s73l_?usp=sharing. 
- dibuat pada 5 Desember 2026.
- Email Google Anda yang **sudah didaftarkan Owner** (lihat Bagian 3).

### 2.2 Memasang aplikasi

1. Buka tautan atau berkas APK di HP Anda dan unduh sampai selesai.
2. Ketuk berkas yang sudah diunduh (biasanya ada di notifikasi atau di aplikasi **File**).
3. Bila muncul peringatan "Pasang aplikasi dari sumber tidak dikenal" atau "Untuk keamanan, ponsel Anda tidak diizinkan memasang aplikasi dari sumber ini", ketuk **Setelan** lalu aktifkan izin untuk aplikasi tempat Anda membuka berkas (misalnya Chrome atau File). Setelah itu kembali dan ketuk berkasnya lagi. Tulisan dan letak tombol bisa berbeda di tiap merek HP.
4. Ketuk **Pasang** (atau **Install**).
5. Tunggu sampai muncul tulisan "Aplikasi terpasang".
6. Ketuk **Buka**, atau cari ikon **Sticky Milk** di layar HP.

Yang akan Anda lihat: layar dengan tulisan **Sticky Milk**, "Fresh Drinks, Happy Moments", dan tombol **Masuk dengan Google**.

### 2.3 Memperbarui aplikasi

Pasang berkas APK versi baru dengan langkah yang sama. Data Anda aman karena
tersimpan di server, bukan di HP. Aplikasi belum bisa memperbarui diri sendiri.

### 2.4 Bila ada masalah

- Tombol **Pasang** tidak muncul: pastikan izin pada langkah 3 sudah diaktifkan.
- Muncul "Aplikasi tidak terpasang": hapus versi lama lebih dulu, lalu pasang lagi. [isi: konfirmasi dengan mencobanya]
- Layar putih terus atau aplikasi langsung tertutup: lihat Bagian 5.

Data build yang dipakai untuk menulis panduan ini:

- File APK: `application-227abd89-df92-4aba-ae32-4a3fad225f3d.apk`
- Tanggal build: 5 Desember 2026
- Ukuran: 141 MB
- Versi: 1.0.0
- Perangkat yang diuji: Samsung A15, Android 14

## 3. Akun & Peran

### 3.1 Cara kerja akun di aplikasi ini

Aplikasi ini **tidak punya formulir daftar sendiri**. Anda tidak bisa membuat akun
baru dari layar masuk. Caranya begini:

1. Pemilik usaha (Owner) memasukkan **alamat email Gmail** Anda ke dalam aplikasi.
2. Anda membuka aplikasi dan menekan **Masuk dengan Google**.
3. Anda memilih akun Google dengan email tadi. Tidak ada kata sandi khusus untuk aplikasi ini; Google yang mengurus kata sandi Anda.

Jadi, **email yang dipakai harus sama persis** dengan yang didaftarkan Owner. Bila
Anda punya dua akun Google, pilih yang emailnya didaftarkan.

### 3.2 Dua peran dan apa bedanya

Peran adalah "jabatan" Anda di aplikasi. Peran menentukan menu yang tampil di
layar Anda. Ada dua peran:

| | **Owner** (pemilik usaha) | **Kasir** (petugas jaga) |
| - | ------------------------- | ------------------------ |
| Tugas sehari-hari | Mengatur usaha: menu, stok, uang, dan siapa yang boleh memakai aplikasi | Melayani pembeli: mencatat pesanan, membuat minuman, memberi struk |
| Menu di bagian bawah layar | Dashboard, Produk, Stok, Laporan, Kasir, Profil | Dashboard, Antrean, Transaksi, Riwayat, Profil |
| Menambah atau mengubah menu dan harga | Bisa | Tidak bisa |
| Mencatat belanja bahan dan mengatur stok | Bisa | Tidak bisa |
| Melihat laporan pemasukan, pengeluaran, dan saldo | Bisa | Tidak bisa |
| Melihat perkiraan penjualan besok | Bisa | Tidak bisa |
| Mendaftarkan, menonaktifkan, atau menghapus akun orang lain | Bisa | Tidak bisa |
| Mencatat pesanan dan menerima pembayaran | Tidak bisa (layar kasir hanya untuk akun berperan Kasir) | Bisa |
| Mengatur antrean minuman (Menunggu, Diproses, Siap) | Tidak bisa (layar kasir hanya untuk akun berperan Kasir) | Bisa |
| Mencetak struk | Tidak bisa (layar kasir hanya untuk akun berperan Kasir) | Bisa |
| Panduan yang dipakai | Bagian 4.1 | Bagian 4.2 |

Satu email hanya punya satu peran. Akun Owner tidak bisa membuka layar kasir.
Pemilik usaha yang juga ingin melayani pembeli perlu memakai email lain yang
didaftarkan dengan peran Kasir, lalu masuk dengan email itu.

### 3.3 Keadaan sebuah akun

Setiap akun yang didaftarkan punya status:

| Status | Artinya | Bisa masuk? |
| ------ | ------- | ----------- |
| Aktif | Akun boleh dipakai | Ya |
| Nonaktif | Akun dimatikan sementara oleh Owner (misalnya karyawan cuti atau berhenti) | Tidak |
| Belum terdaftar | Email itu tidak ada di daftar | Tidak |

Bila akun Anda dinonaktifkan, Anda tidak bisa masuk lagi sampai Owner
mengaktifkannya kembali. [isi: apakah Anda langsung dikeluarkan bila dinonaktifkan saat sedang memakai aplikasi; uji dulu]

### 3.4 Masuk (login), langkah demi langkah

1. Buka aplikasi **Sticky Milk**. Layar "Selamat Datang!" tampil, lengkap dengan kalimat "Hanya email yang sudah didaftarkan owner yang dapat masuk."
2. Ketuk tombol **Masuk dengan Google**.
3. Jendela pilihan akun Google terbuka. Pilih akun dengan email yang didaftarkan Owner. (Bila akunnya belum ada di HP, ketuk "Tambahkan akun lain" dan masuk ke Google dulu.)
4. Tunggu sebentar. Aplikasi memeriksa email Anda ke daftar akun.
5. Bila terdaftar dan aktif: **Owner** langsung masuk ke Dashboard Owner, **Kasir** langsung masuk ke Dashboard Kasir. Anda tidak perlu memilih peran; aplikasi menentukannya otomatis.

Yang terlihat bila berhasil: bilah menu di bawah layar sesuai peran Anda (lihat tabel 3.2).

### 3.5 Bila masuk ditolak

Bila ada yang salah, muncul kotak **Gagal masuk**. Ketuk **OK**, lalu lihat pesannya:

| Pesan di layar | Artinya dalam bahasa sederhana | Yang harus dilakukan |
| -------------- | ------------------------------ | -------------------- |
| Email belum terdaftar. Hubungi owner. | Email yang Anda pilih tidak ada di daftar, atau akun Anda sedang dinonaktifkan | Minta Owner mendaftarkan atau mengaktifkan email Anda. Pastikan Anda memilih email yang benar |
| Tidak dapat memeriksa akun. Periksa koneksi internet lalu coba lagi. | HP Anda tidak tersambung ke internet, jadi aplikasi tidak bisa memeriksa | Nyalakan Wi-Fi atau data seluler, lalu coba masuk lagi |
| Gagal masuk. Coba lagi. | Proses masuk dengan Google terhenti di tengah jalan | Ketuk **OK**, lalu ulangi dari langkah 2 |

### 3.6 Menambah, menonaktifkan, dan menghapus akun (khusus Owner)

Tugas ini dilakukan Owner. Langkah lengkapnya ada di Bagian 4.1.5. Ringkasnya:
- **Menambah:** tab **Kasir**, ketuk **+**, isi **Email Google**, pilih **Peran**, ketuk **Tambah Akun**.
- **Menonaktifkan:** ubah status akun menjadi nonaktif. Orangnya tidak bisa masuk, tetapi datanya tetap ada dan bisa diaktifkan lagi.
- **Menghapus:** hapus akun bila orangnya tidak akan dipakai lagi.
- Aplikasi **mencegah Owner terakhir dihapus atau dinonaktifkan**, supaya usaha tidak kehilangan pengelolanya.

### 3.7 Keluar (logout)

1. Ketuk tab **Profil** di bilah bawah.
2. Ketuk **Keluar**.
3. Layar kembali ke "Selamat Datang!". Lakukan ini setiap selesai bertugas bila HP dipakai bergantian, supaya orang lain tidak memakai akun Anda.

### 3.8 Keamanan akun (aturan sederhana)

- Jangan meminjamkan HP dalam keadaan masih masuk ke akun Anda.
- Kata sandi Google Anda **tidak pernah** diminta atau disimpan oleh aplikasi ini.
- Jangan membagikan kode verifikasi Google kepada siapa pun.
- Jangan menulis kata sandi di dokumen, foto, atau video demo.

> Perhatian: aplikasi ini tidak punya login dengan email dan kata sandi, dan tidak
> punya tombol "Lupa Password". Bila lupa kata sandi, pulihkan lewat Google
> (akun.google.com), bukan lewat aplikasi.

## 4. Panduan per Fitur

Panduan dibagi menurut peran: **Bagian 4.1 untuk Owner** dan **Bagian 4.2 untuk
Kasir**. Buka bagian yang sesuai peran Anda. Setiap fitur memakai urutan yang
sama: *Tujuan*, *Sebelum mulai*, *Langkah*, *Yang akan Anda lihat*, dan
*Bila ada masalah*. Satu nomor langkah berisi satu tindakan.

## 4.1 Panduan Owner

Setelah masuk sebagai Owner, di bagian bawah layar ada enam tab:
**Dashboard**, **Produk**, **Stok**, **Laporan**, **Kasir**, dan **Profil**.
Urutan yang disarankan untuk pemakai baru: isi **Stok** (bahan), lalu **Produk**
(menu dan resep), lalu daftarkan akun di tab **Kasir**. Setelah itu usaha siap berjalan.

### 4.1.1 Dashboard Owner

**Tujuan:** melihat keadaan usaha hari ini dalam satu layar.
**Sebelum mulai:** masuk sebagai Owner.

**Langkah:**
1. Ketuk tab **Dashboard** di bagian bawah layar.
2. Lihat kartu **Penjualan hari ini**: total uang dari penjualan sejak pagi.
3. Lihat kartu **Transaksi**: jumlah pembayaran yang sudah terjadi hari ini.
4. Lihat kartu **Pesanan aktif**: pesanan yang belum selesai dibuat.
5. Geser layar ke atas. Grafik **Penjualan 7 hari** menunjukkan naik turunnya penjualan seminggu terakhir.
6. Geser lagi. Daftar **Produk terlaris** menunjukkan menu yang paling banyak laku.
7. Geser lagi untuk kartu perkiraan penjualan besok (lihat 4.1.6).

**Yang akan Anda lihat:** angka-angka berubah setiap ada transaksi baru. Bila belum
ada penjualan sepekan terakhir, tampil "Belum ada penjualan dalam 7 hari terakhir."
Itu normal pada usaha yang baru mulai dan bukan kerusakan.

**Bila ada masalah:** angka tidak muncul atau salah → periksa internet, lalu tutup
dan buka lagi aplikasi.

### 4.1.2 Produk (menu)

**Tujuan:** mengatur daftar minuman dan topping yang dijual, harganya, foto, dan
resepnya. Resep penting: dari resep inilah aplikasi tahu berapa bahan yang harus
dikurangi setiap satu porsi terjual.
**Sebelum mulai:** masuk sebagai Owner dan bahan baku sudah ada di tab **Stok** (lihat 4.1.3).

**A. Menambah produk baru**

1. Ketuk tab **Produk**. Layar **Manajemen Produk** ("Kelola nama produk dan harga") tampil.
2. Ketuk **+ Tambah Produk**.
3. Di kolom **Nama produk**, ketik nama menu, misalnya "Sticky Milk Coklat".
4. Di **Kategori**, ketuk **Minuman** atau **Topping**.
5. Di **Jenis harga**, pilih **S & L** bila ada dua ukuran (Small dan Large), atau **Satu harga** bila ukurannya satu.
6. Isi harganya dalam rupiah. Untuk **S & L**: isi **Harga Small** dan **Harga Large**. Untuk **Satu harga**: isi **Harga**.
7. (Boleh dilewati) Di **Foto produk (opsional)**, ketuk untuk memilih foto dari galeri HP.
8. Pada **Resep · Bahan per porsi**, ketuk untuk menambah bahan, pilih bahannya, lalu isi jumlah untuk **satu porsi**. Ulangi sampai semua bahan terisi. Resep wajib punya minimal satu bahan.
9. Ketuk **Simpan Produk & Resep**.

**Yang akan Anda lihat:** produk baru muncul di daftar **Manajemen Produk**. Bila layar
tertutup sebelum Anda menyimpan, ketikan Anda tersimpan otomatis sebagai draf di
HP dan muncul lagi saat Anda membuka **Tambah Produk**.

**B. Mengubah produk**

1. Di layar **Manajemen Produk**, ketuk produk yang ingin diubah. Layar **Edit Menu** tampil.
2. Ubah nama, kategori, harga, foto (ada tombol **Hapus foto**), atau resep.
3. Ketuk **Simpan Perubahan**.

**C. Mencari dan menyaring**

- Ketik di kolom **Cari produk** untuk mencari nama.
- Ketuk pilihan kategori (Semua, Minuman, atau Topping) di atas daftar untuk menyaring.

**D. Menghapus produk**

1. Di daftar, ketuk ikon tempat sampah pada produk yang dimaksud.
2. Kotak **Hapus produk?** tampil. Ketuk **Hapus** untuk melanjutkan, atau **Batal** untuk membatalkan.

Hati-hati: produk yang dihapus hilang dari daftar menu Kasir.

**Bila ada masalah:**
- "Nama produk wajib diisi." → kolom nama masih kosong.
- "Resep wajib diisi minimal 1 bahan baku." → tambahkan minimal satu bahan di resep.
- "Isi jumlah untuk semua bahan di resep." → ada bahan di resep yang jumlahnya belum diisi.
- "Gagal menyimpan." → biasanya karena internet; periksa lalu ketuk simpan lagi.
- Daftar bahan kosong saat membuat resep → bahan belum dibuat; isi dulu di tab **Stok** (4.1.3).

### 4.1.3 Stok Bahan dan Pengadaan

**Tujuan:** memantau sisa bahan, menambah bahan baru, dan mencatat belanja bahan.
**Sebelum mulai:** masuk sebagai Owner.

**A. Melihat sisa stok**

1. Ketuk tab **Stok**. Layar **Stok Bahan** tampil.
2. Lihat daftar bahan beserta jumlah sisanya.
3. Bahan yang jumlahnya sudah sama atau di bawah batas minimumnya diberi tanda **Hampir habis**. Bila semuanya aman, tampil "Semua stok masih aman."
4. Ketuk **Urut menipis** supaya bahan yang paling menipis tampil paling atas.
5. Ketik di kolom **Cari bahan baku** untuk mencari bahan tertentu.

**B. Menambah bahan baru**

1. Di layar **Stok Bahan**, ketuk tombol **+**. Layar **Tambah Bahan** tampil.
2. Di **Nama bahan** ketik nama, misalnya "Susu".
3. Di **Satuan** pilih **ml** (cair), **gram** (padat), atau **pcs** (buah, misalnya gelas).
4. Di **Stok saat ini** isi jumlah bahan yang ada sekarang.
5. Di **Batas minimum (ingatkan jika di bawah ini)** isi angka di mana Anda mau diingatkan. Contoh: bila bahan harus dibeli saat tinggal 500 ml, isi 500.
6. Ketuk tombol simpan.

**C. Mengubah atau menghapus bahan**

1. Ketuk nama bahan di daftar. Layar **Edit Bahan** tampil.
2. Ubah isiannya lalu simpan, atau ketuk **Hapus Bahan**.
3. Bahan yang masih dipakai di resep produk **tidak bisa dihapus**. Kotak "Bahan tidak bisa dihapus" menyebutkan resep mana yang memakainya. Ubah resep itu lebih dulu bila memang mau menghapus.

**D. Mencatat belanja bahan (stok masuk)**

1. Di layar **Stok Bahan**, ketuk **Catat Stok Masuk**.
2. Ketuk **Pilih Bahan Baku** lalu pilih bahan yang dibeli.
3. Di **Jumlah masuk** isi jumlah yang dibeli, sesuai satuan bahan.
4. Di **Nominal harga** isi **total harga pembelian**, bukan harga per satuan.
5. (Boleh dilewati) Di **Catatan (opsional)** tulis keterangan, misalnya "Beli di Toko Maju Jaya".
6. Lihat **Stok saat ini** dan **Stok setelah** untuk memastikan hitungannya benar.
7. Ketuk tombol simpan.

**Yang akan Anda lihat:** stok bahan bertambah, dan belanja itu tercatat di
**Riwayat Pengadaan** serta masuk sebagai pengeluaran di tab **Laporan**.

**E. Melihat atau membetulkan riwayat belanja**

1. Di layar **Stok Bahan**, ketuk **Riwayat Pengadaan**.
2. Lihat daftar belanja dan **Total pengeluaran belanja bahan**.
3. Ketuk satu catatan bila ada yang salah. Layar **Edit Pengadaan** tampil.
4. Ketuk **Simpan Perubahan** untuk membetulkan, atau **Hapus Catatan** untuk membatalkan. Stok ikut menyesuaikan otomatis.
5. Ketuk **Kembali ke Stok** untuk pulang.

Bila kosong, tampil "Belum ada pengadaan stok. Catat dari layar Stok." Itu normal.

**Bila ada masalah:**
- "Nama bahan wajib diisi." / "Bahan dengan nama ini sudah ada." → ganti atau lengkapi nama.
- "Jumlah masuk wajib diisi." atau "Nominal harga wajib diisi." → kolom kosong.
- "Belum ada bahan baku. Tambahkan bahan di menu Stok dulu." → buat bahannya lebih dulu (bagian B).
- Tombol **Coba lagi** muncul → data gagal dimuat; periksa internet lalu ketuk.

### 4.1.4 Laporan Keuangan

**Tujuan:** melihat uang masuk (dari penjualan), uang keluar (dari belanja bahan),
dan sisanya (saldo).
**Sebelum mulai:** masuk sebagai Owner; sudah ada penjualan atau belanja bahan.

**Langkah:**
1. Ketuk tab **Laporan**. Layar **Laporan Keuangan** ("Saldo, pendapatan, dan pengeluaran") tampil.
2. Pilih cara melihat: **Tanggal** (per hari), **Bulan**, atau **Tahun**.
3. Ketuk **‹** untuk periode sebelumnya, **›** untuk periode berikutnya, atau **Hari ini** untuk kembali ke hari ini.
4. Baca kartu **Saldo** (sisa), **Pendapatan** (uang masuk), dan **Pengeluaran** (uang keluar).
5. Geser ke **Rincian** untuk melihat satu per satu: **Waktu**, **Jenis** (penjualan atau stok masuk), **Keterangan**, dan **Nominal**.
6. Ketuk **Ekspor Laporan** untuk menyimpan atau membagikan laporan.

**Yang akan Anda lihat:** pendapatan berasal dari transaksi Kasir, pengeluaran dari
catatan stok masuk. Bila periode kosong, tampil "Belum ada catatan di periode ini."
Ekspor berbeda tergantung perangkat: di web berkas CSV diunduh; di HP laporan
dicetak atau disimpan sebagai PDF lewat dialog cetak, dan bila modul cetak tidak
ada, laporan dibagikan sebagai teks lewat menu Bagikan.

Di bagian bawah ada **Perkiraan vs Kenyataan**, yang membandingkan perkiraan
penjualan dengan penjualan sebenarnya (lihat 4.1.6).

**Bila ada masalah:**
- "Gagal memuat laporan. Periksa koneksi internet." → HP tidak tersambung; nyalakan internet lalu buka ulang tab.
- "Belum ada catatan pada periode ini untuk diekspor." → pilih periode yang ada datanya.
- "Gagal mengekspor" → coba lagi; bila berulang, catat dan laporkan.

### 4.1.5 Manajemen Kasir

**Tujuan:** mengatur siapa saja yang boleh memakai aplikasi.
**Sebelum mulai:** masuk sebagai Owner dan tahu alamat Gmail orang yang akan didaftarkan.

**A. Mendaftarkan akun**

1. Ketuk tab **Kasir**. Layar **Manajemen Kasir** tampil, berisi daftar akun yang sudah ada.
2. Ketuk tombol **+** (Tambah akun).
3. Di **Email Google**, ketik email Gmail orang itu dengan benar, misalnya `nama@gmail.com`.
4. (Boleh dilewati) Di **Nama (opsional)** ketik namanya.
5. Di **Peran**, ketuk **Kasir** (petugas jaga) atau **Owner** (pemilik usaha). Beri peran Owner hanya kepada orang yang benar-benar dipercaya mengelola usaha.
6. Ketuk **Tambah Akun**.
7. Beri tahu orang itu supaya masuk dengan **Masuk dengan Google** memakai email yang sama.

**B. Menonaktifkan sementara**

1. Di daftar akun, cari akunnya. Status tertulis **Aktif** atau **Nonaktif**.
2. Geser sakelar (switch) di kartu akun itu ke posisi mati. Status berubah menjadi **Nonaktif**.
3. Untuk mengaktifkan lagi, geser sakelar ke posisi hidup.

**C. Menghapus akun**

1. Ketuk ikon tempat sampah di kartu akun.
2. Kotak **Hapus akun?** tampil. Ketuk **Hapus** untuk melanjutkan atau **Batal**.

**Yang akan Anda lihat:** akun Anda sendiri ditandai **Anda** dan tidak punya
sakelar atau tempat sampah, sehingga Anda tidak bisa menonaktifkan atau menghapus
diri sendiri. Aplikasi juga melindungi Owner terakhir agar tidak hilang.

**Bila ada masalah:**
- "Email wajib diisi." / "Format email tidak valid." → periksa ejaan email.
- "Email sudah terdaftar." → email itu sudah ada di daftar; cukup aktifkan bila nonaktif.
- "Gagal menambah akun." / "Gagal mengubah status akun." / "Gagal menghapus akun." → periksa internet lalu coba lagi.
- Daftar kosong: "Belum ada akun. Tekan + untuk mendaftarkan kasir."

### 4.1.6 Prediksi Penjualan (Fitur AI)

**Tujuan:** memperkirakan berapa yang akan laku besok, supaya bahan yang disiapkan
tidak terlalu banyak (sisa) dan tidak kurang (kehabisan).
**Sebelum mulai:** masuk sebagai Owner. Aplikasi perlu riwayat penjualan: minimal
14 hari untuk perkiraan dari model, atau 7 sampai 13 hari untuk perkiraan sederhana.
Kurang dari itu, angka tidak dihitung.

**Langkah:**
1. Ketuk tab **Dashboard**, lalu geser ke bagian perkiraan penjualan.
2. Ketuk **Lihat Prediksi**. Perhitungan baru berjalan setelah tombol ini ditekan, supaya baterai hemat.
3. Baca kartu **Perkiraan Penjualan Besok**: perkiraan uang yang masuk besok, dengan kisarannya (misalnya "antara sekian dan sekian").
4. Baca kartu **7 Hari ke Depan**. Makin jauh harinya, makin tidak pasti.
5. Baca kartu **Siapkan Besok**: porsi menu yang sebaiknya disiapkan. Ketuk satu menu untuk melihat rincian per ukuran (S dan L).
6. Ketuk **Cara hitung** untuk melihat dari mana angkanya, berapa hari data yang dipakai, dan kapan terakhir diperbarui.
7. Untuk memeriksa ketepatannya, buka tab **Laporan**, lalu lihat **Perkiraan vs Kenyataan**.

**Cara membaca label sumber** (tulisan kecil di kartu; selalu apa adanya):

| Label | Artinya |
| ----- | ------- |
| Dihitung AI di HP ini | Dihitung oleh model komputer yang berjalan di HP Anda |
| Perkiraan sederhana (rata-rata 7 hari terakhir) | Memakai rata-rata penjualan 7 hari terakhir, karena model belum bisa dipakai atau tidak lebih baik |
| Data belum cukup. Perlu minimal 14 hari penjualan | Riwayat terlalu pendek; belum ada angka |

Pita **DATA CONTOH — bukan penjualan nyata** berarti angka berasal dari contoh,
bukan dari penjualan Anda. Jangan jadikan dasar belanja.

**Hal penting yang perlu diketahui:**
- Perkiraan adalah **bantuan, bukan kepastian**. Jadikan patokan, lalu sesuaikan dengan pengalaman Anda (hari libur, cuaca, acara).
- Model dilatih dari data contoh karena usaha belum punya catatan penjualan panjang. Akurasi nyatanya belum diketahui. Makin lama aplikasi dipakai, makin berharga datanya untuk melatih ulang.
- Model berjalan di APK yang dipasang. Bila aplikasi dibuka lewat Expo Go (alat pengembang), yang tampil adalah perkiraan sederhana.

**Bila ada masalah:**
- Label selalu "Perkiraan sederhana" → hal ini wajar bila model tidak aktif; lihat Bagian 5.
- "Data belum cukup" → teruskan mencatat penjualan sampai cukup hari.
- Tombol **Lihat Prediksi** tidak mengubah apa-apa → tutup dan buka lagi aplikasi.

## 4.2 Panduan Kasir

Setelah masuk sebagai Kasir, di bagian bawah layar ada lima tab: **Dashboard**,
**Antrean**, **Transaksi**, **Riwayat**, dan **Profil**. Kasir tidak melihat menu
Produk, Stok, Laporan, dan Kasir milik Owner. Alur kerja sehari-hari:
**Transaksi** (terima pesanan dan bayar) → **Antrean** (buat minuman) →
**Riwayat** (struk dan rekap).

### 4.2.1 Dashboard Kasir

**Tujuan:** melihat ringkasan kerja hari ini dan memulai transaksi dengan cepat.
**Sebelum mulai:** masuk sebagai Kasir.

**Langkah:**
1. Ketuk tab **Dashboard**.
2. Lihat **Penjualan Saya Hari Ini**: uang dari penjualan yang Anda catat hari ini.
3. Lihat jumlah **Transaksi** dan **Antrean aktif**.
4. Ketuk **Lihat semua** untuk membuka daftar antrean lengkap.
5. Ketuk **+ Transaksi Baru** untuk langsung membuat pesanan baru.

**Yang akan Anda lihat:** pesanan yang berstatus **Menunggu** tampil di daftar antrean.
Bila kosong, tampil "Belum ada antrean hari ini." Itu normal di awal hari.

**Bila ada masalah:** angka tidak muncul → periksa internet lalu buka ulang aplikasi.

### 4.2.2 Transaksi Penjualan

**Tujuan:** mencatat pesanan pembeli, menerima pembayaran, dan membuat antrean.
Bahan dikurangi otomatis sesuai resep.
**Sebelum mulai:** masuk sebagai Kasir; Owner sudah mengisi menu dan stok bahan.

**Langkah:**
1. Ketuk tab **Transaksi**, atau **+ Transaksi Baru** di Dashboard. Layar **Transaksi Penjualan** tampil, awalnya "Belum ada item dipilih".
2. Ketuk **Tambah menu**. Layar **Pilih Menu** tampil.
3. Pilih kelompok menu: **Semua**, **Sticky Milk**, **Smoothies**, atau **Topping**. Atau ketik nama di kolom **Cari menu**.
4. Ketuk menu yang dipesan, lalu ketuk ukurannya bila ada pilihan ukuran. Item masuk ke pesanan. Bila bahan untuk menu itu tidak cukup, tombolnya tampak pudar dan muncul kotak **Stok tidak cukup** yang menyebut bahan apa yang kurang. Item tidak ditambahkan.
5. Ulangi langkah 4 untuk menu lain, lalu ketuk **Kembali ke Pesanan**.
6. Periksa daftar item. Ubah jumlah dengan tombol tambah dan kurang di tiap item. Lihat **Total** di bawahnya.
7. Pilih **Metode pembayaran**: **Tunai** (uang kertas atau koin) atau **QRIS** (pembeli bayar lewat kode QR).
8. Bila **Tunai**, isi **Uang diterima** dengan uang yang diberikan pembeli. Aplikasi menampilkan **Kembalian**.
9. Ketuk **Bayar & Buat Antrean**.

**Yang akan Anda lihat:** pesanan masuk antrean dengan nomor berurutan (A-001,
A-002, dan seterusnya) berstatus **Menunggu**, dan stok bahan berkurang
sesuai resep. Untuk **QRIS**, uang diterima dianggap sama dengan total.

**Bila ada masalah:**
- "Pesanan kosong — Tambahkan minimal satu item dulu ya." → pilih menu lebih dulu.
- "Uang kurang" → uang diterima lebih kecil dari total; isi yang benar.
- "Stok tidak cukup" → bahan tidak mencukupi. Pesanan ditolak supaya stok tidak minus. Bilang ke Owner supaya mencatat belanja bahan, atau ganti menu.
- "Transaksi gagal" → periksa internet lalu ketuk **Bayar & Buat Antrean** lagi. Tunggu tulisan **Memproses...** selesai; jangan menekan dua kali.

### 4.2.3 Antrean Pesanan

**Tujuan:** mengatur urutan pembuatan minuman supaya tidak ada pesanan terlewat.
**Sebelum mulai:** masuk sebagai Kasir; ada pesanan hari ini.

**Langkah:**
1. Ketuk tab **Antrean**. Layar **Antrean Pesanan** tampil.
2. Gunakan saringan di atas: **Semua**, **Menunggu**, **Diproses**, atau **Siap**.
3. Mulai dari pesanan **Menunggu** paling atas. Ketuk **Proses** saat mulai membuat minumannya. Status berubah menjadi **Diproses**.
4. Setelah minuman jadi, ketuk **Selesai**. Status berubah menjadi **Siap**.
5. Panggil pembeli sesuai nomor antrean dan serahkan minumannya.

**Arti warna status:** **Menunggu** kuning (belum dibuat), **Diproses** biru
(sedang dibuat), **Siap** hijau (sudah jadi).

**Yang akan Anda lihat:** pesanan baru dari tab **Transaksi** langsung muncul di sini.
Bila kosong, tampil "Belum ada pesanan hari ini."

**Bila ada masalah:** "Gagal mengubah status" → coba lagi. Tombol **Coba lagi** muncul
bila daftar gagal dimuat; periksa internet lalu ketuk.

### 4.2.4 Riwayat Transaksi dan Struk

**Tujuan:** melihat transaksi yang sudah dibayar dan memberi struk kepada pembeli.
**Sebelum mulai:** masuk sebagai Kasir; sudah ada transaksi.

**Langkah:**
1. Ketuk tab **Riwayat**. Layar **Riwayat Transaksi** ("Daftar transaksi yang sudah diproses") tampil.
2. Ketuk **‹** atau **›** untuk berpindah periode, atau **Hari ini** untuk kembali ke hari ini. Lihat **Pendapatan** pada periode itu.
3. Di daftar, tiap transaksi memuat nomor **TRX** dan metode **Tunai** atau **QRIS**.
4. Ketuk satu transaksi. Layar **Detail Transaksi** (**Struk Pembayaran**) tampil.
5. Periksa isi struk: **No.**, **Tanggal**, **Kasir**, **Item pesanan**, **Subtotal**, **Total**, **Uang diterima**, dan **Kembalian**.
6. Ketuk **Cetak Struk**.
7. Di dialog cetak, pilih printer yang terhubung, atau pilih simpan sebagai PDF.

**Yang akan Anda lihat:** struk bertuliskan "STICKY MILK" dan di bawahnya "Terima kasih
telah berbelanja!". Bila modul cetak tidak ada di build yang dipasang, struk
dibagikan sebagai teks lewat menu **Bagikan** (misalnya ke WhatsApp pembeli).

**Bila ada masalah:**
- "Gagal mencetak struk. Pastikan printer terhubung atau coba lagi." → periksa printer lalu ketuk **Cetak Struk** lagi, atau simpan sebagai PDF.
- "Belum ada transaksi di periode ini." → periode itu kosong; ganti periode.
- "Gagal memuat riwayat. Periksa koneksi internet." → nyalakan internet lalu buka ulang tab.
- "Data transaksi tidak ditemukan." → kembali ke daftar lalu pilih ulang.

## 5. Troubleshooting

Susunan: gejala → penyebab yang paling mungkin → perbaikan. Perbaikan yang belum
dicoba ditandai "belum teruji".

| Gejala | Penyebab yang paling mungkin | Perbaikan |
| ------ | ---------------------------- | --------- |
| Kotak "Gagal masuk": "Email belum terdaftar. Hubungi owner." | Email Google belum didaftarkan Owner, atau akun nonaktif | Minta Owner menambahkan atau mengaktifkan email di tab Kasir (4.1.5), lalu masuk lagi |
| "Tidak dapat memeriksa akun. Periksa koneksi internet lalu coba lagi." | HP offline saat aplikasi memeriksa tabel akun | Sambungkan internet, ketuk OK, lalu masuk ulang (belum teruji) |
| Login Google di Expo Go terus memuat setelah memilih akun | Dugaan: alamat proxy Expo (`auth.expo.io`) tidak cocok dengan pemilik proyek; belum terbukti | Uji login di APK (memakai `kelompok6://auth/callback`), bukan Expo Go (belum teruji) |
| Galat merah `NitroModules` saat dibuka di Expo Go | Modul native TFLite tidak ada di Expo Go | Pakai APK atau development build; di Expo Go aplikasi memakai perkiraan sederhana |
| Label prediksi selalu "Perkiraan sederhana (rata-rata 7 hari terakhir)" | Expo Go atau web; atau model tidak termuat atau tidak lebih baik dari rata-rata 7 hari | Uji di APK terbaru; cek log "[forecast] model TFLite gagal dimuat" |
| "Data belum cukup. Perlu minimal 14 hari penjualan" | Riwayat penjualan kurang dari 7 hari | Tambah transaksi sampai cukup hari, lalu ketuk **Lihat Prediksi** lagi |
| "Stok tidak cukup" saat membuat pesanan | Bahan menurut resep tidak mencukupi | Owner mencatat belanja lewat **Catat Stok Masuk** (4.1.3), lalu ulangi |
| "Gagal memuat laporan. Periksa koneksi internet." | Tidak ada koneksi ke server | Sambungkan internet, buka ulang tab Laporan |
| Dashboard atau Laporan kosong | Belum ada transaksi pada hari atau periode itu; bukan galat | Periksa periode dan data di tabel pesanan Supabase; jangan mengisi angka contoh untuk menutupi layar kosong |
| Cetak struk hanya membuka menu Bagikan teks | Build tidak memuat modul cetak (`expo-print`) | Pasang APK yang dibuat setelah commit `03fd7de`, yang memuat `expo-print` |
| `eas build` menolak: "Entity not authorized" (saat membangun) | Akun EAS yang login tidak punya akses ke proyek yang dirujuk `projectId` | Login dengan akun pemilik proyek, atau jalankan `eas init` untuk proyek sendiri ([isi: langkah yang dipakai]) |
| Ukuran APK sekitar 300 MB | Lima gambar menu berukuran 5600 x 7500 piksel ikut terbundel | Gunakan gambar yang sudah diperkecil (1000 x 1339 piksel), lalu build ulang. Setelah build ulang, ukuran APK menjadi sekitar 141 MB |

## 6. FAQ

**Apakah aplikasi butuh internet?**
Ya untuk masuk, data produk, stok, pesanan, dan laporan, karena semuanya disimpan
di Supabase. Perhitungan perkiraan penjualan berjalan di HP, tetapi memakai data
transaksi yang diambil dari server, jadi tetap perlu data yang sudah termuat.
[isi: hasil uji offline dari checklist Bab 4.5 laporan]

**Siapa saja yang bisa memakai aplikasi ini?**
Dua peran: Owner (kelola produk, stok, laporan, akun Kasir, prediksi) dan Kasir
(transaksi, antrean, riwayat, struk). Peran ditentukan oleh Owner saat mendaftarkan email.

**Di mana data saya disimpan?**
Di Supabase (database, autentikasi, dan penyimpanan foto). Aplikasi tidak
menyimpan kata sandi karena masuk memakai akun Google. Draf formulir tambah
produk disimpan sementara di HP.

**Apakah angka prediksi bisa dipercaya?**
Sebagai bantuan, bukan kepastian. Model dilatih dari data simulasi, dan pada
pengujian hanya sedikit lebih baik dari rata-rata 7 hari (MAE 1,9299 berbanding
1,9763 porsi). Akurasi untuk penjualan nyata belum diketahui; bandingkan dengan
bagian **Perkiraan vs Kenyataan** di tab Laporan.

**Bagaimana memperbarui aplikasi?**
Instal APK versi baru. Belum ada pembaruan otomatis (EAS Update) yang disiapkan.

## 7. Changelog

| Versi | Profile | Tanggal | Perubahan |
| ----- | ------- | --------- | --------- |
| 1.0.0 | Preview | 5 Desember 2026 | Rilis awal: login Google berbasis peran, kelola produk dan stok, laporan keuangan, kasir dan antrean, struk, perkiraan penjualan di HP dengan cadangan rata-rata 7 hari, cetak lewat `expo-print` |
| 2.0.0 | Preview | 7 Desember 2026 | Kotak pemberitahuan (peringatan, konfirmasi hapus, dan pesan galat) kini tampil dengan tampilan khusus aplikasi. Ukuran APK menjadi sekitar 135 MB. |
| 3.0.0 | Preview | 7 Desember 2026 | Kotak pemberitahuan (peringatan, konfirmasi hapus, dan pesan galat) kini tampil dengan tampilan khusus aplikasi. Ukuran AAB menjadi sekitar 100 MB. |

## 8. Video Demo

[Link Video Demo](https://youtu.be/qomTv2gTcqQ)

> Aturan: setiap build baru (naik versi) wajib memeriksa ulang panduan ini —
> langkah dan changelog diperbarui bersamaan dengan rilis.

> Aturan: setiap build baru (naik versi) wajib memeriksa ulang panduan ini —
> langkah dan changelog diperbarui bersamaan dengan rilis.
