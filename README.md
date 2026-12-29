<p align="center"><img src="assets/logo.svg" width="96" alt="Landing UMKM Template logo"></p>

# Landing UMKM Template

A mobile-first one-page landing template for small businesses, edited entirely from a single config file.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)
[![No build step](https://img.shields.io/badge/build-none-green)](#installation)

Catalog with prices, selling points, opening hours, a Google Maps location, and a WhatsApp button. Every product in the catalog has its own "Pesan" (order) button that opens WhatsApp with a message already naming the product and its price, so visitors never retype anything. Plain HTML, CSS, and JavaScript, with no build step and no external images, so it loads fast on a phone and hosts for free.

> Indonesian context: this template is built for Indonesian small businesses (UMKM), where orders commonly close over WhatsApp. The page content and config comments are in Indonesian, and prices are in rupiah. The example business in the template ("Kedai Contoh Senja") is fictional and only shows the layout. Its WhatsApp number is a placeholder and must be replaced before use.

## Features

- One config file: all page content is set in `config.js`; no other file needs editing.
- Product catalog with prices formatted automatically as rupiah (`15000` displays as `Rp15.000`).
- A per-product WhatsApp order button with the product name and price pre-filled in the message.
- WhatsApp number normalization: `6281234567890`, `0812-3456-7890`, and `+62 812-3456-7890` are all accepted.
- Selling points, opening hours, address, and a Google Maps link.
- A configurable accent color.
- No external images and no visitor data collection: no analytics, no forms.

## Installation

1. Download or clone this repository.
2. Open `config.js` and replace its contents with your business data (see Usage below).
3. Open `index.html` in a browser to see the result. Done; there is nothing to install.

### Deploy for free

GitHub Pages:

1. Create a new GitHub repository and upload all files in this folder to the `main` branch.
2. Open the repository, go to Settings, then Pages.
3. Under "Build and deployment", choose Source: Deploy from a branch, branch `main`, folder `/ (root)`, then Save.
4. Wait a moment; your page is live at `https://username.github.io/repository-name/`.

Cloudflare Pages:

1. Open the Cloudflare dashboard, choose Workers & Pages, then Create, then Pages, then Upload assets.
2. Name the project, upload all files in this folder, then Deploy.
3. Your page is live at `https://project-name.pages.dev/`.

A custom domain can be attached later on either service; it is not required.

## Usage

Everything is set in `config.js`:

| Field | Description |
|---|---|
| `nama` | Business name, shown large at the top and used as the browser tab title |
| `tagline` | One sentence describing the business |
| `deskripsi` | A short story about the business, two to three sentences |
| `warnaAksen` | Main page color as hex, for example `"#166534"` |
| `whatsapp` | Business WhatsApp number. The `62` format without a leading 0 is safest, for example `"6281234567890"`, but `0812-3456-7890` and `+62 812-3456-7890` are normalized automatically. The default `6281200000000` is a placeholder; replace it with your number |
| `pesanWhatsapp` | Pre-filled text when a visitor taps the WhatsApp button |
| `katalog` | Product list: `nama`, `harga` (price as a rupiah number), `catatan` (note, may be empty). Add or remove rows as needed |
| `keunggulan` | Reasons to visit. Write what you actually do; do not invent claims |
| `jamBuka` | Opening days and hours, one row per range |
| `alamat` | Business address |
| `tautanMaps` | Google Maps link. To get one: open Google Maps, find the business, tap Share, and copy the link |

## How it works

`index.html` provides the page structure, `style.css` the mobile-first styling, and `app.js` renders the content from `config.js` into the page, including the catalog, per-product WhatsApp order links, and opening hours. Because rendering is done in JavaScript, the catalog and opening hours do not appear if a visitor has JavaScript disabled.

Catalog rendering, including the per-product order buttons and WhatsApp number normalization, can be tested without a browser using Node.js:

```bash
node tes/render.test.mjs
```

## Checking your config before publishing

The most common mistakes are in `config.js`, not in the code: the placeholder WhatsApp number left unchanged (order buttons then point to someone else's number), a price written as text `"15.000"` instead of the number `15000`, a non-hex accent color, or a duplicated product name. The checker reads `config.js` as text and reports these in plain language:

```bash
python3 tools/cek_config.py           # placeholder number is a warning
python3 tools/cek_config.py --ketat   # strict: warnings also fail, use before a real deploy
python3 tools/test_cek_config.py
```

## Limitations

- One page only, with no shopping cart and no online payment. Ordering goes through WhatsApp.
- No product photos; the layout is pure CSS to stay light. To add photos, add the image files yourself and adjust `index.html`.
- Page content is rendered by JavaScript from `config.js`. With JavaScript disabled, the catalog and opening hours do not appear.
- The template collects no visitor data. There is no analytics and no form.

## License

MIT. See [LICENSE](LICENSE). Free to use for your own business or for clients, including commercially.
