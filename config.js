// ============================================================
// KONFIGURASI USAHA
// Semua isi halaman diatur dari file ini saja.
// Ganti nilai di bawah dengan data usaha kamu, lalu simpan.
// Tidak perlu menyentuh index.html, style.css, atau app.js.
// ============================================================

window.USAHA = {
  // Nama dan tagline usaha.
  // Contoh di bawah ini FIKTIF, hanya untuk memperlihatkan tampilan.
  nama: "Kedai Contoh Senja",
  tagline: "Kopi dan camilan rumahan, dibuat segar setiap hari.",
  deskripsi:
    "Ini halaman contoh. Ganti teks ini dengan cerita singkat usaha kamu: " +
    "jual apa, untuk siapa, dan kenapa orang harus mampir.",

  // Warna aksen utama halaman (format hex). Contoh: "#b45309" cokelat,
  // "#166534" hijau, "#1d4ed8" biru, "#be123c" merah muda gelap.
  warnaAksen: "#b45309",

  // Nomor WhatsApp untuk tombol pesan.
  // PENTING: 6281200000000 di bawah ini nomor PLACEHOLDER (contoh).
  // Ganti dengan nomor WhatsApp usaha kamu, format 62 + nomor tanpa 0 di depan.
  // Contoh: nomor 0812-3456-7890 ditulis "6281234567890".
  // Ditulis "0812-3456-7890" pun otomatis dinormalisasi ke format 62.
  whatsapp: "6281200000000",
  pesanWhatsapp: "Halo, saya mau tanya-tanya dulu soal menu hari ini.",

  // Katalog produk. Tambah atau hapus baris sesuka hati.
  // harga ditulis angka saja (rupiah), tampilannya diformat otomatis.
  katalog: [
    { nama: "Kopi Susu Gula Aren", harga: 15000, catatan: "Es atau panas" },
    { nama: "Kopi Hitam Tubruk", harga: 10000, catatan: "Biji kopi lokal" },
    { nama: "Es Teh Melati", harga: 8000, catatan: "Manis bisa diatur" },
    { nama: "Roti Bakar Cokelat", harga: 12000, catatan: "Dibuat saat dipesan" },
    { nama: "Pisang Goreng Madu", harga: 12000, catatan: "Isi 5 potong" },
    { nama: "Nasi Ayam Geprek", harga: 18000, catatan: "Level pedas 1 sampai 5" },
  ],

  // Keunggulan usaha. Tulis yang benar-benar kamu lakukan,
  // jangan mengarang klaim yang tidak bisa dibuktikan.
  keunggulan: [
    {
      judul: "Dibuat saat dipesan",
      teks: "Makanan dan minuman tidak disiapkan jauh-jauh hari, jadi selalu segar.",
    },
    {
      judul: "Harga jelas di depan",
      teks: "Semua harga tercantum di halaman ini, tidak ada biaya tersembunyi.",
    },
    {
      judul: "Pesan lewat WhatsApp",
      teks: "Chat dulu sebelum datang, pesananmu disiapkan dan tinggal ambil.",
    },
  ],

  // Jam buka. Satu baris per rentang hari.
  jamBuka: [
    { hari: "Senin sampai Jumat", jam: "08.00 - 21.00" },
    { hari: "Sabtu dan Minggu", jam: "08.00 - 22.00" },
  ],

  // Alamat dan tautan Google Maps.
  // Cara dapat tautan Maps: buka Google Maps, cari lokasi usaha,
  // tekan Bagikan, lalu salin tautannya ke sini.
  alamat: "Jl. Contoh Raya No. 1, Sukabumi (alamat contoh, ganti dengan alamat aslimu)",
  tautanMaps: "https://www.google.com/maps/search/?api=1&query=Sukabumi",
};
