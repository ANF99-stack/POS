# AE POS PRIANGAN 2 — GitHub Pages PWA

## Isi paket
- `index.html` — aplikasi AE POS
- `manifest.json` — identitas dan konfigurasi instalasi PWA
- `sw.js` — service worker untuk cache shell aplikasi
- `icon.svg`, `pwa-192x192.png`, `pwa-512x512.png`, `apple-touch-icon.png` — ikon aplikasi
- `.nojekyll` — memastikan GitHub Pages menerbitkan semua aset secara langsung

## Deploy ke GitHub Pages
1. Buat repository GitHub baru, misalnya `ae-pos`.
2. Upload **seluruh isi folder ini** ke root repository (bukan folder pembungkusnya).
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/(root)`, lalu klik **Save**.
6. Tunggu proses deployment selesai. Buka URL yang diberikan GitHub, biasanya:
   `https://USERNAME.github.io/ae-pos/`
7. Uji login, pemuatan menu, transaksi, order online, dan printer dari URL HTTPS tersebut.

## Catatan penting
- File sudah menggunakan path relatif (`./`) agar dapat berjalan pada GitHub Pages project site yang memakai subfolder repository.
- PWA membutuhkan HTTPS; URL GitHub Pages sudah menggunakan HTTPS.
- Service worker hanya menyimpan shell aplikasi dan ikon. API Google Apps Script tetap membutuhkan internet dan tidak otomatis menjadi offline.
- Jangan mengganti nama file atau memindahkan aset dari root repository tanpa menyesuaikan `index.html`, `manifest.json`, dan `sw.js`.
- Untuk update aplikasi, upload/commit file terbaru. Cache service worker akan diperbarui saat versi cache berubah; jika perangkat masih menampilkan versi lama, tutup lalu buka ulang aplikasi atau hapus data situs.
- Printer Bluetooth: dukungan Web Bluetooth bergantung pada browser dan tipe printer. Printer Bluetooth Classic/SPP tidak otomatis didukung oleh Web Bluetooth.
