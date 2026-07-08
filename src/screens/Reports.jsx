// Reports — analytics dashboard for the advisor's portfolio.
// Charts are hand-drawn with CSS / inline SVG. No charting library, by design.
//
// NOTE: migrated but intentionally NOT wired into any route or nav link yet.
// Not part of the agreed 9-screen scope — kept here as code-in-waiting until
// scope is confirmed.

import React from 'react';
import { Button, Badge, Kpi } from '../components/Primitives';
import { IconDownload, IconPrint } from '../components/Icons';
import { fmtMoney } from '../data/amortize';

const PERIODS = [
  { id: '1M',  label: 'Mes actual'        },
  { id: '3M',  label: 'Últimos 3 meses'   },
  { id: '6M',  label: 'Últimos 6 meses'   },
  { id: 'YTD', label: 'Año actual'        },
  { id: '12M', label: 'Últimos 12 meses'  },
];

// Synthetic monthly origination volumes (last 12 months ending May/2026, in S/ thousands)
const MONTHLY_ORIGINATIONS = [
  { m: 'Jun 25', generated: 184, anulado: 8,  vigente: 176 },
  { m: 'Jul 25', generated: 212, anulado: 12, vigente: 200 },
  { m: 'Ago 25', generated: 198, anulado: 6,  vigente: 192 },
  { m: 'Sep 25', generated: 234, anulado: 14, vigente: 220 },
  { m: 'Oct 25', generated: 256, anulado: 9,  vigente: 247 },
  { m: 'Nov 25', generated: 289, anulado: 18, vigente: 271 },
  { m: 'Dic 25', generated: 312, anulado: 21, vigente: 291 },
  { m: 'Ene 26', generated: 268, anulado: 11, vigente: 257 },
  { m: 'Feb 26', generated: 294, anulado: 15, vigente: 279 },
  { m: 'Mar 26', generated: 326, anulado: 13, vigente: 313 },
  { m: 'Abr 26', generated: 308, anulado: 17, vigente: 291 },
  { m: 'May 26', generated: 342, anulado: 9,  vigente: 333 },
];

const TOP_BRANDS = [
  { brand: 'Toyota',    credits: 28, amount: 1820400, pct: 22.4 },
  { brand: 'Hyundai',   credits: 23, amount: 1574200, pct: 19.4 },
  { brand: 'Kia',       credits: 18, amount: 962800,  pct: 11.9 },
  { brand: 'Nissan',    credits: 16, amount: 1098600, pct: 13.5 },
  { brand: 'Chevrolet', credits: 14, amount: 821400,  pct: 10.1 },
  { brand: 'Mazda',     credits: 9,  amount: 798200,  pct:  9.8 },
  { brand: 'Otros',     credits: 11, amount: 1041300, pct: 12.9 },
];

const CATEGORY_MIX = [
  { cat: 'Sedán',     credits: 42, pct: 35.2, amount: 2814000 },
  { cat: 'SUV',       credits: 31, pct: 26.1, amount: 2941200 },
  { cat: 'Hatchback', cat_color: 'amber', credits: 27, pct: 22.7, amount: 1308500 },
  { cat: 'Pickup',    credits: 12, pct: 10.1, amount: 1428400 },
  { cat: 'Otros',     credits:  7, pct:  5.9, amount:  624800 },
];

// ============== Bar chart ==============

