// Common UI primitives — Button, Badge, Kpi, Modal, Toast, Field

import { IconTrendDown, IconTrendUp, IconCheck, IconAlert, IconInfo, IconX } from './Icons';

export const Button = ({ variant = 'primary', size, children, onClick, disabled, type = 'button', icon, ...rest }) => (
  <button
    type={type}
    className={`btn btn-${variant}${size ? ` btn-${size}` : ''}`}
    onClick={onClick}
    disabled={disabled}
    {...rest}
  >
    {icon}
    {children}
  </button>
);

export const Badge = ({ status }) => {
  const map = { BORRADOR: 'borrador', VIGENTE: 'vigente', ANULADO: 'anulado' };
  return (
    <span className={`badge badge-${map[status] || 'borrador'}`}>
      <span className="dot" />
      {status}
    </span>
  );
};

export const Kpi = ({ label, value, unit, delta, deltaSign }) => (
  <div className="kpi">
    <span className="label">{label}</span>
    <span className="value">
      {value}
      {unit && <span className="unit">{unit}</span>}
    </span>
    {delta && (
      <span className={`delta${deltaSign === 'neg' ? ' neg' : ''}`}>
        {deltaSign === 'neg' ? <IconTrendDown size={12} /> : <IconTrendUp size={12} />}
        {delta}
      </span>
    )}
  </div>
);

export const Field = ({ label, required, help, error, hint, children, fullWidth, ...inputProps }) => (
  <div className={`field${error ? ' error' : ''}${fullWidth ? ' full' : ''}`}>
    <label>
      {label}
      {required && <span className="req">*</span>}
      {help && (
        <button type="button" className="help-trigger" tabIndex={0}>
          ?<span className="tip">{help}</span>
        </button>
      )}
    </label>
    {children || <input {...inputProps} />}
    {error && <span className="err-msg">{error}</span>}
    {hint && !error && <span className="hint">{hint}</span>}
  </div>
);

export const Modal = ({ open, onClose, children }) => {
  if (!open) return null;
  return (
    <div className="modal-scrim" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
};

export const ToastStack = ({ toasts, onDismiss }) => (
  <div className="toast-stack">
    {toasts.map((t) => (
      <div key={t.id} className={`toast ${t.kind}`}>
        <div className="icon-w">
          {t.kind === 'success' && <IconCheck size={14} />}
          {t.kind === 'error'   && <IconAlert size={14} />}
          {t.kind === 'info'    && <IconInfo size={14} />}
        </div>
        <div style={{ flex: 1 }}>
          <div className="title">{t.title}</div>
          {t.desc && <div className="desc">{t.desc}</div>}
        </div>
        <button className="close-btn" onClick={() => onDismiss(t.id)} aria-label="Cerrar">
          <IconX size={14} />
        </button>
      </div>
    ))}
  </div>
);
