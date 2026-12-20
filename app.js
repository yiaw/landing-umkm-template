// Merender halaman dari window.USAHA (lihat config.js).
// File ini tidak perlu diubah untuk mengganti isi usaha.

(function () {
  "use strict";

  var usaha = window.USAHA || {};

  function el(id) {
    return document.getElementById(id);
  }

  function teks(id, nilai) {
    var node = el(id);
    if (node) node.textContent = nilai || "";
  }

  function formatRupiah(angka) {
    return "Rp" + Number(angka || 0).toLocaleString("id-ID");
  }

  // Warna aksen dari config. Versi gelapnya dihitung sederhana
  // supaya teks di atas latar terang tetap terbaca.
  if (usaha.warnaAksen) {
    document.documentElement.style.setProperty("--aksen", usaha.warnaAksen);
    document.documentElement.style.setProperty(
      "--aksen-gelap",
      "color-mix(in srgb, " + usaha.warnaAksen + " 78%, #000000)"
    );
  }

  document.title = (usaha.nama || "Usaha") + " - " + (usaha.tagline || "Landing page UMKM");
  teks("nama-usaha", usaha.nama);
  teks("tagline", usaha.tagline);
  teks("deskripsi", usaha.deskripsi);
  teks("alamat", usaha.alamat);
  teks("footer-nama", usaha.nama);

  // Tautan WhatsApp. Nomor dinormalisasi ke format internasional
  // 62... karena wa.me tidak menerima awalan 0: pemilik usaha yang
  // menulis 0812... atau 812... di config tetap dapat tautan yang
  // benar, bukan wa.me/0812... yang rusak.
  function normalisasiNomorWa(mentah) {
    var angka = String(mentah || "").replace(/[^0-9]/g, "");
    if (angka.indexOf("0") === 0) return "62" + angka.slice(1);
    if (angka.indexOf("8") === 0) return "62" + angka;
    return angka;
  }
  var nomor = normalisasiNomorWa(usaha.whatsapp);
  var pesan = encodeURIComponent(usaha.pesanWhatsapp || "Halo!");
  var tautanWa = "https://wa.me/" + nomor + "?text=" + pesan;
  ["cta-whatsapp", "wa-float"].forEach(function (id) {
    var node = el(id);
    if (node) node.href = tautanWa;
  });

  var maps = el("tautan-maps");
  if (maps && usaha.tautanMaps) maps.href = usaha.tautanMaps;

  // Katalog.
  var daftarKatalog = el("daftar-katalog");
  (usaha.katalog || []).forEach(function (produk) {
    var item = document.createElement("li");

    var info = document.createElement("span");
    info.className = "produk-info";

    var nama = document.createElement("span");
    nama.className = "produk-nama";
    nama.textContent = produk.nama || "";

    var catatan = document.createElement("span");
    catatan.className = "produk-catatan";
    catatan.textContent = produk.catatan || "";

    info.appendChild(nama);
    if (produk.catatan) info.appendChild(catatan);

    var harga = document.createElement("span");
    harga.className = "produk-harga";
    harga.textContent = formatRupiah(produk.harga);

    // Tombol pesan per produk: teks WhatsApp sudah menyebut nama
    // produk dan harganya, jadi pemilik usaha langsung tahu
    // pengunjung mau pesan apa tanpa tanya balik.
    var pesanProduk =
      "Halo, saya mau pesan " +
      (produk.nama || "produk ini") +
      " (" +
      formatRupiah(produk.harga) +
      "). Masih tersedia?";
    var tombolPesan = document.createElement("a");
    tombolPesan.className = "produk-pesan";
    tombolPesan.textContent = "Pesan";
    tombolPesan.href =
      "https://wa.me/" + nomor + "?text=" + encodeURIComponent(pesanProduk);
    tombolPesan.target = "_blank";
    tombolPesan.rel = "noopener noreferrer";
    tombolPesan.setAttribute(
      "aria-label",
      "Pesan " + (produk.nama || "produk ini") + " lewat WhatsApp"
    );

    item.appendChild(info);
    item.appendChild(harga);
    item.appendChild(tombolPesan);
    daftarKatalog.appendChild(item);
  });

  // Keunggulan.
  var daftarKeunggulan = el("daftar-keunggulan");
  (usaha.keunggulan || []).forEach(function (poin) {
    var artikel = document.createElement("article");

    var judul = document.createElement("h3");
    judul.textContent = poin.judul || "";

    var isi = document.createElement("p");
    isi.textContent = poin.teks || "";

    artikel.appendChild(judul);
    artikel.appendChild(isi);
    daftarKeunggulan.appendChild(artikel);
  });

  // Jam buka.
  var daftarJam = el("daftar-jam");
  (usaha.jamBuka || []).forEach(function (baris) {
    var item = document.createElement("li");

    var hari = document.createElement("span");
    hari.textContent = baris.hari || "";

    var jam = document.createElement("span");
    jam.className = "jam";
    jam.textContent = baris.jam || "";

    item.appendChild(hari);
    item.appendChild(jam);
    daftarJam.appendChild(item);
  });
})();
