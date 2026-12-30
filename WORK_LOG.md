# Log Pengerjaan

Catat pekerjaan secara kronologis agar perubahan dan error dapat ditelusuri. Tambahkan entri untuk **setiap sesi pengerjaan** dan setiap perubahan status rencana, bukan hanya saat fitur selesai. Jangan menghapus entri lama; koreksi atau tindak lanjut dicatat sebagai entri baru. Tautkan issue/PR bila ada. Jangan masukkan kredensial, data pribadi, identitas pengemudi, atau data distribusi internal yang belum diizinkan.

## Format entri

Salin format berikut untuk setiap sesi:

```markdown
### YYYY-MM-DD — Ringkasan pekerjaan
- Tahap rencana: nomor dan nama tahap di README
- Tujuan: masalah atau pekerjaan yang ditangani
- Perubahan: apa yang diubah dan area/file terkait
- Pemeriksaan: perintah atau langkah verifikasi dan hasilnya
- Error/blocker: pesan atau gejala, lokasi/area terdampak, dan dampaknya; tulis "Tidak ada" bila memang tidak ada
- Tindak lanjut: solusi yang dicoba, status (teratasi/belum), dan langkah berikutnya
- Referensi: issue/PR/commit (bila ada)
```

Jangan menyatakan pemeriksaan berhasil bila belum dijalankan. Untuk error, sertakan informasi yang cukup untuk menemukan bagian terdampak tanpa menyalin rahasia atau data sensitif.

## Entri

### 2026-12-30 — Menambahkan rencana pengembangan dan aturan pencatatan
- Tahap rencana: dokumentasi rencana
- Tujuan: menjabarkan proposal menjadi tahapan kerja dan membuat progres/error mudah dilacak.
- Perubahan: menambahkan rencana bertahap pada README, kewajiban log di panduan kontribusi, dan format log ini.
- Pemeriksaan: ditinjau konsistensi tautan dan instruksi dokumentasi.
- Error/blocker: Tidak ada.
- Tindak lanjut: perbarui status tahap dan tambahkan entri baru setiap kali ada sesi pengerjaan.
- Referensi: tidak ada.

### 2026-12-30 — Draf kebutuhan dan batas data
- Tahap rencana: 1. Sepakati kebutuhan dan batas data
- Tujuan: mencatat keputusan yang dibutuhkan serta inventaris data sebelum akuisisi.
- Perubahan: menambahkan `docs/kebutuhan-data.md` dan memperbarui status Tahap 1 di `README.md`.
- Pemeriksaan: `git diff --check`; hanya berkas dokumentasi yang berubah.
- Error/blocker: keputusan jalur, SKU, logger, izin data, dan persetujuan pengemudi belum ada.
- Tindak lanjut: belum teratasi; pemilik proyek mengisi keputusan.
- Referensi: branch `docs/tahap-1-kebutuhan-data`.

### 2026-12-30 — Penanda data demo dan perbaikan tanggal
- Tahap rencana: tidak mengubah status tahap (perbaikan dashboard demo)
- Tujuan: data ilustrasi tidak tampak sebagai hasil lapangan; tanggal header salah hari.
- Perubahan: `src/app/page.tsx` — spanduk data demo, label "Live" dan klaim tren diganti label contoh, tanggal mengikuti perangkat pengguna.
- Pemeriksaan: `npm run lint` dan `npm run build`; tampilan belum dicek di browser.
- Error/blocker: Tidak ada.
- Tindak lanjut: cek tampilan di desktop dan ponsel.
- Referensi: branch `fix/label-demo-dan-tanggal`.

