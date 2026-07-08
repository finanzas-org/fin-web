// Client detail page

import { Button, Badge, Kpi } from '../components/Primitives';
import { IconDownload, IconPlus, IconInfo, IconCredits, IconChevron } from '../components/Icons';
import { clientSummary } from '../data/clients';
import { fmtMoney } from '../data/amortize';
import { ClientStatusBadge } from './ClientsList';

export const ClientDetail = ({ client, credits, onOpenCredit, onNewCreditForClient, onBack }) => {
  const summary = clientSummary(client, credits);

  // age from dd/mm/aaaa birth
  const [d, m, y] = (client.birth || '').split('/').map(Number);
  const today = new Date('2026-05-23');
  let age = '—';
  if (d && m && y) {
    let a = today.getFullYear() - y;
    if (today.getMonth() + 1 < m || (today.getMonth() + 1 === m && today.getDate() < d)) a--;
    age = `${a} años`;
  }

  return (
    <>
      <div className="page-header">
        <div>
          <h1>{client.name}</h1>
          <div className="sub">
            <span className="mono">DNI {client.doc}</span> · {client.occupation} · Cliente desde {client.joinedAt}
            <span className="status-inline"><ClientStatusBadge status={summary.status} /></span>
          </div>
        </div>
        <div className="page-actions">
          <Button variant="secondary" icon={<IconDownload size={16} />}>Exportar perfil</Button>
          <Button onClick={() => onNewCreditForClient(client)} icon={<IconPlus size={16} />}>Nuevo crédito</Button>
        </div>
      </div>

      <div className="kpi-grid">
        <Kpi label="Créditos totales"     value={String(summary.count)}                                  delta={`${summary.vigentes} vigentes`} />
        <Kpi label="Cartera activa"       value={`S/ ${fmtMoney(summary.totalCartera)}`}                 delta={summary.count > 0 ? 'Capital pendiente' : 'Sin operaciones'} />
        <Kpi label="Cuota mensual total"  value={summary.cuotaMensual > 0 ? `S/ ${fmtMoney(summary.cuotaMensual)}` : '—'} delta={summary.vigentes > 0 ? `${summary.vigentes} créditos vigentes` : 'Sin cuotas activas'} />
        <Kpi label="Ingreso mensual"      value={`S/ ${fmtMoney(client.income)}`}                        delta={summary.cuotaMensual > 0 ? `${((summary.cuotaMensual / client.income) * 100).toFixed(1)}% de endeudamiento` : 'Capacidad de pago disponible'} />
      </div>

      <div className="detail-grid">
        <div className="card detail-card">
          <div className="card-head card-head-tight">
            <h2>Información personal</h2>
          </div>
          <dl className="kv">
            <div><dt>DNI</dt><dd className="mono">{client.doc}</dd></div>
            <div><dt>Fecha de nacimiento</dt><dd>{client.birth} <span className="text-muted">({age})</span></dd></div>
            <div><dt>Teléfono</dt><dd className="mono">{client.phone}</dd></div>
            <div><dt>Correo electrónico</dt><dd>{client.email}</dd></div>
            <div><dt>Ciudad</dt><dd>{client.city}</dd></div>
            <div><dt>Distrito</dt><dd>{client.district}</dd></div>
            <div><dt>Ocupación</dt><dd>{client.occupation}</dd></div>
            <div><dt>Ingreso mensual declarado</dt><dd className="mono-amt">S/ {fmtMoney(client.income)}</dd></div>
            <div><dt>Cliente desde</dt><dd>{client.joinedAt}</dd></div>
          </dl>
        </div>

        <div className="card detail-card">
          <div className="card-head card-head-tight">
            <h2>Capacidad de endeudamiento</h2>
          </div>
          <div className="capacity">
            <div className="capacity-row">
              <span className="lbl">Ingreso mensual</span>
              <span className="val mono-amt">S/ {fmtMoney(client.income)}</span>
            </div>
            <div className="capacity-row">
              <span className="lbl">Cuota mensual comprometida</span>
              <span className="val mono-amt">S/ {fmtMoney(summary.cuotaMensual)}</span>
            </div>
            <div className="capacity-bar">
              <div
                className={`capacity-fill ${summary.cuotaMensual / client.income > 0.4 ? 'risk' : summary.cuotaMensual / client.income > 0.25 ? 'warn' : 'ok'}`}
                style={{ width: `${Math.min((summary.cuotaMensual / Math.max(client.income, 1)) * 100, 100).toFixed(1)}%` }}
              />
            </div>
            <div className="capacity-foot">
              <span className="text-secondary">Ratio de endeudamiento</span>
              <span className="val">
                {client.income > 0 ? ((summary.cuotaMensual / client.income) * 100).toFixed(1) : '0.0'}%
                <span className="text-muted"> / 40% máx.</span>
              </span>
            </div>
          </div>
          <div className="capacity-note">
            <IconInfo size={14} />
            <span>
              Política interna: el ratio cuota/ingreso no debe superar el <b>40%</b> al momento del desembolso.
            </span>
          </div>
        </div>
      </div>

      <div className="card" style={{ padding: 0 }}>
        <div className="card-head">
          <h2>Créditos del cliente</h2>
          <span className="text-secondary">{summary.count} {summary.count === 1 ? 'crédito' : 'créditos'}</span>
        </div>
        {summary.credits.length > 0 ? (
          <table className="tbl">
            <thead>
              <tr>
                <th>Código</th>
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
              {summary.credits.map((c) => (
                <tr key={c.id} className="clickable" onClick={() => onOpenCredit(c)}>
                  <td className="mono">{c.id}</td>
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
