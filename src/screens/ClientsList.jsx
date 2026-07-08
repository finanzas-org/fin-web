// Clients list

import React from 'react';
import { Button, Kpi } from '../components/Primitives';
import { IconDownload, IconPlus, IconSearch, IconChevron, IconClients } from '../components/Icons';
import { clientSummary } from '../data/clients';
import { fmtMoney } from '../data/amortize';

const CLIENT_STATUS_LABEL = {
  TODOS: 'Todos',
  VIGENTE: 'Con créditos vigentes',
  SIN_CREDITOS: 'Sin créditos',
  INACTIVO: 'Inactivos',
  MORA: 'En mora',
};

export const ClientStatusBadge = ({ status }) => {
  const map = {
    VIGENTE:      { cls: 'vigente',  label: 'VIGENTE' },
    SIN_CREDITOS: { cls: 'borrador', label: 'SIN CRÉDITOS' },
    INACTIVO:     { cls: 'anulado',  label: 'INACTIVO' },
    MORA:         { cls: 'anulado',  label: 'EN MORA' },
  };
  const m = map[status] || map.SIN_CREDITOS;
  return (
    <span className={`badge badge-${m.cls}`}>
      <span className="dot" />
      {m.label}
    </span>
  );
};

export const ClientsList = ({ clients, credits, onOpenClient }) => {
  const [filter, setFilter] = React.useState('TODOS');
  const [query, setQuery]   = React.useState('');

  const enriched = React.useMemo(
    () => clients.map((cl) => ({ ...cl, ...clientSummary(cl, credits) })),
    [clients, credits]
  );

  const filtered = enriched
    .filter((c) => filter === 'TODOS' || c.status === filter)
    .filter((c) =>
      !query ||
      c.doc.includes(query) ||
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.email.toLowerCase().includes(query.toLowerCase())
    );

  // Portfolio-level KPIs (across all clients)
  const totalClients   = enriched.length;
  const withVigentes   = enriched.filter((c) => c.status === 'VIGENTE').length;
  const totalCartera   = enriched.reduce((s, c) => s + c.totalCartera, 0);
  const ticketPromedio = withVigentes > 0 ? totalCartera / withVigentes : 0;

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Clientes</h1>
          <div className="sub">Cartera de clientes a cargo del asesor · {filtered.length} de {totalClients} mostrados</div>
        </div>
        <div className="page-actions">
          <Button variant="secondary" icon={<IconDownload size={16} />}>Exportar</Button>
          <Button icon={<IconPlus size={16} />}>Nuevo cliente</Button>
        </div>
      </div>

      <div className="kpi-grid">
        <Kpi label="Clientes registrados"    value={String(totalClients)}                                  delta="+3 este mes" />
        <Kpi label="Con créditos vigentes"   value={String(withVigentes)}                                  delta={`${Math.round((withVigentes / Math.max(totalClients, 1)) * 100)}% de la cartera`} />
        <Kpi label="Cartera total"           value={`S/ ${fmtMoney(totalCartera)}`}                        delta="+S/ 124,300 vs. mes anterior" />
        <Kpi label="Ticket promedio"         value={`S/ ${fmtMoney(ticketPromedio)}`}                      delta="−0.8% vs. mes anterior" deltaSign="neg" />
      </div>

      <div className="table-wrap">
        <div className="table-toolbar">
          <div className="search">
            <IconSearch size={14} />
            <input
              placeholder="Buscar por DNI, nombre o correo"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          {['TODOS', 'VIGENTE', 'SIN_CREDITOS', 'INACTIVO', 'MORA'].map((f) => (
            <button
              key={f}
              className={`filter-chip${filter === f ? ' active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {CLIENT_STATUS_LABEL[f]}
            </button>
          ))}
        </div>

        <table className="tbl">
          <thead>
            <tr>
              <th style={{ width: 110 }}>DNI</th>
              <th>Nombre completo</th>
              <th>Contacto</th>
              <th>Ciudad</th>
              <th className="num">Créditos</th>
              <th className="num">Cartera (S/)</th>
              <th>Último crédito</th>
              <th>Estado</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => (
              <tr key={c.doc} className="clickable" onClick={() => onOpenClient(c)}>
                <td className="mono">{c.doc}</td>
                <td>
                  <div className="cell-stack">
                    <span className="primary">{c.name}</span>
                    <span className="secondary">{c.occupation}</span>
                  </div>
                </td>
                <td>
                  <div className="cell-stack">
                    <span className="primary">{c.email}</span>
                    <span className="secondary mono-12">{c.phone}</span>
                  </div>
                </td>
                <td>
                  <div className="cell-stack">
                    <span className="primary">{c.city}</span>
                    <span className="secondary">{c.district}</span>
                  </div>
                </td>
                <td className="num">
                  {c.count > 0 ? (
                    <>
                      {c.count}
                      {c.vigentes > 0 && c.vigentes !== c.count && (
                        <span className="num-aux"> · {c.vigentes} vig.</span>
                      )}
                    </>
                  ) : (
                    <span className="text-muted">—</span>
                  )}
                </td>
                <td className="num">
                  {c.totalCartera > 0 ? fmtMoney(c.totalCartera) : <span className="text-muted">—</span>}
                </td>
                <td className="text-secondary">
                  {c.last ? c.last.date : <span className="text-muted">—</span>}
                </td>
                <td><ClientStatusBadge status={c.status} /></td>
                <td><IconChevron size={14} /></td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={9}>
                  <div className="empty">
                    <div className="illus"><IconClients size={56} /></div>
                    <h3>Sin resultados</h3>
                    <p>Ningún cliente coincide con los filtros aplicados.</p>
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
