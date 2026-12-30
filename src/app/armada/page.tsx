import { fleet, lanes } from "../data";
import { Card, Shell, Table } from "../ui";

export default function Armada() {
  return (
    <Shell title="Armada, ritase, dan jadwal">
      <Card title="Rencana kapasitas armada (data demo)">
        <Table
          head={["Jenis kendaraan", "Kapasitas (pallet)", "Ritase demo", "Utilisasi", "Frekuensi"]}
          rows={fleet.map((vehicle) => [vehicle.type, String(vehicle.capacity), String(vehicle.assigned), `${vehicle.utilization}%`, vehicle.frequency])}
        />
        <p className="mt-3 text-[10px] leading-5 text-[#697487]">Kapasitas, frekuensi, dan ritase harus berasal dari spesifikasi armada serta kalender operasional yang diizinkan. Model tidak boleh mengirim muatan melebihi kapasitas terverifikasi.</p>
      </Card>
      <Card title="Alokasi pengiriman per lane">
        <Table
          head={["OD", "Asal → tujuan", "Armada", "Permintaan (pallet)", "Ritase", "Utilisasi", "ODD / ketepatan waktu"]}
          rows={lanes.map((lane) => [lane.code, `${lane.origin} → ${lane.destination}`, lane.fleet, String(lane.demandPallets), String(lane.trips), `${lane.capacityUtilization}%`, `${lane.onTimeDelivery}%`])}
        />
      </Card>
      <Card title="Informasi jadwal yang wajib dimodelkan">
        <p className="text-xs leading-6 text-[#596579]">Prototype ini belum memiliki data keberangkatan aktual. Untuk model kompetisi, jadwal perlu memuat waktu keberangkatan/kedatangan, waktu tunggu dan transfer di hub, jadwal penyeberangan bila relevan, batas waktu penerimaan distributor, serta ketersediaan armada. Jangan menyimpulkan jadwal layanan dari jarak saja.</p>
      </Card>
    </Shell>
  );
}
