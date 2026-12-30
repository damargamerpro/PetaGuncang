"use client";

import {
  Activity,
  ChevronDown,
  Download,
  Map,
  PackageCheck,
} from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { packageRows, routes } from "./data";
import { Shell } from "./ui";

const subscribeDate = () => () => {};
const getToday = () =>
  new Intl.DateTimeFormat("id-ID", { dateStyle: "full" }).format(new Date());
const getServerToday = () => "";

export default function Home() {
  const [activeRoute, setActiveRoute] = useState(routes[0]);
  const [mapMode, setMapMode] = useState("Segmen");
  const today = useSyncExternalStore(subscribeDate, getToday, getServerToday);

  return (
    <Shell title="Ringkasan Operasional">
      <p className="mb-4 text-xs text-[#667183]">{today}</p>
          <section className="mb-4 grid grid-cols-2 gap-3 xl:grid-cols-4">
            {[
              { label: "Jalur terukur", value: "8", detail: "5.240 km segmen", icon: Map, tone: "blue" },
              { label: "Logger aktif", value: "5 / 5", detail: "Angka contoh", icon: Activity, tone: "green" },
              { label: "Kerusakan retur", value: "2.4%", detail: "Contoh, belum diukur", icon: PackageCheck, tone: "red" },
              { label: "Karton dihindari", value: "19.2 ton", detail: "Contoh, belum diukur", icon: Download, tone: "amber" },
            ].map(({ label, value, detail, icon: Icon, tone }) => (
              <article key={label} className="min-w-0 rounded-xl border border-[#e8ecf1] bg-white p-4 shadow-[0_1px_2px_rgba(30,41,59,.02)]">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[11px] font-semibold text-[#909aaa]">{label}</p>
                    <p className="mt-2 text-[22px] font-bold tracking-tight">{value}</p>
                  </div>
                  <div className={`tone-${tone} grid h-9 w-9 place-items-center rounded-lg`}>
                    <Icon size={18} />
                  </div>
                </div>
                <p className={`mt-2 text-[10px] font-semibold text-[#8d96a4]`}>{detail}</p>
              </article>
            ))}
          </section>

          <section className="grid gap-4 xl:grid-cols-[minmax(0,1.55fr)_minmax(310px,.7fr)]">
            <article className="overflow-hidden rounded-xl border border-[#e8ecf1] bg-white">
              <div className="flex h-[58px] items-center border-b border-[#edf0f3] px-4 lg:px-5">
                <div>
                  <h2 className="text-sm font-bold">Peta Keparahan Jalur</h2>
                  <p className="text-[10px] text-[#9aa3af]">Ilustrasi, bukan peta berskala</p>
                </div>
                <div className="ml-auto flex rounded-lg bg-[#f3f5f7] p-1">
                  {["Segmen", "Rute"].map((mode) => (
                    <button
                      key={mode}
                      onClick={() => setMapMode(mode)}
                      className={`h-7 rounded-md px-3 text-[10px] font-bold ${
                        mapMode === mode ? "bg-white text-[#374151] shadow-sm" : "text-[#929baa]"
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative h-[390px] overflow-hidden bg-[#edf1f2]">
                <svg viewBox="0 0 760 390" className="h-full w-full" role="img" aria-label="Peta ilustrasi jalur distribusi Jawa Barat">
                  <rect width="760" height="390" fill="#eef2f1" />
                  <path d="M-20 286 C70 250,96 302,170 258 C240 220,270 250,315 214 C380 164,406 196,458 154 C530 98,572 122,622 82 C674 42,715 62,780 24" fill="none" stroke="#dfe6e4" strokeWidth="55" />
                  <path d="M-20 286 C70 250,96 302,170 258 C240 220,270 250,315 214 C380 164,406 196,458 154 C530 98,572 122,622 82 C674 42,715 62,780 24" fill="none" stroke="#ffffff" strokeWidth="7" />
                  <path d="M-20 286 C70 250,96 302,170 258 C240 220,270 250,315 214" fill="none" stroke="#ef4a43" strokeWidth="7" strokeLinecap="round" />
                  <path d="M315 214 C380 164,406 196,458 154 C530 98,572 122,622 82" fill="none" stroke="#f4b83f" strokeWidth="7" strokeLinecap="round" />
                  <path d="M572 122 C622 82,674 42,780 24" fill="none" stroke="#38ae7c" strokeWidth="7" strokeLinecap="round" />
                  <path d="M170 258 C138 206,149 172,126 126" fill="none" stroke="#cbd5d2" strokeWidth="4" />
                  <path d="M315 214 C312 178,340 148,368 112" fill="none" stroke="#cbd5d2" strokeWidth="4" />
                  <path d="M458 154 C472 122,492 92,505 56" fill="none" stroke="#cbd5d2" strokeWidth="4" />
                  <g fill="#fff" stroke="#9aa9a5" strokeWidth="1.5">
                    <circle cx="170" cy="258" r="7" />
                    <circle cx="315" cy="214" r="7" />
                    <circle cx="458" cy="154" r="7" />
                    <circle cx="572" cy="122" r="7" />
                  </g>
                  <g fill="#27364d" fontSize="12" fontWeight="700">
                    <text x="152" y="285">Depok</text>
                    <text x="303" y="241">Cikampek</text>
                    <text x="443" y="180">Purwakarta</text>
                    <text x="550" y="148">Bandung</text>
                  </g>
                  <g fill="#7f8e89" fontSize="9">
                    <text x="98" y="168">Bekasi</text>
                    <text x="332" y="104">Karawang</text>
                    <text x="476" y="48">Sumedang</text>
                  </g>
                  <circle cx="458" cy="154" r="15" fill="#ef4a43" fillOpacity=".12" />
                  <circle cx="458" cy="154" r="5" fill="#ef4a43" stroke="#fff" strokeWidth="3" />
                </svg>

                <div className="absolute left-4 top-4 rounded-lg border border-white/80 bg-white/95 px-3 py-2 shadow-sm">
                  <p className="text-[9px] font-bold uppercase tracking-wider text-[#9aa3af]">Rute aktif</p>
                  <p className="mt-1 text-xs font-bold">{activeRoute.name}</p>
                </div>

                <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-lg border border-white/80 bg-white/95 px-3 py-2 shadow-sm">
                  {[["#38ae7c", "Mulus"], ["#f4b83f", "Sedang"], ["#ef4a43", "Kasar"]].map(([color, label]) => (
                    <div key={label} className="flex items-center gap-1.5 text-[9px] font-semibold text-[#697487]">
                      <i className="h-2 w-2 rounded-full" style={{ background: color }} /> {label}
                    </div>
                  ))}
                </div>

                <div className="absolute bottom-4 right-4 flex flex-col overflow-hidden rounded-lg border border-[#e2e7ea] bg-white shadow-sm">
                  <button className="grid h-8 w-8 place-items-center border-b border-[#edf0f3] text-sm font-bold">+</button>
                  <button className="grid h-8 w-8 place-items-center text-sm font-bold">−</button>
                </div>
              </div>
            </article>

            <div className="grid gap-4">
              <article className="rounded-xl border border-[#e8ecf1] bg-white p-5">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <h2 className="text-sm font-bold">Profil Rute</h2>
                    <p className="mt-0.5 text-[10px] text-[#9aa3af]">{activeRoute.code}</p>
                  </div>
                  <button className="flex h-8 items-center rounded-lg border border-[#e7ebef] px-2 text-[10px] font-bold text-[#697487]">
                    Detail <ChevronDown size={12} className="ml-1" />
                  </button>
                </div>
                <div className="grid grid-cols-3 divide-x divide-[#edf0f3]">
                  <div>
                    <p className="text-[9px] text-[#9aa3af]">Jarak</p>
                    <p className="mt-1 text-sm font-bold">{activeRoute.distance}</p>
                  </div>
                  <div className="pl-4">
                    <p className="text-[9px] text-[#9aa3af]">Grms</p>
                    <p className="mt-1 text-sm font-bold">{activeRoute.grms}</p>
                  </div>
                  <div className="pl-4">
                    <p className="text-[9px] text-[#9aa3af]">Segmen</p>
                    <p className="mt-1 text-sm font-bold">{activeRoute.segments}</p>
                  </div>
                </div>
                <div className="mt-5">
                  <div className="mb-2 flex justify-between text-[10px]">
                    <span className="font-semibold text-[#697487]">Distribusi keparahan</span>
                    <span className="font-bold">{activeRoute.severity}</span>
                  </div>
                  <div className="flex h-2 overflow-hidden rounded-full bg-[#edf0f3]">
                    <div className="w-[22%] bg-[#38ae7c]" />
                    <div className="w-[31%] bg-[#f4b83f]" />
                    <div className="w-[47%] bg-[#ef4a43]" />
                  </div>
                </div>
              </article>

              <article className="rounded-xl border border-[#e8ecf1] bg-white p-5">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-sm font-bold">Kejadian Guncangan</h2>
                  <span className="text-[10px] font-semibold text-[#ef4a43]">Data contoh</span>
                </div>
                <div className="flex h-[112px] items-end gap-2">
                  {[35, 48, 43, 61, 52, 76, 58, 68, 83, 62, 71, 91].map((height, index) => (
                    <div key={index} className="flex flex-1 items-end">
                      <div
                        className={`w-full rounded-t-sm ${index === 11 ? "bg-[#ef4a43]" : "bg-[#dfe4e8]"}`}
                        style={{ height: `${height}%` }}
                      />
                    </div>
                  ))}
                </div>
                <div className="mt-2 flex justify-between text-[8px] font-semibold text-[#a2aab5]">
                  <span>Des 19</span><span>Des 24</span><span>Hari ini</span>
                </div>
              </article>
            </div>
          </section>

          <section className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1.55fr)_minmax(310px,.7fr)]">
            <article className="overflow-hidden rounded-xl border border-[#e8ecf1] bg-white">
              <div className="flex h-[58px] items-center border-b border-[#edf0f3] px-5">
                <div>
                  <h2 className="text-sm font-bold">Rekomendasi Kemasan</h2>
                  <p className="mt-0.5 text-[10px] text-[#9aa3af]">Rute: {activeRoute.name}</p>
                </div>
                <button className="ml-auto flex h-8 items-center rounded-lg border border-[#e7ebef] px-3 text-[10px] font-bold text-[#697487]">
                  Lihat semua
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[620px] text-left">
                  <thead>
                    <tr className="h-10 text-[9px] uppercase tracking-wider text-[#a1a9b5]">
                      <th className="pl-5 font-bold">SKU</th>
                      <th className="font-bold">Kerapuhan</th>
                      <th className="font-bold">Kelas karton</th>
                      <th className="font-bold">Tumpuk</th>
                      <th className="font-bold">Status</th>
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    {packageRows.map((row) => (
                      <tr key={row.sku} className="h-[58px] border-t border-[#f0f2f4] text-[11px]">
                        <td className="pl-5 font-bold">{row.sku}</td>
                        <td><span className="text-[#697487]">{row.className}</span></td>
                        <td><span className="rounded-md bg-[#f1f4f6] px-2 py-1 font-bold text-[#596579]">{row.load}</span></td>
                        <td className="font-bold">{row.stack} lapis</td>
                        <td>
                          <span className={`rounded-full px-2 py-1 text-[9px] font-bold ${row.status === "Optimal" ? "bg-[#eaf7f1] text-[#278f69]" : "bg-[#fff5df] text-[#ad7a1b]"}`}>
                            {row.status}
                          </span>
                        </td>
                        <td className="pr-4 text-right text-[#a1a9b5]">•••</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>

            <article className="rounded-xl border border-[#e8ecf1] bg-white p-5">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-sm font-bold">Jalur Prioritas</h2>
                <button className="text-[10px] font-bold text-[#ef4a43]">Lihat semua</button>
              </div>
              <div className="space-y-1">
                {routes.map((route) => (
                  <button
                    key={route.code}
                    onClick={() => setActiveRoute(route)}
                    className={`flex w-full items-center rounded-lg px-2 py-2.5 text-left transition ${
                      activeRoute.code === route.code ? "bg-[#fff5f4]" : "hover:bg-[#f7f8fa]"
                    }`}
                  >
                    <span className={`mr-3 h-2.5 w-2.5 rounded-full ${
                      route.severity === "Kasar" ? "bg-[#ef4a43]" : route.severity === "Sedang" ? "bg-[#f4b83f]" : "bg-[#38ae7c]"
                    }`} />
                    <div className="min-w-0">
                      <p className="truncate text-[11px] font-bold">{route.name}</p>
                      <p className="mt-0.5 text-[9px] text-[#9aa3af]">{route.distance} · Grms {route.grms}</p>
                    </div>
                    <span className={`ml-auto text-[9px] font-bold ${
                      route.severity === "Kasar" ? "text-[#ef4a43]" : route.severity === "Sedang" ? "text-[#b88927]" : "text-[#278f69]"
                    }`}>{route.severity}</span>
                  </button>
                ))}
              </div>
            </article>
          </section>
    </Shell>
  );
}
