import { scenarios } from "../data";
import { Card, Shell, Table } from "../ui";

const csv = [
  "scenario,generalized_cost_demo_million_idr,demand_fulfillment_pct,on_time_delivery_pct,end_to_end_lead_time_hours,capacity_utilization_pct,trips,empty_running_pct",
  ...scenarios.map((scenario) => `${scenario.name},${scenario.cost},${scenario.fulfillment},${scenario.onTime},${scenario.leadTime},${scenario.utilization},${scenario.trips},${scenario.emptyRunning}`),
].join("\n");

export default function Laporan() {
  return (
    <Shell title="KPI dan analisis skenario">
      <Card title="Perbandingan baseline dan usulan (data demonstrasi)">
        <Table
          head={["Skenario", "Biaya tergeneralisasi (Rp jt)", "Pemenuhan (%)", "On-time (%)", "Lead time (jam)", "Utilisasi (%)", "Ritase", "Empty running (%)"]}
          rows={scenarios.map((scenario) => [scenario.name, scenario.cost.toFixed(1), `${scenario.fulfillment}%`, `${scenario.onTime}%`, String(scenario.leadTime), `${scenario.utilization}%`, String(scenario.trips), `${scenario.emptyRunning}%`])}
        />
        <p className="mt-3 text-[10px] leading-5 text-[#697487]">Semua angka adalah ilustrasi. Perbandingan yang dinilai harus memakai periode dan basis permintaan yang sama; KPI persen dilaporkan sebagai percentage point, sedangkan KPI lainnya sebagai persen perubahan.</p>
        <a download="petaguncang-kpi-demo.csv" href={`data:text/csv;charset=utf-8,${encodeURIComponent(csv)}`}
          className="mt-4 inline-block rounded-lg bg-[#25334a] px-4 py-2 text-xs font-bold text-white">
          Unduh CSV demo
        </a>
      </Card>
      <Card title="KPI yang perlu dilaporkan">
        <ul className="grid gap-2 text-[10px] leading-5 text-[#596579] md:grid-cols-2">
          {[
            "Generalized Logistics Cost — minimumkan seluruh biaya yang terdefinisi.",
            "Demand Fulfillment — permintaan terpenuhi tanpa pengurangan volume.",
            "On-Time Delivery — pengiriman tiba dalam jendela layanan.",
            "End-to-End Lead Time — waktu total dari asal sampai tujuan.",
            "Transportation Cost per Unit — biaya angkut per satuan muatan.",
            "Capacity Utilization — muatan dibanding kapasitas terverifikasi.",
            "Trips / Fleet / Frequency — ritase, kebutuhan armada, dan frekuensi.",
            "Distance and Empty Running — jarak tempuh dan perjalanan kosong.",
          ].map((item) => <li key={item} className="rounded-lg bg-[#f5f7f8] px-3 py-2">{item}</li>)}
        </ul>
      </Card>
    </Shell>
  );
}
