// Schedule — real amortization schedule from the backend
// (ConfiguracionCreditoDetailSerializer + CronogramaPagosSerializer)

import { Button, Badge, Kpi } from '../components/Primitives';
import { IconPrint, IconDownload } from '../components/Icons';
import { useCalculateCredit } from '../hooks/useCredits';

function fmtMoney(v) {
  return Number(v).toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// valor_tasa is stored already as a percentage (e.g. "14.5000" = 14.50%).
function fmtTasaPct(v) {
  return Number(v).toFixed(2);
}

// tem/tcea/tir_mensual are stored as fractions (e.g. 0.0119 = 1.19%).
function fmtFractionPct(v) {
  return (Number(v) * 100).toFixed(2);
}

export const Schedule = ({ credito, cronograma = [], onBack, onEdit }) => {
  const cliente = credito.vehiculo?.cliente;
  const vehiculo = credito.vehiculo;
  const calculateMutation = useCalculateCredit();

  const totalInteres = cronograma.reduce((s, r) => s + Number(r.interes), 0);
  const totalCuotas = cronograma.reduce((s, r) => s + Number(r.cuota_total), 0);
  const totalAmort = cronograma.reduce((s, r) => s + Number(r.amortizacion), 0);

  const calcErrorMessage = calculateMutation.error
    ? calculateMutation.error.response?.status >= 500
      ? 'No se pudo calcular el cronograma. Verifica los parámetros del crédito e inténtalo nuevamente.'
      : (calculateMutation.error.response?.data?.detail || 'No se pudo calcular el cronograma.')
    : null;

  return (
    <>
      <div className="page-header">
        <div>
          <h1 style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span>#{credito.id}</span>
            <Badge status={credito.estado} />
          </h1>
          <div className="sub">
            {cliente && <>{cliente.nombres} {cliente.apellidos} · </>}
            {vehiculo && <>{vehiculo.marca} {vehiculo.modelo} · </>}
            cronograma con método francés (vencimiento ordinario).
          </div>
        </div>
        <div className="page-actions">
          <Button variant="ghost" onClick={onBack}>Volver</Button>
          {credito.estado === 'BORRADOR' && (
            <Button variant="secondary" onClick={onEdit}>Editar</Button>
          )}
          <Button variant="secondary" icon={<IconPrint size={16} />}>Imprimir</Button>
          <Button variant="secondary" icon={<IconDownload size={16} />}>Exportar PDF</Button>
        </div>
      </div>

      <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}>
        <Kpi label="Plazo" value={credito.plazo_meses} unit="meses" />
        <Kpi label="Tasa pactada" value={fmtTasaPct(credito.valor_tasa)} unit="%" />
        <Kpi label="TCEA" value={credito.tcea != null ? fmtFractionPct(credito.tcea) : '—'} unit={credito.tcea != null ? '%' : undefined} />
        <Kpi label="Cuota ordinaria" value={credito.cuota_ordinaria != null ? `S/ ${fmtMoney(credito.cuota_ordinaria)}` : '—'} />
        <Kpi label="Interés total" value={credito.total_intereses != null ? `S/ ${fmtMoney(credito.total_intereses)}` : '—'} />
      </div>

      {credito.estado === 'BORRADOR' ? (
        <div className="card">
          <div className="empty">
            <h3>Este crédito aún no ha sido calculado</h3>
            <p>El cronograma de pagos se genera cuando el crédito pasa de BORRADOR a VIGENTE.</p>
            {calcErrorMessage && <p style={{ color: '#DC2626' }}>{calcErrorMessage}</p>}
            <Button onClick={() => calculateMutation.mutate(credito.id)} disabled={calculateMutation.isPending}>
              {calculateMutation.isPending ? 'Calculando…' : 'Generar cronograma'}
            </Button>
          </div>
        </div>
      ) : (
        <div className="table-wrap">
          <div className="table-toolbar">
            <div style={{ fontSize: 13, color: 'var(--fg-strong)' }}>
              Tabla de amortización · {credito.plazo_meses} cuotas
            </div>
            <span className="text-xs text-secondary" style={{ marginLeft: 8 }}>
              TEM: <span className="font-mono">{credito.tem != null ? fmtFractionPct(credito.tem) : '—'}%</span>
            </span>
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
                {cronograma.map((r) => (
                  <tr key={r.id}>
                    <td className="mono">{String(r.nro_cuota).padStart(2, '0')}</td>
                    <td className="text-secondary">{r.fecha_vencimiento}</td>
                    <td className="num">{fmtMoney(r.saldo_inicial)}</td>
                    <td className="num" style={{ fontWeight: 500, color: 'var(--ci-navy-800)' }}>{fmtMoney(r.cuota_total)}</td>
                    <td className="num">{fmtMoney(r.interes)}</td>
                    <td className="num">{fmtMoney(r.amortizacion)}</td>
                    <td className="num">{fmtMoney(r.saldo_final)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan={3}>Totales</td>
                  <td className="num">{fmtMoney(totalCuotas)}</td>
                  <td className="num">{fmtMoney(totalInteres)}</td>
                  <td className="num">{fmtMoney(totalAmort)}</td>
                  <td className="num">—</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      )}
    </>
  );
};
