# FOODLY — WEBSITE MENU DAN PEMESANAN MAKANAN ONLINE

Proyek UAS Pemrograman Web 1 — Tema nomor 22: Website Menu dan Pemesanan Makanan Online.

## IDENTITAS MAHASISWA
- Nama: Reza Ardiansyah
- NIM: 241091700078
- KELAS: 05SISE001
- Tema: Nomor 22 — Website Menu dan Pemesanan Makanan Online 

## TAUTAN REPOSITORY
- GITHUB: https://rezaardiansyahhh22-crypto.github.io/UAS-Pemesanan-Makanan-Reza-Ardiansyah-241091700078/
- YOUTUBE: https://youtu.be/kMYnnWvdY5c?si=52MCRndjtUF1jxDg&t=3


## DESKRIPSI
FOODLY adalah website simulasi pemesanan makanan online. Pengguna dapat melihat menu, memfilter kategori, mencari produk, menambahkan produk ke keranjang, mengubah jumlah, dan mengirim formulir pemesanan.

## TEKNOLOGI YANG DI GUNAKAN
- HTML5 semantik
- CSS3 (Flexbox, Grid, responsive media queries)
- JavaScript (array, object, function, percabangan, perulangan, DOM, event handling)
- jQuery 3.7.1 (selector, manipulasi elemen, event, efek)
- AJAX jQuery `$.get()` untuk membaca `data/menu.json`
- localStorage untuk simulasi keranjang dan riwayat pesanan

## STRUKTUR FOLDER
```text
foodly/
├── index.html
├── css/style.css
├── js/script.js
├── data/menu.json
├── images/
└── README.md
```

## CARA MENJALANKAN
1. Ekstrak folder `foodly`.
2. Buka folder menggunakan Visual Studio Code.
3. Jalankan `index.html` menggunakan ekstensi **Live Server**.
4. Jangan membuka `index.html` langsung dengan `file://`, karena AJAX membaca file JSON dan memerlukan web server lokal.
5. Pastikan koneksi internet tersedia untuk CDN jQuery, Google Fonts, dan gambar menu.

## FITUR UTAMA
- Navigasi responsif.
- Daftar menu makanan/minuman dari file JSON.
- Filter kategori dan pencarian menu.
- Keranjang: tambah, kurangi, hapus, subtotal, dan total.
- Form checkout dengan validasi nama, nomor WhatsApp, alamat, dan pembayaran.
- Struk simulasi ditampilkan setelah pesanan berhasil dibuat.
- Penyimpanan keranjang dan riwayat pesanan melalui localStorage.
- AJAX menampilkan data JSON tanpa memuat ulang halaman.

## CATATAN
Website ini merupakan simulasi pembelajaran. Struk yang ditampilkan bukan bukti transaksi nyata; pembayaran dan pengiriman makanan tidak diproses. Data localStorage tersimpan pada browser/perangkat yang sama.



