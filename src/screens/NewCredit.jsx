// NewCredit — create/edit a ConfiguracionCredito (mode is determined by the
// caller via the `mode` prop, based on whether the route carried an :id
// param). Only covers alta/edición while BORRADOR — calculating the
// schedule (BORRADOR → VIGENTE) lives in Schedule.jsx.

import React from 'react';
import { Field, Button } from '../components/Primitives';
import { useVehicles } from '../hooks/useVehicles';

const KNOWN_FIELDS = new Set([
  'vehiculo', 'fecha_desembolso', 'pct_cuota_inicial', 'pct_residual',
  'tipo_tasa', 'valor_tasa', 'periodo_capital', 'plazo_meses',
  'tipo_gracia', 'meses_gracia', 'tasa_seg_desgravamen',
  'seguro_vehicular', 'portes', 'tasa_cok',
]);

function parseServerError(error) {
  const data = error?.response?.data;
  if (!data || typeof data !== 'object') {
    return { fieldErrors: {}, general: 'Ocurrió un error al guardar el crédito. Inténtalo nuevamente.' };
  }
  const fieldErrors = {};
  let general = null;
  for (const [key, val] of Object.entries(data)) {
    const message = Array.isArray(val) ? val.join(' ') : String(val);
    if (KNOWN_FIELDS.has(key)) {
      fieldErrors[key] = message;
    } else {
      general = general ? `${general} ${message}` : message;
    }
  }
  return { fieldErrors, general };
}

