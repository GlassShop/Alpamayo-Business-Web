/* Visor local del diseño de Alpamayo.
   Lee un archivo .dc.html (plantilla + estilos + lógica) y lo muestra con su interacción.
   Solo para revisar el diseño: el sitio real se construye en Astro (ver docs/). */
(function () {
  const HOLE = /\{\{\s*([\w.$]+)\s*\}\}/g;
  const WHOLE = /^\{\{\s*([\w.$]+)\s*\}\}$/;
  function get(scope, path) {
    let v = scope;
    for (const k of path.split('.')) { if (v == null) return undefined; v = v[k]; }
    return v;
  }
  function str(v) {
    if (v == null || v === false) return '';
    if (typeof v === 'object') return Object.entries(v).map(([k, x]) => k.replace(/[A-Z]/g, m => '-' + m.toLowerCase()) + ':' + x).join(';');
    return String(v);
  }
  function fill(s, scope) { return s.replace(HOLE, (_, p) => str(get(scope, p))); }
  function attach(el, type) {
    el._on = el._on || {};
    if (el._on[type]) return;
    el._on[type] = true;
    el.addEventListener(type, (e) => { const h = el._h && el._h[type]; if (typeof h === 'function') h(e); });
  }
  function build(node, scope, out) {
    if (node.nodeType === 3) { out.push(document.createTextNode(node.nodeValue.indexOf('{{') < 0 ? node.nodeValue : fill(node.nodeValue, scope))); return; }
    if (node.nodeType !== 1) return;
    if (node.localName === 'sc-for') {
      const list = get(scope, (node.getAttribute('list') || '').replace(/[{}\s]/g, '')) || [];
      const as = node.getAttribute('as') || 'item';
      list.forEach((item, i) => { const s2 = Object.assign({}, scope, { [as]: item, $index: i }); node.childNodes.forEach(c => build(c, s2, out)); });
      return;
    }
    const el = node.cloneNode(false);
    for (const a of Array.from(node.attributes)) {
      if (a.value.indexOf('{{') < 0) continue;
      const whole = a.value.match(WHOLE);
      if (a.name.startsWith('on')) {
        el.removeAttribute(a.name);
        if (whole) { el._h = el._h || {}; el._h[a.name.slice(2)] = get(scope, whole[1]); }
      } else if (a.name === 'ref') {
        el.removeAttribute('ref');
        if (whole) el._ref = get(scope, whole[1]);
      } else if (whole) {
        const v = get(scope, whole[1]);
        if (v == null || v === false) el.removeAttribute(a.name); else el.setAttribute(a.name, str(v));
      } else el.setAttribute(a.name, fill(a.value, scope));
    }
    if (el._h) Object.keys(el._h).forEach(t => attach(el, t));
    const kids = [];
    const src = node.localName === 'template' ? node.content : node;
    src.childNodes.forEach(c => build(c, scope, kids));
    kids.forEach(k => el.appendChild(k));
    out.push(el);
  }
  function morph(a, b) {
    if (a.nodeType !== b.nodeType || a.nodeName !== b.nodeName) { a.replaceWith(b); return b; }
    if (a.nodeType === 3) { if (a.nodeValue !== b.nodeValue) a.nodeValue = b.nodeValue; return a; }
    for (const at of Array.from(a.attributes)) if (!b.hasAttribute(at.name)) a.removeAttribute(at.name);
    for (const at of Array.from(b.attributes)) if (a.getAttribute(at.name) !== at.value) a.setAttribute(at.name, at.value);
    a._h = b._h; if (a._h) Object.keys(a._h).forEach(t => attach(a, t));
    a._ref = b._ref;
    morphKids(a, Array.from(b.childNodes));
    return a;
  }
  function morphKids(parent, next) {
    const cur = Array.from(parent.childNodes);
    next.forEach((n, i) => { if (i < cur.length) morph(cur[i], n); else parent.appendChild(n); });
    for (let i = next.length; i < cur.length; i++) cur[i].remove();
  }
  function refs(root) {
    root.querySelectorAll('*').forEach(el => { if (typeof el._ref === 'function' && el._refDone !== el._ref) { el._refDone = el._ref; el._ref(el); } });
  }
  function decode(b64) { return new TextDecoder().decode(Uint8Array.from(atob(b64), c => c.charCodeAt(0))); }
  function mount(root, source) {
    const doc = new DOMParser().parseFromString(source, 'text/html');
    const xdc = doc.querySelector('x-dc');
    const helmet = xdc.querySelector('helmet');
    if (helmet) helmet.childNodes.forEach(n => { if (n.nodeType === 1) document.head.appendChild(document.importNode(n, true)); });
    const script = doc.querySelector('script[data-dc-script]');
    const tpl = document.createElement('template');
    const clone = xdc.cloneNode(true);
    clone.querySelectorAll('helmet, script').forEach(n => n.remove());
    tpl.innerHTML = clone.innerHTML;
    let comp = null, queued = false;
    class DCLogic {
      constructor(props) { this.props = props || {}; this.state = {}; }
      setState(u) {
        const patch = typeof u === 'function' ? u(this.state, this.props) : u;
        this.state = Object.assign({}, this.state, patch);
        if (!queued) { queued = true; queueMicrotask(() => { queued = false; render(); }); }
      }
      forceUpdate() { render(); }
    }
    const Component = script ? new Function('DCLogic', script.textContent + '\n;return typeof Component !== "undefined" ? Component : null;')(DCLogic) : null;
    function render() {
      const vals = comp && comp.renderVals ? comp.renderVals() || {} : {};
      const out = [];
      tpl.content.childNodes.forEach(c => build(c, vals, out));
      morphKids(root, out);
      refs(root);
    }
    comp = Component ? new Component({}) : null;
    render();
    if (comp && comp.componentDidMount) comp.componentDidMount();
  }
  window.DCView = { mount, decode };
})();
