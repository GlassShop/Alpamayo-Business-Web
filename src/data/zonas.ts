// Cobertura y plazos. Reparto propio el mismo día en Huaraz y Carhuaz; resto de Áncash por transportista (24 h, máx. 48 h). No Lima.

/** Opciones de provincia del formulario de contacto. */
export const provinciasEntrega = ['Huaraz', 'Carhuaz', 'Yungay', 'Huaylas (Caraz)', 'Recuay', 'Santa (Chimbote)', 'Casma', 'Huarmey', 'Huari', 'Pomabamba', 'Otra provincia'];

/** Las 20 provincias de Áncash, agrupadas como las muestra la página de distribución. */
const mismoDia = ['Huaraz', 'Carhuaz'];
export const grupos = [
  { nombre: 'Callejón de Huaylas', texto: 'Huaraz y Carhuaz el mismo día; el resto, 24–48 h.', destinos: ['Huaraz', 'Carhuaz', 'Yungay', 'Caraz', 'Recuay'] },
  { nombre: 'Conchucos', texto: 'Al otro lado de la Cordillera Blanca, por transportista de ruta.', destinos: ['Huari', 'Chacas', 'San Luis', 'Piscobamba', 'Pomabamba', 'Sihuas', 'Llamellín'] },
  { nombre: 'Costa', texto: 'Chimbote, Casma y Huarmey, por transportista de ruta.', destinos: ['Chimbote', 'Casma', 'Huarmey'] },
  { nombre: 'Norte y sur', texto: 'Provincias altas del norte y del sur de la región.', destinos: ['Corongo', 'Cabana', 'Chiquián', 'Aija', 'Ocros'] },
].map((g) => ({ ...g, destinos: g.destinos.map((nombre) => ({ nombre, plazo: mismoDia.includes(nombre) ? 'Mismo día' : '24–48 h' })) }));
