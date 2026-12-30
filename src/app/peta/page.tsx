"use client";

import { useState } from "react";
import { routes } from "../data";
import { Card, Shell, Table } from "../ui";

export default function Peta() {
  const [level, setLevel] = useState("Semua");
  const shown = routes.filter((r) => level === "Semua" || r.severity === level);
  return (
    <Shell title="Peta Jalur">
      <div className="mb-4 flex flex-wrap gap-2">
        {["Semua", "Mulus", "Sedang", "Kasar"].map((l) => (
          <button key={l} aria-pressed={level === l} onClick={() => setLevel(l)}
            className={`rounded-lg border px-4 py-2 text-xs font-bold ${level === l ? "border-[#e74640] bg-[#fff0ef] text-[#e74640]" : "border-[#e8ecf1] bg-white"}`}>
            {l}
          </button>
        ))}
      </div>
      <Card title="Ilustrasi keparahan (bukan peta berskala)">
        <ul className="space-y-4">
          {shown.map((r) => (
            <li key={r.code}>
              <p className="mb-1 text-xs font-semibold">{r.name} · {r.severity}</p>
              <div className={`h-2 rounded-full ${r.severity === "Kasar" ? "bg-[#ef4a43]" : r.severity === "Sedang" ? "bg-[#f4b83f]" : "bg-[#38ae7c]"}`} />
            </li>
          ))}
        </ul>
      </Card>
      <Card title="Detail rute">
        <Table head={["Rute", "Jarak", "Grms", "Segmen"]} rows={shown.map((r) => [r.name, r.distance, r.grms, r.segments])} />
      </Card>
    </Shell>
  );
}
