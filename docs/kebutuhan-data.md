# Kebutuhan dan Batas Data (Tahap 1)

Status: **selesai untuk cakupan demo hackathon**. Semua data bersifat karangan, bukan hasil pengukuran. Tidak ada data perusahaan, data pribadi, atau perekaman pengemudi.

## Keputusan untuk demo

| No | Topik | Keputusan |
|---|---|---|
| 1 | Jalur | Tiga rute contoh: Jakarta - Cikampek, Cikampek - Bandung, Bandung - Cirebon |
| 2 | SKU | Tiga SKU contoh: Pilus 200, Biskuit Marie, Wafer Stick |
| 3 | Logger | Disimulasikan; perangkat fisik tidak dibuat |
| 4 | Retur dan karton | Angka karangan; tidak memakai data perusahaan |
| 5 | Pengemudi | Tidak ada pengemudi atau GPS asli |

## Data demo

| Data | Isi | Format | Sumber |
|---|---|---|---|
| Rute | Nama, jarak, Grms, keparahan, jumlah segmen | `src/app/data.ts` | Karangan |
| Rekomendasi kemasan | SKU, kelas kerapuhan, karton, tumpukan, status | `src/app/data.ts` | Karangan |
| Armada | Logger, kendaraan, posisi, status | `src/app/armada/page.tsx` | Karangan |

Data disimpan di repository publik ini karena seluruhnya contoh.

## Jika kelak memakai data asli

Tahap 1 harus diulang: tentukan pemilik dan izin data, batas penyimpanan, serta pemberitahuan dan persetujuan pengemudi. Data asli tidak boleh masuk repository.
