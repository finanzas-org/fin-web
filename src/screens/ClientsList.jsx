// Clients list

import React from 'react';
import { Button } from '../components/Primitives';
import { IconDownload, IconPlus, IconSearch, IconChevron, IconClients } from '../components/Icons';
import { useClients } from '../hooks/useClients';

export const ClientsList = ({ onOpenClient, onNewClient }) => {
  const [query, setQuery] = React.useState('');
  const { data: clients = [], isLoading, isError } = useClients();

  const filtered = clients.filter((c) =>
    !query ||
    c.dni.includes(query) ||
    `${c.nombres} ${c.apellidos}`.toLowerCase().includes(query.toLowerCase()) ||
    (c.correo || '').toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Clientes</h1>
          <div className="sub">
            {isLoading ? 'Cargando clientes…' : `${filtered.length} de ${clients.length} mostrados`}
          </div>
        </div>
        <div className="page-actions">
          <Button variant="secondary" icon={<IconDownload size={16} />}>Exportar</Button>
          <Button onClick={onNewClient} icon={<IconPlus size={16} />}>Nuevo cliente</Button>
        </div>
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
        </div>

        {isError ? (
          <div className="empty">
            <div className="illus"><IconClients size={56} /></div>
            <h3>No se pudo cargar la lista de clientes</h3>
            <p>Verifica que el backend esté disponible e inténtalo de nuevo.</p>
          </div>
        ) : (
          <table className="tbl">
            <thead>
              <tr>
                <th style={{ width: 110 }}>DNI</th>
                <th>Nombre completo</th>
                <th>Correo</th>
                <th>Teléfono</th>
                <th>Dirección</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id} className="clickable" onClick={() => onOpenClient(c)}>
                  <td className="mono">{c.dni}</td>
                  <td>{c.nombres} {c.apellidos}</td>
                  <td className="text-secondary">{c.correo || '—'}</td>
                  <td className="mono-12 text-secondary">{c.telefono || '—'}</td>
                  <td className="text-secondary">{c.direccion || '—'}</td>
                  <td><IconChevron size={14} /></td>
                </tr>
              ))}
              {!isLoading && filtered.length === 0 && (
                <tr>
                  <td colSpan={6}>
                    <div className="empty">
                      <div className="illus"><IconClients size={56} /></div>
                      <h3>Sin resultados</h3>
                      <p>Ningún cliente coincide con la búsqueda.</p>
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
