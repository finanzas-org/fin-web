// Sidebar — persistent left navigation

import { IconDashboard, IconCredits, IconClients, IconCar, IconReport, IconLogout } from './Icons';

export const Sidebar = ({ active, onNavigate, onLogout, advisor }) => {
  const items = [
    { id: 'panel',     label: 'Panel',     Icon: IconDashboard },
    { id: 'creditos',  label: 'Créditos',  Icon: IconCredits },
    { id: 'clientes',  label: 'Clientes',  Icon: IconClients },
    { id: 'vehiculos', label: 'Vehículos', Icon: IconCar },
    { id: 'reportes',  label: 'Reportes',  Icon: IconReport },
  ];
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="mark">CI</div>
        <div>
          <div className="name">Compra Inteligente</div>
          <div className="sub">v1.0 · UPC SI642</div>
        </div>
      </div>
      <div className="group-label">Operación</div>
      {items.map((it) => (
        <button
          key={it.id}
          className={`nav-item${active === it.id ? ' active' : ''}`}
          onClick={() => onNavigate(it.id)}
        >
          <it.Icon size={18} />
          {it.label}
        </button>
      ))}

      <div className="sidebar-footer">
        <div>
          <div style={{ color: '#FFF', fontWeight: 500 }}>{advisor.name}</div>
          <div>{advisor.role}</div>
        </div>
        <button className="logout" onClick={onLogout} title="Cerrar sesión">
          <IconLogout size={16} />
        </button>
      </div>
    </aside>
  );
};
