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
