// Credits list

import React from 'react';
import { Button, Badge } from '../components/Primitives';
import { IconDownload, IconPlus, IconSearch, IconChevron, IconFile } from '../components/Icons';

export const CreditsList = ({ credits, onOpenCredit, onNew }) => {
  const [filter, setFilter] = React.useState('TODOS');
  const [query, setQuery] = React.useState('');

  const filtered = credits
    .filter((c) => filter === 'TODOS' || c.status === filter)
    .filter((c) =>
      !query ||
      c.id.toLowerCase().includes(query.toLowerCase()) ||
      c.client.toLowerCase().includes(query.toLowerCase())
    );

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Créditos</h1>
          <div className="sub">{filtered.length} créditos · filtra por estado o busca por código / cliente</div>
        </div>
        <div className="page-actions">
          <Button variant="secondary" icon={<IconDownload size={16} />}>Exportar</Button>
          <Button onClick={onNew} icon={<IconPlus size={16} />}>Nuevo crédito</Button>
        </div>
      </div>

      <div className="table-wrap">
        <div className="table-toolbar">
          <div className="search">
            <IconSearch size={14} />
            <input
              placeholder="Buscar por código o cliente"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          {['TODOS', 'BORRADOR', 'VIGENTE', 'ANULADO'].map((f) => (
            <button
              key={f}
              className={`filter-chip${filter === f ? ' active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f === 'TODOS' ? 'Todos' : f}
            </button>
          ))}
        </div>
        <table className="tbl">
          <thead>
            <tr>
              <th style={{ width: 140 }}>Código</th>
              <th>Cliente</th>
              <th>Vehículo</th>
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
            {filtered.map((c) => (
              <tr key={c.id} className="clickable" onClick={() => onOpenCredit(c)}>
                <td className="mono">{c.id}</td>
                <td>{c.client}</td>
                <td>{c.vehicle}</td>
                <td className="num">{c.amount}</td>
                <td className="num">{c.term} m</td>
                <td className="num">{c.tea}%</td>
                <td className="num">{c.installment}</td>
                <td><Badge status={c.status} /></td>
                <td className="text-secondary">{c.date}</td>
                <td><IconChevron size={14} /></td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={10}>
                  <div className="empty">
                    <div className="illus"><IconFile size={56} /></div>
                    <h3>Sin resultados</h3>
                    <p>Ningún crédito coincide con los filtros aplicados.</p>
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