function fmtPrecio(precioVenta, moneda) {
  const prefix = moneda === 'USD' ? '$' : 'S/';
  return `${prefix} ${Number(precioVenta).toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export const NewCredit = ({ mode = 'create', initial, prefill, onSubmit, onCancel, submitting, submitError }) => {
  // Client-originated flow (prefill.clienteId, no vehiculoId): filter the
  // vehicle dropdown down to that client's vehicles. Vehicle-originated flow
  // (prefill.vehiculoId): no filtering needed, we already know the vehicle.
  const clienteIdFilter = mode === 'create' && prefill?.clienteId && !prefill?.vehiculoId
    ? prefill.clienteId
    : undefined;
  const { data: vehicles = [], isLoading: vehiclesLoading } = useVehicles(clienteIdFilter);

  const [form, setForm] = React.useState(() => ({
    vehiculo: initial?.vehiculo?.id ? String(initial.vehiculo.id) : '',
    fecha_desembolso: initial?.fecha_desembolso || '',
    pct_cuota_inicial: initial?.pct_cuota_inicial ?? '',
    pct_residual: initial?.pct_residual ?? '',
    tipo_tasa: initial?.tipo_tasa || 'EFECTIVA_ANUAL',
    valor_tasa: initial?.valor_tasa ?? '',
    periodo_capital: initial?.periodo_capital || '',
    plazo_meses: initial?.plazo_meses ? String(initial.plazo_meses) : '',
    tipo_gracia: initial?.tipo_gracia || 'NINGUNO',
    meses_gracia: initial?.meses_gracia != null ? String(initial.meses_gracia) : '0',
    tasa_seg_desgravamen: initial?.tasa_seg_desgravamen ?? '',
    seguro_vehicular: initial?.seguro_vehicular ?? '',
    portes: initial?.portes ?? '',
    tasa_cok: initial?.tasa_cok ?? '1.0000',
  }));
  const [errors, setErrors] = React.useState({});
  const [autoSelected, setAutoSelected] = React.useState(mode === 'edit');

  // Auto-select the vehicle when arriving from "Generar crédito" (either flow
  // from point 8): vehiculoId is exact, clienteId only auto-selects when the
  // client has exactly one vehicle.
  React.useEffect(() => {
    if (autoSelected || vehiclesLoading) return;
    if (prefill?.vehiculoId) {
      setForm((f) => ({ ...f, vehiculo: String(prefill.vehiculoId) }));
      setAutoSelected(true);
    } else if (prefill?.clienteId) {
      if (vehicles.length === 1) {
        setForm((f) => ({ ...f, vehiculo: String(vehicles[0].id) }));
      }
      setAutoSelected(true);
    } else {
      setAutoSelected(true);
    }
  }, [autoSelected, vehiclesLoading, prefill, vehicles]);

  const { fieldErrors: serverErrors, general: serverGeneral } = React.useMemo(
    () => (submitError ? parseServerError(submitError) : { fieldErrors: {}, general: null }),
    [submitError]
  );

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleTipoTasaChange = (e) => {
    const value = e.target.value;
    setForm((f) => ({ ...f, tipo_tasa: value, periodo_capital: value === 'NOMINAL' ? f.periodo_capital : '' }));
  };

  const handleTipoGraciaChange = (e) => {
    const value = e.target.value;
    setForm((f) => ({ ...f, tipo_gracia: value, meses_gracia: value === 'NINGUNO' ? '0' : f.meses_gracia }));
  };

  const noVehiclesForClient = clienteIdFilter && !vehiclesLoading && vehicles.length === 0;
  const selectedVehicle = vehicles.find((v) => String(v.id) === form.vehiculo)
    || (mode === 'edit' ? initial?.vehiculo : undefined);

  const validate = () => {
    const e = {};
    if (!form.vehiculo) e.vehiculo = 'Selecciona el vehículo a financiar.';
    if (!form.fecha_desembolso) e.fecha_desembolso = 'Ingresa la fecha de desembolso.';
    if (form.pct_cuota_inicial === '' || Number(form.pct_cuota_inicial) < 0)
      e.pct_cuota_inicial = 'Ingresa un porcentaje válido.';
    if (form.pct_residual === '' || Number(form.pct_residual) < 0)
      e.pct_residual = 'Ingresa un porcentaje válido.';
    const plazo = Number(form.plazo_meses);
    if (!form.plazo_meses || plazo < 12 || plazo > 60)
      e.plazo_meses = 'El plazo debe estar entre 12 y 60 meses.';
    if (!form.valor_tasa || Number(form.valor_tasa) <= 0)
      e.valor_tasa = 'Ingresa un valor de tasa mayor a 0.';
    if (form.tipo_tasa === 'NOMINAL' && !form.periodo_capital)
      e.periodo_capital = 'Selecciona un periodo de capitalización.';
    if (form.tipo_gracia !== 'NINGUNO') {
      const mg = Number(form.meses_gracia);
      if (!(mg > 0 && mg < plazo))
        e.meses_gracia = 'Debe ser mayor a 0 y menor que el plazo total.';
    }
    if (form.tasa_seg_desgravamen === '' || Number(form.tasa_seg_desgravamen) < 0)
      e.tasa_seg_desgravamen = 'Ingresa un valor válido.';
    if (form.seguro_vehicular === '' || Number(form.seguro_vehicular) < 0)
      e.seguro_vehicular = 'Ingresa un monto válido.';
    if (form.portes === '' || Number(form.portes) < 0)
      e.portes = 'Ingresa un monto válido.';
    if (!form.tasa_cok || Number(form.tasa_cok) <= 0)
      e.tasa_cok = 'Ingresa un valor válido.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    onSubmit({
      vehiculo: Number(form.vehiculo),
      fecha_desembolso: form.fecha_desembolso,
      pct_cuota_inicial: form.pct_cuota_inicial,
      pct_residual: form.pct_residual,
      tipo_tasa: form.tipo_tasa,
      valor_tasa: form.valor_tasa,
      periodo_capital: form.tipo_tasa === 'NOMINAL' ? form.periodo_capital : null,
      plazo_meses: Number(form.plazo_meses),
      tipo_gracia: form.tipo_gracia,
      meses_gracia: form.tipo_gracia === 'NINGUNO' ? 0 : Number(form.meses_gracia),
      tasa_seg_desgravamen: form.tasa_seg_desgravamen,
      seguro_vehicular: form.seguro_vehicular,
      portes: form.portes,
      tasa_cok: form.tasa_cok,
    });
  };

  const err = (field) => errors[field] || serverErrors[field];

  return (
    <>
      <div className="page-header">
        <div>
          <h1>{mode === 'edit' ? `Editar crédito #${initial?.id}` : 'Nuevo crédito'}</h1>
          <div className="sub">
            Configura las condiciones del crédito. Todos los campos con <span style={{ color: '#DC2626' }}>*</span> son obligatorios.
          </div>
        </div>
        <div className="page-actions">
          <Button variant="ghost" onClick={onCancel}>Cancelar</Button>
          <Button onClick={handleSubmit} disabled={submitting}>
            {submitting ? 'Guardando…' : 'Guardar borrador'}
          </Button>
        </div>
      </div>

      {serverGeneral && (
        <div className="card" style={{ borderColor: '#DC2626', marginBottom: 16 }}>
          <p style={{ color: '#DC2626', margin: 0 }}>{serverGeneral}</p>
        </div>
      )}

      <div className="card">
        <form className="form-section" onSubmit={handleSubmit}>
          <h2>Vehículo</h2>
          <div className="form-grid">
            {noVehiclesForClient ? (
              <div className="field full">
                <label>Vehículo <span className="req">*</span></label>
                <div className="empty" style={{ padding: '16px 0' }}>
                  <p>Este cliente no tiene vehículos registrados, regístralo primero.</p>
                </div>
              </div>
            ) : (
              <Field
                label="Vehículo"
                required
                help="Vehículo a financiar. El crédito queda asociado al cliente dueño de este vehículo."
                error={err('vehiculo')}
                fullWidth
              >
                <select value={form.vehiculo} onChange={set('vehiculo')} disabled={vehiclesLoading}>
                  <option value="">{vehiclesLoading ? 'Cargando vehículos…' : 'Selecciona un vehículo…'}</option>
                  {vehicles.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.marca} {v.modelo} ({v.anio}) — cliente: {v.cliente?.nombres} {v.cliente?.apellidos}
                    </option>
                  ))}
                </select>
              </Field>
            )}
            {selectedVehicle && (
              <div className="field full">
                <label>Detalle del vehículo seleccionado</label>
                <dl className="kv" style={{ marginTop: 4 }}>
                  <div>
                    <dt>Cliente</dt>
                    <dd>
                      {selectedVehicle.cliente?.nombres} {selectedVehicle.cliente?.apellidos}
                      {selectedVehicle.cliente?.dni && <span className="text-muted mono"> ({selectedVehicle.cliente.dni})</span>}
                    </dd>
                  </div>
                  <div>
                    <dt>Precio de venta</dt>
                    <dd className="mono-amt">{fmtPrecio(selectedVehicle.precio_venta, selectedVehicle.moneda)}</dd>
                  </div>
                </dl>
              </div>
            )}
          </div>

          <h2>Condiciones financieras</h2>
          <div className="form-grid">
            <Field
              label="Fecha de desembolso"
              required
              type="date"
              help="Fecha en la que se desembolsa el crédito. La primera cuota vence 30 días después."
              value={form.fecha_desembolso}
              onChange={set('fecha_desembolso')}
              error={err('fecha_desembolso')}
            />
            <Field
              label="Cuota inicial (%)"
              required
              type="number"
              step="0.01"
              help="Porcentaje del precio de venta que el cliente aporta como cuota inicial."
              value={form.pct_cuota_inicial}
              onChange={set('pct_cuota_inicial')}
              error={err('pct_cuota_inicial')}
              placeholder="20.00"
            />
            <Field
              label="Valor residual (%)"
              required
              type="number"
              step="0.01"
              help="Porcentaje del precio de venta que queda como valor residual al final del contrato (0 si no aplica)."
              value={form.pct_residual}
              onChange={set('pct_residual')}
              error={err('pct_residual')}
              placeholder="0.00"
            />
            <Field
              label="Plazo (meses)"
              required
              type="number"
              min={12}
              max={60}
              help="Número de cuotas mensuales. Debe estar entre 12 y 60 meses."
              value={form.plazo_meses}
              onChange={set('plazo_meses')}
              error={err('plazo_meses')}
              placeholder="36"
            />
            <Field
              label="Tipo de tasa"
              required
              help="Forma en que se expresa la tasa de interés pactada con el cliente."
            >
              <select value={form.tipo_tasa} onChange={handleTipoTasaChange}>
                <option value="EFECTIVA_ANUAL">Efectiva Anual</option>
                <option value="EFECTIVA_MENSUAL">Efectiva Mensual</option>
                <option value="NOMINAL">Nominal</option>
              </select>
            </Field>
            <Field
              label="Valor de la tasa (%)"
              required
              type="number"
              step="0.0001"
              help="Valor numérico de la tasa, según el tipo elegido arriba."
              value={form.valor_tasa}
              onChange={set('valor_tasa')}
              error={err('valor_tasa')}
              placeholder="14.5000"
            />
            <Field
              label="Periodo de capitalización"
              required={form.tipo_tasa === 'NOMINAL'}
              help="Solo aplica cuando la tasa es Nominal: define cada cuánto se capitaliza el interés."
              error={err('periodo_capital')}
            >
              <select
                value={form.periodo_capital}
                onChange={set('periodo_capital')}
                disabled={form.tipo_tasa !== 'NOMINAL'}
              >
                <option value="">{form.tipo_tasa === 'NOMINAL' ? 'Selecciona…' : 'No aplica'}</option>
                <option value="DIARIO">Diario</option>
                <option value="MENSUAL">Mensual</option>
                <option value="BIMESTRAL">Bimestral</option>
                <option value="TRIMESTRAL">Trimestral</option>
                <option value="SEMESTRAL">Semestral</option>
                <option value="ANUAL">Anual</option>
              </select>
            </Field>
          </div>

          <h2>Periodo de gracia</h2>
          <div className="form-grid">
            <Field
              label="Tipo de gracia"
              required
              help="Define si el cliente tiene un periodo de gracia antes de empezar a pagar cuotas completas."
            >
              <select value={form.tipo_gracia} onChange={handleTipoGraciaChange}>
                <option value="NINGUNO">Sin gracia</option>
                <option value="PARCIAL">Gracia parcial</option>
                <option value="TOTAL">Gracia total</option>
              </select>
            </Field>
            <Field
              label="Meses de gracia"
              required={form.tipo_gracia !== 'NINGUNO'}
              type="number"
              help="Número de cuotas en periodo de gracia. Debe ser mayor a 0 y menor al plazo total."
              value={form.meses_gracia}
              onChange={set('meses_gracia')}
              error={err('meses_gracia')}
              disabled={form.tipo_gracia === 'NINGUNO'}
              placeholder="0"
            />
          </div>

          <h2>Seguros y cargos</h2>
          <div className="form-grid">
            <Field
              label="Tasa seguro desgravamen (%)"
              required
              type="number"
              step="0.0001"
              help="Tasa mensual del seguro de desgravamen, aplicada sobre el saldo."
              value={form.tasa_seg_desgravamen}
              onChange={set('tasa_seg_desgravamen')}
              error={err('tasa_seg_desgravamen')}
              placeholder="0.0500"
            />
            <Field
              label="Seguro vehicular"
              required
              type="number"
              step="0.01"
              help="Monto fijo mensual del seguro vehicular."
              value={form.seguro_vehicular}
              onChange={set('seguro_vehicular')}
              error={err('seguro_vehicular')}
              placeholder="800.00"
            />
            <Field
              label="Portes"
              required
              type="number"
              step="0.01"
              help="Monto fijo mensual por gastos administrativos / portes."
              value={form.portes}
              onChange={set('portes')}
              error={err('portes')}
              placeholder="5.00"
            />
            <Field
              label="Tasa COK (%)"
              required
              type="number"
              step="0.0001"
              help="Costo de oportunidad del capital, usado para calcular el VAN del crédito."
              value={form.tasa_cok}
              onChange={set('tasa_cok')}
              error={err('tasa_cok')}
              placeholder="1.0000"
            />
          </div>
        </form>
      </div>
    </>
  );
};
