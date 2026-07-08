// NewCredit — capture client + vehicle + financing inputs

import React from 'react';
import { Field, Button } from '../components/Primitives';

export const NewCredit = ({ initial, onSaveDraft, onGenerate, onCancel }) => {
  const [form, setForm] = React.useState(initial || {
    clientName: '',
    clientDoc: '',
    clientEmail: '',
    clientPhone: '',
    vehicleBrand: '',
    vehicleModel: '',
    vehicleYear: '2026',
    vehicleVin: '',
    vehiclePrice: '',
    downPayment: '',
    amount: '',
    tea: '14.50',
    term: '60',
    startDate: '2026-04-15',
  });
  const [errors, setErrors] = React.useState({});

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const validate = () => {
    const e = {};
    if (!form.clientName) e.clientName = 'Ingresa el nombre del cliente.';
    if (!form.clientDoc) e.clientDoc = 'DNI o RUC requerido.';
    if (!form.amount || Number(form.amount) <= 0)
      e.amount = 'El monto debe ser mayor a S/ 0.00.';
    if (!form.tea || Number(form.tea) <= 0)
      e.tea = 'La TEA debe ser mayor a 0%.';
    if (!form.term || Number(form.term) <= 0)
      e.term = 'Ingresa un plazo válido en meses.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleGenerate = () => {
    if (validate()) onGenerate(form);
  };
  const handleDraft = () => onSaveDraft(form);

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Nuevo crédito</h1>
          <div className="sub">Captura los datos del cliente, vehículo y financiamiento. Todos los campos con <span style={{ color: '#DC2626' }}>*</span> son obligatorios.</div>
        </div>
        <div className="page-actions">
          <Button variant="ghost" onClick={onCancel}>Cancelar</Button>
          <Button variant="secondary" onClick={handleDraft}>Guardar borrador</Button>
          <Button onClick={handleGenerate}>Generar cronograma</Button>
        </div>
      </div>

      <div className="card">
        <div className="form-section">
          <h2>Datos del cliente</h2>
          <div className="form-grid">
            <Field
              label="Nombre completo"
              required
              help="Nombre completo del titular del crédito, tal como figura en el documento de identidad."
              value={form.clientName}
              onChange={set('clientName')}
              error={errors.clientName}
              placeholder="Carolina Mendoza Salas"
            />
            <Field
              label="DNI / RUC"
              required
              help="Documento de identidad del titular. Acepta DNI (8 dígitos) o RUC (11 dígitos)."
              value={form.clientDoc}
              onChange={set('clientDoc')}
              error={errors.clientDoc}
              placeholder="46821357"
            />
            <Field
              label="Correo electrónico"
              help="Correo donde se enviará una copia del cronograma generado."
              type="email"
              value={form.clientEmail}
              onChange={set('clientEmail')}
              placeholder="cliente@correo.pe"
            />
            <Field
              label="Teléfono"
              help="Teléfono móvil de contacto. Incluye código de país si es internacional."
              value={form.clientPhone}
              onChange={set('clientPhone')}
              placeholder="+51 999 123 456"
            />
          </div>
        </div>

        <div className="form-section">
          <h2>Vehículo</h2>
          <div className="form-grid">
            <Field
              label="Marca"
              required
              help="Marca del vehículo a financiar. Debe coincidir con la cotización del concesionario."
              value={form.vehicleBrand}
              onChange={set('vehicleBrand')}
              placeholder="Toyota"
            />
            <Field
              label="Modelo"
              required
              help="Modelo y versión del vehículo (incluye nivel de equipamiento si aplica)."
              value={form.vehicleModel}
              onChange={set('vehicleModel')}
              placeholder="Yaris XLI 1.3 MT"
            />
            <Field
              label="Año"
              required
              help="Año de fabricación del vehículo. Solo se aceptan unidades de los últimos 3 años."
              value={form.vehicleYear}
              onChange={set('vehicleYear')}
            />
            <Field
              label="Número de chasis (VIN)"
              help="VIN de 17 caracteres alfanuméricos. Se valida al desembolsar."
              value={form.vehicleVin}
              onChange={set('vehicleVin')}
              placeholder="JTDBT923771012345"
            />
          </div>
        </div>

        <div className="form-section">
          <h2>Financiamiento</h2>
          <div className="form-grid">
            <Field
              label="Precio del vehículo (S/)"
              help="Precio comercial neto, sin incluir gastos administrativos ni seguros."
              value={form.vehiclePrice}
              onChange={set('vehiclePrice')}
              placeholder="56,000.00"
            />
            <Field
              label="Cuota inicial (S/)"
              help="Aporte inicial del cliente. Debe ser al menos el 20% del precio del vehículo."
              value={form.downPayment}
              onChange={set('downPayment')}
              placeholder="11,200.00"
            />
            <Field
              label="Monto a financiar (S/)"
              required
              help="Capital financiado por el banco. Equivale a Precio − Cuota inicial."
              value={form.amount}
              onChange={set('amount')}
              error={errors.amount}
              placeholder="44,800.00"
            />
            <Field
              label="Tasa efectiva anual (TEA %)"
              required
              help="Tasa efectiva anual aplicada al saldo capital. Usada para calcular el interés de cada cuota."
              value={form.tea}
              onChange={set('tea')}
              error={errors.tea}
            />
            <Field
              label="Plazo (meses)"
              required
              help="Número de cuotas mensuales. Máximo 60 meses según política de la entidad."
              value={form.term}
              onChange={set('term')}
              error={errors.term}
            />
            <Field
              label="Fecha de desembolso"
              required
              help="Fecha esperada de desembolso. La primera cuota se calcula 30 días después."
              type="date"
              value={form.startDate}
              onChange={set('startDate')}
            />
          </div>
        </div>
      </div>
    </>
  );
};
