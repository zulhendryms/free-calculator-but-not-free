# 🧮 CalcApp

Kalkulator berbasis web dengan tampilan dark glass, history panel, dan sistem monetisasi (pricing + QR payment).

---

## 📁 Struktur File

```
calculator/
├── index.html          # Struktur utama (HTML)
├── calculator.css      # Semua styling & animasi
├── calculator.js       # Logika kalkulator, history, modal
├── qr-placeholder.png  # Gambar QR code (ganti dengan QR asli)
└── README.md           # Dokumentasi ini
```

---

## 🚀 Cara Menjalankan

Tidak perlu instalasi apapun. Cukup:

1. Pastikan semua file berada dalam **satu folder yang sama**
2. Buka `index.html` di browser (Chrome / Firefox / Edge / Safari)

---

## ✨ Fitur

### Kalkulator
- Operasi dasar: `+` `−` `×` `÷` dan `%`
- Tombol backspace (⌫) untuk hapus digit terakhir
- Tombol AC untuk reset semua
- Expression line — menampilkan ekspresi yang sedang diketik di atas hasil
- Layout tombol mengikuti style MacOS Calculator

### History Panel
- Klik tab **History** di sisi kiri untuk buka/tutup panel
- Setiap kalkulasi tersimpan otomatis
- Klik item history untuk recall hasilnya ke display
- Tombol ✕ untuk hapus semua history
- Scroll jika history panjang

### Pricing Popup
- Muncul otomatis setiap **5 kalkulasi** (tekan `=`)
- History tetap berjalan, popup muncul lagi setiap 5 kalkulasi berikutnya
- 3 tingkat plan:

| Plan  | Harga        | Fitur Utama                              |
|-------|--------------|------------------------------------------|
| Basic | Gratis       | 5 kalkulasi/sesi, history 5 entri        |
| Pro   | Rp 29.000/bl | Kalkulasi tak terbatas, export CSV       |
| Ultra | Rp 59.000/bl | Semua Pro + saintifik + history selamanya|

- Pilih **Basic / Lanjut Gratis** → popup tutup, kalkulator lanjut
- Pilih **Pro atau Ultra** → lanjut ke QR payment

### QR Payment Popup
- Menampilkan nominal, Order ID unik, dan nama plan
- Countdown timer **15 menit** (merah berkedip di bawah 60 detik)
- Tombol Download QRIS dan Cek Status Pembayaran
- Klik area gelap di luar popup untuk menutup

### Counter Badge
- Teks kecil di bawah kalkulator: `X/5 kalkulasi gratis`
- Berubah warna oranye saat sudah 3+ kalkulasi (mendekati limit)

---

## ⌨️ Keyboard Shortcut

| Tombol               | Fungsi                        |
|----------------------|-------------------------------|
| `0` – `9`            | Input angka                   |
| `.`                  | Desimal                       |
| `+` `-` `*` `/`      | Operator (÷ dari `/`)         |
| `%`                  | Persen                        |
| `Enter` atau `=`     | Hitung hasil                  |
| `Backspace`          | Hapus digit terakhir          |
| `Escape`             | Reset / tutup popup           |
| `H`                  | Toggle history panel          |

---

## 🔄 Mengganti QR Code

1. Siapkan gambar QR code Anda dalam format `.png` atau `.jpg`
2. **Opsi A** — Ganti nama file: rename menjadi `qr-placeholder.png` (timpa file lama)
3. **Opsi B** — Ubah di HTML: buka `index.html`, cari baris:
   ```html
   <img src="qr-placeholder.png" ...>
   ```
   Ganti `qr-placeholder.png` dengan nama file QR Anda, contoh:
   ```html
   <img src="qr-saya.png" ...>
   ```

---

## 🎨 Kustomisasi

### Ubah warna background
Di `calculator.css`, cari:
```css
background: linear-gradient(135deg, #6a0a5e 0%, #7a0f0f 40%, #0a2a5e 100%);
```
Ganti nilai hex sesuai selera.

### Ubah trigger popup (default: setiap 5 kalkulasi)
Di `calculator.js`, cari:
```js
const TRIGGER = 5;
```
Ganti angka `5` dengan jumlah yang diinginkan.

### Ubah durasi timer QR (default: 15 menit)
Di `calculator.js`, cari:
```js
qrSeconds = 900; // 15 menit
```
Ganti `900` dengan jumlah detik yang diinginkan. Contoh: `600` = 10 menit.

### Ubah harga / nama plan
Di `index.html`, cari bagian `<!-- PRO -->` atau `<!-- ULTRA -->` dan ubah teks harga, nama, serta fitur sesuai kebutuhan.

---

## 🌐 Kompatibilitas Browser

| Browser | Versi Minimum |
|---------|---------------|
| Chrome  | 80+           |
| Firefox | 75+           |
| Safari  | 13+           |
| Edge    | 80+           |

> `backdrop-filter: blur()` tidak didukung Firefox secara default pada versi lama. Tampilan tetap berfungsi, hanya tanpa efek blur kaca.

---

## 📝 Lisensi

Bebas digunakan dan dimodifikasi untuk keperluan pribadi maupun komersial.
