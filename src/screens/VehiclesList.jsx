// Vehicles list — catalogue eligible for Compra Inteligente

import React from 'react';
import { Button, Kpi } from '../components/Primitives';
import { IconDownload, IconPlus, IconSearch, IconChevronDown, IconChevron, IconCar } from '../components/Icons';
import { vehicleSummary } from '../data/vehicles';
import { fmtMoney } from '../data/amortize';

const VEHICLE_STATUS_LABEL = {
  DISPONIBLE: 'Disponible',
  BAJO_STOCK: 'Stock bajo',
  AGOTADO:    'Agotado',
};

export const VehicleStatusBadge = ({ status }) => {
  const map = {
    DISPONIBLE: { cls: 'vigente',  label: 'DISPONIBLE' },
    BAJO_STOCK: { cls: 'borrador', label: 'STOCK BAJO' },
    AGOTADO:    { cls: 'anulado',  label: 'AGOTADO' },
  };
  const m = map[status] || map.DISPONIBLE;
  return (
    <span className={`badge badge-${m.cls}`}>
      <span className="dot" />
      {m.label}
    </span>
  );
};

export const VehiclesList = ({ vehicles, credits, onOpenVehicle }) => {
  const [filter, setFilter]     = React.useState('TODOS');
  const [category, setCategory] = React.useState('TODOS');
  const [query, setQuery]       = React.useState('');

  const enriched = React.useMemo(
    () => vehicles.map((v) => ({ ...v, ...vehicleSummary(v, credits) })),
    [vehicles, credits]
  );

  const categories = React.useMemo(
    () => ['TODOS', ...Array.from(new Set(vehicles.map((v) => v.category)))],
    [vehicles]
  );

  const filtered = enriched
    .filter((v) => filter === 'TODOS' || v.status === filter)
    .filter((v) => category === 'TODOS' || v.category === category)
    .filter((v) =>
      !query ||
      v.sku.toLowerCase().includes(query.toLowerCase()) ||
      v.brand.toLowerCase().includes(query.toLowerCase()) ||
      v.model.toLowerCase().includes(query.toLowerCase())
    );

  // Catalogue-level KPIs
  const totalModels   = enriched.length;
  const available     = enriched.filter((v) => v.status === 'DISPONIBLE').length;
  const totalFin      = enriched.reduce((s, v) => s + v.totalFinanciado, 0);
  const avgPrice      = enriched.reduce((s, v) => s + v.priceList, 0) / Math.max(totalModels, 1);

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Vehículos</h1>
          <div className="sub">Catálogo de unidades elegibles para Compra Inteligente · {filtered.length} de {totalModels} mostrados</div>
        </div>
        <div className="page-actions">
          <Button variant="secondary" icon={<IconDownload size={16} />}>Exportar</Button>
          <Button icon={<IconPlus size={16} />}>Nuevo vehículo</Button>
        </div>
      </div>

      <div className="kpi-grid">
        <Kpi label="Modelos en catálogo" value={String(totalModels)}                     delta={`${categories.length - 1} categorías`} />
        <Kpi label="Disponibles"         value={String(available)}                       delta={`${Math.round((available / Math.max(totalModels, 1)) * 100)}% del catálogo`} />
        <Kpi label="Precio promedio"     value={`S/ ${fmtMoney(avgPrice)}`}              delta="+2.4% vs. trimestre anterior" />
        <Kpi label="Financiado total"    value={`S/ ${fmtMoney(totalFin)}`}              delta="Activo en cartera" />
      </div>

      <div className="table-wrap">
        <div className="table-toolbar">
          <div className="search">
            <IconSearch size={14} />
            <input
              placeholder="Buscar por marca, modelo o SKU"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          {['TODOS', 'DISPONIBLE', 'BAJO_STOCK', 'AGOTADO'].map((f) => (
            <button
              key={f}
              className={`filter-chip${filter === f ? ' active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f === 'TODOS' ? 'Todos' : VEHICLE_STATUS_LABEL[f]}
            </button>
          ))}
          <div className="toolbar-sep" />
          <div className="toolbar-group">
            <span className="toolbar-label">Categoría</span>
            <div className="select-wrap">
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                {categories.map((c) => (
                  <option key={c} value={c}>{c === 'TODOS' ? 'Todas' : c}</option>
                ))}
              </select>
              <IconChevronDown size={14} />
            </div>
          </div>
        </div>

        <table className="tbl">
          <thead>
            <tr>
              <th style={{ width: 110 }}>SKU</th>
              <th>Marca y modelo</th>
              <th>Categoría</th>
              <th>Ficha</th>
              <th className="num">Precio (S/)</th>
              <th className="num">Máx. financ.</th>
              <th className="num">Stock</th>
              <th className="num">Créditos</th>
              <th>Estado</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {filtered.map((v) => (
              <tr key={v.sku} className="clickable" onClick={() => onOpenVehicle(v)}>
                <td className="mono">{v.sku}</td>
                <td>
                  <div className="cell-stack">
                    <span className="primary">{v.brand} {v.model}</span>
                    <span className="secondary">Año {v.year} · {v.dealer}</span>
                  </div>
                </td>
                <td>{v.category}</td>
                <td>
                  <div className="cell-stack">
                    <span className="primary">{v.transmission} · {v.engine}</span>
                    <span className="secondary">{v.fuel}</span>
                  </div>
                </td>
                <td className="num">{fmtMoney(v.priceList)}</td>
                <td className="num">
                  {v.maxFinPct}%
                  <span className="num-aux"> · {v.maxTermMonths}m</span>
                </td>
                <td className="num">
                  {v.stock > 0 ? v.stock : <span className="text-muted">—</span>}
                </td>
                <td className="num">
                  {v.count > 0 ? (
                    <>
                      {v.count}
                      {v.vigentes > 0 && v.vigentes !== v.count && (
                        <span className="num-aux"> · {v.vigentes} vig.</span>
                      )}
                    </>
                  ) : (
                    <span className="text-muted">—</span>
                  )}
                </td>
                <td><VehicleStatusBadge status={v.status} /></td>
                <td><IconChevron size={14} /></td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={10}>
                  <div className="empty">
                    <div className="illus"><IconCar size={56} /></div>
                    <h3>Sin resultados</h3>
                    <p>Ningún vehículo coincide con los filtros aplicados.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
};
