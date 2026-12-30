import { Card, Shell, Table } from "../ui";

export default function Armada() {
  return (
    <Shell title="Armada">
      <Card title="Logger dan kendaraan contoh">
        <Table
          head={["Logger", "Kendaraan", "Posisi", "Status"]}
          rows={[
            ["LOG-01", "Truk A", "Belakang", "Contoh: aktif"],
            ["LOG-02", "Truk B", "Tengah", "Contoh: aktif"],
            ["LOG-03", "Truk C", "Depan", "Contoh: luring"],
          ]}
        />
      </Card>
    </Shell>
  );
}
