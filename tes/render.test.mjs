// Tes render katalog tanpa browser: config.js dan app.js dijalankan
// di vm Node dengan DOM tiruan secukupnya.
// Jalankan: node tes/render.test.mjs
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import assert from "node:assert/strict";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function buatElemen(tag) {
  return {
    tag,
    children: [],
    className: "",
    textContent: "",
    href: "",
    target: "",
    rel: "",
    atribut: {},
    style: { setProperty() {} },
    appendChild(anak) {
      this.children.push(anak);
      return anak;
    },
    setAttribute(nama, nilai) {
      this.atribut[nama] = nilai;
    },
  };
}

const perId = new Map();
const document = {
  title: "",
  documentElement: buatElemen("html"),
  getElementById(id) {
    if (!perId.has(id)) perId.set(id, buatElemen("div"));
    return perId.get(id);
  },
  createElement: buatElemen,
};

const konteks = vm.createContext({ window: {}, document, console });
vm.runInContext(readFileSync(join(root, "config.js"), "utf8"), konteks);
vm.runInContext(readFileSync(join(root, "app.js"), "utf8"), konteks);

let lolos = 0;
function cek(nama, fn) {
  fn();
  lolos += 1;
  console.log("ok -", nama);
}

const katalog = perId.get("daftar-katalog").children;

cek("katalog terender sesuai jumlah produk di config", () => {
  assert.equal(katalog.length, konteks.window.USAHA.katalog.length);
  assert.ok(katalog.length > 0);
});

cek("harga produk pertama terformat rupiah", () => {
  const harga = katalog[0].children.find((c) => c.className === "produk-harga");
  assert.equal(harga.textContent, "Rp15.000");
});

cek("tiap produk punya tombol pesan WhatsApp", () => {
  for (const item of katalog) {
    const tombol = item.children.find((c) => c.className === "produk-pesan");
    assert.ok(tombol, "tombol pesan tidak ada");
    assert.equal(tombol.textContent, "Pesan");
    assert.ok(tombol.href.startsWith("https://wa.me/6281200000000?text="));
    assert.equal(tombol.target, "_blank");
    assert.match(tombol.rel, /noopener/);
  }
});

cek("teks pesan menyebut nama produk dan harganya", () => {
  const tombol = katalog[0].children.find((c) => c.className === "produk-pesan");
  const teks = decodeURIComponent(tombol.href.split("?text=")[1]);
  assert.match(teks, /Kopi Susu Gula Aren/);
  assert.match(teks, /Rp15\.000/);
  assert.match(tombol.atribut["aria-label"], /Kopi Susu Gula Aren/);
});

cek("tombol WhatsApp utama tetap memakai nomor placeholder", () => {
  assert.ok(perId.get("cta-whatsapp").href.startsWith("https://wa.me/6281200000000?text="));
  assert.ok(perId.get("wa-float").href.startsWith("https://wa.me/6281200000000?text="));
});

// Nomor ditulis format lokal 08... (paling umum ditulis pemilik usaha)
// harus tetap jadi tautan wa.me/62..., bukan wa.me/08... yang rusak.
function renderDenganNomor(nomor) {
  const perIdLokal = new Map();
  const dokumenLokal = {
    title: "",
    documentElement: buatElemen("html"),
    getElementById(id) {
      if (!perIdLokal.has(id)) perIdLokal.set(id, buatElemen("div"));
      return perIdLokal.get(id);
    },
    createElement: buatElemen,
  };
  const konteksLokal = vm.createContext({ window: {}, document: dokumenLokal, console });
  vm.runInContext(readFileSync(join(root, "config.js"), "utf8"), konteksLokal);
  konteksLokal.window.USAHA.whatsapp = nomor;
  vm.runInContext(readFileSync(join(root, "app.js"), "utf8"), konteksLokal);
  return perIdLokal;
}

cek("nomor format lokal 08 dinormalisasi ke 62", () => {
  const hasil = renderDenganNomor("0812-0000-0000");
  assert.ok(hasil.get("cta-whatsapp").href.startsWith("https://wa.me/6281200000000?text="));
  const tombol = hasil
    .get("daftar-katalog")
    .children[0].children.find((c) => c.className === "produk-pesan");
  assert.ok(tombol.href.startsWith("https://wa.me/6281200000000?text="));
});

cek("nomor format +62 dengan spasi tetap terbaca", () => {
  const hasil = renderDenganNomor("+62 812-0000-0000");
  assert.ok(hasil.get("cta-whatsapp").href.startsWith("https://wa.me/6281200000000?text="));
});

cek("nomor tanpa awalan 0/62 ditambah 62", () => {
  const hasil = renderDenganNomor("81200000000");
  assert.ok(hasil.get("cta-whatsapp").href.startsWith("https://wa.me/6281200000000?text="));
});

console.log(`\n${lolos} tes lolos`);
