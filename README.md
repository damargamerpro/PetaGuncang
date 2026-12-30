# PetaGuncang

PetaGuncang adalah prototipe dashboard untuk pemetaan tingkat guncangan jalur distribusi dan rekomendasi kemasan berdasarkan kondisi rute. Proyek ini dibuat sebagai fondasi kolaborasi untuk konsep PetaGuncang.

## Status proyek

Dashboard saat ini menampilkan peta jalur ilustratif, ringkasan operasional, profil rute, serta rekomendasi kemasan contoh. Angka dan rute yang tampil adalah **data demo**, bukan data perusahaan atau hasil pengukuran lapangan. Integrasi logger, feed BMKG, penyimpanan data, dan pengolahan sinyal belum tersedia.

## Rencana pengembangan

Rencana ini menerjemahkan konsep PetaGuncang menjadi urutan kerja yang dapat dikerjakan dan diverifikasi. Kerjakan tahap secara berurutan; tahap yang bergantung pada data, izin, atau validasi tidak boleh dianggap selesai hanya karena tampilan demo sudah tersedia.

| Tahap | Pekerjaan | Kriteria selesai | Status |
|---|---|---|---|
| 1. Sepakati kebutuhan dan batas data | Konfirmasi jalur/SKU prioritas, data retur dan spesifikasi karton yang boleh digunakan, format data, akses pengukuran, serta persetujuan dan pemberitahuan bagi pengemudi. Tetapkan data demo terpisah dari data pengukuran. | Sumber, pemilik, format, tujuan penggunaan, dan batas penyimpanan data tercatat; data pribadi dan identitas pengemudi tidak masuk dataset analisis. | Selesai untuk demo ([catatan](docs/kebutuhan-data.md)) |
| 2. Siapkan akuisisi logger | Rancang pencatatan akselerometer, GPS, waktu, posisi logger, dan konteks perjalanan; siapkan opsi ponsel Android dan/atau ESP32, kalibrasi, penyimpanan luring, serta alur unggah. | Satu perjalanan uji dapat direkam dan diekspor dengan satuan, frekuensi sampel, metadata, serta pemeriksaan kelengkapan yang jelas. | Belum dimulai |
| 3. Bangun pipeline sinyal dan data | Validasi data masuk; segmentasikan rute per 1 km; hitung Grms, PSD, dan kejadian guncangan; tandai kualitas data dan versi pipeline. | Dataset uji yang sama menghasilkan keluaran yang dapat diulang; data rusak/tidak lengkap ditandai, bukan diam-diam dianggap valid. | Belum dimulai |
| 4. Buat profil dan peta keparahan | Klasifikasikan segmen menjadi mulus/sedang/kasar, gabungkan segmen menjadi profil jalur, dan hitung faktor posisi muatan bila tersedia lebih dari satu logger. | Peta dan kartu jalur menampilkan hasil terukur beserta satuan, cakupan, waktu pembaruan, dan penanda bahwa hasil masih uji/demo bila belum divalidasi. | Belum dimulai |
| 5. Implementasikan rekomendasi kemasan dan zona muat | Buat aturan transparan per tingkat keparahan × kelas kerapuhan SKU dengan spesifikasi karton, sekat, batas tumpukan, dan zona muat. Tampilkan asumsi serta alasan rekomendasi. | Pengguna dapat menelusuri input dan aturan yang menghasilkan rekomendasi; rekomendasi belum mengubah spesifikasi produksi tanpa persetujuan dan validasi. | Belum dimulai |
| 6. Validasi dan ukur dampak | Bandingkan logger dengan referensi bila tersedia, ulangi pengukuran rute, korelasikan profil dengan retur, dan lakukan uji kemasan yang sesuai. Hitung dampak material/biaya hanya dari data yang disetujui. | Hasil validasi, keterbatasan, dan baseline tercatat; klaim pengurangan kerusakan atau material disajikan sebagai target sampai didukung hasil. | Belum dimulai |
| 7. Pilot dan perluasan | Jalankan pilot terbatas pada jalur dan SKU yang disetujui; pantau retur dan keamanan produk sebelum memperluas cakupan. | Ada keputusan lanjut/berhenti berbasis hasil pilot, penanggung jawab, prosedur operasional, dan rencana pemeliharaan data/logger. | Belum dimulai |

**Target proposal (belum merupakan hasil):** pilot 5–10 jalur dan 2–3 SKU rapuh; biaya logger ESP32 ≤ Rp300 ribu; CV Grms per segmen ≤15%; target penurunan kerusakan di jalur kasar 20–30% dan bobot karton di jalur mulus 5–10%. Target hanya boleh dilaporkan sebagai capaian setelah metode, baseline, dan hasil pengukurannya tersedia. Jadwal proposal—pembuatan logger hingga 20 Jan 2027, peta/rekomendasi hingga 5 Mar, validasi hingga 10 Mar, dan pengumpulan final hingga 15 Mar—bersifat rencana awal dan perlu diperbarui setelah briefing teknis.

**Aturan kerja:** jangan menyamakan data ilustratif dengan hasil lapangan, jangan menggunakan atau mengunggah data distribusi internal tanpa izin, dan jangan membuat rekomendasi yang mengurangi perlindungan kemasan sebelum validasi. Untuk setiap sesi kerja, perubahan, pemeriksaan, dan error/blocker, ikuti format di [`WORK_LOG.md`](WORK_LOG.md). Perbarui status tahap dan log pada perubahan yang sama.

## Menjalankan secara lokal

Persyaratan: Node.js 20.9 atau lebih baru dan npm.

```bash
git clone https://github.com/damargamerpro/PetaGuncang.git
cd PetaGuncang
npm ci
npm run dev
```

Buka <http://localhost:3000>. Perintah tambahan:

```bash
npm run lint
npm run build
```

## Berkontribusi

Kontribusi melalui issue dan pull request sangat diterima. Silakan baca [CONTRIBUTING.md](CONTRIBUTING.md) untuk alur kerja, cara menjalankan pemeriksaan, dan panduan keamanan data.

## Teknologi

- Next.js App Router
- React dan TypeScript
- Tailwind CSS
- Lucide React
