/* =========================================================
   Los Fieles del Neto XIV · Lista 2
   Todo lo que se puede editar fácilmente está aquí arriba.
   ========================================================= */

// Fecha y hora de inicio de la votación (hora de Lima). Ejemplo: "2026-12-04T08:00:00-05:00"
// Si la dejas vacía, la portada muestra "Fecha por confirmar".
const FECHA_VOTACION = "";
const HORAS_DE_VOTACION = 6;

// Titulares de la barra "Última hora"
const TITULARES = [
  "El Partido Comunista de Computación anuncia su apoyo a la Lista 2",
  "Teleco todavía no responde sobre el pago del muro",
  "Encuesta: el 100% de los encuestados (2) votará por la Lista 2",
  "El vicepresidente firma su sexto tratado durante una hora loca",
  "Arquitectura entrega los primeros planos de la Isla Computación",
  "Industrial denuncia el arancel del 200%; el gobierno responde: fake news",
  "Se agotan las gorras Make Computación Great Again"
];

// Lemas de la cinta roja
const LEMAS = ["Make Computación Great Again", "Lista 2", "Teleco pagará el muro", "Una isla para Computación"];

// Respuestas de la oficina de visas: [tipo, sello, mensaje]. Tipos: ok | wait | no
const VISAS = {
  "Derecho": ["ok", "Aprobada", "Tratado vigente: ustedes nos defienden ante el Comité Electoral y nosotros les hacemos la web."],
  "Arquitectura": ["ok", "Aprobada", "Bienvenidos a la isla que ustedes mismos diseñaron."],
  "Psicología": ["ok", "Aprobada", "Traigan la terapia post-parcial. La vamos a necesitar."],
  "Medicina": ["ok", "Aprobada", "Pasen directo. Y de paso, tómennos la presión."],
  "Comunicación": ["ok", "Aprobada", "Prensa acreditada para cubrir la campaña en vivo."],
  "Turismo y Hotelería": ["ok", "Aprobada", "El catering de la mañana deportiva entra primero."],
  "Ingeniería Industrial": ["wait", "Con arancel", "Visa aprobada con arancel del 200%. Pase por caja."],
  "Telecomunicaciones": ["no", "Denegada", "Primero paguen el muro."],
  "Ingeniería de Sistemas": ["wait", "En revisión", "Su caso será evaluado en la próxima fiesta. Tiempo estimado: de tres a cinco fiestas."],
  "Ingeniería Electrónica": ["wait", "En revisión", "Pueden visitar la isla si nos arreglan la torre Wi-Fi."],
  "Administración": ["wait", "En revisión", "El Departamento de Estado agenda una reunión que pudo ser un correo."],
  "Otra carrera": ["wait", "En revisión", "Hable con el vicepresidente. Seguro conoce a alguien de su carrera."]
};

// Generador de startups
const COMO = ["Uber", "Tinder", "Netflix", "Airbnb", "Rappi", "LinkedIn", "Spotify", "Duolingo"];
const PARA = ["fotocopias", "apuntes de cálculo", "tapers del comedor", "el ascensor", "sitios en el laboratorio", "cargadores prestados", "grupos de estudio", "excusas para faltar", "la cola del microondas", "jalados de Teleco"];
const VALOR = [
  "Valoración estimada: 3 millones de soles en créditos académicos",
  "Valoración estimada: un sticker y dos likes",
  "Valoración estimada: lo que cueste la isla",
  "Inversionistas interesados: el vicepresidente y un amigo de una fiesta",
  "Valoración estimada: 200% de arancel incluido",
  "Estado: pivot estratégico en curso"
];