### 2026-12-30 — Halaman front end untuk semua menu
- Tahap rencana: tidak mengubah status tahap (antarmuka demo)
- Tujuan: menu samping membuka halaman nyata.
- Perubahan: halaman `/peta`, `/armada`, `/spesifikasi`, `/laporan`, `/pengaturan`; kerangka bersama `src/app/ui.tsx`; data contoh di `src/app/data.ts`; header lama (cari, notifikasi, profil contoh) dan status sinkronisasi dihapus.
- Pemeriksaan: `npm run lint` dan `npm run build`; tampilan belum dicek di browser.
- Error/blocker: Tidak ada.
- Tindak lanjut: cek tampilan di desktop dan ponsel; data belum dari backend.
- Referensi: branch `feat/semua-halaman`.

### 2026-12-30 — Tahap 1 untuk cakupan demo hackathon
- Tahap rencana: 1. Sepakati kebutuhan dan batas data
- Tujuan: pemilik proyek menetapkan bahwa proyek hanya memakai mockup dan data demonstrasi.
- Perubahan: `docs/kebutuhan-data.md` diisi keputusan demo; status Tahap 1 di `README.md` diperbarui.
- Pemeriksaan: `git diff --check`; hanya berkas dokumentasi yang berubah.
- Error/blocker: Tidak ada untuk cakupan demo. Izin data asli belum dibahas.
- Tindak lanjut: Tahap 2 berupa simulasi data logger.
- Referensi: branch `docs/tahap-1-demo`.

### 2026-12-30 — Menambahkan ringkasan panduan Garudafood IDEAVerse 2027 (Kategori 3)
- Tahap rencana: dokumentasi referensi (tidak mengubah status tahap)
- Tujuan: menyediakan konteks resmi lomba Kategori 3 (Middle-Mile Transportation Optimization) agar dapat dirujuk oleh tim dan AI agent di repo.
- Perubahan: menambahkan `docs/panduan-garudafood-ideaverse-2027.md` dan memperbarui `AGENTS.md` dengan tautan referensi serta pengingat aturan kerahasiaan data.
- Pemeriksaan: `git diff --check`; hanya berkas dokumentasi yang berubah.
- Error/blocker: Tidak ada.
- Tindak lanjut: teratasi; tim memastikan pengembangan fitur dan data demo selaras dengan ketentuan Kategori 3 di panduan tersebut.
- Referensi: branch `docs/panduan-ideaverse`.

### 2026-12-30 — Menyelaraskan proyek ke Kategori 3 middle-mile
- Tahap rencana: Menyusun prototipe dan panduan proyek untuk Category 3: Middle-Mile Transportation Optimization.
- Tujuan: memastikan manusia dan coding agent memahami sasaran kompetisi, ruang lingkup, batas kelayakan, dan status data sebelum mengerjakan fitur.
- Perubahan: mengganti dashboard demo guncangan/kemasan menjadi alur keputusan middle-mile; menambahkan OD, alternatif rute/moda, komponen biaya tergeneralisasi, armada/ritase, skenario KPI, aturan infeasible; menulis ulang project brief, kebutuhan data, AGENTS.md, dan panduan kontribusi.
- Pemeriksaan: `npm run lint`, `npm run build`, dan `git diff --check` berhasil.
- Error/blocker: dataset aktual dan bukti layanan/tarif kompetisi belum tersedia; seluruh nilai prototype tetap placeholder ilustratif.
- Tindak lanjut: tinjau perubahan sebelum commit; jangan menafsirkan hasil demo sebagai optimasi atau data operasi.
- Referensi: perubahan lokal, belum dikomit.

### 2026-12-30 — Publikasi penyelarasan Kategori 3
- Tahap rencana: Mendokumentasikan publikasi perubahan prototipe dan panduan.
- Tujuan: memastikan perubahan tersedia di GitHub sebelum tenggat.
- Perubahan: commit penyelarasan prototype dan panduan ke branch `main`.
- Pemeriksaan: push ke `origin/main` berhasil.
- Error/blocker: Tidak ada.
- Tindak lanjut: gunakan model dan data kompetisi yang tervalidasi saat tersedia; data demo bukan hasil optimasi.
- Referensi: commit `6e7c38d`.
