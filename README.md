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
Situs di-hosting di **GitHub Pages** langsung dari cabang `main` repo ini (domain diatur lewat berkas `CNAME`).
Setiap push ke `main` otomatis tayang di https://mandarin.id dalam 1–2 menit.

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

### GitHub Pages (hosting utama)
1. Repo → **Settings → Pages** → *Build and deployment*: Source **Deploy from a branch**,
   Branch **`main`**, folder **`/ (root)`** → Save.
2. *Custom domain* berisi `mandarin.id` (dibaca dari berkas `CNAME`), lalu centang
   **Enforce HTTPS** setelah sertifikat terbit.
3. DNS di pengelola domain .id:
   - `A` record `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
     (hapus `A` record lama yang mengarah ke hosting cPanel)
   - opsional `AAAA` record `@` → `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - `CNAME` `www` → `qviu.github.io`
4. Disarankan: verifikasi domain di **Settings akun → Pages → Add a domain** (record TXT)
   agar domain tidak bisa dipakai repo orang lain.

`.htaccess` dan `_headers` tidak dipakai GitHub Pages (diabaikan oleh Jekyll); keduanya
disimpan untuk cadangan hosting lain.

### Cadangan: cPanel
Buat paket unggahan dari isi repo ini (tanpa `.git` dan README):

```bash
zip -r mandarin.id.zip . -x '.git/*' '.gitignore' README.md CNAME '*.zip'
```

Lalu cPanel → **File Manager** → `public_html` → Upload → Extract (aktifkan
**Show Hidden Files** agar `.htaccess` ikut), jalankan **AutoSSL**, dan arahkan `A` record `@`
kembali ke IP hosting cPanel.

## Setelah online
- Daftarkan situs di **Google Search Console** dan kirim `https://mandarin.id/sitemap.xml`.
- Cek pratinjau tautan di https://www.opengraph.xyz atau Facebook Sharing Debugger.

## Memperbarui situs
- Kosakata HSK 1 & dialog ada di `data.js`; HSK 2–6 di `hsk/hskN.json` (format `[hanzi, pinyin, arti]`, suku kata dipisah `-`); tampilan di `style.css`; logika di `app.js`.
- Ubah berkas lalu push ke `main`; GitHub Pages menayangkannya otomatis.
- Setelah mengubah CSS/JS, naikkan angka versi di `index.html`
  (`style.css?v=2` → `?v=3`, dst.) agar pengunjung tidak melihat versi lama dari cache.
- Ubah `<lastmod>` di `sitemap.xml` bila isi berubah.

## Catatan
- Suara memakai Web Speech API bawaan peramban/perangkat; perangkat tanpa suara
  Mandarin akan menampilkan pemberitahuan.
- Kemajuan belajar disimpan di `localStorage` peramban pengunjung (tanpa akun).
- Font dimuat dari Google Fonts.
