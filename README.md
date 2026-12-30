# PetaGuncang

PetaGuncang adalah prototipe dashboard untuk pemetaan tingkat guncangan jalur distribusi dan rekomendasi kemasan berdasarkan kondisi rute. Proyek ini dibuat sebagai fondasi kolaborasi untuk konsep PetaGuncang.

## Status proyek

Dashboard saat ini menampilkan peta jalur ilustratif, ringkasan operasional, profil rute, serta rekomendasi kemasan contoh. Angka dan rute yang tampil adalah **data demo**, bukan data perusahaan atau hasil pengukuran lapangan. Integrasi logger, feed BMKG, penyimpanan data, dan pengolahan sinyal belum tersedia.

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
