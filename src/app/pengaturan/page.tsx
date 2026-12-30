import { Card, Shell } from "../ui";

export default function Model() {
  return (
    <Shell title="Model, tujuan, dan asumsi">
      <Card title="Tujuan optimasi">
        <p className="text-sm font-bold text-[#172d4d]">Minimalkan generalized logistics cost untuk memenuhi permintaan middle-mile dari pabrik ke distributor di Jawa dan Sumatra.</p>
        <p className="mt-3 text-xs leading-6 text-[#596579]">Fungsi biaya mencakup angkut + transfer + penyimpanan + nilai waktu barang + ekspektasi risiko. Keputusan model meliputi rute, moda, alokasi muatan, hub yang tersedia, armada, frekuensi, dan jadwal.</p>
      </Card>
      <Card title="Kendala kelayakan">
        <ul className="space-y-2 text-xs leading-6 text-[#596579]">
          <li>Seluruh permintaan harus dipenuhi; model tidak boleh menekan biaya dengan mengurangi volume layanan.</li>
          <li>Muatan tidak boleh melampaui kapasitas armada, fasilitas, penyeberangan, atau layanan yang telah diverifikasi.</li>
          <li>Waktu tiba, lead time, dan jadwal transfer harus menghormati batas layanan yang disepakati.</li>
          <li>Moda kereta, laut, dan multimoda hanya dapat dipakai bila ketersediaan layanan, kapasitas, jadwal, dan tarif memiliki bukti.</li>
          <li>Penyeberangan Jawa–Sumatra adalah segmen perjalanan tersendiri, dengan biaya dan waktunya sendiri.</li>
          <li>Jika seluruh alternatif melanggar kendala, hasilnya harus dinyatakan <strong>infeasible</strong>; jangan membuat rekomendasi yang tampak berhasil.</li>
        </ul>
      </Card>
      <Card title="Disiplin data dan penggunaan">
        <ul className="space-y-2 text-xs leading-6 text-[#596579]">
          <li>Bedakan data aktual, asumsi, dan placeholder pada setiap input maupun hasil.</li>
          <li>Setiap asumsi harus punya dasar dan setiap hasil harus dapat ditelusuri serta dijalankan ulang.</li>
          <li>Dataset kompetisi bersifat rahasia: hanya digunakan untuk kompetisi dan tidak boleh dimasukkan ke repository publik atau dibagikan keluar.</li>
          <li>Peramalan, GPS/telematika, machine learning, dan aplikasi web bukan syarat kategori. Peta/jaringan perlu mengubah atau menjelaskan keputusan, bukan sekadar visual dekoratif.</li>
          <li>Prototype ditujukan untuk membantu pengguna non-programmer membandingkan alternatif dan memahami alasan rekomendasi.</li>
        </ul>
      </Card>
    </Shell>
  );
}
