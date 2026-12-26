<p align="center"><img src="assets/logo.svg" width="96" alt="Logo Template Landing Page UMKM"></p>

# Template Landing Page UMKM

Template halaman usaha satu halaman untuk UMKM: katalog dan harga, keunggulan, jam buka, lokasi Google Maps, dan tombol WhatsApp. Tiap produk di katalog punya tombol "Pesan" sendiri yang membuka WhatsApp dengan teks sudah menyebut nama produk dan harganya, jadi pengunjung tidak perlu mengetik ulang. HTML, CSS, dan JavaScript biasa, tanpa build step dan tanpa gambar eksternal, jadi ringan dibuka di HP dan gratis dihosting.

Usaha contoh di template ini ("Kedai Contoh Senja") bersifat fiktif, hanya untuk memperlihatkan tampilan. Nomor WhatsApp di dalamnya juga nomor placeholder, wajib diganti sebelum dipakai.

## Cara pakai

1. Unduh atau clone repo ini.
2. Buka `config.js`, ganti isinya dengan data usaha kamu (lihat bagian di bawah).
3. Buka `index.html` di browser untuk melihat hasilnya. Selesai, tidak ada yang perlu diinstal.

## Mengganti isi lewat config.js

Semua isi halaman diatur dari satu file: `config.js`. File lain tidak perlu disentuh.

| Isian | Keterangan |
| --- | --- |
| `nama` | Nama usaha, tampil besar di atas dan jadi judul tab browser |
| `tagline` | Satu kalimat penjelas usaha |
| `deskripsi` | Cerita singkat usaha, 2 sampai 3 kalimat |
| `warnaAksen` | Warna utama halaman, format hex, contoh `"#166534"` |
| `whatsapp` | Nomor WhatsApp usaha. Format `62` + nomor tanpa 0 di depan paling aman, contoh `"6281234567890"`, tapi ditulis `0812-3456-7890` atau `+62 812-3456-7890` juga otomatis dinormalisasi. Nomor bawaan `6281200000000` adalah placeholder, ganti dengan nomormu |
| `pesanWhatsapp` | Teks yang sudah terisi saat pengunjung menekan tombol WhatsApp |
| `katalog` | Daftar produk: `nama`, `harga` (angka rupiah), `catatan` (boleh dikosongkan). Tambah atau hapus baris sesuai kebutuhan |
| `keunggulan` | Alasan orang mampir. Tulis yang benar-benar kamu lakukan, jangan mengarang klaim |
| `jamBuka` | Rentang hari dan jam, satu baris per rentang |
| `alamat` | Alamat usaha |
| `tautanMaps` | Tautan Google Maps. Cara dapatnya: buka Google Maps, cari lokasi usaha, tekan Bagikan, salin tautannya |

Harga ditulis angka saja, misalnya `15000`, dan tampil otomatis sebagai `Rp15.000`.

## Deploy gratis

### GitHub Pages

1. Buat repo baru di GitHub, unggah semua file di folder ini ke branch `main`.
2. Buka repo, masuk Settings, lalu Pages.
3. Pada "Build and deployment", pilih Source: Deploy from a branch, branch `main`, folder `/ (root)`, lalu Save.
4. Tunggu sebentar, halamanmu live di `https://username.github.io/nama-repo/`.

### Cloudflare Pages

1. Masuk dashboard Cloudflare, pilih Workers & Pages, lalu Create, lalu Pages, lalu Upload assets.
2. Beri nama proyek, unggah semua file di folder ini, lalu Deploy.
3. Halamanmu live di `https://nama-proyek.pages.dev/`.

Domain sendiri bisa dipasang belakangan di kedua layanan itu, tidak wajib.

## Batasan

- Satu halaman saja, tanpa keranjang belanja dan tanpa pembayaran online. Pemesanan diarahkan ke WhatsApp.
- Tanpa foto produk, tampilannya murni CSS supaya ringan. Kalau mau menambah foto, tambahkan sendiri file gambarnya dan sesuaikan `index.html`.
- Isi halaman dirender JavaScript dari `config.js`. Kalau JavaScript dimatikan di browser pengunjung, katalog dan jam buka tidak tampil.
- Template ini tidak mengumpulkan data pengunjung. Tidak ada analitik dan tidak ada formulir.

## Tes

Render katalog (termasuk tombol pesan per produk) bisa dites tanpa browser, cukup Node.js:

```bash
node tes/render.test.mjs
```

## Lisensi

MIT, lihat file `LICENSE`. Boleh dipakai untuk usaha sendiri maupun klien, termasuk komersial.
