# Panduan Kontribusi

Terima kasih sudah tertarik membantu PetaGuncang.

## Alur kontribusi

1. Buat issue untuk bug, usulan fitur, atau perubahan besar agar ruang lingkupnya disepakati.
2. Fork repository ini dan buat branch dari `main`, misalnya `feat/route-filter` atau `fix/mobile-layout`.
3. Pasang dependensi dan jalankan aplikasi:

   ```bash
   npm ci
   npm run dev
   ```

4. Sebelum mengirim pull request, jalankan pemeriksaan:

   ```bash
   npm run lint
   npm run build
   ```

5. Catat setiap sesi pengerjaan di [`WORK_LOG.md`](WORK_LOG.md), termasuk perubahan, pemeriksaan yang dijalankan, hasilnya, serta error atau blocker dan tindak lanjutnya. Perbarui status tahap pada README bila pekerjaan mengubah progres rencana.
6. Buka pull request ke `main`. Jelaskan masalah yang diselesaikan, perubahan UI/perilaku, dan hasil pemeriksaan. Sertakan screenshot bila mengubah tampilan.

## Panduan perubahan

- Jaga perubahan tetap fokus dan gunakan TypeScript dengan tipe yang jelas.
- Ikuti pola komponen, gaya, dan penamaan yang sudah ada.
- Untuk saat ini, perlakukan seluruh angka dan jalur di dashboard sebagai data demo; jangan menyajikannya sebagai pengukuran nyata.
- Jangan menambahkan kredensial, data pribadi, data distribusi internal, atau koordinat perjalanan pengemudi. Gunakan `.env.local` untuk konfigurasi lokal dan jangan commit file tersebut.
- Untuk perubahan yang memengaruhi rekomendasi kemasan atau keselamatan produk, sertakan asumsi serta cara validasinya.