const OriginationsChart = ({ data }) => {
  const max = Math.max(...data.map((d) => d.generated));
  return (
    <div className="chart-bars">
      <div className="bars-area">
        {/* Y-axis ticks */}
        <div className="y-axis">
          {[1, 0.75, 0.5, 0.25, 0].map((p, i) => (
            <div key={i} className="y-tick">
              <span>S/ {Math.round((max * p))}k</span>
              <span className="grid-line" />
            </div>
          ))}
        </div>
        <div className="bars">
          {data.map((d, i) => {
            const vigH  = (d.vigente / max) * 100;
            const anH   = (d.anulado / max) * 100;
            return (
              <div className="bar-col" key={i}>
                <div className="bar-stack">
                  <div className="bar bar-anulado" style={{ height: `${anH}%` }} title={`Anulado: S/ ${d.anulado}k`} />
                  <div className="bar bar-vigente" style={{ height: `${vigH}%` }} title={`Vigente: S/ ${d.vigente}k`} />
                  <div className="bar-total">S/ {d.generated}k</div>
                </div>
                <div className="bar-label">{d.m}</div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="chart-legend">
        <span><span className="sw sw-vigente" /> Originaciones vigentes</span>
        <span><span className="sw sw-anulado" /> Anulaciones</span>
      </div>
    </div>
  );
};

// ============== Donut ==============

const StatusDonut = ({ vigentes, borradores, anulados }) => {
  const total = vigentes + borradores + anulados;
  const C = 2 * Math.PI * 58; // circumference for r=58
  const segs = [
    { label: 'Vigente',  value: vigentes,  cls: 'vigente'  },
    { label: 'Borrador', value: borradores, cls: 'borrador' },
    { label: 'Anulado',  value: anulados,  cls: 'anulado'  },
  ];
  let offset = 0;

  return (
    <div className="donut-wrap">
      <svg viewBox="0 0 140 140" className="donut">
        <circle cx="70" cy="70" r="58" className="donut-track" />
        {segs.map((s, i) => {
          const len = (s.value / Math.max(total, 1)) * C;
          const dasharray = `${len} ${C - len}`;
          const dashoffset = -offset;
          offset += len;
          return (
            <circle
              key={i}
              cx="70" cy="70" r="58"
              className={`donut-seg donut-${s.cls}`}
              strokeDasharray={dasharray}
              strokeDashoffset={dashoffset}
            />
          );
        })}
        <text x="70" y="65" textAnchor="middle" className="donut-num">{total}</text>
        <text x="70" y="84" textAnchor="middle" className="donut-lbl">CRÉDITOS</text>
      </svg>
      <ul className="donut-legend">
        {segs.map((s, i) => (
          <li key={i}>
            <span className={`sw sw-${s.cls}`} />
            <span className="lbl">{s.label}</span>
            <span className="val mono-amt">{s.value}</span>
            <span className="pct text-muted">{((s.value / Math.max(total, 1)) * 100).toFixed(1)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

// ============== Top brands list w/ horizontal bars ==============

const TopBrandsTable = ({ data }) => {
  const max = Math.max(...data.map((d) => d.pct));
  return (
    <div className="rank-list">
      {data.map((b, i) => (
        <div className="rank-row" key={i}>
          <div className="rank-rank">{i + 1}</div>
          <div className="rank-main">
            <div className="rank-head">
              <span className="rank-name">{b.brand}</span>
              <span className="rank-val mono-amt">S/ {fmtMoney(b.amount)}</span>
            </div>
            <div className="rank-bar">
              <div className="rank-fill" style={{ width: `${(b.pct / max) * 100}%` }} />
            </div>
            <div className="rank-foot">
              <span className="text-secondary">{b.credits} créditos</span>
              <span className="text-secondary mono">{b.pct.toFixed(1)}% del total</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

// ============== Category mix as horizontal stacked bar ==============

const CategoryStacked = ({ data }) => {
  return (
    <div className="stacked-block">
      <div className="stacked-bar">
        {data.map((d, i) => (
          <div
            key={i}
            className={`stacked-seg stacked-${i}`}
            style={{ width: `${d.pct}%` }}
            title={`${d.cat}: ${d.pct}%`}
          />
        ))}
      </div>
      <ul className="stacked-legend">
        {data.map((d, i) => (
          <li key={i}>
            <span className={`sw sw-stacked-${i}`} />
            <div className="info">
              <span className="lbl">{d.cat}</span>
              <span className="sub text-secondary">{d.credits} créditos · S/ {fmtMoney(d.amount)}</span>
            </div>
            <span className="val mono-amt">{d.pct.toFixed(1)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

// ============== Page ==============

export const Reports = ({ credits, clients, vehicles, onOpenCredit, pushToast }) => {
  const [period, setPeriod] = React.useState('3M');

  // Derived KPIs from seed data (mock)
  const totalCartera = credits.filter((c) => c.status !== 'ANULADO').reduce((s, c) => s + (c.amountRaw || 0), 0);
  const vigentes     = credits.filter((c) => c.status === 'VIGENTE').length;
  const borradores   = credits.filter((c) => c.status === 'BORRADOR').length;
  const anulados     = credits.filter((c) => c.status === 'ANULADO').length;
  const teaAvg       = credits.filter((c) => c.status === 'VIGENTE').reduce((s, c) => s + c.tea, 0) / Math.max(vigentes, 1);

  // Slice monthly chart by period
  const monthsByPeriod = { '1M': 1, '3M': 3, '6M': 6, 'YTD': 5, '12M': 12 };
  const chartData = MONTHLY_ORIGINATIONS.slice(-(monthsByPeriod[period] || 12));

  // Target vs actual
  const monthGenerated   = chartData[chartData.length - 1]?.generated || 0;
  const monthTarget      = 350;
  const targetProgress   = Math.min((monthGenerated / monthTarget) * 100, 100);

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Reportes</h1>
          <div className="sub">Indicadores comerciales de la cartera del asesor · cierre 23/05/2026</div>
        </div>
        <div className="page-actions">
          <div className="period-selector">
            {PERIODS.map((p) => (
              <button
                key={p.id}
                className={`period-btn${period === p.id ? ' active' : ''}`}
                onClick={() => setPeriod(p.id)}
              >
                {p.label}
              </button>
            ))}
          </div>
          <Button variant="secondary" icon={<IconDownload size={16} />} onClick={() => pushToast({ kind: 'success', title: 'Reporte exportado', desc: 'reportes_mayo_2026.xlsx · 1.2 MB' })}>
            Exportar
          </Button>
          <Button variant="secondary" icon={<IconPrint size={16} />} onClick={() => pushToast({ kind: 'info', title: 'Preparando impresión', desc: 'Vista de impresión generada.' })}>
            Imprimir
          </Button>
        </div>
      </div>

      <div className="kpi-grid">
        <Kpi label="Cartera total"          value={`S/ ${fmtMoney(totalCartera)}`}              delta="+12.4% vs. mes anterior" />
        <Kpi label="Créditos vigentes"      value={String(vigentes)}                            delta={`${borradores} en borrador`} />
        <Kpi label="Anulaciones del mes"    value={String(anulados)}                            delta="−2 vs. mes anterior" />
        <Kpi label="TEA promedio"           value={teaAvg.toFixed(2)} unit="%"                  delta="−0.18 pp vs. mes anterior" deltaSign="neg" />
      </div>

      {/* ===== Row 1: originations chart + status donut ===== */}
      <div className="reports-grid r-2-1">
        <div className="card">
          <div className="card-head card-head-tight">
            <h2>Volumen de originaciones</h2>
            <span className="text-secondary text-sm">Monto desembolsado por mes · S/ miles</span>
          </div>
          <OriginationsChart data={chartData} />
        </div>

        <div className="card">
          <div className="card-head card-head-tight">
            <h2>Mix por estado</h2>
            <span className="text-secondary text-sm">Cartera actual</span>
          </div>
          <StatusDonut vigentes={vigentes} borradores={borradores} anulados={anulados} />
        </div>
      </div>

      {/* ===== Row 2: target progress + ratios ===== */}
      <div className="reports-grid r-1-1">
        <div className="card">
          <div className="card-head card-head-tight">
            <h2>Meta comercial del mes</h2>
            <span className="text-secondary text-sm">Mayo 2026</span>
          </div>
          <div className="target-block">
            <div className="target-row">
              <div>
                <div className="target-current mono-amt">S/ {monthGenerated}k</div>
                <div className="text-secondary text-sm">Originaciones del mes</div>
              </div>
              <div className="target-target">
                <div className="lbl text-secondary text-sm">Meta</div>
                <div className="val mono-amt">S/ {monthTarget}k</div>
              </div>
            </div>
            <div className="capacity-bar target-bar">
              <div
                className={`capacity-fill ${targetProgress >= 100 ? 'ok' : targetProgress >= 80 ? 'warn' : 'risk'}`}
                style={{ width: `${targetProgress.toFixed(1)}%` }}
              />
            </div>
            <div className="capacity-foot">
              <span className="text-secondary">{targetProgress.toFixed(1)}% del objetivo · faltan S/ {Math.max(monthTarget - monthGenerated, 0)}k</span>
              <span className="val mono">8 días restantes</span>
            </div>

            <div className="target-mini-kpis">
              <div className="mini-kpi">
                <span className="lbl">Tasa de conversión</span>
                <span className="val mono-amt">68.4<span className="text-muted">%</span></span>
              </div>
              <div className="mini-kpi">
                <span className="lbl">Ticket promedio</span>
                <span className="val mono-amt">S/ {fmtMoney(54200)}</span>
              </div>
              <div className="mini-kpi">
                <span className="lbl">Plazo promedio</span>
                <span className="val mono-amt">52<span className="text-muted"> m</span></span>
              </div>
              <div className="mini-kpi">
                <span className="lbl">Tasa de anulación</span>
                <span className="val mono-amt warn">5.8<span className="text-muted">%</span></span>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-head card-head-tight">
            <h2>Distribución por categoría</h2>
            <span className="text-secondary text-sm">Participación en cartera</span>
          </div>
          <CategoryStacked data={CATEGORY_MIX} />
        </div>
      </div>

      {/* ===== Row 3: top brands + recent activity ===== */}
      <div className="reports-grid r-1-1">
        <div className="card">
          <div className="card-head card-head-tight">
            <h2>Marcas más financiadas</h2>
            <span className="text-secondary text-sm">Acumulado del periodo</span>
          </div>
          <TopBrandsTable data={TOP_BRANDS} />
        </div>

        <div className="card" style={{ padding: 0 }}>
          <div className="card-head">
            <h2>Actividad reciente</h2>
            <span className="text-secondary text-sm">Últimas {Math.min(credits.length, 6)} operaciones</span>
          </div>
          <table className="tbl">
            <thead>
              <tr>
                <th>Código</th>
                <th>Cliente</th>
                <th className="num">Monto (S/)</th>
                <th>Estado</th>
                <th>Fecha</th>
              </tr>
            </thead>
            <tbody>
              {credits.slice(0, 6).map((c) => (
                <tr key={c.id} className="clickable" onClick={() => onOpenCredit(c)}>
                  <td className="mono">{c.id}</td>
                  <td>{c.client}</td>
                  <td className="num">{c.amount}</td>
                  <td><Badge status={c.status} /></td>
                  <td className="text-secondary">{c.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};