/* ========================================================= */
{
  const $ = s => document.querySelector(s);
  const esc = t => String(t).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- barras animadas ---------- */
  const twice = arr => { const h = arr.map(t => `<span>${esc(t)}</span>`).join(""); return h + h; };
  $("#breaking").innerHTML = twice(TITULARES);
  $("#ribbon").innerHTML = twice(LEMAS.concat(LEMAS));

  /* ---------- menú móvil ---------- */
  const menu = $(".menu"), nav = $("#nav");
  const closeMenu = () => { menu.setAttribute("aria-expanded", "false"); nav.classList.remove("open"); };
  menu.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") !== "true";
    menu.setAttribute("aria-expanded", String(open)); nav.classList.toggle("open", open);
  });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("open")) { closeMenu(); menu.focus(); } });

  /* ---------- cuenta regresiva ---------- */
  const cd = $("#cd"), msg = $("#election-msg");
  const start = FECHA_VOTACION ? new Date(FECHA_VOTACION).getTime() : NaN;
  if (!isNaN(start)) {
    const end = start + HORAS_DE_VOTACION * 3600e3;
    const pad = n => String(n).padStart(2, "0");
    const tick = () => {
      const now = Date.now();
      if (now >= end) { cd.hidden = true; msg.hidden = false; msg.textContent = "¡Gracias por votar!"; return false; }
      if (now >= start) { cd.hidden = true; msg.hidden = false; msg.textContent = "¡Hoy se vota! Marca el 2"; return true; }
      let t = Math.floor((start - now) / 1000);
      cd.hidden = false; msg.hidden = true;
      $("#cd-d").textContent = pad(Math.floor(t / 86400)); t %= 86400;
      $("#cd-h").textContent = pad(Math.floor(t / 3600)); t %= 3600;
      $("#cd-m").textContent = pad(Math.floor(t / 60));
      $("#cd-s").textContent = pad(t % 60);
      return true;
    };
    if (tick()) { const timer = setInterval(() => { if (!tick()) clearInterval(timer); }, 1000); }
  }

  /* ---------- órdenes ejecutivas: encabezado, firma y filtros ---------- */
  const DEPTS = { seguridad: "Seguridad Nacional", economia: "Economía", bienestar: "Bienestar", exteriores: "Relaciones Exteriores" };
  const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const signature = seed => {
    const r = rng(seed * 97 + 13);
    let x = 6, d = `M${x},${30 + r() * 8}`;
    const peaks = 9 + Math.floor(r() * 5);
    for (let i = 0; i < peaks; i++) {
      x += 7 + r() * 6; d += ` L${x.toFixed(1)},${(4 + r() * 12).toFixed(1)}`;
      x += 4 + r() * 5; d += ` L${x.toFixed(1)},${(36 + r() * 12).toFixed(1)}`;
    }
    d += ` Q${(x + 14).toFixed(1)},${(20).toFixed(1)} ${(x + 6).toFixed(1)},50 T${Math.max(20, x - 120).toFixed(1)},52`;
    return d;
  };
  const orders = [...document.querySelectorAll(".order")];
  orders.forEach((el, i) => {
    const n = String(i + 1).padStart(2, "0");
    const head = document.createElement("div");
    head.className = "order-head";
    head.innerHTML = `<img src="img/emblema.svg" alt=""><div><span>${esc(DEPTS[el.dataset.dept] || "Gobierno estudiantil")}</span><b>Orden ejecutiva Nº ${n}</b></div>`;
    el.prepend(head);
    const sign = document.createElement("div");
    sign.className = "order-sign";
    sign.innerHTML = `<svg viewBox="0 0 170 56" aria-hidden="true"><path d="${signature(i + 1)}"/></svg><span>Firmado:<br>${esc(el.dataset.sign || "Presidente")}</span>`;
    el.append(sign);
    const path = sign.querySelector("path");
    const len = Math.ceil(path.getTotalLength ? path.getTotalLength() : 600);
    sign.style.setProperty("--len", len);
  });
  const signs = document.querySelectorAll(".order-sign");
  if (reduced || !("IntersectionObserver" in window)) signs.forEach(s => s.classList.add("on"));
  else {
    const io = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); } }), { threshold: .6 });
    signs.forEach(s => io.observe(s));
  }
  const chips = document.querySelectorAll(".chip");
  chips.forEach(c => {
    const f = c.dataset.f;
    c.querySelector("i").textContent = f === "todas" ? orders.length : orders.filter(o => o.dataset.dept === f).length;
    c.addEventListener("click", () => {
      chips.forEach(x => x.setAttribute("aria-pressed", String(x === c)));
      orders.forEach(o => { o.hidden = !(f === "todas" || o.dataset.dept === f); });
      document.querySelectorAll(".order:not([hidden]) .order-sign").forEach(s => s.classList.add("on"));
    });
  });

  /* ---------- oficina de visas ---------- */
  const sel = $("#visa-c");
  sel.innerHTML = Object.keys(VISAS).map(k => `<option>${esc(k)}</option>`).join("");
  $("#visa").addEventListener("submit", e => {
    e.preventDefault();
    const [type, stamp, text] = VISAS[sel.value];
    const st = $("#visa-stamp");
    st.className = "visa-stamp " + type; st.textContent = stamp;
    $("#visa-msg").textContent = text;
    $("#visa-out").hidden = false;
  });

  /* ---------- generador de startups ---------- */
  const pick = a => a[Math.floor(Math.random() * a.length)];
  let lastIdea = "";
  $("#idea-btn").addEventListener("click", () => {
    let idea;
    do { idea = `Es como ${pick(COMO)}, pero para ${pick(PARA)}.`; } while (idea === lastIdea);
    lastIdea = idea;
    $("#idea").textContent = idea;
    $("#idea-val").textContent = pick(VALOR);
  });

  /* ---------- gorra: ajuste de texto, vista previa y descarga ---------- */
  const SERIF = '"PT Serif", Georgia, serif';
  const measure = document.createElement("canvas").getContext("2d");
  const fitSize = (lines, max = 46, maxW = 350) => {
    let size = max;
    for (const l of lines) {
      if (!l) continue;
      measure.font = `700 ${max}px ${SERIF}`;
      const w = measure.measureText(l).width + l.length * 1;
      size = Math.min(size, Math.floor(max * maxW / Math.max(w, 1)));
    }
    return Math.max(18, Math.min(max, size));
  };
  const layout = (l1, l2) => {
    const lines = [l1, l2].filter(Boolean);
    const s = fitSize(lines);
    if (lines.length === 2) return { s, ys: [212 - s * 1.15 + s * .85, 212 + s * .85] };
    return { s, ys: [212 + s * .3] };
  };
  const applyCapText = (g, l1, l2) => {
    const t = g.querySelectorAll("text");
    const lines = [l1, l2].filter(Boolean);
    const { s, ys } = layout(l1, l2);
    t.forEach((el, i) => {
      if (i < lines.length) { el.textContent = lines[i]; el.setAttribute("y", ys[i].toFixed(1)); el.setAttribute("font-size", s); el.style.display = ""; }
      else el.style.display = "none";
    });
  };
  const up = t => t.trim().toLocaleUpperCase("es");
  const l1 = $("#l1"), l2 = $("#l2"), capSvg = $("#cap-svg"), capText = $("#cap-text");
  const capColor = () => (document.querySelector('input[name="cc"]:checked') || {}).value || "#d71936";
  const inkFor = c => c === "#f4f4f2" ? "#07265f" : "#ffffff";
  const renderCap = () => {
    const c = capColor();
    capSvg.style.color = c;
    capText.setAttribute("fill", inkFor(c));
    applyCapText(capText, up(l1.value), up(l2.value));
  };
  const renderAll = () => {
    document.querySelectorAll(".hero-cap .cap-text").forEach(g => applyCapText(g, "MAKE COMPUTACIÓN", "GREAT AGAIN"));
    renderCap();
  };
  [l1, l2].forEach(i => i.addEventListener("input", renderCap));
  document.querySelectorAll('input[name="cc"]').forEach(r => r.addEventListener("change", renderCap));
  document.querySelectorAll(".presets button").forEach(b => b.addEventListener("click", () => { l1.value = b.dataset.a; l2.value = b.dataset.b; renderCap(); }));
  renderAll();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(renderAll);

  const CAP = {
    crown: "M92,302 C92,150 196,64 300,64 C404,64 508,150 508,302 C400,330 200,330 92,302 Z",
    shadeL: "M92,302 C92,150 196,64 300,64 C226,82 168,160 156,318 C130,313 108,308 92,302 Z",
    shadeR: "M508,302 C508,150 404,64 300,64 C374,82 432,160 444,318 C470,313 492,308 508,302 Z",
    seams: "M156,318 C168,160 226,82 300,64 M444,318 C432,160 374,82 300,64",
    shine: "M220,88 C250,74 350,74 380,88",
    brim: "M40,300 C150,344 450,344 560,300 C552,352 436,388 300,390 C164,388 48,352 40,300 Z",
    brimEdge: "M40,300 C150,344 450,344 560,300",
    stitch: "M72,318 C180,356 420,356 528,318 M96,336 C190,370 410,370 504,336"
  };
  const star = (c, x, y, r) => {
    c.beginPath();
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; c.lineTo(x + rr * Math.cos(a), y + rr * Math.sin(a)); }
    c.closePath(); c.fill();
  };
  async function drawCap() {
    try { await Promise.all([document.fonts.load(`700 40px ${SERIF}`), document.fonts.load('800 40px "Barlow Condensed"')]); } catch (e) {}
    const W = 1200, H = 900, cv = document.createElement("canvas");
    cv.width = W; cv.height = H;
    const c = cv.getContext("2d");
    const bg = c.createLinearGradient(0, 0, W, H); bg.addColorStop(0, "#07265f"); bg.addColorStop(1, "#073ca4");
    c.fillStyle = bg; c.fillRect(0, 0, W, H);
    c.fillStyle = "rgba(255,255,255,.1)";
    for (let y = 40; y < H - 120; y += 90) for (let x = (y / 90 % 2) * 60 + 40; x < W; x += 120) star(c, x, y, 12);
    const glow = c.createRadialGradient(W / 2, 400, 0, W / 2, 400, 520); glow.addColorStop(0, "rgba(255,255,255,.28)"); glow.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = glow; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? "#ffffff" : "#d71936"; c.fillRect(0, H - 120 + i * 20, W, 20); }

    const col = capColor(), ink = inkFor(col);
    c.save(); c.translate(120, 50); c.scale(1.6, 1.6);
    c.fillStyle = "rgba(0,0,0,.25)"; c.beginPath(); c.ellipse(300, 396, 236, 14, 0, 0, Math.PI * 2); c.fill();
    const P = d => new Path2D(d);
    c.fillStyle = col; c.fill(P(CAP.crown));
    c.fillStyle = "rgba(0,0,0,.16)"; c.fill(P(CAP.shadeL));
    c.fillStyle = "rgba(0,0,0,.08)"; c.fill(P(CAP.shadeR));
    c.strokeStyle = "rgba(0,0,0,.22)"; c.lineWidth = 3; c.stroke(P(CAP.seams));
    c.strokeStyle = "rgba(255,255,255,.22)"; c.lineWidth = 10; c.lineCap = "round"; c.stroke(P(CAP.shine));
    c.fillStyle = "rgba(0,0,0,.3)"; [214, 386].forEach(x => { c.beginPath(); c.arc(x, 122, 6, 0, Math.PI * 2); c.fill(); });
    c.fillStyle = col; c.beginPath(); c.ellipse(300, 66, 24, 9, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = "rgba(0,0,0,.3)"; c.lineWidth = 2; c.stroke();
    c.fillStyle = col; c.fill(P(CAP.brim)); c.fillStyle = "rgba(0,0,0,.22)"; c.fill(P(CAP.brim));
    c.strokeStyle = "rgba(255,255,255,.25)"; c.lineWidth = 3; c.stroke(P(CAP.brimEdge));
    c.setLineDash([7, 6]); c.strokeStyle = "rgba(255,255,255,.35)"; c.lineWidth = 2.5; c.stroke(P(CAP.stitch)); c.setLineDash([]);
    const a = up(l1.value), b = up(l2.value), lines = [a, b].filter(Boolean);
    const { s, ys } = layout(a, b);
    c.font = `700 ${s}px ${SERIF}`; c.textAlign = "center"; c.fillStyle = ink;
    if ("letterSpacing" in c) c.letterSpacing = "1px";
    lines.forEach((t, i) => c.fillText(t, 300, ys[i]));
    c.restore();

    c.fillStyle = "#07265f"; c.font = '800 34px "Barlow Condensed", "Arial Narrow", sans-serif'; c.textAlign = "center";
    if ("letterSpacing" in c) c.letterSpacing = "4px";
    c.fillStyle = "#fff"; c.fillRect(W / 2 - 330, H - 104, 660, 64);
    c.fillStyle = "#07265f"; c.fillText("LOS FIELES DEL NETO XIV · LISTA 2", W / 2, H - 60);
    return cv;
  }
  $("#cap-form").addEventListener("submit", async e => {
    e.preventDefault();
    const btn = $("#cap-dl"), note = $("#cap-msg");
    if (!up(l1.value) && !up(l2.value)) { l1.focus(); note.textContent = "Escribe al menos una línea para tu gorra."; return; }
    btn.disabled = true; btn.textContent = "Bordando la gorra…";
    try {
      const cv = await drawCap();
      const blob = await new Promise((res, rej) => cv.toBlob(b => b ? res(b) : rej(new Error("sin imagen")), "image/png"));
      const url = URL.createObjectURL(blob);
      const slug = (up(l1.value) + "-" + up(l2.value)).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "gorra";
      const link = document.createElement("a"); link.href = url; link.download = `gorra-${slug}.png`;
      document.body.appendChild(link); link.click(); link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      note.textContent = "¡Gorra descargada! Revisa tu carpeta de descargas.";
    } catch (err) {
      note.textContent = "No se pudo generar la imagen aquí. Prueba desde la página publicada.";
    } finally {
      btn.disabled = false; btn.textContent = "Descargar mi gorra";
    }
  });
}
