"use client";

import { useState } from "react";
import { lanes } from "../data";
import { Card, Shell, Table } from "../ui";

export default function Peta() {
  const [island, setIsland] = useState("Semua");
  const shown = lanes.filter((lane) => island === "Semua" || lane.island === island);

  return (
    <Shell title="Jaringan dan matriks asal–tujuan">
      <div className="mb-4 flex flex-wrap gap-2" aria-label="Filter pulau">
        {["Semua", "Jawa", "Sumatra"].map((item) => (
          <button key={item} aria-pressed={island === item} onClick={() => setIsland(item)}
            className={`rounded-lg border px-4 py-2 text-xs font-bold ${island === item ? "border-[#e74640] bg-[#fff0ef] text-[#e74640]" : "border-[#e8ecf1] bg-white"}`}>
            {item}
          </button>
        ))}
      </div>
      <Card title="Koneksi jaringan (skema, bukan peta berskala)">
        <div className="grid gap-3 md:grid-cols-3">
          {shown.map((lane) => (
            <article key={lane.code} className="rounded-lg border border-[#e8ecf1] p-4">
              <p className="text-[9px] font-bold uppercase tracking-wider text-[#929baa]">{lane.code} · Pulau {lane.island}</p>
              <div className="mt-3 flex items-center gap-2 text-xs font-bold">
                <span className="rounded bg-[#f3f5f7] px-2 py-1">{lane.origin}</span>
                <span aria-hidden="true" className="text-[#d39828]">→</span>
                <span className="rounded bg-[#f3f5f7] px-2 py-1">{lane.destination}</span>
              </div>
              <p className="mt-3 text-[10px] text-[#697487]">{lane.mode} · {lane.distanceKm} km · {lane.leadTimeHours} jam</p>
              {lane.island === "Sumatra" && <p className="mt-2 text-[9px] font-semibold text-[#ad7a1b]">Pastikan tarif, jadwal, dan waktu penyeberangan menjadi segmen tersendiri.</p>}
            </article>
          ))}
        </div>
      </Card>
      <Card title="Matriks OD dan parameter demonstrasi">
        <Table
          head={["OD", "Asal", "Tujuan", "Permintaan (pallet)", "Jarak (km)", "Lead time (jam)", "Hub"]}
          rows={shown.map((lane) => [lane.code, lane.origin, lane.destination, String(lane.demandPallets), String(lane.distanceKm), String(lane.leadTimeHours), lane.hub])}
        />
      </Card>
    </Shell>
  );
}
