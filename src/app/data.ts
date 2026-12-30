// All values are illustrative placeholders, not Garudafood or operational data.
export type LogisticsCost = {
  transport: number;
  transfer: number;
  storage: number;
  timeValue: number;
  risk: number;
};

export type ShipmentLane = {
  code: string;
  origin: string;
  destination: string;
  island: "Jawa" | "Sumatra";
  distanceKm: number;
  leadTimeHours: number;
  demandPallets: number;
  mode: string;
  hub: string;
  fleet: string;
  trips: number;
  capacityUtilization: number;
  onTimeDelivery: number;
  emptyRunning: number;
  costs: LogisticsCost;
};

export const lanes: ShipmentLane[] = [
  {
    code: "OD-01",
    origin: "Cibitung",
    destination: "Bandung",
    island: "Jawa",
    distanceKm: 154,
    leadTimeHours: 6,
    demandPallets: 48,
    mode: "Truk langsung",
    hub: "Tidak ada",
    fleet: "Truk 10 ton",
    trips: 3,
    capacityUtilization: 80,
    onTimeDelivery: 94,
    emptyRunning: 18,
    costs: { transport: 12.6, transfer: 0, storage: 0, timeValue: 1.2, risk: 0.4 },
  },
  {
    code: "OD-02",
    origin: "Cibitung",
    destination: "Semarang",
    island: "Jawa",
    distanceKm: 438,
    leadTimeHours: 14,
    demandPallets: 72,
    mode: "Truk via konsolidasi",
    hub: "Cirebon",
    fleet: "Truk 20 ton",
    trips: 2,
    capacityUtilization: 90,
    onTimeDelivery: 91,
    emptyRunning: 12,
    costs: { transport: 22.4, transfer: 2.1, storage: 0.8, timeValue: 2.8, risk: 0.7 },
  },
  {
    code: "OD-03",
    origin: "Cibitung",
    destination: "Palembang",
    island: "Sumatra",
    distanceKm: 620,
    leadTimeHours: 23,
    demandPallets: 60,
    mode: "Truk + penyeberangan",
    hub: "Tidak ada",
    fleet: "Truk 20 ton",
    trips: 2,
    capacityUtilization: 75,
    onTimeDelivery: 86,
    emptyRunning: 24,
    costs: { transport: 28.5, transfer: 4.2, storage: 0, timeValue: 4.6, risk: 1.4 },
  },
];

export const costLabels: { key: keyof LogisticsCost; label: string }[] = [
  { key: "transport", label: "Angkut" },
  { key: "transfer", label: "Transfer / penyeberangan" },
  { key: "storage", label: "Penyimpanan" },
  { key: "timeValue", label: "Nilai waktu barang" },
  { key: "risk", label: "Ekspektasi risiko" },
];

export const alternatives = [
  {
    lane: "Cibitung - Bandung",
    option: "Truk langsung",
    status: "Layak untuk simulasi",
    reason: "Baseline; kapasitas dan tarif masih perlu diganti data resmi.",
    totalCost: 14.2,
  },
  {
    lane: "Cibitung - Semarang",
    option: "Truk via hub Cirebon",
    status: "Layak bersyarat",
    reason: "Perlu verifikasi ketersediaan hub, kapasitas transfer, dan tarif.",
    totalCost: 28.8,
  },
  {
    lane: "Cibitung - Palembang",
    option: "Truk + penyeberangan",
    status: "Perlu validasi",
    reason: "Penyeberangan Jawa-Sumatra dimodelkan sebagai segmen tersendiri.",
    totalCost: 38.7,
  },
  {
    lane: "Cibitung - Medan",
    option: "Kereta / laut / multimoda",
    status: "Belum layak direkomendasikan",
    reason: "Layanan, kapasitas, jadwal, dan tarif belum dibuktikan.",
    totalCost: null,
  },
];

export const scenarios = [
  { name: "Baseline demo", cost: 81.7, fulfillment: 100, onTime: 90, leadTime: 15, utilization: 82, trips: 7, emptyRunning: 18 },
  { name: "Konsolidasi terverifikasi", cost: 76.4, fulfillment: 100, onTime: 92, leadTime: 16, utilization: 88, trips: 6, emptyRunning: 12 },
  { name: "Sensitivitas biaya waktu", cost: 79.1, fulfillment: 100, onTime: 91, leadTime: 13, utilization: 85, trips: 7, emptyRunning: 15 },
];

export const fleet = [
  { type: "Truk 10 ton", capacity: 24, assigned: 3, utilization: 80, frequency: "3 rit / periode demo" },
  { type: "Truk 20 ton", capacity: 40, assigned: 4, utilization: 83, frequency: "4 rit / periode demo" },
];

export const totalGeneralizedCost = (costs: LogisticsCost) =>
  Object.values(costs).reduce((sum, value) => sum + value, 0);
