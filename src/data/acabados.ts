export const acabados: Record<string, { nombre: string; tipo: string; color: string; detalle: string; nuevo?: boolean }> = {
  'euro-mate': { nombre: 'Euro mate', tipo: 'Anodizado', color: '#b3b3b5', detalle: 'Anodizado · 13–14 micras' },
  'negro-mate': { nombre: 'Negro mate', tipo: 'Anodizado', color: '#2a2d30', detalle: 'Anodizado · 13–14 micras' },
  'euro-white': { nombre: 'Euro white', tipo: 'Pintura electrostática', color: '#f2f2ef', detalle: 'Pintura electrostática · 50–70 micras' },
  'euro-black': { nombre: 'Euro black', tipo: 'Pintura electrostática', color: '#17191b', detalle: 'Pintura electrostática · 50–70 micras' },
  maderacor: { nombre: 'Maderacor', tipo: 'Pintura electrostática, tacto madera', color: '#8a5a36', detalle: 'Pintura electrostática · 50–70 micras' },
  'grafito-europeo': { nombre: 'Grafito Europeo', tipo: 'Pintura electrostática', color: '#4a4f55', detalle: 'Pintura electrostática · Nuevo', nuevo: true },
};
