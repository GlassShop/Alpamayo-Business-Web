import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/** Visor 3D: sección del perfil (ancho × alto reales del catálogo, esquemática) extruida; se gira arrastrando. */
export function startViewer(canvas: HTMLCanvasElement, host: HTMLElement, ancho: number, alto: number) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  const cam = new THREE.PerspectiveCamera(30, 1, 1, 2000);
  const mat = new THREE.MeshStandardMaterial({ color: 0x8f9296, metalness: 0.85, roughness: 0.32 });
  const glass = new THREE.MeshPhysicalMaterial({ color: 0xd6e8ef, transparent: true, opacity: 0.45, roughness: 0.05, clearcoat: 1 });
  const root = new THREE.Group(); scene.add(root);
  const w = ancho, h = alto, t = Math.max(1.6, Math.min(w, h) * 0.07);
  // sección hueca con ala: contorno con hueco interior y una pestaña lateral
  const shape = new THREE.Shape();
  shape.moveTo(0, 0); shape.lineTo(w, 0); shape.lineTo(w, h); shape.lineTo(0, h); shape.lineTo(0, 0);
  const hole = new THREE.Path(); hole.moveTo(t, t); hole.lineTo(t, h - t); hole.lineTo(w - t, h - t); hole.lineTo(w - t, t); hole.lineTo(t, t); shape.holes.push(hole);
  const mkProfile = (len: number) => { const g = new THREE.ExtrudeGeometry(shape, { depth: len, bevelEnabled: false }); g.translate(-w / 2, -h / 2, -len / 2); return new THREE.Mesh(g, mat); };
  const perfil = new THREE.Group(); perfil.add(mkProfile(Math.max(w, h) * 1.6)); root.add(perfil);
  // ventana: cuatro tramos con un vidrio
  const ventana = new THREE.Group(); const L = 140, H = 100;
  const bars: [number, number, number, number, number][] = [[0, H / 2, L + w, 0, 0], [0, -H / 2, L + w, 0, 0], [-L / 2, 0, H, 0, Math.PI / 2], [L / 2, 0, H, 0, Math.PI / 2]];
  bars.forEach(([x, y, len, _z, rz]) => { const m = mkProfile(len); m.rotation.y = Math.PI / 2; const g = new THREE.Group(); g.add(m); g.position.set(x, y, 0); g.rotation.z = rz; g.scale.set(1, 1, 1); ventana.add(g); });
  const pane = new THREE.Mesh(new THREE.BoxGeometry(L - w, H - h, 1.2), glass); ventana.add(pane); ventana.visible = false; root.add(ventana);
  root.rotation.set(-0.4, 0.7, 0);
  scene.add(new THREE.DirectionalLight(0xffffff, 1.3).translateX(60).translateY(80).translateZ(100));
  let rx = -0.4, ry = 0.7, drag = false, lx = 0, ly = 0, auto = true;
  canvas.addEventListener('pointerdown', (e) => { drag = true; auto = false; lx = e.clientX; ly = e.clientY; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointerup', () => (drag = false));
  canvas.addEventListener('pointermove', (e) => { if (!drag) return; ry += (e.clientX - lx) * 0.01; rx += (e.clientY - ly) * 0.01; lx = e.clientX; ly = e.clientY; });
  let modo: 'perfil' | 'ventana' = 'perfil';
  const fit = () => {
    const wd = host.clientWidth, ht = host.clientHeight; if (!wd || !ht) return;
    renderer.setSize(wd, ht, false); cam.aspect = wd / ht;
    const sph = new THREE.Box3().setFromObject(modo === 'perfil' ? perfil : ventana).getBoundingSphere(new THREE.Sphere());
    const vf = (cam.fov * Math.PI) / 360, hf = Math.atan(Math.tan(vf) * cam.aspect);
    cam.position.set(0, 0, (sph.radius / Math.sin(Math.min(vf, hf))) * 0.95);
    cam.near = 1; cam.far = cam.position.z + sph.radius * 4; cam.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(fit); ro.observe(host); fit();
  let visible = true, raf = 0; new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) loop(); }).observe(host);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const loop = () => { raf = 0; if (!visible) return; if (auto && !reduce) { if (modo === 'ventana') { ry = 0.45 * Math.sin(performance.now() / 1800); rx = -0.25; } else ry += 0.004; } root.rotation.x += (rx - root.rotation.x) * 0.15; root.rotation.y += (ry - root.rotation.y) * 0.15; renderer.render(scene, cam); raf = requestAnimationFrame(loop); };
  loop();
  return {
    color: (c: string) => mat.color.set(c),
    modo: (m: 'perfil' | 'ventana') => { modo = m; perfil.visible = m === 'perfil'; ventana.visible = m === 'ventana'; fit(); },
  };
}
