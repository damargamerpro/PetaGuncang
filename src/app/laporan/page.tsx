import { routes } from "../data";
import { Card, Shell, Table } from "../ui";

const csv = ["rute,jarak,grms,keparahan,catatan", ...routes.map((r) => `${r.name},${r.distance},${r.grms},${r.severity},DATA DEMO`)].join("\n");

export default function Laporan() {
  return (
    <Shell title="Laporan">
      <Card title="Ringkasan rute">
        <Table head={["Rute", "Grms", "Keparahan"]} rows={routes.map((r) => [r.name, r.grms, r.severity])} />
        <a download="petaguncang-demo.csv" href={`data:text/csv;charset=utf-8,${encodeURIComponent(csv)}`}
          className="mt-4 inline-block rounded-lg bg-[#25334a] px-4 py-2 text-xs font-bold text-white">
          Unduh CSV demo
        </a>
      </Card>
    </Shell>
  );
}
