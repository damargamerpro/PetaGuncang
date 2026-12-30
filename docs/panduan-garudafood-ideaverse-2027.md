# Ringkasan Panduan Garudafood IDEAVerse 2027 — Kategori 3

## 1. Informasi Umum Lomba

* **Penyelenggara:** Garudafood Group & Universitas Logistik & Bisnis Internasional (ULBI)
* **Tema:** *"Design Smart. Load Smart. Move Smart."*
* **Kategori Pilihan Tim:** **Kategori 3 — Middle-Mile Transportation Optimization**
* **Tagline:** *"Connect Better. Route Smarter. Move Efficiently."* (juga tertulis *"Connect the Hubs. Optimize the Flow."*)

## 2. Detail Kategori 3: Middle-Mile Transportation Optimization

### Problem Statement

Berfokus pada **optimasi perencanaan distribusi** middle-mile produk Garudafood Group dari pabrik ke distributor di **Pulau Jawa dan Sumatra** dengan **biaya logistik tergeneralisasi (generalized logistics cost)** paling rendah. Tarif angkut rendah belum tentu menghasilkan biaya total rendah karena ada biaya perpindahan muatan, penyimpanan, nilai waktu barang selama perjalanan, dan risiko kerusakan.

### Ruang Lingkup Wajib

1. Menganalisis data pengiriman historis dan menyusun matriks asal-tujuan (**Origin-Destination / OD**).
2. Memetakan fasilitas dan jaringan transportasi secara geospasial (jalan, penyeberangan, terminal) beserta jarak, waktu tempuh, dan batasan aksesnya.
3. Membandingkan alternatif pengiriman langsung, melalui gudang konsolidasi, rute jalan & penyeberangan, serta multimoda yang terbukti layak.
4. Menghitung **Generalized Logistics Cost**:
   * Biaya angkut
   * Biaya transfer
   * Biaya penyimpanan
   * Nilai waktu barang
   * Ekspektasi risiko (termasuk risiko kerusakan)
5. Menentukan rute, moda, alokasi muatan, armada, frekuensi, dan jadwal pengiriman melalui model optimasi.
6. Menguji berbagai skenario, analisis sensitivitas, menyusun rencana uji coba (pilot), dan membangun model pendukung keputusan yang dapat dijalankan ulang.

### Pendekatan Metodologis

* **Metode:** *shortest path*, *network flow*, VRP (CVRP/VRPTW), MILP, heuristik, dan simulasi.
* **Perangkat:** Excel Solver, Python, SIG/GIS, atau platform lain.
* **Catatan penting:** Analisis berbasis peta harus berpengaruh nyata terhadap hasil. Peramalan permintaan, GPS/telematika, machine learning, dan aplikasi web **tidak diwajibkan** (nilai tambah bila relevan).

### Luaran Khusus Kategori 3

* Matriks Origin-Destination dan peta jaringan.
* Daftar alternatif yang layak dan tidak layak beserta alasannya.
* Rute, moda, dan gudang yang dipilih.
* Rencana armada, ritase, dan jadwal.
* Perhitungan biaya logistik tergeneralisasi untuk setiap komponen.
* Perbandingan **existing vs proposed** dengan **sekurang-kurangnya 3 skenario**.
* **Smart Transportation Decision Support Model** yang dapat dioperasikan pengguna tanpa latar belakang pemrograman.

### Indikator Kinerja Utama (KPI) Kategori 3

| KPI | Catatan Pelaporan |
| --- | --- |
| Generalized Logistics Cost | Persen perubahan: `(Proposed - Existing) / Existing × 100%` |
| Demand Fulfillment | Jika satuan `%`, laporkan dalam *percentage point* (`pp`) |
| On-Time Delivery | Jika satuan `%`, laporkan dalam `pp` |
| End-to-End Lead Time | Persen perubahan |
| Transportation Cost per Unit | Persen perubahan |
| Capacity Utilization | Jika satuan `%`, laporkan dalam `pp` |
| Trips / Fleet / Frequency | Persen perubahan |
| Distance and Empty Running | Persen perubahan |

