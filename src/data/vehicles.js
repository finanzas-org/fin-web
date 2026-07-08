// Seeded vehicles — catalogue of vehicles eligible for the Compra Inteligente credit line.
// The advisor consults this catalogue to validate prices, max financing, and category at credit origination.

export const SEED_VEHICLES = [
  { sku: 'TOY-YAR-26',  brand: 'Toyota',    model: 'Yaris XLI 1.3 MT',    year: 2026, category: 'Sedán',     bodyType: 'Sedán',   transmission: 'Manual',     fuel: 'Gasolina', engine: '1.3L',   priceList: 56900,  priceMin: 52000,  maxFinPct: 80, maxTermMonths: 60, status: 'DISPONIBLE',  stock: 8,  dealer: 'Toyota del Perú' },
  { sku: 'HYU-TUC-25',  brand: 'Hyundai',   model: 'Tucson GL',           year: 2025, category: 'SUV',       bodyType: 'SUV',     transmission: 'Automática', fuel: 'Gasolina', engine: '2.0L',   priceList: 98500,  priceMin: 92000,  maxFinPct: 80, maxTermMonths: 60, status: 'DISPONIBLE',  stock: 5,  dealer: 'Automotores Gildemeister' },
  { sku: 'KIA-PIC-26',  brand: 'Kia',       model: 'Picanto LX',          year: 2026, category: 'Hatchback', bodyType: 'Hatchback', transmission: 'Manual',   fuel: 'Gasolina', engine: '1.0L',   priceList: 42000,  priceMin: 39800,  maxFinPct: 85, maxTermMonths: 48, status: 'DISPONIBLE',  stock: 12, dealer: 'San Bartolomé Motors' },
  { sku: 'SUZ-SWI-25',  brand: 'Suzuki',    model: 'Swift',               year: 2025, category: 'Hatchback', bodyType: 'Hatchback', transmission: 'Manual',   fuel: 'Gasolina', engine: '1.2L',   priceList: 47800,  priceMin: 44500,  maxFinPct: 80, maxTermMonths: 60, status: 'DISPONIBLE',  stock: 6,  dealer: 'Derco Perú' },
  { sku: 'CHE-ONI-26',  brand: 'Chevrolet', model: 'Onix LT',             year: 2026, category: 'Sedán',     bodyType: 'Sedán',   transmission: 'Automática', fuel: 'Gasolina', engine: '1.0L Turbo', priceList: 61500, priceMin: 57000, maxFinPct: 80, maxTermMonths: 60, status: 'BAJO_STOCK', stock: 2,  dealer: 'Indumotora Perú' },
  { sku: 'NIS-VER-26',  brand: 'Nissan',    model: 'Versa Sense',         year: 2026, category: 'Sedán',     bodyType: 'Sedán',   transmission: 'Automática', fuel: 'Gasolina', engine: '1.6L',   priceList: 67400,  priceMin: 63200,  maxFinPct: 80, maxTermMonths: 60, status: 'DISPONIBLE',  stock: 7,  dealer: 'Maquinarias S.A.' },
  { sku: 'REN-KWI-26',  brand: 'Renault',   model: 'Kwid',                year: 2026, category: 'Hatchback', bodyType: 'Hatchback', transmission: 'Manual',   fuel: 'Gasolina', engine: '1.0L',   priceList: 36900,  priceMin: 34800,  maxFinPct: 85, maxTermMonths: 48, status: 'DISPONIBLE',  stock: 9,  dealer: 'Maquinarias S.A.' },
  { sku: 'MAZ-3SP-25',  brand: 'Mazda',     model: '3 Sport',             year: 2025, category: 'Hatchback', bodyType: 'Hatchback', transmission: 'Automática', fuel: 'Gasolina', engine: '2.0L Skyactiv', priceList: 109800, priceMin: 102500, maxFinPct: 75, maxTermMonths: 60, status: 'DISPONIBLE', stock: 3, dealer: 'Derco Perú' },
  { sku: 'TOY-RAV-26',  brand: 'Toyota',    model: 'RAV4 XLE Hybrid',     year: 2026, category: 'SUV',       bodyType: 'SUV',     transmission: 'Automática', fuel: 'Híbrido',  engine: '2.5L Hybrid', priceList: 152400, priceMin: 142000, maxFinPct: 75, maxTermMonths: 72, status: 'BAJO_STOCK', stock: 1, dealer: 'Toyota del Perú' },
  { sku: 'HYU-ACC-26',  brand: 'Hyundai',   model: 'Accent GLS',          year: 2026, category: 'Sedán',     bodyType: 'Sedán',   transmission: 'Automática', fuel: 'Gasolina', engine: '1.6L',   priceList: 64200,  priceMin: 60100,  maxFinPct: 80, maxTermMonths: 60, status: 'DISPONIBLE',  stock: 11, dealer: 'Automotores Gildemeister' },
  { sku: 'VW-TCR-25',   brand: 'Volkswagen',model: 'T-Cross Trendline',   year: 2025, category: 'SUV',       bodyType: 'SUV',     transmission: 'Automática', fuel: 'Gasolina', engine: '1.6L',   priceList: 89500,  priceMin: 83200,  maxFinPct: 80, maxTermMonths: 60, status: 'DISPONIBLE',  stock: 4,  dealer: 'Euromotors' },
  { sku: 'FRD-RAN-26',  brand: 'Ford',      model: 'Ranger XLT 4x4',      year: 2026, category: 'Pickup',    bodyType: 'Pickup',  transmission: 'Automática', fuel: 'Diésel',   engine: '2.0L Bi-Turbo', priceList: 178900, priceMin: 169000, maxFinPct: 70, maxTermMonths: 72, status: 'DISPONIBLE', stock: 2, dealer: 'Neo Motors' },
  { sku: 'TOY-COR-25',  brand: 'Toyota',    model: 'Corolla XEI',         year: 2025, category: 'Sedán',     bodyType: 'Sedán',   transmission: 'Automática', fuel: 'Gasolina', engine: '1.8L',   priceList: 82400,  priceMin: 77000,  maxFinPct: 80, maxTermMonths: 60, status: 'AGOTADO',     stock: 0,  dealer: 'Toyota del Perú' },
  { sku: 'KIA-SEL-26',  brand: 'Kia',       model: 'Seltos LX',           year: 2026, category: 'SUV',       bodyType: 'SUV',     transmission: 'Automática', fuel: 'Gasolina', engine: '1.6L',   priceList: 94800,  priceMin: 88500,  maxFinPct: 80, maxTermMonths: 60, status: 'DISPONIBLE',  stock: 6,  dealer: 'San Bartolomé Motors' },
  { sku: 'NIS-FRO-26',  brand: 'Nissan',    model: 'Frontier S 4x2',      year: 2026, category: 'Pickup',    bodyType: 'Pickup',  transmission: 'Manual',     fuel: 'Diésel',   engine: '2.3L Turbo', priceList: 142000, priceMin: 134000, maxFinPct: 75, maxTermMonths: 72, status: 'DISPONIBLE', stock: 3, dealer: 'Maquinarias S.A.' },
];

export function vehicleSummary(vehicle, credits) {
  // Match credits to this vehicle by brand + model substring
  const own = credits.filter(
    (c) => c.vehicleBrand === vehicle.brand && c.vehicleModel && vehicle.model.startsWith(c.vehicleModel.split(' ')[0])
  );
  const totalFinanciado = own.filter((c) => c.status !== 'ANULADO').reduce((s, c) => s + (c.amountRaw || 0), 0);
  const vigentes = own.filter((c) => c.status === 'VIGENTE').length;
  return {
    credits: own,
    count: own.length,
    vigentes,
    totalFinanciado,
    last: own[0],
  };
}
