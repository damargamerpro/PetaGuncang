# Kebutuhan Data — Kategori 3 Middle-Mile

Status: **prototipe demo**. Repository ini hanya berisi data contoh buatan untuk menerangkan alur keputusan. Belum ada dataset Garudafood, data pengiriman aktual, tarif terverifikasi, hasil optimasi, atau klaim dampak.

## Tujuan penggunaan

Data kompetisi kelak akan dipakai untuk menganalisis pengiriman middle-mile produk dari pabrik ke distributor di Jawa dan Sumatra. Model membandingkan rencana existing dengan alternatif feasible, lalu memilih rute, moda, hub konsolidasi, alokasi muatan, armada, frekuensi, dan jadwal yang meminimalkan biaya logistik tergeneralisasi sambil memenuhi permintaan dan tingkat layanan.

## Input yang dibutuhkan dari sumber resmi

| Kelompok | Field / bukti yang dibutuhkan | Validasi |
|---|---|---|
| Permintaan dan riwayat kiriman | Asal, tujuan, waktu/periode, kuantitas, satuan muatan, status pemenuhan, biaya dan jadwal existing | Definisi OD, periode, unit, duplikasi, missing data; samakan basis permintaan untuk baseline dan usulan |
| Lokasi dan jaringan | Koordinat/fasilitas yang diizinkan, ruas jalan, terminal, hub, penyeberangan, jarak, waktu tempuh, pembatas akses | Geografi dan akses dapat ditelusuri; peta/jaringan harus berdampak pada hasil |
| Armada dan kapasitas | Jenis armada, kapasitas legal/operasional, jumlah, ketersediaan, biaya, jadwal | Jangan melebihi kapasitas atau ketersediaan terverifikasi |
| Hub/konsolidasi | Lokasi, jam operasi, kapasitas, waktu transfer, biaya handling dan storage | Hanya hub tersedia dengan kapasitas, jadwal, dan biaya yang dikonfirmasi |
| Moda/layanan | Rute dan jadwal layanan jalan, kereta, laut, multimoda; tarif dan kapasitas | Moda selain layanan yang sudah jelas tidak boleh dipilih tanpa bukti availability, capacity, schedule, tariff |
| Penyeberangan Jawa–Sumatra | Segmen pelabuhan-ke-pelabuhan, tarif, waktu antre/pelayaran, kapasitas dan jadwal | Pisahkan sebagai segmen perjalanan; jangan gabungkan waktu/biaya ke jarak jalan tanpa rincian |
| Biaya waktu dan risiko | Dasar valuasi waktu barang, probabilitas/dampak keterlambatan atau kerusakan, aturan hitung | Asumsi ditulis dengan sumber/basis yang logis; jangan membuat risiko semu |
| Tingkat layanan | Batas waktu, jendela penerimaan, KPI OTD, aturan pemenuhan dan prioritas | Definisi konsisten di semua alternatif dan skenario |

## Definisi biaya dan KPI

Generalized logistics cost = **biaya angkut + transfer + penyimpanan + nilai waktu barang selama perjalanan + ekspektasi risiko**. Dokumentasikan formula, satuan, periode pengukuran, asumsi, dan sumber untuk masing-masing komponen.

Laporkan sedikitnya: Generalized Logistics Cost, Demand Fulfillment, On-Time Delivery, End-to-End Lead Time, Transportation Cost per Unit, Capacity Utilization, Trips/Fleet/Frequency, serta Distance and Empty Running. Baseline dan proposed wajib menggunakan periode dan basis permintaan yang sama. KPI berbentuk persen dibandingkan dalam percentage point (pp); KPI lainnya sebagai persentase perubahan.

## Status data yang saat ini ada

| Data demo | Lokasi | Catatan |
|---|---|---|
| Lane OD, jarak/waktu, permintaan, moda, dan biaya | `src/app/data.ts` | Seluruh angka dan fasilitas adalah placeholder ilustratif |
| Kapasitas armada dan ritase | `src/app/data.ts` | Bukan spesifikasi kendaraan atau rencana operasional |
| Alternatif moda dan status | `src/app/data.ts` | Status hanya menunjukkan bukti apa yang akan dibutuhkan; bukan verifikasi layanan |
| Tiga skenario KPI | `src/app/data.ts` | Angka buatan, bukan output solver atau target perusahaan |

## Kerahasiaan dan perubahan status

- Dataset, materi Technical Briefing, dan Coaching Clinic hanya untuk keperluan kompetisi. Jangan disebarkan atau dimasukkan ke repo publik.
- Jangan publikasikan angka aktual di luar dokumen yang diserahkan kepada panitia.
- Catat izin, tujuan penggunaan, pemilik, retensi, dan akses sebelum memproses data aktual.
- Simpan data aktual hanya di lokasi privat yang disetujui; gunakan data sintetis/anonim untuk demonstrasi publik.
- Tandai asumsi dan placeholder pada input serta output. Jika bukti layanan atau parameter wajib tidak tersedia, tandai alternatif belum layak; jangan mengisi nilai dengan tebakan.
- Jika semua alternatif tidak memenuhi kendala, model harus mengembalikan kondisi **infeasible** dengan kendala penyebabnya.

Permintaan forecasting, GPS/telematika, machine learning, atau aplikasi web tidak wajib. Kerjakan hanya jika kebutuhan terkonfirmasi dan tetap menjaga batas data.