### Ketentuan Kelayakan (Hard Constraints)

* Moda kereta api, laut, atau multimoda **hanya boleh dipilih** bila ketersediaan layanan, kapasitas, dan tarifnya dapat dibuktikan.
* **Penyeberangan Jawa–Sumatra** diperhitungkan sebagai segmen perjalanan tersendiri.
* Model **wajib mampu menyatakan kondisi *infeasible*** (tanpa solusi layak) dan **tidak boleh** menghasilkan rekomendasi yang melanggar kendala.

## 3. Timeline Kompetisi (Semua batas waktu 23.59 WIB)

| Tanggal | Tahap |
| --- | --- |
| 30 Nov 2026 – 20 Jan 2027 | Pengumuman dan registrasi |
| 25 Jan 2027 (16.00 WIB) | Technical Briefing (Zoom) — dataset dibagikan setelah briefing |
| 8 Feb – 12 Feb 2027 | Pengumpulan Proposal Konsep (maks. ±12 hal, A4, Arial 12, spasi 1,5, PDF) |
| 18 Feb 2027 | Pengumuman 10 tim lolos per kategori |
| 20 Feb 2027 | Coaching Clinic |
| **15 Mar 2027** | **Final Submission** (Technical Report, Presentation, Calculation/Simulation File ZIP, Design File) |
| 16 Mar – 23 Mar 2027 | Evaluasi juri |
| 26 Mar 2027 | Pengumuman 5 Grand Finalis |
| 5 Apr 2027 | Persiapan Grand Final |
| 6 Apr 2027 | Grand Final di Auditorium ULBI (10 menit presentasi + 15 menit Q&A) |

## 4. Kriteria Penilaian (General Scoring)

| Komponen | Bobot | Fokus |
| --- | --- | --- |
| Problem Understanding | 10% | Pemahaman masalah, konteks, dan constraint industri |
| Data & Methodology | 10% | Kualitas pengolahan data dan ketepatan metodologi |
| Innovation | 10% | Kebaruan dan kreativitas solusi |
| Technical Solution & Mathematical Model | **20%** | Validitas dan ketepatan model/desain, kualitas solusi teknis |
| Performance Improvement | **15%** | Peningkatan KPI terukur dibanding baseline |
| Application Readiness & Prototype | 10% | Kesiapan penerapan dan kualitas prototipe |
| Business Impact & Feasibility | **20%** | Dampak bisnis dan kelayakan implementasi |
| Sustainability | 5% | Efisiensi material, sumber daya, dan keberlanjutan |

## 5. Dokumen Final Submission (15 Mar 2027)

1. **Technical Report (PDF):** Maks. ±30 hal isi, A4, Arial 12, spasi 1,5 (Bab 1–8 + Lampiran 8 KPI).
2. **Presentation (PDF/PPTX):** Maks. 15 slide, rasio 16:9.
3. **Calculation/Simulation File (ZIP):** File asli (`.xlsx`, `.py`, `.ipynb`, dll.) + `README`, data input, model, dan output yang dapat direproduksi juri.
4. **Design File (Asli + PDF):** Untuk Kategori 3 berupa **peta jaringan, rute, dan jadwal keberangkatan antar-hub**.

## 6. Kerahasiaan Data & Integritas (Wajib Dipatuhi)

* **Dilarang keras** menyebarkan dataset, materi Technical Briefing, atau Coaching Clinic ke luar tim / media sosial / repo publik.
* Angka aktual dari dataset **tidak boleh dipublikasikan** di luar dokumen yang diserahkan kepada panitia.
* Pisahkan dengan tegas antara **data aktual** dan **data asumsi/demo**. Setiap asumsi harus tertulis eksplisit beserta dasarnya.
* Semua angka peningkatan KPI harus dapat ditelusuri ke file model/perhitungan.