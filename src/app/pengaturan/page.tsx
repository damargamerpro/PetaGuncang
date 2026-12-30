"use client";

import { useState } from "react";
import { Card, Shell } from "../ui";

export default function Pengaturan() {
  const [length, setLength] = useState("1");
  return (
    <Shell title="Pengaturan">
      <Card title="Segmentasi rute">
        <label className="text-xs font-semibold">
          Panjang segmen
          <select value={length} onChange={(e) => setLength(e.target.value)} className="ml-3 rounded-lg border border-[#e8ecf1] p-2">
            <option value="0.5">500 m</option>
            <option value="1">1 km</option>
            <option value="2">2 km</option>
          </select>
        </label>
        <p className="mt-3 text-xs text-[#667183]">Pratinjau saja: pilihan belum disimpan.</p>
      </Card>
    </Shell>
  );
}
