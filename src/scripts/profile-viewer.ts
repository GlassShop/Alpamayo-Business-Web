/* Visor de perfiles en Canvas 2D: extruye el trazado real del catálogo y lo sombrea como metal.
   Portado de design/fuente/SerieVT62.dc.html. */
export interface Profile { w: number; h: number; len: number; sign: number; polys: [number, number][][] }
export interface Finish { rgb: [number, number, number]; gloss: number; spec: number; wood?: boolean }
type V3 = [number, number, number];

const norm = (v: V3): V3 => {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const rgb = (c: number[]) => `rgb(${c[0]},${c[1]},${c[2]})`;

export function createViewer(canvas: HTMLCanvasElement, profile: Profile, finish: Finish) {
  const g = canvas.getContext('2d')!;
  const still = document.documentElement.classList.contains('no-motion');
  let yaw = -0.75;
  let pitch = 0.38;
  let drag: { x: number; y: number; yaw: number; pitch: number } | null = null;
  let last = performance.now();
  let raf = 0;
  let visible = false;

  const light = norm([-0.45, 0.75, 0.55]);
  const light2 = norm([0.7, 0.2, 0.6]);
  const half = norm([light[0], light[1], light[2] + 1]);

  function draw() {
    const dpr = Math.min(2, devicePixelRatio || 1);
    const W = canvas.clientWidth;
    const H = canvas.clientHeight;
    if (!W || !H) return;
    if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
    }
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const bg = g.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#fbfbfc');
    bg.addColorStop(0.62, '#eef0f2');
    bg.addColorStop(1, '#e2e5e8');
    g.fillStyle = bg;
    g.fillRect(0, 0, W, H);

    const P = profile;
    const cx = P.w / 2;
    const cy = P.h / 2;
    const cyw = Math.cos(yaw), syw = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    const rot = (x: number, y: number, z: number): V3 => {
      const x1 = x * cyw + z * syw, z1 = -x * syw + z * cyw;
      return [x1, y * cp - z1 * sp, y * sp + z1 * cp];
    };
    const camZ = 700;
    // Encuadre al 85 %: se mide con los radios que ocupa el perfil en cualquier ángulo, así nunca toca el borde.
    const ancho = Math.hypot(P.w / 2, P.len / 2);
    const alto = Math.hypot(ancho, P.h / 2);
    const cerca = 1150 / (camZ - alto);
    const scale = (0.85 * Math.min(W / 2 / ancho, H / 2 / alto)) / (0.62 * cerca);
    const proj = (v: V3): [number, number] => {
      const k = 1150 / (camZ - v[2]);
      return [W / 2 + v[0] * scale * k * 0.62, H / 2 - v[1] * scale * k * 0.62];
    };

    // sombra en el piso
    const sh = g.createRadialGradient(W / 2, H * 0.8, 0, W / 2, H * 0.8, W * 0.36);
    sh.addColorStop(0, 'rgba(29,35,39,.20)');
    sh.addColorStop(1, 'rgba(29,35,39,0)');
    g.save();
    g.translate(W / 2, H * 0.8);
    g.scale(1, 0.18);
    g.translate(-W / 2, -H * 0.8);
    g.fillStyle = sh;
    g.beginPath();
    g.arc(W / 2, H * 0.8, W * 0.36, 0, Math.PI * 2);
    g.fill();
    g.restore();

    const z0 = -P.len / 2, z1 = P.len / 2;
    const faces: { pts: V3[]; n: V3; z: number }[] = [];
    for (const poly of P.polys) {
      for (let i = 0; i < poly.length; i++) {
        const a = poly[i]!, b = poly[(i + 1) % poly.length]!;
        const ax = a[0] - cx, ay = a[1] - cy, bx = b[0] - cx, by = b[1] - cy;
        const nx = (by - ay) * P.sign, ny = -(bx - ax) * P.sign;
        const nl = Math.hypot(nx, ny) || 1;
        const n = rot(nx / nl, ny / nl, 0);
        const pts = [rot(ax, ay, z0), rot(bx, by, z0), rot(bx, by, z1), rot(ax, ay, z1)];
        const mid: V3 = [(pts[0]![0] + pts[2]![0]) / 2, (pts[0]![1] + pts[2]![1]) / 2, (pts[0]![2] + pts[2]![2]) / 2];
        if (dot(n, norm([-mid[0], -mid[1], camZ - mid[2]])) > 0) faces.push({ pts, n, z: mid[2] });
      }
    }
    faces.sort((p, q) => p.z - q.z);

    const shade = (n: V3, k: number) => {
      const s = Math.pow(Math.max(0, dot(n, half)), finish.gloss) * finish.spec;
      const m = (0.5 + 0.22 * (0.5 + 0.5 * n[1]) + Math.max(0, dot(n, light)) * 0.38 + Math.max(0, dot(n, light2)) * 0.22) * k;
      return finish.rgb.map((c) => Math.max(0, Math.min(255, Math.round(c * m + 255 * s))));
    };
    for (const face of faces) {
      const p = face.pts.map(proj);
      const c0 = shade(face.n, 0.92);
      const gr = g.createLinearGradient(p[0]![0], p[0]![1], p[3]![0], p[3]![1]);
      gr.addColorStop(0, rgb(c0));
      gr.addColorStop(0.45, rgb(shade(face.n, 1.06)));
      gr.addColorStop(0.52, rgb(shade(face.n, 1.18)));
      gr.addColorStop(1, rgb(c0));
      if (finish.wood) for (let s = 0.04; s < 0.98; s += 0.07) gr.addColorStop(s, rgb(shade(face.n, Math.round(s * 100) % 3 ? 0.9 : 0.74)));
      g.fillStyle = gr;
      g.strokeStyle = rgb(c0);
      g.lineWidth = 0.6;
      g.beginPath();
      g.moveTo(p[0]![0], p[0]![1]);
      for (let i = 1; i < 4; i++) g.lineTo(p[i]![0], p[i]![1]);
      g.closePath();
      g.fill();
      g.stroke();
    }

    // tapa visible: la cara cortada, más clara
    const front = rot(0, 0, 1);
    const back = rot(0, 0, -1);
    const capZ = front[2] > back[2] ? z1 : z0;
    const capN = front[2] > back[2] ? front : back;
    g.beginPath();
    for (const poly of P.polys) {
      poly.forEach((pt, i) => {
        const q = proj(rot(pt[0] - cx, pt[1] - cy, capZ));
        if (i) g.lineTo(q[0], q[1]);
        else g.moveTo(q[0], q[1]);
      });
      g.closePath();
    }
    const k = Math.max(0.55, 0.75 + 0.35 * dot(capN, light));
    g.fillStyle = rgb([214, 217, 220].map((v) => Math.min(255, Math.round(v * k))));
    g.fill('evenodd');
    g.strokeStyle = 'rgba(29,35,39,.35)';
    g.lineWidth = 0.8;
    g.stroke();
  }

  // El bucle solo corre mientras el visor está en pantalla.
  function loop(t: number) {
    const dt = Math.min(0.05, (t - last) / 1000);
    last = t;
    if (!drag && !still) yaw += dt * 0.35;
    draw();
    if (visible) raf = requestAnimationFrame(loop);
  }
  const io = new IntersectionObserver(([e]) => {
    cancelAnimationFrame(raf);
    visible = !!e?.isIntersecting;
    last = performance.now();
    if (visible) raf = requestAnimationFrame(loop);
  });
  io.observe(canvas);

  const down = (e: PointerEvent) => {
    drag = { x: e.clientX, y: e.clientY, yaw, pitch };
    canvas.setPointerCapture(e.pointerId);
  };
  const move = (e: PointerEvent) => {
    if (!drag) return;
    yaw = drag.yaw + (e.clientX - drag.x) * 0.01;
    // Con el dedo solo se gira en horizontal, para no bloquear el desplazamiento de la página.
    if (e.pointerType !== 'touch') pitch = Math.max(-0.6, Math.min(1.2, drag.pitch - (e.clientY - drag.y) * 0.006));
  };
  const up = () => (drag = null);
  canvas.addEventListener('pointerdown', down);
  canvas.addEventListener('pointermove', move);
  canvas.addEventListener('pointerup', up);
  canvas.addEventListener('pointercancel', up);

  return {
    setProfile(p: Profile) { profile = p; draw(); },
    setFinish(f: Finish) { finish = f; draw(); },
    turn(dx: number) { yaw += dx; draw(); },
    destroy() { io.disconnect(); cancelAnimationFrame(raf); },
  };
}
