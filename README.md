# mandarin.id

Kursus bahasa Mandarin gratis dalam bahasa Indonesia, dibuat oleh [QViu](https://qviu.github.io).

Situs: https://mandarin.id

## Isi aplikasi

- Pinyin dan empat nada, dengan latihan mendengar nada
- 4.992 kosakata HSK 1–6 dengan pinyin dan arti bahasa Indonesia
- Setiap aksara diberi warna sesuai nadanya agar mudah diingat
- Kartu hafalan, kuis, pelajaran, dan angka; kemajuan tersimpan di browser
- Setiap kata bisa didengar

## Teknologi

Situs statis: HTML, CSS, dan JavaScript biasa, tanpa server, database, atau proses build.
Situs dipasang di hosting cPanel; cukup unggah semua berkas ke folder web.

## Isi berkas

| Berkas | Fungsi |
| --- | --- |
| `index.html`, `style.css`, `app.js`, `data.js` | Situs utama (`data.js` = HSK 1 + pelajaran) |
| `hsk/hsk2.json` … `hsk/hsk6.json` | Kosakata HSK 2–6, dimuat saat level dipilih |
| `hsk/LICENSE.txt` | Lisensi MIT daftar kata sumber |
| `404.html` | Halaman "tidak ditemukan" |
| `favicon.svg`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | Ikon tab & layar utama ponsel |
| `og-image.png` | Gambar pratinjau saat tautan dibagikan (WhatsApp, Facebook, X) |
| `site.webmanifest` | Agar situs bisa "ditambahkan ke layar utama" |
| `robots.txt`, `sitemap.xml` | Untuk mesin pencari |
| `.htaccess` | Pengaturan Apache/cPanel: HTTPS, tanpa www, 404, cache, kompresi |
| `_headers` | Pengaturan header untuk Netlify / Cloudflare Pages |

## Cara memasang

Buat paket unggahan dari isi repo ini (tanpa `.git` dan README):

```bash
zip -r mandarin.id.zip . -x '.git/*' '.gitignore' README.md '*.zip'
```

### A. cPanel (hosting biasa)
1. Masuk cPanel → **File Manager** → buka `public_html` (atau folder domain mandarin.id).
2. **Upload** `mandarin.id.zip`, klik kanan → **Extract**. Pastikan `index.html`
   berada langsung di `public_html`, bukan di subfolder.
3. Aktifkan **Show Hidden Files** untuk memastikan `.htaccess` ikut terunggah.
4. cPanel → **SSL/TLS Status** → jalankan **AutoSSL** agar HTTPS aktif
   (`.htaccess` mengalihkan semua pengunjung ke `https://mandarin.id`).

### B. Netlify / Cloudflare Pages / Vercel
Seret-lepas folder ini ke dasbor (atau hubungkan repositori Git). Tidak ada
perintah build; folder publikasi = akar folder ini.

### C. GitHub Pages
Unggah berkas ke repositori, aktifkan Pages dari cabang `main`, lalu tambahkan
berkas `CNAME` berisi `mandarin.id`.

### DNS
Arahkan domain di pengelola domain (.id):
- `A` record `@` → IP hosting Anda (cPanel), atau ikuti petunjuk Netlify/Cloudflare.
- `CNAME` `www` → `mandarin.id`.

## Setelah online
- Daftarkan situs di **Google Search Console** dan kirim `https://mandarin.id/sitemap.xml`.
- Cek pratinjau tautan di https://www.opengraph.xyz atau Facebook Sharing Debugger.

## Pembaruan HSK 1–6 (20 Desember 2026)
Unggah `mandarin.id-update.zip` ke folder situs lalu **Extract** dan pilih timpa (overwrite).
Isinya: `index.html`, `style.css`, `app.js`, dan folder `hsk/`. Berkas lain tidak berubah.

## Memperbarui situs
- Kosakata HSK 1 & dialog ada di `data.js`; HSK 2–6 di `hsk/hskN.json` (format `[hanzi, pinyin, arti]`, suku kata dipisah `-`); tampilan di `style.css`; logika di `app.js`.
- Setelah mengubah CSS/JS, naikkan angka versi di `index.html`
  (`style.css?v=1` → `?v=2`, dst.) agar pengunjung tidak melihat versi lama dari cache.
- Ubah `<lastmod>` di `sitemap.xml` bila isi berubah.

## Catatan
- Suara memakai Web Speech API bawaan peramban/perangkat; perangkat tanpa suara
  Mandarin akan menampilkan pemberitahuan.
- Kemajuan belajar disimpan di `localStorage` peramban pengunjung (tanpa akun).
- Font dimuat dari Google Fonts.
