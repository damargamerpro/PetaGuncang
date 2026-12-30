"use client";

import { ArrowDownRight, ArrowUpRight, Boxes, Clock3, Route, Truck } from "lucide-react";
import { useState } from "react";
import { costLabels, lanes, totalGeneralizedCost } from "./data";
import { Card, Shell, Table } from "./ui";

const demoKpis = [
  { label: "Biaya logistik tergeneralisasi", value: "Rp 81,7 jt", detail: "baseline demo / periode", icon: ArrowDownRight, tone: "blue" },
  { label: "Pemenuhan permintaan", value: "100%", detail: "contoh, bukan hasil aktual", icon: Boxes, tone: "green" },
  { label: "On-time delivery", value: "90%", detail: "contoh, bukan hasil aktual", icon: Clock3, tone: "amber" },
  { label: "Ritase terencana", value: "7 rit", detail: "armada demo", icon: Truck, tone: "red" },
];

export default function Home() {
  const [activeLane, setActiveLane] = useState(lanes[0]);
  const totalCost = totalGeneralizedCost(activeLane.costs);

  return (
    <Shell title="Ringkasan keputusan transportasi">
      <section className="mb-5 rounded-xl bg-[#172d4d] p-5 text-white lg:p-7">
        <p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#f4c84e]">Garudafood IDEAVerse 2027 · Kategori 3</p>
        <h2 className="mt-2 text-xl font-bold tracking-tight lg:text-2xl">Connect Better. Route Smarter. Move Efficiently.</h2>
        <p className="mt-2 max-w-3xl text-xs leading-6 text-[#e2e9f2]">
          PetaGuncang membantu perencana membandingkan rute, moda, hub konsolidasi, armada, dan jadwal untuk pengiriman middle-mile dari pabrik ke distributor di Jawa dan Sumatra. Tujuannya adalah memenuhi permintaan dengan biaya logistik tergeneralisasi terendah, tanpa melanggar kendala layanan dan kapasitas.
        </p>
      </section>

      <section className="mb-4 grid grid-cols-2 gap-3 xl:grid-cols-4">
        {demoKpis.map(({ label, value, detail, icon: Icon, tone }) => (
          <article key={label} className="rounded-xl border border-[#e8ecf1] bg-white p-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[10px] font-semibold text-[#7d8897]">{label}</p>
                <p className="mt-2 text-xl font-bold tracking-tight">{value}</p>
              </div>
              <span className={`tone-${tone} grid h-8 w-8 shrink-0 place-items-center rounded-lg`}><Icon size={16} /></span>
            </div>
            <p className="mt-2 text-[9px] text-[#929baa]">{detail}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-[minmax(0,1.3fr)_minmax(300px,.7fr)]">
        <Card title="Jaringan asal–tujuan (skema, bukan peta berskala)">
          <div className="rounded-lg bg-[#f5f7f8] p-4">
            <div className="flex flex-wrap items-center justify-center gap-2 text-center text-[10px] font-bold text-[#34445b] md:gap-4">
              <span className="rounded-lg border border-[#dfe5ec] bg-white px-3 py-2">Pabrik<br /><span className="text-[#7b8795]">Cibitung · demo</span></span>
              <span className="text-[#c59020]">━━▶</span>
              <span className="rounded-lg border border-[#dfe5ec] bg-white px-3 py-2">Hub konsolidasi<br /><span className="text-[#7b8795]">Cirebon · opsional</span></span>
              <span className="text-[#c59020]">━━▶</span>
              <span className="rounded-lg border border-[#dfe5ec] bg-white px-3 py-2">Distributor<br /><span className="text-[#7b8795]">Jawa / Sumatra</span></span>
            </div>
            <p className="mt-3 text-center text-[9px] leading-4 text-[#7b8795]">Penyeberangan Jawa–Sumatra harus dimodelkan sebagai segmen perjalanan tersendiri. Moda multimoda tidak direkomendasikan sebelum layanan, kapasitas, jadwal, dan tarifnya terbukti.</p>
          </div>
          <div className="mt-4">
            <Table
              head={["OD", "Asal → Tujuan", "Moda", "Jarak", "Lead time", "Utilisasi"]}
              rows={lanes.map((lane) => [lane.code, `${lane.origin} → ${lane.destination}`, lane.mode, `${lane.distanceKm} km`, `${lane.leadTimeHours} jam`, `${lane.capacityUtilization}%`])}
            />
          </div>
        </Card>

        <div className="grid content-start gap-4">
          <Card title="Rincian generalized logistics cost">
            <label className="mb-4 block text-[10px] font-semibold text-[#687486]">
              Pilih lane untuk ditinjau
              <select
                value={activeLane.code}
                onChange={(event) => setActiveLane(lanes.find((lane) => lane.code === event.target.value) ?? lanes[0])}
                className="mt-2 block w-full rounded-lg border border-[#e3e8ed] bg-white px-3 py-2 text-xs text-[#17212f]"
              >
                {lanes.map((lane) => <option key={lane.code} value={lane.code}>{lane.origin} → {lane.destination}</option>)}
              </select>
            </label>
            <div className="space-y-3">
              {costLabels.map(({ key, label }) => (
                <div key={key} className="flex items-center justify-between gap-3 text-[10px]">
                  <span className="text-[#697487]">{label}</span>
                  <span className="font-bold">Rp {activeLane.costs[key].toFixed(1)} jt</span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-[#edf0f3] pt-3 text-xs">
              <span className="font-bold">Total indikatif per periode</span>
              <span className="font-bold text-[#172d4d]">Rp {totalCost.toFixed(1)} jt</span>
            </div>
            <p className="mt-2 text-[9px] text-[#929baa]">Satuan dan nominal hanya contoh untuk demonstrasi, bukan tarif atau data perusahaan.</p>
          </Card>

          <Card title="Prinsip keputusan">
            <ul className="space-y-2 text-[10px] leading-5 text-[#596579]">
              <li className="flex gap-2"><ArrowDownRight className="mt-0.5 shrink-0 text-[#278f69]" size={14} /> Minimalkan seluruh komponen biaya, bukan hanya tarif angkut.</li>
              <li className="flex gap-2"><Route className="mt-0.5 shrink-0 text-[#4c79c6]" size={14} /> Bandingkan pengiriman langsung, konsolidasi, jalan, penyeberangan, dan multimoda yang terbukti layak.</li>
              <li className="flex gap-2"><ArrowUpRight className="mt-0.5 shrink-0 text-[#c79032]" size={14} /> Penuhi permintaan dan kendala; nyatakan infeasible bila tidak ada solusi yang layak.</li>
            </ul>
          </Card>
        </div>
      </section>
    </Shell>
  );
}
