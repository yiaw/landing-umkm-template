#!/usr/bin/env python3
"""Periksa config.js sebelum halaman diterbitkan, tanpa menjalankannya.

Template ini sengaja gampang diedit orang awam, jadi kesalahan yang
paling sering bukan kode rusak tapi isi config: nomor WhatsApp contoh
belum diganti (tombol Pesan mengarah ke nomor orang lain), harga
ditulis sebagai teks "15.000" (tampil jadi RpNaN), warna aksen bukan
hex, nama produk dobel, atau tautan Maps bukan https.

Pakai:  python3 tools/cek_config.py [path/config.js] [--ketat]
Tanpa --ketat, nomor contoh cuma peringatan (demo memang memakainya)
dan kode keluar 0. Dengan --ketat, peringatan ikut menggagalkan,
cocok dijalankan sebelum deploy beneran.
Hanya membaca file sebagai teks; tidak menjalankan kode JavaScript.
"""

import re
import sys

NOMOR_CONTOH = "6281200000000"


def ambil_string(teks, kunci):
    cocok = re.search(rf'\b{kunci}\s*:\s*"([^"]*)"', teks)
    return cocok.group(1) if cocok else None


def periksa(teks):
    """Kembalikan (masalah, peringatan), masing-masing daftar string."""
    masalah, peringatan = [], []

    for kunci, label in [("nama", "nama usaha"), ("tagline", "tagline"),
                         ("alamat", "alamat")]:
        nilai = ambil_string(teks, kunci)
        if nilai is None or not nilai.strip():
            masalah.append(f"{label} ({kunci}) masih kosong")

    warna = ambil_string(teks, "warnaAksen")
    if warna is not None and not re.fullmatch(r"#[0-9a-fA-F]{6}", warna.strip()):
        masalah.append(
            f'warnaAksen "{warna}" bukan hex 6 digit, contoh "#166534"'
        )

    wa = ambil_string(teks, "whatsapp")
    if wa is None or not wa.strip():
        masalah.append("whatsapp masih kosong, tombol Pesan tidak akan jalan")
    else:
        digit = re.sub(r"[^0-9]", "", wa)
        if digit == NOMOR_CONTOH:
            peringatan.append(
                "whatsapp masih nomor contoh 6281200000000, ganti dengan "
                "nomor usaha kamu sebelum diterbitkan"
            )
        elif len(digit) < 10 or len(digit) > 15:
            masalah.append(
                f"whatsapp {wa!r} kelihatan kependekan/kepanjangan "
                f"({len(digit)} digit), periksa lagi nomornya"
            )

    maps = ambil_string(teks, "tautanMaps")
    if maps and not maps.startswith("https://"):
        masalah.append("tautanMaps harus diawali https://")

    # Katalog: tiap baris produk berbentuk { nama: "...", harga: ... }
    produk = re.findall(
        r'\{\s*nama:\s*"([^"]*)"\s*,\s*harga:\s*("[^"]*"|[^,}]+)', teks
    )
    if not produk:
        masalah.append("katalog kosong atau formatnya tidak terbaca")
    terlihat = {}
    for nama, harga_mentah in produk:
        kunci = " ".join(nama.lower().split())
        if not kunci:
            masalah.append("ada produk tanpa nama")
        elif kunci in terlihat:
            masalah.append(f'nama produk "{nama}" dobel di katalog')
        else:
            terlihat[kunci] = True
        harga = harga_mentah.strip()
        if harga.startswith('"'):
            masalah.append(
                f'harga produk "{nama}" ditulis sebagai teks {harga}, '
                "tulis angka saja tanpa kutip dan tanpa titik, contoh 15000"
            )
        else:
            try:
                if float(harga) <= 0:
                    masalah.append(f'harga produk "{nama}" harus lebih dari 0')
            except ValueError:
                masalah.append(
                    f'harga produk "{nama}" bukan angka: {harga!r}'
                )
    return masalah, peringatan


def main(argv):
    ketat = "--ketat" in argv
    path = next((a for a in argv[1:] if not a.startswith("--")), "config.js")
    try:
        with open(path, encoding="utf-8") as f:
            teks = f.read()
    except OSError as e:
        print(f"tidak bisa membaca {path}: {e}")
        return 2
    masalah, peringatan = periksa(teks)
    for p in peringatan:
        print("PERINGATAN:", p)
    for m in masalah:
        print("MASALAH:", m)
    if masalah or (ketat and peringatan):
        print(f"{len(masalah)} masalah, {len(peringatan)} peringatan.")
        return 1
    print("Config siap diterbitkan." if not peringatan
          else "Tidak ada masalah, tapi ada peringatan di atas.")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
