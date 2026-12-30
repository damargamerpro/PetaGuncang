"use client";

import { ArrowLeftRight, FileText, LayoutDashboard, Map, Settings, Truck, Waves } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const menu = [
  { href: "/", label: "Ringkasan keputusan", Icon: LayoutDashboard },
  { href: "/peta", label: "Jaringan & OD", Icon: Map },
  { href: "/armada", label: "Armada & jadwal", Icon: Truck },
  { href: "/spesifikasi", label: "Alternatif & biaya", Icon: ArrowLeftRight },
  { href: "/laporan", label: "KPI & skenario", Icon: FileText },
  { href: "/pengaturan", label: "Model & asumsi", Icon: Settings },
];

export function Shell({ title, children }: { title: string; children: React.ReactNode }) {
  const path = usePathname();
  return (
    <main className="min-h-screen bg-[#f4f6f8] text-[#17212f]">
      <aside className="border-b border-[#e5e9ef] bg-white lg:fixed lg:inset-y-0 lg:left-0 lg:w-[230px] lg:border-r">
        <div className="flex h-[72px] items-center gap-3 px-6">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#ef4a43] text-white"><Waves size={21} /></span>
          <span>
            <span className="block text-[17px] font-bold">PetaGuncang</span>
            <span className="block text-[9px] font-semibold text-[#7b8795]">Middle-mile decision support</span>
          </span>
        </div>
        <nav aria-label="Menu utama" className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col">
          {menu.map(({ href, label, Icon }) => (
            <Link
              key={href}
              href={href}
              aria-current={path === href ? "page" : undefined}
              className={`flex h-11 shrink-0 items-center gap-3 rounded-lg px-3 text-sm font-semibold ${path === href ? "bg-[#fff0ef] text-[#e74640]" : "text-[#667183] hover:bg-[#f7f8fa]"}`}
            >
              <Icon size={18} /> {label}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="lg:pl-[230px]">
        <header className="flex h-[72px] items-center border-b border-[#e5e9ef] bg-white px-5 lg:px-8">
          <h1 className="text-[19px] font-bold">{title}</h1>
        </header>
        <div className="p-4 lg:p-7">
          <p role="note" className="mb-4 rounded-lg border border-[#f3dca6] bg-[#fff5df] px-4 py-2.5 text-xs font-semibold text-[#7a5410]">
            PROTOTIPE KATEGORI 3 — Semua rute, biaya, kapasitas, dan KPI adalah data ilustratif. Bukan data Garudafood atau rekomendasi operasional.
          </p>
          {children}
        </div>
      </div>
    </main>
  );
}

export function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-4 rounded-xl border border-[#e8ecf1] bg-white p-5">
      <h2 className="mb-3 text-sm font-bold">{title}</h2>
      {children}
    </section>
  );
}

export function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[480px] text-left text-xs">
        <thead><tr className="text-[#667183]">{head.map((h) => <th key={h} className="py-2 pr-4">{h}</th>)}</tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]} className="border-t border-[#f0f2f4]">{r.map((c, i) => <td key={i} className="py-3 pr-4">{c}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
