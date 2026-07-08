// Schedule — generated amortization table

import React from 'react';
import { Button, Badge, Kpi } from '../components/Primitives';
import { IconPrint, IconDownload, IconFilter } from '../components/Icons';
import { buildSchedule, fmtMoney, fmtDate } from '../data/amortize';

export const Schedule = ({ credit, onAnular, onBack }) => {
  const principal = Number(String(credit.amountRaw ?? credit.amount).replace(/[^\d.]/g, '')) || 44800;
  const tea = Number(credit.tea) || 14.5;
  const term = Number(credit.term) || 60;
  const start = credit.startDate || '2026-04-15';

  const { rows, cuota, tem } = React.useMemo(
    () => buildSchedule({ principal, teaPct: tea, termMonths: term, startDate: start }),
    [principal, tea, term, start]
  );

  const totalInteres = rows.reduce((s, r) => s + r.interes, 0);
  const totalPago = rows.reduce((s, r) => s + r.cuota, 0);

  return (
    <>
      <div className="page-header">
        <div>
          <h1 style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span>{credit.id}</span>
            <Badge status={credit.status || 'BORRADOR'} />
          </h1>
          <div className="sub">
            {credit.client} · {credit.vehicle} · cronograma con método francés (vencimiento ordinario, mes de 30 días).
          </div>
        </div>
        <div className="page-actions">
          <Button variant="ghost" onClick={onBack}>Volver</Button>
          <Button variant="secondary" icon={<IconPrint size={16} />}>Imprimir</Button>
          <Button variant="secondary" icon={<IconDownload size={16} />}>Exportar PDF</Button>
          {credit.status !== 'ANULADO' && (
            <Button variant="destructive" onClick={onAnular}>Anular crédito</Button>
          )}
        </div>
      </div>

      <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}>
        <Kpi label="Capital"          value={`S/ ${fmtMoney(principal)}`} />
        <Kpi label="Plazo"             value={term} unit="meses" />
        <Kpi label="TEA"               value={tea.toFixed(2)} unit="%" />
        <Kpi label="Cuota mensual"     value={`S/ ${fmtMoney(cuota)}`} />
        <Kpi label="Interés total"     value={`S/ ${fmtMoney(totalInteres)}`} />
      </div>

      <div className="table-wrap">
        <div className="table-toolbar">
          <div style={{ fontSize: 13, color: 'var(--fg-strong)' }}>
            Tabla de amortización · {term} cuotas
          </div>
          <span className="text-xs text-secondary" style={{ marginLeft: 8 }}>
            TEM equivalente: <span className="font-mono">{(tem * 100).toFixed(6)}%</span>
          </span>
          <div className="spacer" />
          <Button variant="ghost" size="sm" icon={<IconFilter size={14} />}>Columnas</Button>
        </div>
        <div className="table-scroll">
          <table className="tbl">
            <thead>
              <tr>
                <th style={{ width: 56 }}>N°</th>
                <th style={{ width: 110 }}>Fecha</th>
                <th className="num">Saldo inicial</th>
                <th className="num">Cuota</th>
                <th className="num">Interés</th>
                <th className="num">Amortización</th>
                <th className="num">Saldo final</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.n}>
                  <td className="mono">{String(r.n).padStart(2, '0')}</td>
                  <td className="text-secondary">{fmtDate(r.date)}</td>
                  <td className="num">{fmtMoney(r.saldoIni)}</td>
                  <td className="num" style={{ fontWeight: 500, color: 'var(--ci-navy-800)' }}>{fmtMoney(r.cuota)}</td>
                  <td className="num">{fmtMoney(r.interes)}</td>
                  <td className="num">{fmtMoney(r.amort)}</td>
                  <td className="num">{fmtMoney(r.saldoFin)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={3}>Totales</td>
                <td className="num">{fmtMoney(totalPago)}</td>
                <td className="num">{fmtMoney(totalInteres)}</td>
                <td className="num">{fmtMoney(principal)}</td>
                <td className="num">—</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </>
  );
};
