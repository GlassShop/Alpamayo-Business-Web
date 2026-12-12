import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { gsap } from 'gsap';

/** Paños del logo en 3D: llegan flotando, se ensamblan en el logo y se abren en una fachada de muro cortina. */
export function startHero(canvas: HTMLCanvasElement, host: HTMLElement): () => void {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  const cam = new THREE.PerspectiveCamera(32, 1, 0.1, 50); cam.position.set(0, 0, 11);
  const key = new THREE.DirectionalLight(0xffffff, 1.4); key.position.set(4, 5, 6); scene.add(key);

  const group = new THREE.Group(); scene.add(group);
  const red = new THREE.MeshPhysicalMaterial({ color: 0xec1420, metalness: 0.1, roughness: 0.12, clearcoat: 1, transparent: true, opacity: 0.92, envMapIntensity: 1.3 });
  const silver = new THREE.MeshPhysicalMaterial({ color: 0xc9cbd0, metalness: 0.6, roughness: 0.16, clearcoat: 1, transparent: true, opacity: 0.88, envMapIntensity: 1.4 });
  const glass = new THREE.MeshPhysicalMaterial({ color: 0xd6e8ef, metalness: 0.05, roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.62, envMapIntensity: 1.6 });
  const N = 12;
  const geo = new THREE.BoxGeometry(1, 1, 0.07);
  const panes: THREE.Mesh[] = [];
  const logo: { p: THREE.Vector3; s: THREE.Vector3; r: number }[] = [];
  const wall: { p: THREE.Vector3; s: THREE.Vector3; r: number }[] = [];
  for (let i = 0; i < N; i++) {
    const m = new THREE.Mesh(geo, i < 4 ? red : i % 2 ? silver : glass);
    panes.push(m); group.add(m);
    // logo: paños inclinados escalonados (rojo atrás, plateado delante)
    const c = i % 4, r = Math.floor(i / 4);
    logo.push({ p: new THREE.Vector3(-1.6 + c * 1.05 + r * 0.25, -0.6 + r * 0.9 + c * 0.22, r * 0.25), s: new THREE.Vector3(0.95, 1.5 - r * 0.15, 1), r: -0.24 });
    // fachada: cuadrícula 4 × 3
    wall.push({ p: new THREE.Vector3(-2.25 + c * 1.5, 1.35 - r * 1.35, 0), s: new THREE.Vector3(1.4, 1.25, 1), r: 0 });
  }
  const place = (m: THREE.Mesh, t: { p: THREE.Vector3; s: THREE.Vector3; r: number }) => { m.position.copy(t.p); m.scale.copy(t.s); m.rotation.z = t.r; };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  panes.forEach((m, i) => place(m, reduce ? logo[i] : { p: new THREE.Vector3((Math.random() - 0.5) * 14, (Math.random() - 0.5) * 9, -6 - Math.random() * 6), s: logo[i].s, r: Math.random() * 3 }));
  const sep = { v: 0 };
  const tl = gsap.timeline({ delay: 0.2 });
  if (!reduce) {
    panes.forEach((m, i) => {
      tl.to(m.position, { x: logo[i].p.x, y: logo[i].p.y, z: logo[i].p.z, duration: 2.2, ease: 'power3.out' }, i * 0.06);
      tl.to(m.rotation, { z: logo[i].r, duration: 2.2, ease: 'power3.out' }, i * 0.06);
    });
    // se abren en la fachada
    panes.forEach((m, i) => {
      tl.to(m.position, { x: wall[i].p.x, y: wall[i].p.y, z: wall[i].p.z, duration: 2.4, ease: 'power2.inOut' }, 4.2 + i * 0.05);
      tl.to(m.rotation, { z: 0, duration: 2.4, ease: 'power2.inOut' }, 4.2 + i * 0.05);
      tl.to(m.scale, { x: wall[i].s.x, y: wall[i].s.y, duration: 2.4, ease: 'power2.inOut' }, 4.2 + i * 0.05);
    });
  }
  const mouse = { x: 0, y: 0 };
  const onMove = (e: PointerEvent) => { mouse.x = (e.clientX / innerWidth - 0.5) * 2; mouse.y = (e.clientY / innerHeight - 0.5) * 2; };
  addEventListener('pointermove', onMove, { passive: true });
  const onScroll = () => { sep.v = Math.min(1, scrollY / (innerHeight * 0.9)); };
  addEventListener('scroll', onScroll, { passive: true });

  const resize = () => { const w = host.clientWidth, h = host.clientHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.position.z = w / h < 1 ? 15 : 11; cam.updateProjectionMatrix(); };
  resize(); const ro = new ResizeObserver(resize); ro.observe(host);

  let raf = 0, visible = true, t0 = performance.now();
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) loop(); }, { threshold: 0 }); io.observe(host);
  const loop = () => {
    raf = 0; if (!visible || document.hidden) return;
    const t = (performance.now() - t0) / 1000;
    // vida ambiental muy sutil + giro de 2–3° con el cursor + separación al hacer scroll
    group.rotation.y += (mouse.x * 0.05 - group.rotation.y) * 0.05;
    group.rotation.x += (mouse.y * 0.035 - group.rotation.x) * 0.05;
    panes.forEach((m, i) => { m.position.z += (Math.sin(t * 0.6 + i) * 0.0008); m.position.x += 0; });
    group.position.y = Math.sin(t * 0.5) * 0.06 + sep.v * 1.2; group.position.z = -sep.v * 2;
    renderer.render(scene, cam);
    raf = requestAnimationFrame(loop);
  };
  loop();
  document.addEventListener('visibilitychange', () => { if (!document.hidden && !raf) loop(); });
  return () => { cancelAnimationFrame(raf); visible = false; tl.kill(); ro.disconnect(); io.disconnect(); removeEventListener('pointermove', onMove); removeEventListener('scroll', onScroll); renderer.dispose(); geo.dispose(); };
}
