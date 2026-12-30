# Kebutuhan dan Batas Data (Tahap 1)

Status: **draf, menunggu keputusan pemilik proyek**. Repository ini publik: jangan menulis data internal, data pribadi, atau identitas pengemudi di sini.

## Keputusan yang dibutuhkan

| No | Pertanyaan | Jawaban | Penanggung jawab |
|---|---|---|---|
| 1 | Jalur prioritas untuk pilot (target proposal: 5–10) | Belum diputuskan | Belum ditentukan |
| 2 | SKU rapuh prioritas (target proposal: 2–3) | Belum diputuskan | Belum ditentukan |
| 3 | Perangkat logger: ponsel Android, ESP32, atau keduanya | Belum diputuskan | Belum ditentukan |
| 4 | Izin memakai data retur dan spesifikasi karton | Belum diputuskan | Belum ditentukan |
| 5 | Cara memberi tahu dan meminta persetujuan pengemudi | Belum diputuskan | Belum ditentukan |

## Inventaris data

Kolom format, pemilik, dan penyimpanan di bawah adalah **usulan** sampai disetujui.

| Data | Sumber | Pemilik | Format usulan | Tujuan | Batas penyimpanan usulan |
|---|---|---|---|---|---|
| Akselerasi dan waktu | Logger | Belum ditentukan | CSV (m/s², ISO 8601) | Grms, PSD, kejadian guncangan | Sampai validasi selesai |
| Posisi GPS | Logger | Belum ditentukan | CSV (WGS84) | Segmentasi rute per 1 km | Data mentah dihapus setelah agregasi per segmen |
| Posisi logger di muatan | Catatan petugas | Belum ditentukan | Kategori | Faktor posisi muatan | Sama dengan data akselerasi |
| Data retur | Perusahaan (perlu izin) | Belum ditentukan | CSV agregat per jalur/SKU | Korelasi dengan profil jalur | Belum diputuskan |
| Spesifikasi karton | Perusahaan (perlu izin) | Belum ditentukan | Tabel per SKU | Rekomendasi kemasan | Belum diputuskan |

## Batasan

- Data pribadi dan identitas pengemudi tidak masuk dataset analisis.
- Perekaman GPS tidak dimulai sebelum pengemudi diberi tahu dan menyetujui.
- Data mentah dan data internal disimpan di luar repository.
- Data demo diberi penanda jelas dan dipisahkan dari data pengukuran.

## Kriteria selesai

Sumber, pemilik, format, tujuan, dan batas penyimpanan setiap data sudah disetujui, dan kelima pertanyaan di atas sudah dijawab.
