export interface Vehiculo {
  id: number;
  cliente: {
    id: number;
    nombres: string;
    apellidos: string;
    dni: string;
  };
  marca: string;
  modelo: string;
  anio: number;
  precio_venta: string;
  moneda: 'PEN' | 'USD';
}
