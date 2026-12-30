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
- Baca `README.md` dan `AGENTS.md` sebelum mengubah cakupan; aplikasi ini adalah prototipe Kategori 3 middle-mile, bukan analisis guncangan atau rekomendasi kemasan.
- Perlakukan seluruh angka, rute, kapasitas, tarif, skenario, dan KPI saat ini sebagai data demo. Jangan menyajikannya sebagai data Garudafood, pengukuran nyata, tarif terverifikasi, atau klaim dampak.
- Jangan menambahkan kredensial, data pribadi, data distribusi internal, dataset kompetisi, atau koordinat perjalanan pengemudi ke repository. Gunakan `.env.local` untuk konfigurasi lokal dan jangan commit file tersebut.
- Jangan menganggap layanan, hub, kapasitas, jadwal, dan tarif moda tersedia tanpa bukti. Tulis asumsi dan cara validasinya; model harus menyatakan infeasible bila tidak ada rencana yang memenuhi kendala.
- Buat alasan keputusan dapat dipahami pengguna non-programmer dan simpan jejak input, asumsi, dan output agar hasil dapat direproduksi.
