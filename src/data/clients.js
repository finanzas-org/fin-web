// Seeded clients — extended from the credits' clients plus a few without credits.
// Status logic (mock): VIGENTE if has any VIGENTE credit, MORA if a (fake) mora flag is set,
// SIN_CREDITOS if 0 credits, INACTIVO if has only ANULADO.

export const SEED_CLIENTS = [
  { doc: '46821357', name: 'Carolina Mendoza Salas',  phone: '987 432 110', email: 'cmendoza@correo.pe',  city: 'Lima',     district: 'Miraflores',     birth: '12/05/1988', occupation: 'Arquitecta',                  income: 8400,  joinedAt: '03/02/2024', mora: false },
  { doc: '70123981', name: 'Andrés Vargas Quiroz',    phone: '991 220 871', email: 'avargas@correo.pe',   city: 'Lima',     district: 'San Borja',      birth: '08/11/1985', occupation: 'Gerente comercial',           income: 12500, joinedAt: '21/06/2023', mora: false },
  { doc: '40293847', name: 'María Fernanda Ríos',     phone: '964 887 332', email: 'mfrios@correo.pe',    city: 'Arequipa', district: 'Cayma',          birth: '23/09/1992', occupation: 'Analista de marketing',       income: 6200,  joinedAt: '14/10/2024', mora: false },
  { doc: '08732491', name: 'José Camacho Linares',    phone: '942 561 098', email: 'jcamacho@correo.pe',  city: 'Lima',     district: 'Surco',          birth: '02/04/1979', occupation: 'Ingeniero industrial',        income: 9100,  joinedAt: '18/11/2022', mora: false },
  { doc: '46728103', name: 'Patricia Ñahui Llanos',   phone: '954 102 376', email: 'pnahui@correo.pe',    city: 'Cusco',    district: 'Wanchaq',        birth: '17/01/1990', occupation: 'Contadora',                   income: 7300,  joinedAt: '07/03/2024', mora: false },
  { doc: '47123908', name: 'Diego Tello Sánchez',     phone: '987 654 432', email: 'dtello@correo.pe',    city: 'Lima',     district: 'La Molina',      birth: '30/07/1986', occupation: 'Médico',                      income: 14200, joinedAt: '02/08/2023', mora: false },
  { doc: '45128376', name: 'Lucía Espinoza Mar',      phone: '976 213 998', email: 'lespinoza@correo.pe', city: 'Trujillo', district: 'Víctor Larco',   birth: '11/12/1995', occupation: 'Diseñadora gráfica',          income: 5400,  joinedAt: '25/01/2025', mora: false },
  { doc: '09183728', name: 'Roberto Cárdenas Mejía',  phone: '932 875 110', email: 'rcardenas@correo.pe', city: 'Lima',     district: 'San Isidro',     birth: '19/03/1972', occupation: 'Director financiero',         income: 22000, joinedAt: '12/05/2021', mora: false },
  // Clients without credits yet (prospects):
  { doc: '70981234', name: 'Sofía Aguilar Paredes',   phone: '961 332 870', email: 'saguilar@correo.pe',  city: 'Lima',     district: 'Pueblo Libre',   birth: '04/06/1991', occupation: 'Abogada',                     income: 7800,  joinedAt: '11/05/2026', mora: false },
  { doc: '46221090', name: 'Manuel Huayta Cárdenas',  phone: '922 145 678', email: 'mhuayta@correo.pe',   city: 'Lima',     district: 'Jesús María',    birth: '27/02/1983', occupation: 'Profesor universitario',      income: 6900,  joinedAt: '09/05/2026', mora: false },
  { doc: '45891203', name: 'Camila Rojas Sotelo',     phone: '987 091 244', email: 'crojas@correo.pe',    city: 'Piura',    district: 'Castilla',       birth: '14/08/1994', occupation: 'Ingeniera de sistemas',       income: 8200,  joinedAt: '02/05/2026', mora: false },
  // One client flagged en mora for variety
  { doc: '40117823', name: 'Héctor Salinas Quispe',   phone: '993 220 110', email: 'hsalinas@correo.pe',  city: 'Lima',     district: 'Comas',          birth: '21/10/1980', occupation: 'Transportista',               income: 4800,  joinedAt: '16/07/2023', mora: true  },
];

export function deriveClientStatus(client, credits) {
  const own = credits.filter((c) => c.clientDoc === client.doc);
  if (client.mora && own.length > 0) return 'MORA';
  if (own.length === 0) return 'SIN_CREDITOS';
  if (own.some((c) => c.status === 'VIGENTE')) return 'VIGENTE';
  return 'INACTIVO';
}

export function clientSummary(client, credits) {
  const own = credits.filter((c) => c.clientDoc === client.doc);
  const totalCartera   = own.filter((c) => c.status !== 'ANULADO').reduce((sum, c) => sum + (c.amountRaw || 0), 0);
  const cuotaMensual   = own.filter((c) => c.status === 'VIGENTE').reduce((sum, c) => sum + Number(String(c.installment).replace(/,/g, '')) || 0, 0);
  const last           = own[0]; // seed array is most-recent first
  return {
    count: own.length,
    vigentes: own.filter((c) => c.status === 'VIGENTE').length,
    totalCartera,
    cuotaMensual,
    last,
    credits: own,
    status: deriveClientStatus(client, credits),
  };
}
