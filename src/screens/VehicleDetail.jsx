// Vehicle detail page

import { Button, Badge, Kpi } from '../components/Primitives';
import { IconDownload, IconPlus, IconCredits, IconChevron } from '../components/Icons';
import { vehicleCode, formatPrecio } from './VehiclesList';
import { vehicleSummary } from '../data/vehicles';

export const VehicleDetail = ({ vehicle, credits = [], onOpenCredit, onNewCreditForVehicle, onEdit }) => {
  // NOTE: cross-references vehicle vs. the still-mocked credits array by
  // brand/model substring (data/vehicles.js#vehicleSummary), same as before
  // this module was connected. There's no ?vehiculo= filter on the backend
  // yet and the credits module isn't connected either, so this table stays
  // a placeholder until that's wired up (mirrors the credit-row dead-end
  // already present in ClientDetail).
  const summary = vehicleSummary({ brand: vehicle.marca, model: vehicle.modelo }, credits);

  return (
    <>
      <div className="page-header">
        <div>
          <h1>{vehicle.marca} {vehicle.modelo}</h1>
          <div className="sub">
            <span className="mono">{vehicleCode(vehicle)}</span> · Año {vehicle.anio}
            {vehicle.cliente && <> · {vehicle.cliente.nombres} {vehicle.cliente.apellidos}</>}
          </div>
        </div>
        <div className="page-actions">
          <Button variant="secondary" icon={<IconDownload size={16} />}>Exportar ficha</Button>
          <Button variant="secondary" onClick={onEdit}>Editar vehículo</Button>
          <Button onClick={() => onNewCreditForVehicle(vehicle)} icon={<IconPlus size={16} />}>Generar crédito</Button>
        </div>
      </div>

      <div className="kpi-grid">
        <Kpi label="Precio de venta" value={formatPrecio(vehicle.precio_venta, vehicle.moneda)} />
      </div>

      <div className="card detail-card">
        <div className="card-head card-head-tight">
          <h2>Ficha técnica</h2>
        </div>
        <dl className="kv">
          <div><dt>Marca</dt><dd>{vehicle.marca}</dd></div>
          <div><dt>Modelo</dt><dd>{vehicle.modelo}</dd></div>
          <div><dt>Año</dt><dd>{vehicle.anio}</dd></div>
          <div><dt>Precio de venta</dt><dd className="mono-amt">{formatPrecio(vehicle.precio_venta, vehicle.moneda)}</dd></div>
          <div><dt>Moneda</dt><dd>{vehicle.moneda}</dd></div>
          {vehicle.cliente && (
            <div>
              <dt>Cliente</dt>
              <dd>{vehicle.cliente.nombres} {vehicle.cliente.apellidos} <span className="text-muted mono">({vehicle.cliente.dni})</span></dd>
            </div>
          )}
        </dl>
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
