// <olyric-shapes> — formes géométriques en lignes qui morphent (three.js, chargé à la volée)
// Repris du site Olyric (v26) : cercle → carré → triangle, en boucle.
// Attributs : theme (clair|nuit|gradient|sombre), shapes ("cercle,carré,triangle"), count, speed, spacing, beam, parallax, hold (s), morph (s)
// Propriété JS : el.scene = { x, y, ry, sp, sc } (cibles interpolées en douceur)
(function () {
  const BASE = (document.currentScript && document.currentScript.src) || location.href;
  const THEMES = {
    gradient: { lines: [[1, 1, 1], [1, 1, 1]], op: 0.32, beam: [1, 1, 1] },
    sombre: { lines: [[0.933, 0.133, 0.22], [0.749, 0.114, 0.404]], op: 0.55, beam: [1, 1, 1] },
    clair: { lines: [[0.12, 0.12, 0.12], [0.45, 0.46, 0.46]], op: 0.3, beam: [0.886, 0, 0.102] },
    nuit: { lines: [[0.92, 0.92, 0.94], [0.6, 0.6, 0.64]], op: 0.3, beam: [0.933, 0.133, 0.22] },
  };
  const SEG = 360, R = 2;
  const poly = (n, v0, k = 1) => (th) => {
    const a = (2 * Math.PI) / n;
    let d = (th - v0) % a; if (d < 0) d += a;
    return (R * k * Math.cos(Math.PI / n)) / Math.cos(d - Math.PI / n);
  };
  const D = Math.PI / 180;
  const SHAPES = [
    { name: 'cercle', r: () => R, p: () => 1 },
    { name: 'carré', r: poly(4, 45 * D, 1.12), p: () => 1 },
    { name: 'triangle', r: poly(3, 90 * D, 1.3), p: () => 1 },
    { name: 'pyramide', r: poly(4, 45 * D, 1.25), p: (k) => Math.max(0.001, k) },
    { name: 'hexagone', r: poly(6, 90 * D, 1.05), p: () => 1 },
    { name: 'sphère', r: () => R * 1.05, p: (k) => Math.sqrt(Math.max(0.0004, 1 - (2 * k - 1) * (2 * k - 1))) },
    { name: 'octaèdre', r: poly(4, 90 * D, 1.2), p: (k) => Math.max(0.001, 1 - Math.abs(2 * k - 1)) },
  ];
  const VERT = `attribute float aT; varying float vT;
    void main(){ vT=aT; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`;
  const FRAG = `uniform float uHead,uPulse,uFade,uOp; uniform vec3 uColor,uBeam; uniform vec4 uSide; varying float vT;
    void main(){
      if(vT>uHead) discard;
      float d=uPulse-vT; if(d<-0.5) d+=1.0; if(d>0.5) d-=1.0;
      float beam = d>=0.0 ? exp(-d*55.0) : exp(d*900.0);
      float sd = (vT<0.125||vT>0.875) ? uSide.x : (vT<0.375 ? uSide.y : (vT<0.625 ? uSide.z : uSide.w));
      float a = clamp(uOp + beam*0.95 + sd*0.8, 0.0, 1.0) * uFade;
      vec3 c = mix(uColor, uBeam, clamp(beam*1.2,0.0,1.0));
      c = mix(c, vec3(0.886,0.0,0.102), sd);
      gl_FragColor=vec4(c,a);
    }`;
  const PVERT = `attribute float aA; varying float vA; uniform float uSize;
    void main(){ vA=aA; vec4 mv=modelViewMatrix*vec4(position,1.0); gl_PointSize=uSize*(10.0/-mv.z); gl_Position=projectionMatrix*mv; }`;
  const PFRAG = `uniform vec3 uBeam; varying float vA;
    void main(){ float r=length(gl_PointCoord-0.5)*2.0; float g=exp(-r*r*5.0); if(g<0.01) discard; gl_FragColor=vec4(uBeam, g*vA); }`;
  const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const num = (el, n, d) => { const v = parseFloat(el.getAttribute(n)); return isNaN(v) ? d : v; };

  class OlyricShapes extends HTMLElement {
    static get observedAttributes() { return ['theme', 'spacing']; }
    set scene(v) { this._tg = Object.assign(this._tg || { x: 0, y: 0, ry: 0, sp: 1, sc: 1 }, v); }
    get scene() { return this._tg; }
    // côté du carré qui s'allume en rouge : p = haut, m = droite, x = bas, a = gauche ('' = aucun)
    set side(v) { this._sideT = v || ''; }
    get side() { return this._sideT || ''; }
    get shapeName() { return this._S[this._a || 0].name; }
    connectedCallback() {
      this.style.display = 'block';
      if (!this.style.position) this.style.position = 'absolute';
      if (!this.style.inset) this.style.inset = '0';
      if (this._started) {
        // élément déplacé dans le DOM : disconnectedCallback a arrêté la boucle, on la relance
        if (this._loop && !this._reduce) {
          cancelAnimationFrame(this._raf);
          this._last = performance.now();
          this._raf = requestAnimationFrame(this._loop);
          if (this._onMove) window.addEventListener('pointermove', this._onMove, { passive: true });
          if (this._ro) { this._ro.observe(this); this._resize(); }
        }
        return;
      }
      this._started = true;
      const want = (this.getAttribute('shapes') || 'cercle,carré,triangle').split(',').map((s) => s.trim());
      this._S = want.map((n) => SHAPES.find((s) => s.name === n)).filter(Boolean);
      if (this._S.length < 1) this._S = SHAPES.slice(0, 3);
      import(new URL('three.module.js', BASE).href).then((T) => this._init(T)).catch(() => {});
    }
    disconnectedCallback() { cancelAnimationFrame(this._raf); this._ro && this._ro.disconnect(); this._onMove && window.removeEventListener('pointermove', this._onMove); }
    attributeChangedCallback(n) { if (!this._lines) return; if (n === 'theme') this._applyTheme(); this._dirty = true; }
    _init(T) {
      this._T = T;
      let r;
      try { r = this._renderer = new T.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { return; }
      r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
      r.setClearColor(0, 0);
      r.domElement.style.cssText = 'display:block;width:100%;height:100%';
      this.appendChild(r.domElement);
      this._scene = new T.Scene();
      this._cam = new T.PerspectiveCamera(40, 1, 0.1, 100);
      this._group = new T.Group();
      this._scene.add(this._group);
      this._tg = this._tg || { x: 0, y: 0, ry: 0, sp: 1, sc: 1 };
      this._st = Object.assign({}, this._tg);
      const n = (this._n = Math.max(1, parseInt(this.getAttribute('count')) || 36));
      this._pGeo = new T.BufferGeometry();
      this._pGeo.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3));
      this._pGeo.setAttribute('aA', new T.BufferAttribute(new Float32Array(n), 1));
      this._pMat = new T.ShaderMaterial({ vertexShader: PVERT, fragmentShader: PFRAG, transparent: true, depthWrite: false,
        uniforms: { uSize: { value: 9 }, uBeam: { value: new T.Color() } } });
      this._group.add(new T.Points(this._pGeo, this._pMat));
      this._lines = [];
      for (let i = 0; i < n; i++) {
        const geo = new T.BufferGeometry();
        geo.setAttribute('position', new T.BufferAttribute(new Float32Array((SEG + 1) * 3), 3));
        const at = new Float32Array(SEG + 1);
        for (let k = 0; k <= SEG; k++) at[k] = k / SEG;
        geo.setAttribute('aT', new T.BufferAttribute(at, 1));
        const mat = new T.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false,
          uniforms: { uHead: { value: 0 }, uPulse: { value: 0 }, uFade: { value: 1 }, uOp: { value: 0.3 },
            uColor: { value: new T.Color() }, uBeam: { value: new T.Color() }, uSide: { value: new T.Vector4() } } });
        const line = new T.Line(geo, mat);
        line.frustumCulled = false;
        this._group.add(line);
        this._lines.push({ geo, mat, i, k: n > 1 ? i / (n - 1) : 0.5, birth: 0.3 + i * (1.6 / n), poff: (i * 0.618) % 1 });
      }
      this._a = 0; this._b = this._S.length > 1 ? 1 : 0; this._phase = 0; this._dirty = true;
      this._applyTheme();
      this._mx = this._my = this._sx = this._sy = 0;
      this._onMove = (e) => {
        const b = this.getBoundingClientRect();
        this._mx = Math.max(-1, Math.min(1, (e.clientX - (b.left + b.width / 2)) / (window.innerWidth * 0.35)));
        this._my = Math.max(-1, Math.min(1, (e.clientY - (b.top + b.height / 2)) / (window.innerHeight * 0.45)));
      };
      window.addEventListener('pointermove', this._onMove, { passive: true });
      this._ro = new ResizeObserver(() => this._resize());
      this._ro.observe(this);
      this._resize();
      this._last = performance.now(); this._time = 0;
      const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      const loop = (now) => {
        this._raf = requestAnimationFrame(loop);
        if (document.hidden || !this._vis) { this._last = now; return; }
        const dt = Math.min(0.05, (now - this._last) / 1000) * num(this, 'speed', 1);
        this._last = now; this._time += dt;
        this._tick(this._time, dt);
      };
      this._loop = loop; this._reduce = reduce;
      this._vis = true;
      if ('IntersectionObserver' in window) {
        this._io = new IntersectionObserver((es) => { this._vis = es[es.length - 1].isIntersecting; });
        this._io.observe(this);
      }
      if (reduce) { this._time = 4; this._tick(4, 0); return; }
      this._raf = requestAnimationFrame(loop);
    }
    _applyTheme() {
      const th = THEMES[this.getAttribute('theme')] || THEMES.clair;
      this._lines.forEach((L) => {
        const a = th.lines[0], b = th.lines[1], k = L.k;
        L.mat.uniforms.uColor.value.setRGB(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k);
        L.mat.uniforms.uBeam.value.setRGB(...th.beam);
        L.mat.uniforms.uOp.value = th.op * (1 - k * 0.5);
      });
      this._pMat.uniforms.uBeam.value.setRGB(...th.beam);
    }
    _build(e) {
      const A = this._S[this._a], B = this._S[this._b], sp = num(this, 'spacing', 6);
      this._lines.forEach((L) => {
        const pos = L.geo.attributes.position.array;
        const s = A.p(L.k) + (B.p(L.k) - A.p(L.k)) * e, z = (0.5 - L.k) * sp;
        for (let j = 0; j <= SEG; j++) {
          const th = Math.PI / 2 - (j / SEG) * Math.PI * 2;
          const r = (A.r(th) + (B.r(th) - A.r(th)) * e) * s;
          pos[j * 3] = Math.cos(th) * r; pos[j * 3 + 1] = Math.sin(th) * r; pos[j * 3 + 2] = z;
        }
        L.geo.attributes.position.needsUpdate = true;
      });
    }
    _tick(t, dt) {
      const hold = num(this, 'hold', 3.2), morph = num(this, 'morph', 1.8);
      this._phase += dt;
      let e = 0;
      if (this._S.length > 1 && this._phase > hold) {
        const m = (this._phase - hold) / morph;
        if (m >= 1) { this._a = this._b; this._b = (this._b + 1) % this._S.length; this._phase = 0; e = 0; this._dirty = true; }
        else { e = ease(m); this._dirty = true; }
      }
      if (this._dirty) { this._build(e); this._dirty = false; }
      this._sx += (this._mx - this._sx) * 0.06; this._sy += (this._my - this._sy) * 0.06;
      const st = this._st, tg = this._tg, px = num(this, 'parallax', 0.6);
      for (const k in tg) st[k] += (tg[k] - st[k]) * 0.035;
      this._group.position.set(st.x, st.y, 0);
      this._group.scale.set(st.sc, st.sc, st.sc * st.sp);
      this._group.rotation.y = -0.6 + st.ry + t * num(this, 'spin', 0.08) + this._sx * 0.4 * px;
      this._group.rotation.x = 0.3 + Math.sin(t * 0.07) * 0.08 + this._sy * 0.22 * px;
      this._pMat.uniforms.uSize.value = num(this, 'beam', 9);
      const TG = { p: [1, 0, 0, 0], m: [0, 1, 0, 0], x: [0, 0, 1, 0], a: [0, 0, 0, 1] }[this._sideT] || [0, 0, 0, 0];
      const sd = (this._sd = this._sd || [0, 0, 0, 0]);
      for (let i = 0; i < 4; i++) sd[i] += (TG[i] - sd[i]) * 0.1;
      this._lines.forEach((L) => L.mat.uniforms.uSide.value.set(sd[0], sd[1], sd[2], sd[3]));
      const pPos = this._pGeo.attributes.position.array, pA = this._pGeo.attributes.aA.array;
      this._lines.forEach((L, idx) => {
        const u = L.mat.uniforms, age = t - L.birth;
        const head = age <= 0 ? 0 : Math.min(1, ease(Math.min(1, age / 2.4)));
        const pulse = (t / 3.2 + L.poff) % 1;
        u.uHead.value = head <= 0 ? -1 : head; u.uPulse.value = pulse;
        const pk = Math.round(Math.min(pulse, head) * SEG), arr = L.geo.attributes.position.array;
        const q = Math.max(0, Math.min(SEG, pk || 0)) * 3;
        pPos[idx * 3] = arr[q] || 0; pPos[idx * 3 + 1] = arr[q + 1] || 0; pPos[idx * 3 + 2] = arr[q + 2] || 0;
        pA[idx] = head > 0 && pulse <= head ? 0.9 : 0;
      });
      this._pGeo.attributes.position.needsUpdate = true;
      this._pGeo.attributes.aA.needsUpdate = true;
      this._renderer.render(this._scene, this._cam);
    }
    _resize() {
      const w = this.clientWidth || 1, h = this.clientHeight || 1;
      this._renderer.setSize(w, h, false);
      this._cam.aspect = w / h;
      this._cam.position.set(0, 0, w / h < 1 ? 17 : 13);
      this._cam.lookAt(0, 0, 0);
      this._cam.updateProjectionMatrix();
    }
  }
  if (!customElements.get('olyric-shapes')) customElements.define('olyric-shapes', OlyricShapes);
})();
