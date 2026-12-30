import { packageRows } from "../data";
import { Card, Shell, Table } from "../ui";

export default function Spesifikasi() {
  return (
    <Shell title="Spesifikasi Kemasan">
      <Card title="Rekomendasi contoh per SKU">
        <Table
          head={["SKU", "Kerapuhan", "Kelas karton", "Tumpuk", "Status"]}
          rows={packageRows.map((r) => [r.sku, r.className, r.load, `${r.stack} lapis`, r.status])}
        />
      </Card>
      <Card title="Sebelum dipakai di produksi">
        <p className="text-xs">Rekomendasi belum divalidasi. Jangan mengubah spesifikasi kemasan tanpa uji dan persetujuan.</p>
      </Card>
    </Shell>
  );
}
