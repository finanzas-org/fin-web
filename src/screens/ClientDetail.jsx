// Client detail page

import { Button, Badge, Kpi } from '../components/Primitives';
import { IconDownload, IconPlus, IconCredits, IconChevron } from '../components/Icons';

export const ClientDetail = ({ client, credits = [], creditsLoading, onOpenCredit, onNewCreditForClient, onEdit }) => {
  const vigentes = credits.filter((c) => c.estado === 'VIGENTE').length;

  return (
    <>
      <div className="page-header">
        <div>
          <h1>{client.nombres} {client.apellidos}</h1>
          <div className="sub">
            <span className="mono">DNI {client.dni}</span>
            {client.direccion && <> · {client.direccion}</>}
          </div>
        </div>
        <div className="page-actions">
          <Button variant="secondary" icon={<IconDownload size={16} />}>Exportar perfil</Button>
          <Button variant="secondary" onClick={onEdit}>Editar cliente</Button>
          <Button onClick={() => onNewCreditForClient(client)} icon={<IconPlus size={16} />}>Nuevo crédito</Button>
        </div>
      </div>

      <div className="kpi-grid">
        <Kpi label="Créditos totales" value={String(credits.length)} delta={`${vigentes} vigentes`} />
      </div>

      <div className="card detail-card">
        <div className="card-head card-head-tight">
          <h2>Información de contacto</h2>
        </div>
        <dl className="kv">
          <div><dt>DNI</dt><dd className="mono">{client.dni}</dd></div>
          <div><dt>Teléfono</dt><dd className="mono">{client.telefono || '—'}</dd></div>
          <div><dt>Correo electrónico</dt><dd>{client.correo || '—'}</dd></div>
          <div><dt>Dirección</dt><dd>{client.direccion || '—'}</dd></div>
          <div><dt>Cliente desde</dt><dd>{new Date(client.fecha_registro).toLocaleDateString('es-PE')}</dd></div>
        </dl>
      </div>

      <div className="card" style={{ padding: 0 }}>
        <div className="card-head">
          <h2>Créditos del cliente</h2>
          <span className="text-secondary">{credits.length} {credits.length === 1 ? 'crédito' : 'créditos'}</span>
        </div>
        {creditsLoading ? (
          <div className="empty">
            <p>Cargando créditos…</p>
          </div>
        ) : credits.length > 0 ? (
          <table className="tbl">
            <thead>
              <tr>
                <th>Código</th>
                <th>Vehículo</th>
                <th className="num">Plazo</th>
                <th>Estado</th>
                <th>Fecha de desembolso</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {credits.map((c) => (
                <tr key={c.id} className="clickable" onClick={() => onOpenCredit(c)}>
                  <td className="mono">#{c.id}</td>
                  <td>{c.vehiculo?.marca} {c.vehiculo?.modelo}</td>
                  <td className="num">{c.plazo_meses} m</td>
                  <td><Badge status={c.estado} /></td>
                  <td className="text-secondary">{c.fecha_desembolso}</td>
                  <td><IconChevron size={14} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty">
            <div className="illus"><IconCredits size={56} /></div>
            <h3>Aún no tiene créditos generados</h3>
            <p>Este cliente está registrado en el sistema pero no tiene cronogramas asociados todavía.</p>
            <Button onClick={() => onNewCreditForClient(client)} icon={<IconPlus size={16} />}>Generar primer crédito</Button>
          </div>
        )}
      </div>
    </>
  );
};
