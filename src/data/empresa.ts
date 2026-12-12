export const empresa = {
  nombre: 'Vidriería Alpamayo',
  fundada: 1995,
  fundadores: 'Yrma Giraldo y Jorge Guillen',
  frase: 'Distribuidor mayorista de vidrio y aluminio para toda Áncash, con sede en Huaraz desde 1995.',
  telefono: '+51 960 389 601',
  whatsapp: '51960389601',
  correo: 'vidrieriaalpamayo@gmail.com',
  taller: 'Jr. Lucar y Torre 414, Huaraz',
  almacen: 'Los Libertadores 235, Huaraz',
  ciudad: 'Huaraz',
  region: 'Áncash',
  // [PENDIENTE: horario real del almacén]. Mientras no exista no se publica.
  horario: null as string | null,
  // Sin URL, el logo se muestra pero no enlaza. [PENDIENTE: URLs de Facebook y TikTok]
  redes: [
    { nombre: 'Facebook', url: '' },
    { nombre: 'Instagram', url: 'https://www.instagram.com/vidrieria_alpamayo' },
    { nombre: 'TikTok', url: '' },
  ],
  pagos: ['BCP', 'BBVA', 'Interbank', 'Banco de la Nación', 'Yape', 'Plin'],
  equipo: [
    { nombre: 'Yrma Giraldo', cargo: 'Fundadora y directora', foto: 'yrma-giraldo', grupo: 'direccion' },
    { nombre: 'Jorge Guillen', cargo: 'Fundador y director', foto: 'jorge-guillen', grupo: 'direccion' },
    { nombre: 'Jorge Giraldo', cargo: 'Jefe de proyectos', foto: 'jorge-giraldo', grupo: 'equipo' },
    { nombre: 'Yuri Guillen', cargo: 'Responsable comercial', foto: 'yuri-guillen', grupo: 'equipo' },
  ],
};

/** Enlace de WhatsApp con mensaje prellenado. */
export function waLink(mensaje: string): string {
  return `https://wa.me/${empresa.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}
export const MENSAJE_COTIZAR = 'Hola Alpamayo, quiero cotizar por mayor.';
/** Búsqueda de una sede en Google Maps. */
export function mapa(direccion: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(direccion + ', Áncash, Perú')}`;
}
