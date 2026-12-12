// Cobertura y plazos. Reparto propio el mismo día en Huaraz y Carhuaz; resto de Áncash por transportista (24 h, máx. 48 h). No Lima.
export type Zona = { id: string; nombre: string; modo: 'propio' | 'transportista'; plazo: string; capital: string };
export const zonas: Zona[] = [
  { id: 'huaraz', nombre: 'Huaraz', capital: 'Huaraz', modo: 'propio', plazo: 'Mismo día' },
  { id: 'carhuaz', nombre: 'Carhuaz', capital: 'Carhuaz', modo: 'propio', plazo: 'Mismo día' },
  { id: 'yungay', nombre: 'Yungay', capital: 'Yungay', modo: 'transportista', plazo: '24 h, máximo 48 h' },
  { id: 'recuay', nombre: 'Recuay', capital: 'Recuay', modo: 'transportista', plazo: '24 h, máximo 48 h' },
  { id: 'huari', nombre: 'Huari', capital: 'Huari', modo: 'transportista', plazo: '24 h, máximo 48 h' },
  { id: 'huaylas', nombre: 'Huaylas', capital: 'Caraz', modo: 'transportista', plazo: '24 h, máximo 48 h' },
  { id: 'casma', nombre: 'Casma', capital: 'Casma', modo: 'transportista', plazo: '24 h, máximo 48 h' },
  { id: 'santa', nombre: 'Santa', capital: 'Chimbote', modo: 'transportista', plazo: '24 h, máximo 48 h' },
  { id: 'huarmey', nombre: 'Huarmey', capital: 'Huarmey', modo: 'transportista', plazo: '24 h, máximo 48 h' },
  { id: 'otras', nombre: 'Otras provincias de Áncash', capital: '', modo: 'transportista', plazo: '24 h, máximo 48 h' },
];
