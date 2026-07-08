// Credits list

import React from 'react';
import { Button, Badge } from '../components/Primitives';
import { IconDownload, IconPlus, IconSearch, IconChevron, IconFile } from '../components/Icons';
import { useCredits } from '../hooks/useCredits';

export const CreditsList = ({ onOpenCredit, onNew }) => {
  const [filter, setFilter] = React.useState('TODOS');
  const [query, setQuery] = React.useState('');

  const estado = filter === 'TODOS' ? undefined : filter;
  const { data: credits = [], isLoading, isError } = useCredits(estado);

  const filtered = credits.filter((c) => {
    if (!query) return true;
    const q = query.toLowerCase();
    const cliente = `${c.vehiculo?.cliente?.nombres || ''} ${c.vehiculo?.cliente?.apellidos || ''}`.toLowerCase();
    const vehiculo = `${c.vehiculo?.marca || ''} ${c.vehiculo?.modelo || ''}`.toLowerCase();
    return cliente.includes(q) || vehiculo.includes(q);
  });

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Créditos</h1>
          <div className="sub">
            {isLoading ? 'Cargando créditos…' : `${filtered.length} créditos · filtra por estado o busca por cliente / vehículo`}
          </div>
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
              placeholder="Buscar por cliente o vehículo"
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

        {isError ? (
          <div className="empty">
            <div className="illus"><IconFile size={56} /></div>
            <h3>No se pudo cargar la lista de créditos</h3>
            <p>Verifica que el backend esté disponible e inténtalo de nuevo.</p>
          </div>
        ) : (
          <table className="tbl">
            <thead>
              <tr>
                <th style={{ width: 90 }}>Código</th>
                <th>Cliente</th>
                <th>Vehículo</th>
                <th className="num">Plazo</th>
                <th>Estado</th>
                <th>Fecha desembolso</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id} className="clickable" onClick={() => onOpenCredit(c)}>
                  <td className="mono">#{c.id}</td>
                  <td>{c.vehiculo?.cliente?.nombres} {c.vehiculo?.cliente?.apellidos}</td>
                  <td>{c.vehiculo?.marca} {c.vehiculo?.modelo}</td>
                  <td className="num">{c.plazo_meses} m</td>
                  <td><Badge status={c.estado} /></td>
                  <td className="text-secondary">{c.fecha_desembolso}</td>
                  <td><IconChevron size={14} /></td>
                </tr>
              ))}
              {!isLoading && filtered.length === 0 && (
                <tr>
                  <td colSpan={7}>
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
        )}
      </div>
    </>
  );
};
