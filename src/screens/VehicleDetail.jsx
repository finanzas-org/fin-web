// Vehicle detail page

import { Button, Badge, Kpi } from '../components/Primitives';
import { IconDownload, IconPlus, IconInfo, IconCredits, IconChevron } from '../components/Icons';
import { vehicleSummary } from '../data/vehicles';
import { fmtMoney } from '../data/amortize';
import { VehicleStatusBadge } from './VehiclesList';

export const VehicleDetail = ({ vehicle, credits, onOpenCredit, onNewCreditForVehicle, onBack }) => {
  const summary = vehicleSummary(vehicle, credits);

  const maxFinAmount = vehicle.priceList * (vehicle.maxFinPct / 100);
  const minDownPay   = vehicle.priceList - maxFinAmount;
  const refTea       = 14.50;
  const refTerm      = Math.min(60, vehicle.maxTermMonths);
  // Quick installment estimation (French method, monthly)
  const monthlyRate  = Math.pow(1 + refTea / 100, 1 / 12) - 1;
  const refInstall   = monthlyRate > 0
    ? (maxFinAmount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -refTerm))
    : maxFinAmount / refTerm;

  return (
    <>
      <div className="page-header">
        <div>
          <h1>{vehicle.brand} {vehicle.model}</h1>
          <div className="sub">
            <span className="mono">{vehicle.sku}</span> · Año {vehicle.year} · {vehicle.category} · {vehicle.dealer}
            <span className="status-inline"><VehicleStatusBadge status={vehicle.status} /></span>
          </div>
        </div>
        <div className="page-actions">
          <Button variant="secondary" icon={<IconDownload size={16} />}>Exportar ficha</Button>
          <Button onClick={() => onNewCreditForVehicle(vehicle)} icon={<IconPlus size={16} />}>Generar crédito</Button>
        </div>
      </div>

      <div className="kpi-grid">
        <Kpi label="Precio lista"        value={`S/ ${fmtMoney(vehicle.priceList)}`}    delta={`Mín. negociable S/ ${fmtMoney(vehicle.priceMin)}`} />
        <Kpi label="Máximo financiable"  value={`S/ ${fmtMoney(maxFinAmount)}`}          delta={`${vehicle.maxFinPct}% del precio lista`} />
        <Kpi label="Cuota inicial mín."  value={`S/ ${fmtMoney(minDownPay)}`}            delta={`${100 - vehicle.maxFinPct}% del precio lista`} />
        <Kpi label="Stock disponible"    value={vehicle.stock > 0 ? String(vehicle.stock) : '—'} unit={vehicle.stock > 0 ? 'unid.' : undefined} delta={vehicle.stock === 0 ? 'Reposición en 4 semanas' : vehicle.stock < 3 ? 'Stock bajo' : 'Disponibilidad inmediata'} deltaSign={vehicle.stock < 3 ? 'neg' : undefined} />
      </div>

      <div className="detail-grid">
        <div className="card detail-card">
          <div className="card-head card-head-tight">
            <h2>Ficha técnica</h2>
          </div>
          <dl className="kv">
            <div><dt>SKU</dt><dd className="mono">{vehicle.sku}</dd></div>
            <div><dt>Marca</dt><dd>{vehicle.brand}</dd></div>
            <div><dt>Modelo</dt><dd>{vehicle.model}</dd></div>
            <div><dt>Año modelo</dt><dd>{vehicle.year}</dd></div>
            <div><dt>Categoría</dt><dd>{vehicle.category}</dd></div>
            <div><dt>Carrocería</dt><dd>{vehicle.bodyType}</dd></div>
            <div><dt>Transmisión</dt><dd>{vehicle.transmission}</dd></div>
            <div><dt>Combustible</dt><dd>{vehicle.fuel}</dd></div>
            <div><dt>Motor</dt><dd>{vehicle.engine}</dd></div>
            <div><dt>Concesionario</dt><dd>{vehicle.dealer}</dd></div>
          </dl>
        </div>

        <div className="card detail-card">
          <div className="card-head card-head-tight">
            <h2>Condiciones de financiamiento</h2>
          </div>
          <dl className="kv">
            <div><dt>Precio lista</dt><dd className="mono-amt">S/ {fmtMoney(vehicle.priceList)}</dd></div>
            <div><dt>Precio mínimo negociable</dt><dd className="mono-amt">S/ {fmtMoney(vehicle.priceMin)}</dd></div>
            <div><dt>Financiamiento máximo</dt><dd className="mono-amt">{vehicle.maxFinPct}%</dd></div>
            <div><dt>Plazo máximo</dt><dd className="mono-amt">{vehicle.maxTermMonths} meses</dd></div>
            <div><dt>Cuota inicial mínima</dt><dd className="mono-amt">{100 - vehicle.maxFinPct}%</dd></div>
            <div><dt>Estado en catálogo</dt><dd><VehicleStatusBadge status={vehicle.status} /></dd></div>
          </dl>

          <div className="sim-block">
            <div className="sim-head">
              <span className="lbl">Simulación referencial</span>
              <span className="text-muted">Capital máx. · TEA {refTea.toFixed(2)}% · {refTerm} meses</span>
            </div>
            <div className="sim-row">
              <span className="lbl">Capital financiado</span>
              <span className="val mono-amt">S/ {fmtMoney(maxFinAmount)}</span>
            </div>
            <div className="sim-row">
              <span className="lbl">Cuota mensual estimada</span>
              <span className="val mono-amt highlight">S/ {fmtMoney(refInstall)}</span>
            </div>
            <div className="capacity-note">
              <IconInfo size={14} />
              <span>
                Cifras referenciales calculadas con el método francés. La tasa final depende del perfil crediticio del cliente.
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="card" style={{ padding: 0 }}>
        <div className="card-head">
          <h2>Créditos asociados a este modelo</h2>
          <span className="text-secondary">{summary.count} {summary.count === 1 ? 'crédito' : 'créditos'}</span>
        </div>
        {summary.credits.length > 0 ? (
          <table className="tbl">
            <thead>
              <tr>
                <th>Código</th>
                <th>Cliente</th>
                <th className="num">Monto (S/)</th>
                <th className="num">Plazo</th>
                <th className="num">TEA</th>
                <th className="num">Cuota (S/)</th>
                <th>Estado</th>
                <th>Fecha</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {summary.credits.map((c) => (
                <tr key={c.id} className="clickable" onClick={() => onOpenCredit(c)}>
                  <td className="mono">{c.id}</td>
                  <td>{c.client}</td>
                  <td className="num">{c.amount}</td>
                  <td className="num">{c.term} m</td>
                  <td className="num">{c.tea}%</td>
                  <td className="num">{c.installment}</td>
                  <td><Badge status={c.status} /></td>
                  <td className="text-secondary">{c.date}</td>
                  <td><IconChevron size={14} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty">
            <div className="illus"><IconCredits size={56} /></div>
            <h3>Sin créditos generados</h3>
            <p>Este modelo aún no ha sido financiado bajo Compra Inteligente.</p>
            <Button onClick={() => onNewCreditForVehicle(vehicle)} icon={<IconPlus size={16} />}>Generar primer crédito</Button>
          </div>
        )}
      </div>
    </>
  );
};
