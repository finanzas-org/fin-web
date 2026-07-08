// Amortization — French method, ordinary due, 30-day months
//
// NOTE: this is a frontend mock for the prototype UI. It is NOT the source of
// truth for financial calculations. The real amortization engine lives in the
// Django backend; this stays here temporarily so screens render realistic
// numbers before the API is wired up. Replace calls to buildSchedule() with
// the backend endpoint once available.

export function buildSchedule({ principal, teaPct, termMonths, startDate }) {
  // Convert TEA → TEM
  const tea = teaPct / 100;
  const tem = Math.pow(1 + tea, 30 / 360) - 1; // 30/360 convention
  const i = tem;
  const n = termMonths;
  // French method: equal installment
  const cuota = principal * (i * Math.pow(1 + i, n)) / (Math.pow(1 + i, n) - 1);

  const rows = [];
  let saldo = principal;
  const start = startDate ? new Date(startDate) : new Date();
  for (let k = 1; k <= n; k++) {
    const interes = saldo * i;
    const amort = cuota - interes;
    const saldoFinal = Math.max(0, saldo - amort);
    const d = new Date(start);
    d.setMonth(d.getMonth() + k);
    rows.push({
      n: k,
      date: d,
      saldoIni: saldo,
      cuota,
      interes,
      amort,
      saldoFin: saldoFinal,
    });
    saldo = saldoFinal;
  }
  return { rows, cuota, tem };
}

export function fmtMoney(v) {
  return v.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function fmtDate(d) {
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yy = d.getFullYear();
  return `${dd}/${mm}/${yy}`;
}
