/** Cambia el acabado de la ventana realista (componente WindowScene). */
export function setFinish(root: ParentNode, finish: { id: string; color: string; name: string }) {
  const scene = root.querySelector<HTMLElement>('.wscene');
  if (!scene) return;
  scene.style.setProperty('--prof', finish.color);
  scene.classList.toggle('wood', finish.id === 'maderacor');
  scene.setAttribute('aria-label', `Ventana corrediza VT-62 en ${finish.name}`);
  const label = scene.querySelector('[data-color-name]');
  if (label) label.textContent = finish.name;
}
