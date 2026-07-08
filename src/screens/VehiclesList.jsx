// Vehicles list — catalogue of vehicles registered in the real backend

import React from 'react';
import { Button } from '../components/Primitives';
import { IconDownload, IconPlus, IconSearch, IconChevron, IconCar } from '../components/Icons';
import { useVehicles } from '../hooks/useVehicles';
import { fmtMoney } from '../data/amortize';

// Código decorativo, no es un identificador real — nunca se usa para
// rutear, buscar, ni como key de lista (esas cosas usan vehicle.id).
export function vehicleCode(vehicle) {
  const m = (vehicle.marca || '').slice(0, 3).toUpperCase();
  const mo = (vehicle.modelo || '').slice(0, 3).toUpperCase();
  const y = String(vehicle.anio || '').slice(-2);
  return `${m}-${mo}-${y}`;
}

export function formatPrecio(precioVenta, moneda) {
  const prefix = moneda === 'USD' ? '$' : 'S/';
  return `${prefix} ${fmtMoney(Number(precioVenta))}`;
}

export const VehiclesList = ({ onOpenVehicle, onNewVehicle }) => {
  const [query, setQuery] = React.useState('');
  const { data: vehicles = [], isLoading, isError } = useVehicles();

  const filtered = vehicles.filter((v) =>
    !query ||
    v.marca.toLowerCase().includes(query.toLowerCase()) ||
    v.modelo.toLowerCase().includes(query.toLowerCase()) ||
    `${v.cliente?.nombres} ${v.cliente?.apellidos}`.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Vehículos</h1>
          <div className="sub">
            {isLoading ? 'Cargando vehículos…' : `${filtered.length} de ${vehicles.length} mostrados`}
          </div>
        </div>
        <div className="page-actions">
          <Button variant="secondary" icon={<IconDownload size={16} />}>Exportar</Button>
          <Button onClick={onNewVehicle} icon={<IconPlus size={16} />}>Nuevo vehículo</Button>
        </div>
      </div>

      <div className="table-wrap">
        <div className="table-toolbar">
          <div className="search">
            <IconSearch size={14} />
            <input
              placeholder="Buscar por marca, modelo o cliente"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        {isError ? (
          <div className="empty">
            <div className="illus"><IconCar size={56} /></div>
            <h3>No se pudo cargar el catálogo de vehículos</h3>
            <p>Verifica que el backend esté disponible e inténtalo de nuevo.</p>
          </div>
        ) : (
          <table className="tbl">
            <thead>
              <tr>
                <th style={{ width: 110 }}>Código</th>
                <th>Marca y modelo</th>
                <th className="num">Año</th>
                <th className="num">Precio</th>
                <th>Cliente</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {filtered.map((v) => (
                <tr key={v.id} className="clickable" onClick={() => onOpenVehicle(v)}>
                  <td className="mono">{vehicleCode(v)}</td>
                  <td>{v.marca} {v.modelo}</td>
                  <td className="num">{v.anio}</td>
                  <td className="num">{formatPrecio(v.precio_venta, v.moneda)}</td>
                  <td className="text-secondary">
                    {v.cliente ? `${v.cliente.nombres} ${v.cliente.apellidos}` : '—'}
                  </td>
                  <td><IconChevron size={14} /></td>
                </tr>
              ))}
              {!isLoading && filtered.length === 0 && (
                <tr>
                  <td colSpan={6}>
                    <div className="empty">
                      <div className="illus"><IconCar size={56} /></div>
                      <h3>Sin resultados</h3>
                      <p>Ningún vehículo coincide con la búsqueda.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
};
