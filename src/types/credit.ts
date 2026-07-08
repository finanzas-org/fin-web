export interface CreditoListItem {
  id: number;
  estado: 'BORRADOR' | 'VIGENTE' | 'ANULADO';
  fecha_desembolso: string;
  plazo_meses: number;
  fecha_creacion: string;
  vehiculo: {
    id: number;
    marca: string;
    modelo: string;
    moneda: 'PEN' | 'USD';
    cliente: { id: number; nombres: string; apellidos: string };
  };
}

export interface CreditoDetail extends Omit<CreditoListItem, 'vehiculo'> {
  pct_cuota_inicial: string;
  pct_residual: string;
  tipo_tasa: string;
  valor_tasa: string;
  periodo_capital: string | null;
  tipo_gracia: string;
  meses_gracia: number;
  tasa_seg_desgravamen: string;
  seguro_vehicular: string;
  portes: string;
  tasa_cok: string;
  tem: string | null;
  cuota_ordinaria: string | null;
  cuota_final: string | null;
  van: string | null;
  tir_mensual: string | null;
  tcea: string | null;
  total_intereses: string | null;
  total_pagado: string | null;
  fecha_calculo: string | null;
  vehiculo: {
    id: number;
    marca: string;
    modelo: string;
    precio_venta: string;
    moneda: 'PEN' | 'USD';
    cliente: { id: number; nombres: string; apellidos: string; dni: string };
  };
}

export interface CreditoWritePayload {
  vehiculo: number;
  fecha_desembolso: string;
  pct_cuota_inicial: string;
  pct_residual: string;
  tipo_tasa: 'EFECTIVA_ANUAL' | 'EFECTIVA_MENSUAL' | 'NOMINAL';
  valor_tasa: string;
  periodo_capital: string | null;
  plazo_meses: number;
  tipo_gracia: 'NINGUNO' | 'PARCIAL' | 'TOTAL';
  meses_gracia: number;
  tasa_seg_desgravamen: string;
  seguro_vehicular: string;
  portes: string;
  tasa_cok: string;
}

export interface CronogramaRow {
  id: number;
  nro_cuota: number;
  fecha_vencimiento: string;
  saldo_inicial: string;
  interes: string;
  amortizacion: string;
  seg_desgravamen: string;
  seg_vehicular: string;
  portes: string;
  cuota_total: string;
  saldo_final: string;
}
