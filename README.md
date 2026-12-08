🧸 Kidowear — Toko Pakaian Anak (0–12 Tahun)

Aplikasi web katalog dan simulasi belanja pakaian anak berbasis front-end yang dibangun dengan fokus pada interaksi visual yang ramah pengguna, rak pakaian interaktif, dukungan mode gelap/terang, serta pengalaman belanja yang responsif di perangkat desktop maupun mobile.

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-SPA-CA4245?style=flat-square&logo=reactrouter&logoColor=white)
![Deployed on Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

---

Kidowear adalah prototipe aplikasi web e-commerce pakaian anak usia 0–12 tahun berbasis front-end yang dirancang untuk memberikan pengalaman belanja yang ramah orang tua, responsif di perangkat seluler maupun desktop, serta dilengkapi fitur eksplorasi rak baju interaktif dan panduan ukuran yang jelas.

Catatan Portofolio: Aplikasi ini merupakan proyek studi kasus front-end murni. Seluruh data produk, tarif ongkos kirim, dan metode pembayaran berjalan sebagai simulasi sisi klien (client-side) menggunakan localStorage tanpa transaksi finansial sungguhan.

🛍️ Panduan Pemilihan Baju hingga Pemesanan

Berikut adalah alur lengkap penggunaan aplikasi Kidowear bagi pengunjung:

1. Eksplorasi Koleksi di Halaman Beranda

Rak Baju Interaktif (Interactive Closet Rack): Arahkan kursor (atau ketuk pada layar ponsel) ke deretan baju yang tergantung di rel untuk melihat pratinjau masing-masing koleksi.

Mode Inspeksi Produk: Klik baju yang sedang menghadap ke depan (atau tekan tombol Lihat Detail) untuk masuk ke tampilan fokus:

Klik Hang-Tag Warna yang menggantung di sisi kanan bahu baju untuk melihat variasi warna.

Gunakan tombol Foto 1 / Foto 2 di bawah nama produk untuk melihat sudut pandang foto pakaian.

Tekan Pilih Ukuran & Beli untuk langsung menuju halaman detail produk.

Belanja Berdasarkan Usia: Anda juga dapat memilih kartu rentang usia (0–12 Bulan, 1–3 Tahun, 4–6 Tahun, atau 7–12 Tahun) di bagian bawah beranda untuk menyaring katalog secara otomatis.

2. Mencari & Menyaring Produk di Katalog

Buka menu Katalog melalui navigasi atas (desktop) atau floating bottom tab bar (seluler).

Gunakan Kolom Pencarian untuk mencari nama pakaian (misalnya: "jumper", "kardigan", atau "jaket").

Kombinasikan filter Rentang Usia, Kategori Pakaian (Atasan, Bawahan, Setelan, Luaran), dan opsi Hanya yang Tersedia untuk mempersempit pilihan.

3. Memilih Ukuran yang Tepat & Menambahkan ke Keranjang

Klik salah satu kartu produk untuk membuka halaman Detail Produk.

Cek Panduan Ukuran: Jika ragu menentukan ukuran anak, buka halaman Panduan Ukuran untuk mencocokkan Tinggi Badan (cm), Berat Badan (kg), dan Lingkar Dada (cm) si kecil dengan kode ukuran (NB hingga 12T).

Pilih Varian: Klik lingkaran warna yang diinginkan, lalu pilih ukuran yang tersedia (ukuran yang habis otomatis ditandai nonaktif).

Tentukan jumlah pembelian menggunakan tombol - dan +, kemudian tekan Tambah ke Keranjang.

4. Mengelola Keranjang Belanja

Buka halaman Keranjang untuk meninjau ulang daftar pakaian yang sudah dipilih.

Anda dapat mengubah jumlah barang atau menghapus item tertentu. Seluruh perubahan tersimpan otomatis di browser (localStorage), sehingga data keranjang tidak hilang meskipun halaman dimuat ulang.

Jika sudah sesuai, klik Lanjut ke Checkout.

5. Proses Pemesanan (Checkout Simulasi)

Isi Data Penerima: Masukkan nama penerima, nomor telepon contoh, dan alamat pengiriman contoh (atau gunakan tombol Isi Data Contoh Otomatis di kanan atas formulir untuk pengujian cepat).

Pilih Pengiriman Contoh: Tentukan layanan kurir simulasi (Hemat, Reguler, atau Kilat) yang otomatis menghitung total tagihan.

Pilih Metode Pembayaran Simulasi: Pilih antara QRIS Simulasi, Transfer Virtual Account, atau Dompet Digital.

Tekan tombol Bayar Sekarang (Simulasi) untuk menyelesaikan pesanan.

6. Konfirmasi Pesanan

Sistem akan menampilkan Nomor Pesanan Contoh (format KDW-YYYYMMDD-XXX), rincian pengiriman, metode pembayaran, serta daftar pakaian yang dipesan.

🛠️ Teknologi yang Digunakan

React 19 & TypeScript: Arsitektur komponen modular dengan pengetikan data ketat (strict typing).

Vite: Build tool modern dengan waktu kompilasi cepat dan optimasi bundle produksi.

Tailwind CSS: Desain mobile-first dengan palet warna hangat (Cream, Coral, Mint, Charcoal) dan animasi CSS ringan.

React Router: Manajemen rute SPA serta sinkronisasi parameter pencarian dan filter pada URL (useSearchParams).

Lucide React: Kumpulan ikon antarmuka yang konsisten dan ringan.