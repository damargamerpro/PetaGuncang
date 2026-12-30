import { alternatives } from "../data";
import { Card, Shell, Table } from "../ui";

export default function Alternatif() {
  return (
    <Shell title="Alternatif rute, moda, dan biaya">
      <Card title="Kelayakan alternatif (wajib dibuktikan sebelum optimasi)">
        <Table
          head={["Lane", "Alternatif", "Status kelayakan", "Biaya demo (Rp jt)", "Alasan / bukti yang dibutuhkan"]}
          rows={alternatives.map((alternative) => [
            alternative.lane,
            alternative.option,
            alternative.status,
            alternative.totalCost === null ? "—" : alternative.totalCost.toFixed(1),
            alternative.reason,
          ])}
        />
      </Card>
      <Card title="Komponen generalized logistics cost">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
          {[
            ["Biaya angkut", "Tarif perjalanan berdasarkan rute, moda, jenis armada, dan muatan."],
            ["Biaya transfer", "Handling, bongkar-muat, dan transfer antarmoda atau hub."],
            ["Biaya penyimpanan", "Biaya dan waktu inventori selama konsolidasi di fasilitas."],
            ["Nilai waktu barang", "Biaya waktu berdasarkan lead time dan dasar valuasi yang disepakati."],
            ["Ekspektasi risiko", "Dampak risiko keterlambatan atau kerusakan dengan probabilitas yang didukung data."],
          ].map(([label, description]) => (
            <article key={label} className="rounded-lg border border-[#e8ecf1] p-3">
              <h3 className="text-[11px] font-bold">{label}</h3>
              <p className="mt-2 text-[10px] leading-5 text-[#697487]">{description}</p>
            </article>
          ))}
        </div>
        <p className="mt-4 rounded-lg bg-[#f5f7f8] p-3 text-[10px] leading-5 text-[#596579]">Angka biaya pada tabel adalah ilustrasi semata. Tarif kereta, laut, multimoda, fasilitas konsolidasi, kapasitas, serta layanan tidak boleh diasumsikan tersedia; bukti layanan, kapasitas, jadwal, dan tarif diperlukan sebelum alternatif dapat dipilih.</p>
      </Card>
    </Shell>
  );
}
