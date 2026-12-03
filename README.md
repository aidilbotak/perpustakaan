# Pustaka Digital — Sistem Manajemen Perpustakaan

Project contoh Capstone Pemrograman Web XI PPLG (Opsi B). Teknologi: HTML5, CSS3, JavaScript native, PHP native, MySQL/MariaDB.

## Fitur
- Login/logout berbasis session; password disimpan dengan `password_hash()` dan diperiksa dengan `password_verify()`.
- Dashboard ringkasan koleksi, anggota, transaksi aktif, dan keterlambatan.
- Katalog buku, pencarian judul/penulis, filter kategori, tambah buku.
- Data anggota, pencarian, tambah anggota.
- Peminjaman dengan validasi stok dan pengurangan stok otomatis; pengembalian menaikkan stok kembali.
- Denda otomatis Rp1.000 per hari setelah tanggal jatuh tempo (masa pinjam 7 hari).
- Rekap transaksi dan cetak melalui fitur Print browser (pilih Save as PDF).
- Layout responsif desktop/mobile, modal form, validasi browser, query PDO prepared statements, dan CSRF token untuk form transaksi.

## Cara menjalankan (XAMPP)
1. Salin folder `perpus-digital` ke `C:/xampp/htdocs/`.
2. Jalankan Apache dan MySQL dari XAMPP.
3. Buka `http://localhost/phpmyadmin`, pilih tab Import, lalu impor `database.sql`.
4. Buka `http://localhost/perpus-digital/register_admin.php` satu kali untuk membuat akun awal.
5. Segera hapus `register_admin.php` setelah akun dibuat.
6. Login di `http://localhost/perpus-digital/login.php` dengan username `admin` dan password `admin123`.
7. Untuk pengaturan database non-default, edit `config/database.php`.

## Catatan pengembangan
Ini starter project untuk dikembangkan dan diuji, bukan sistem produksi. Sebelum demo/penilaian, tambahkan fitur edit/hapus data, pagination, pengelolaan kategori, pembatasan akses per role yang lebih ketat, validasi server-side yang lebih lengkap, serta uji Blackbox. Ganti password awal dan hapus skrip pembuatan admin. Sampel kategori dan buku tersedia di SQL.

## Struktur folder
- `config/`: koneksi database dan autentikasi/session
- `assets/`: CSS dan JavaScript
- `actions/`: tempat yang disiapkan untuk pemisahan action pada pengembangan berikutnya
- `views/`: tempat yang disiapkan untuk pemisahan tampilan pada pengembangan berikutnya
- `index.php`: dashboard dan modul aplikasi
- `login.php`, `logout.php`: autentikasi
- `database.sql`: skema dan data sampel
