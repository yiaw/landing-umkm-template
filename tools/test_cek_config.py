#!/usr/bin/env python3
"""Tes cek_config.py. Jalankan: python3 tools/test_cek_config.py"""

import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import cek_config

CONFIG_BAGUS = """
window.USAHA = {
  nama: "Kedai Senja",
  tagline: "Kopi rumahan",
  warnaAksen: "#166534",
  whatsapp: "6281234567890",
  katalog: [
    { nama: "Kopi Susu", harga: 15000, catatan: "Es" },
    { nama: "Roti Bakar", harga: 12000, catatan: "" },
  ],
  alamat: "Jl. Merdeka No. 1",
  tautanMaps: "https://www.google.com/maps/search/?api=1&query=Sukabumi",
};
"""


class TesPeriksa(unittest.TestCase):
    def test_config_bagus_bersih(self):
        masalah, peringatan = cek_config.periksa(CONFIG_BAGUS)
        self.assertEqual(masalah, [])
        self.assertEqual(peringatan, [])

    def test_nomor_contoh_peringatan(self):
        teks = CONFIG_BAGUS.replace("6281234567890", "6281200000000")
        masalah, peringatan = cek_config.periksa(teks)
        self.assertEqual(masalah, [])
        self.assertEqual(len(peringatan), 1)

    def test_nomor_kependekan_masalah(self):
        teks = CONFIG_BAGUS.replace("6281234567890", "08123")
        masalah, _ = cek_config.periksa(teks)
        self.assertTrue(any("kependekan" in m for m in masalah))

    def test_harga_teks_masalah(self):
        teks = CONFIG_BAGUS.replace("harga: 15000", 'harga: "15.000"')
        masalah, _ = cek_config.periksa(teks)
        self.assertTrue(any("sebagai teks" in m for m in masalah))

    def test_harga_nol_masalah(self):
        teks = CONFIG_BAGUS.replace("harga: 15000", "harga: 0")
        masalah, _ = cek_config.periksa(teks)
        self.assertTrue(any("lebih dari 0" in m for m in masalah))

    def test_produk_dobel_masalah(self):
        teks = CONFIG_BAGUS.replace('"Roti Bakar"', '"kopi  susu"')
        masalah, _ = cek_config.periksa(teks)
        self.assertTrue(any("dobel" in m for m in masalah))

    def test_warna_bukan_hex_masalah(self):
        teks = CONFIG_BAGUS.replace('"#166534"', '"hijau"')
        masalah, _ = cek_config.periksa(teks)
        self.assertTrue(any("warnaAksen" in m for m in masalah))

    def test_maps_bukan_https_masalah(self):
        teks = CONFIG_BAGUS.replace("https://www.google.com", "http://www.google.com")
        masalah, _ = cek_config.periksa(teks)
        self.assertTrue(any("tautanMaps" in m for m in masalah))

    def test_nama_kosong_masalah(self):
        teks = CONFIG_BAGUS.replace('"Kedai Senja"', '""')
        masalah, _ = cek_config.periksa(teks)
        self.assertTrue(any("nama usaha" in m for m in masalah))


if __name__ == "__main__":
    unittest.main()
