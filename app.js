{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const bi = (o, tag = "p") => `<${tag} class="en">${o.en}</${tag}><${tag} class="te">${o.te}</${tag}>`;
const inr = n => "₹" + Math.round(n).toLocaleString("en-IN");
const KEY = "munduchoopu1";

let S = { lang: "both", done: {}, checks: {}, stock: "", saved: [], qi: 0, qans: {}, calc: { cap: 100000, rk: 1, en: 500, sl: 470, mp: 20 } };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const load = d => {
  let ls = null;
  try { ls = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) {}
  const src = d && Object.keys(d).length ? d : ls;
  if (src) S = Object.assign(S, src, { calc: Object.assign({}, S.calc, src.calc || {}) });
};

/* ---------- language ---------- */
function setLang(l) {
  S.lang = l;
  document.body.className = "l-" + l;
  for (const b of document.querySelectorAll(".seg button")) b.setAttribute("aria-pressed", b.dataset.l === l);
  save();
}

/* ---------- routing ---------- */
const views = ["home", "learn", "movers", "setups", "track", "check", "practice", "risk"];
function route() {
  const h = location.hash.slice(1);
  const v = views.includes(h) ? h : "home";
  for (const s of document.querySelectorAll("section[data-v]")) s.classList.toggle("on", s.dataset.v === v);
  for (const a of document.querySelectorAll("#nav a, #tabbar a")) {
    const on = a.getAttribute("href") === "#" + v;
    if (on) { a.setAttribute("aria-current", "page"); if (a.closest("#nav") && a.offsetParent) a.scrollIntoView({ block: "nearest", inline: "nearest" }); }
    else a.removeAttribute("aria-current");
  }
  if (views.includes(h)) window.scrollTo({ top: 0, behavior: "instant" });
  if (v === "home") draw();
}

/* ---------- home ---------- */
function home() {
  const figs = [
    ["Over ₹4.45 lakh cr", "pulled out of Indian stocks by foreign investors in 2026, as of mid-October", "https://www.5paisa.com/blog/fii-outflows-4-45-lakh-crore-dii-buying-2026"],
    ["₹96,169 cr", "estimated buying by mutual funds in November 2026 alone", "https://insights.dsij.in/dsijarticledetail/mutual-funds-estimated-buying-hits-96169-crore-in-november-tech-mahindra-tops-the-list-60977"],
    ["Over 300%", "rise in Cupid in 2026, the year's top Nifty 500 gainer, after guidance was raised", "https://www.5paisa.com/blog/2026-biggest-stock-market-winners-18-multibaggers-returns-335-key-reasons-behind-rally"]
  ];
  $("figs").innerHTML = figs.map(f => `<div class="fig"><b>${f[0]}</b><span>${f[1]}. <a href="${f[2]}">Source</a></span></div>`).join("");
  const path = [
    ["learn", "1. Learn", { en: "How price moves, who the big players are and what footprints they leave.", te: "ధర ఎలా కదులుతుంది, పెద్ద ఆటగాళ్ళు ఎవరు, వాళ్ళు ఏ అడుగుజాడలు వదులుతారు." }],
    ["movers", "2. Study 42 real cases", { en: "8 kinds of situations, each with at least 5 real 2025 and 2026 examples: chart, decision point and the news that moved it, date by date.", te: "8 రకాల పరిస్థితులు, ప్రతిదానికి కనీసం 5 నిజమైన 2025, 2026 ఉదాహరణలు: chart, నిర్ణయ సమయం, తేదీల వారీగా వార్తలు." }],
    ["setups", "3. Find a setup", { en: "The 5 best setups from our cases, what to skip, and 2 prompts to copy into any AI.", te: "మన cases నుంచి 5 ఉత్తమ setups, ఏవి వదిలేయాలి, ఏ AI లో అయినా paste చేయగల 2 prompts." }],
    ["track", "4. Track the money", { en: "Free places to see bulk deals, fund portfolios and shareholding, and how late each is.", te: "Bulk deals, fund portfolios, shareholding ఉచితంగా చూసే చోట్లు, ఒక్కొక్కటి ఎంత ఆలస్యం." }],
    ["check", "5. Check a stock", { en: "A scored checklist that also catches red flags.", te: "Red flags ని కూడా పట్టుకునే score తో checklist." }],
    ["practice", "6. Practise", { en: "14 concept questions and 42 real case drills: what would you do, what happened, and the lesson.", te: "14 concept ప్రశ్నలు, 42 నిజమైన case drills: మీరు ఏమి చేస్తారు, ఏమి జరిగింది, పాఠం ఏమిటి." }],
    ["risk", "7. Size it safely", { en: "Position size calculator and the rules that keep you in the game.", te: "Position size calculator, మిమ్మల్ని ఆటలో నిలబెట్టే నియమాలు." }]
  ];
  $("path").innerHTML = path.map(p => `<a class="card go" href="#${p[0]}"><h3><span class="num">${p[1].split(". ")[0]}</span>${p[1].split(". ")[1]}</h3>${bi(p[2])}</a>`).join("");
}

/* hero chart: drawn at its own width */
const series = (() => {
  let s = 7; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const p = [], v = [];
  let x = 100;
  for (let i = 0; i < 64; i++) {
    let vol;
    if (i < 8) { x -= 1.6 + r() * 1.2; vol = 1 + r() * 0.5; }
    else if (i < 36) { x += (r() - 0.5) * 2.6 + (82 - x) * 0.08; vol = 0.55 + r() * 0.35 - (i > 28 ? 0.15 : 0); }
    else if (i === 36) { x += 7; vol = 3.1; }
    else if (i < 50) { x += 1.3 + (r() - 0.35) * 2; vol = 1.1 + r() * 0.7; }
    else if (i < 53) { x -= 1.4 + r(); vol = 0.7; }
    else { x += 2.4 + r() * 2.2; vol = 1.6 + (i - 52) * 0.22 + r() * 0.4; }
    p.push(x); v.push(vol);
  }
  return { p, v };
})();
function draw() {
  const svg = $("chart"); if (!svg || !svg.clientWidth) return;
  const W = svg.clientWidth, H = svg.clientHeight, ink = "#dff1f7", acc = "#ff2e7e", up = "#36d690";
  const n = series.p.length, top = 34, ph = H * 0.62, vb = H - 22, vh = H * 0.2;
  const min = Math.min(...series.p) - 2, max = Math.max(...series.p) + 2;
  const X = i => 8 + i * (W - 16) / (n - 1), Y = y => top + (max - y) / (max - min) * (ph - top);
  const base = series.p.slice(8, 36), bTop = Math.max(...base), bLow = Math.min(...base);
  const narrow = W < 520, fs = narrow ? 12 : 14;
  let g = `<defs><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${up}" stop-opacity=".38"/><stop offset="1" stop-color="${up}" stop-opacity="0"/></linearGradient></defs>`;
  g += `<rect x="${X(8)}" y="${Y(bTop) - 4}" width="${X(35) - X(8)}" height="${Y(bLow) - Y(bTop) + 8}" fill="${ink}" opacity=".08" rx="6"/>`;
  g += `<line x1="${X(8)}" x2="${X(46)}" y1="${Y(bTop)}" y2="${Y(bTop)}" stroke="${ink}" stroke-dasharray="4 4" opacity=".5"/>`;
  const vmax = Math.max(...series.v), bw = Math.max(2, (W - 16) / n - 2);
  series.v.forEach((v, i) => { g += `<rect x="${X(i) - bw / 2}" y="${vb - v / vmax * vh}" width="${bw}" height="${v / vmax * vh}" fill="${i === 36 ? acc : ink}" opacity="${i === 36 ? 1 : 0.22}" rx="1.5"/>`; });
  const line = series.p.map((y, i) => (i ? "L" : "M") + X(i).toFixed(1) + " " + Y(y).toFixed(1)).join("");
  g += `<path d="${line} L${X(n - 1)} ${ph} L${X(0)} ${ph}Z" fill="url(#hg)"/>`;
  g += `<path d="${line}" pathLength="1" class="ln" fill="none" stroke="${up}" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/>`;
  const t = (x, y, s, a = "start", w = 600) => `<text x="${x}" y="${y}" font-size="${fs}" font-weight="${w}" fill="${ink}" text-anchor="${a}" font-family="Inter,sans-serif">${s}</text>`;
  g += t(X(9), Y(bLow) + 6 + fs + 4, narrow ? "Quiet base: funds accumulate" : "Quiet base: volume dries up, funds accumulate");
  g += `<circle cx="${X(36)}" cy="${Y(series.p[36])}" r="11" fill="${acc}" opacity=".25"/><circle cx="${X(36)}" cy="${Y(series.p[36])}" r="5.5" fill="${acc}" stroke="#06222e" stroke-width="2"/>`;
  const bl = "Breakout, 3x volume", fits = X(36) + 8 + bl.length * fs * 0.58 < W;
  g += t(fits ? X(36) + 8 : X(36) - 8, Y(series.p[36]) + fs + 6, bl, fits ? "start" : "end");
  const i30 = 49, iend = n - 1;
  g += `<circle cx="${X(i30)}" cy="${Y(series.p[i30])}" r="4.5" fill="${up}" stroke="#06222e" stroke-width="2"/><circle cx="${X(iend)}" cy="${Y(series.p[iend])}" r="4.5" fill="${up}" stroke="#06222e" stroke-width="2"/>`;
  g += t(X(i30) - 6, Y(series.p[i30]) - 9, "+30%", "end", 700);
  g += t(X(iend), top - 12, "+45% climax", "end", 700);
  g += t(8, H - 4, "Volume", "start", 400);
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.innerHTML = g;
}
const ro = new ResizeObserver(draw); ro.observe($("chart"));

/* ---------- learn ---------- */
function learn() {
  $("lessons").innerHTML = D.lessons.map((l, i) => { const x = D.lx && D.lx[l.id]; return `
   <details id="d-${l.id}"${i === 0 ? " open" : ""}>
    <summary><span class="pill">${l.level}</span><span class="t"><b>${l.title.en}</b><span class="te tl">${l.title.te}</span></span><span class="pill done" data-dn="${l.id}" hidden>Done</span></summary>
    <div class="body">
     ${x ? `<div class="short"><p class="lab">In short <span class="te">· సంక్షిప్తంగా</span></p>${bi(x.s)}</div>` : ""}
     <ul class="pts">${l.points.map(p => `<li><span class="en">${p.en}</span> <span class="te">${p.te}</span></li>`).join("")}</ul>
     ${x ? `<div class="ex"><p class="lab">Example <span class="te">· ఉదాహరణ</span></p>${bi(x.ex)}</div>
     <div class="words"><p class="lab">Words to know <span class="te">· తెలుసుకోవాల్సిన పదాలు</span></p><dl>${x.w.map(w => `<dt>${w[0]}</dt><dd>${bi(w[1])}</dd>`).join("")}</dl></div>
     <div class="kp lkp"><p class="lab">Key points: what we learned <span class="te">· ఈ పాఠంలో నేర్చుకున్నది</span></p>
      <ol>${x.k.map(k => `<li><span class="en">${k.en}</span> <span class="te">${k.te}</span></li>`).join("")}</ol>
      <div class="key"><span class="lab">Remember</span> ${bi(l.key)}</div></div>` : `<div class="key">${bi(l.key)}</div>`}
     <p style="margin-top:12px"><button class="btn ghost" data-mark="${l.id}"></button></p>
    </div>
   </details>`; }).join("");
  $("lessons").addEventListener("click", e => {
    const b = e.target.closest("[data-mark]"); if (!b) return;
    const id = b.dataset.mark; S.done[id] = !S.done[id]; save(); learnState();
  });
  learnState();
}
function learnState() {
  const n = D.lessons.filter(l => S.done[l.id]).length;
  $("lprog").style.width = (n / D.lessons.length * 100) + "%";
  $("lcount").textContent = `${n} of ${D.lessons.length} lessons done`;
  for (const b of document.querySelectorAll("[data-mark]")) b.textContent = S.done[b.dataset.mark] ? "Mark as not done" : "Mark as done";
  for (const p of document.querySelectorAll("[data-dn]")) p.hidden = !S.done[p.dataset.dn];
}

/* ---------- candlestick lesson (illustration) ---------- */
const C15 = (() => {
  let s = 11; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const bars = []; let p = 100; const days = 252, per = 25;
  for (let d = 0; d < days; d++) {
    const drift = d < 60 ? -0.25 : d < 200 ? (78 - p) * 0.004 : d === 200 ? 1.4 : d < 252 ? 0.12 : 0;
    const vol = d < 200 ? 0.8 : 1.2;
    for (let k = 0; k < per; k++) {
      const o = p; p = Math.max(5, p + drift / per * 4 + (r() - 0.5) * vol + (d === 200 && k < 6 ? 0.5 : 0));
      const h = Math.max(o, p) + r() * vol * 0.6, l = Math.min(o, p) - r() * vol * 0.6;
      bars.push({ d, k, o, h, l, c: p, v: (d >= 200 ? 2 : d > 170 ? 0.6 : 1) * (0.6 + r()) * (d === 200 ? 3 : 1) });
    }
  }
  return bars;
})();
function agg(key) {
  const m = new Map();
  for (const b of C15) { const g = key(b); const x = m.get(g); if (!x) m.set(g, { o: b.o, h: b.h, l: b.l, c: b.c, v: b.v }); else { x.h = Math.max(x.h, b.h); x.l = Math.min(x.l, b.l); x.c = b.c; x.v += b.v; } }
  return [...m.values()];
}
const TFDATA = {
  "15m": () => C15.filter(b => b.d >= 199 && b.d <= 200),
  "30m": () => agg(b => b.d * 100 + (b.k >> 1)).slice(-13 * 4),
  "1d": () => agg(b => b.d).slice(-60),
  "1w": () => agg(b => Math.floor(b.d / 5)),
  "1mo": () => agg(b => Math.floor(b.d / 21))
};
let curTf = "1d";
function drawCandles() {
  const svg = $("cchart"); if (!svg || !svg.clientWidth) return;
  const W = svg.clientWidth, H = svg.clientHeight, B = TFDATA[curTf](), n = B.length;
  const top = 12, ph = H * 0.72, vb = H - 4, vh = H * 0.2;
  const hi = Math.max(...B.map(b => b.h)), lo = Math.min(...B.map(b => b.l)), vmax = Math.max(...B.map(b => b.v));
  const step = (W - 8) / n, bw = Math.max(1.5, step * 0.62), Y = v => top + (hi - v) / (hi - lo || 1) * (ph - top);
  let g = "";
  B.forEach((b, i) => {
    const x = 4 + step * i + step / 2, up = b.c >= b.o, col = up ? "var(--g)" : "var(--red)";
    g += `<line x1="${x}" x2="${x}" y1="${Y(b.h)}" y2="${Y(b.l)}" style="stroke:${col}" stroke-width="1"/>`;
    const y1 = Y(Math.max(b.o, b.c)), y2 = Y(Math.min(b.o, b.c));
    g += `<rect x="${x - bw / 2}" y="${y1}" width="${bw}" height="${Math.max(1, y2 - y1)}" style="fill:${col}"/>`;
    g += `<rect x="${x - bw / 2}" y="${vb - b.v / vmax * vh}" width="${bw}" height="${b.v / vmax * vh}" style="fill:${col}" opacity=".35"/>`;
  });
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.innerHTML = g;
  const t = D.tfs.find(x => x.id === curTf);
  $("tfnote").textContent = `${t.name} candles: ${n} candles shown, each one ${{ "15m": "15 minutes", "30m": "30 minutes", "1d": "one trading day", "1w": "one week", "1mo": "one month" }[curTf]}.`;
  for (const b of document.querySelectorAll("#tfbtn button")) b.setAttribute("aria-pressed", b.dataset.tf === curTf);
}
function candles() {
  $("tfbtn").innerHTML = D.tfs.map(t => `<button data-tf="${t.id}" aria-pressed="${t.id === curTf}">${t.name}</button>`).join("");
  $("tfuse").innerHTML = D.tfs.map(t => `<li><b>${t.name}:</b> <span class="en">${t.use.en}</span> <span class="te">${t.use.te}</span></li>`).join("");
  $("tfbtn").addEventListener("click", e => { const b = e.target.closest("[data-tf]"); if (!b) return; curTf = b.dataset.tf; drawCandles(); });
  new ResizeObserver(drawCandles).observe($("cchart"));
}

/* ---------- movers ---------- */
const MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const tms = d => Date.parse(d + "T00:00:00Z");
const fdate = (d, long) => { const [y, m, dd] = d.split("-"); return long ? `${+dd} ${MON[m - 1]} ${y}` : `${MON[m - 1]} ${y}`; };
const fp = n => "₹" + (n >= 1000 ? Math.round(n).toLocaleString("en-IN") : (Math.round(n * 10) / 10).toLocaleString("en-IN"));
const hl = t => String(t).replace(/(₹[\d,.]+(?: lakh crore| crore)?|[+-]?\d+(?:\.\d+)?%)/g, '<b class="hl">$1</b>');
function caseCard(c, open) {
  const i = D.cases.indexOf(c), sc = D.scen[c.id];
  const tags = c.types.map(t => `<span class="pill">${D.types.find(x => x.id === t).name}</span>`).join(" ");
  return `
   <details id="case-${c.id}" class="${c.dir === "down" ? "down" : ""}"${open ? " open" : ""}>
    <summary><span class="t"><b>${c.name} <span class="note">${c.sym} · ${c.yr}</span></b><span class="note">Case: ${sc[0]}</span><span class="sum-tr">${D.trig[c.id]}</span></span><span class="pill ${c.stat < 0 ? "neg" : "up"}">${c.stat > 0 ? "+" : ""}${c.stat}%</span></summary>
    <div class="body">
     <p class="note">${c.stat > 0 ? "+" : ""}${c.stat}% ${c.statl} · ${c.sector}</p>
     <div class="kp"><p class="lab">Key points</p><ul>
      <li><b>Pattern:</b> ${D.types.find(x => x.id === c.types[0]).name}</li>
      <li><b>Trigger:</b> ${hl(D.trig[c.id])}</li>
      <li><b>Reaction:</b> ${hl(`${c.stat > 0 ? "+" : ""}${c.stat}% ${c.statl}`)}</li>
      <li><b>Lesson:</b> ${D.drills[c.id][2]}</li></ul></div>
     <p class="tags">${tags}</p>
     <div class="decide"><p class="lab">Decision point</p><p>${sc[1]}</p><button class="btn ghost" data-rv="${c.id}">See what happened</button><p class="rv" id="rv-${c.id}" hidden>${sc[2]}</p></div>
     <div class="cbox" id="cb-${c.id}">
      <div class="cbar"><p class="cfs-t"><b>${c.name}</b> <span class="note">${c.sym}</span></p>${D.ohlc && D.ohlc[c.id] ? `<div class="chips tfc" role="group" aria-label="Chart view for ${c.name}" data-tc="${i}">${TFC.map(t => `<button data-tv="${t[0]}" aria-pressed="${t[0] === "1d"}">${t[1]}</button>`).join("")}</div>` : ""}<button class="fsb" data-fs="${c.id}" aria-label="Open the ${c.name} chart full screen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span>Full screen</span></button><button class="fsx" data-fsx aria-label="Close full screen">✕ Close</button></div>
      <div class="cgrid"><div class="cmain"><svg class="mchart${c.dir === "down" ? " dn" : ""}" data-c="${i}" data-tf="${D.ohlc && D.ohlc[c.id] ? "1d" : "line"}" role="img" aria-label="Price chart of ${c.name}"></svg>
      <p class="note" id="cn-${c.id}"></p></div><aside class="kp ckp" id="ck-${c.id}" aria-live="polite"></aside></div>
     </div>
     ${c.note ? `<p class="note">${c.note}</p>` : ""}
     <p class="lab">How it played out, step by step</p>
     <ol class="steps">${c.ev.map((e, k) => `<li><span class="n">${k + 1}</span><span>${hl(e[1])}<span class="r${c.dir === "down" ? " dn" : ""}">→ ${hl(e[2])}</span></span></li>`).join("")}</ol>
     ${c.compact ? `<p class="lab">The lesson</p><p>${c.lesson}</p>` : `
     <p class="lab">What drove it</p><p>${c.drivers}</p>
     <p class="lab">What was visible early</p><p>${c.early}</p>
     <p class="lab" style="color:var(--red)">What could go wrong</p><p>${c.caution}</p>`}
     <p class="te" style="margin-top:10px">${c.te}</p>
     <p class="src">Sources: ${c.src.map(s => `<a href="${s[1]}">${s[0]}</a>`).join("")}</p>
    </div>
   </details>`;
}
let cro;
function renderCases(f) {
  for (const b of document.querySelectorAll("#filt button")) b.setAttribute("aria-pressed", b.dataset.f === f);
  const groups = f === "all" ? D.types : D.types.filter(t => t.id === f);
  $("cases").innerHTML = groups.map(t => {
    const main = D.cases.filter(c => c.types[0] === t.id), also = D.cases.filter(c => c.types[0] !== t.id && c.types.includes(t.id));
    const list = f === "all" ? main : main.concat(also);
    return `<section class="tgroup" id="type-${t.id}">
     <h3>${t.name} <span class="note">${list.length + (f === "all" ? also.length : 0)} examples</span></h3>
     <p class="en">${t.what}</p><p class="te">${t.wte}</p>
     <div class="kp"><p class="lab">Main points</p><ul>${D.typePoints[t.id].map(x => `<li>${hl(x)}</li>`).join("")}</ul><p class="note" style="margin:6px 0 0"><b>What to check:</b> ${t.watch}</p></div>
     <div class="cards">${list.map((c, k) => caseCard(c, f !== "all" && k === 0)).join("")}</div>
     ${f === "all" && also.length ? `<p class="note">Also in this type: ${also.map(c => `<a href="#movers" data-go="${c.id}">${c.name}</a>`).join(", ")}</p>` : ""}
    </section>`;
  }).join("");
  if (cro) cro.disconnect();
  cro = new ResizeObserver(es => { for (const e of es) drawAny(e.target); });
  for (const sv of document.querySelectorAll(".mchart")) cro.observe(sv);
}
function movers() {
  $("board").innerHTML = D.types.map(t => { const n = D.cases.filter(c => c.types.includes(t.id)).length; return `<a class="tcard" href="#movers" data-f2="${t.id}"><b>${t.name}</b><span class="note">${n} real examples</span><span class="te tl">${t.te}</span></a>`; }).join("");
  $("filt").innerHTML = `<button data-f="all" aria-pressed="true">All ${D.cases.length}</button>` + D.types.map(t => `<button data-f="${t.id}" aria-pressed="false">${t.name}</button>`).join("");
  renderCases("all");
  $("themes").innerHTML = D.themes.map(t => `<tr><td><b>${t[0]}</b></td><td>${t[1]}</td></tr>`).join("");
  $("board").addEventListener("click", e => { const a = e.target.closest("[data-f2]"); if (!a) return; e.preventDefault(); renderCases(a.dataset.f2); $("filt").scrollIntoView({ block: "start" }); });
  $("filt").addEventListener("click", e => { const b = e.target.closest("[data-f]"); if (b) renderCases(b.dataset.f); });
  $("cases").addEventListener("click", e => {
    const g = e.target.closest("[data-go]");
    if (g) { e.preventDefault(); const d = $("case-" + g.dataset.go); d.open = true; d.scrollIntoView({ block: "start" }); return; }
    const tv = e.target.closest("[data-tv]");
    if (tv) { const box = tv.parentElement, sv = tv.closest(".cbox").querySelector(".mchart"); sv.dataset.tf = tv.dataset.tv; for (const x of box.children) x.setAttribute("aria-pressed", x === tv); drawAny(sv); return; }
    const fb = e.target.closest("[data-fs]"); if (fb) { openFS(fb.closest(".cbox")); return; }
    if (e.target.closest("[data-fsx]")) { closeFS(); return; }
    const b = e.target.closest("[data-rv]"); if (!b) return; const r = $("rv-" + b.dataset.rv); r.hidden = !r.hidden; b.textContent = r.hidden ? "See what happened" : "Hide";
  });
}

/* real NSE candles per case */
const TFC = [["1d", "Daily"], ["1w", "Weekly"], ["1mo", "Monthly"], ["line", "News line"]];
const LINE_NOTE = "<b>Chart:</b> a line through the dated prices in the news reports below, not candles. Each dot is the price a report quoted that day, usually the close or the day's high or low, as the step says.";
const BARS = {};
function bars(id) {
  if (BARS[id]) return BARS[id];
  const o = D.ohlc[id], u = Math.pow(10, o.e); let t = tms(o.d);
  const B = o.r.split(";").map(r => { const a = r.split(",").map(Number); t += a[0] * 864e5; return { t, o: a[1] * u, h: a[2] * u, l: a[3] * u, c: a[4] * u, v: a[5] }; });
  const grp = key => { const m = new Map(); for (const b of B) { const k = key(b.t); const x = m.get(k); if (!x) m.set(k, { t: b.t, o: b.o, h: b.h, l: b.l, c: b.c, v: b.v, end: b.t }); else { x.h = Math.max(x.h, b.h); x.l = Math.min(x.l, b.l); x.c = b.c; x.v += b.v; x.end = b.t; } } return [...m.values()]; };
  const wk = t => { const d = new Date(t); return t - ((d.getUTCDay() + 6) % 7) * 864e5; };
  const mo = t => { const d = new Date(t); return d.getUTCFullYear() * 12 + d.getUTCMonth(); };
  for (const b of B) b.end = b.t;
  return (BARS[id] = { "1d": B, "1w": grp(wk), "1mo": grp(mo) });
}
const fday = t => { const d = new Date(t); return `${d.getUTCDate()} ${MON[d.getUTCMonth()]} ${d.getUTCFullYear()}`; };
function drawAny(svg) {
  const c = D.cases[+svg.dataset.c], note = $("cn-" + c.id), tf = svg.dataset.tf;
  if (tf === "line" || !D.ohlc || !D.ohlc[c.id]) { drawCase(svg); if (note) note.innerHTML = LINE_NOTE; } else drawCaseCandles(svg, c, tf, note);
  chartPoints(c, D.ohlc && D.ohlc[c.id] ? tf : "line");
}
/* key points that the chart itself shows, worked out from the candles */
const pct = x => (x > 0 ? "+" : "") + (Math.abs(x) >= 10 ? Math.round(x) : x.toFixed(1)) + "%";
const fmon = t => { const d = new Date(t); return `${MON[d.getUTCMonth()]} ${d.getUTCFullYear()}`; };
function chartPoints(c, tf) {
  const el = $("ck-" + c.id); if (!el) return;
  const head = `<p class="lab">Chart key points <span class="te">· chart లో ముఖ్యాంశాలు</span></p>`;
  if (tf === "line") {
    const P = c.pts, a = P[0], b = P[P.length - 1], hi = P.reduce((m, p) => p[1] > m[1] ? p : m), lo = P.reduce((m, p) => p[1] < m[1] ? p : m);
    el.innerHTML = head + `<ul><li><b>News prices:</b> ${fp(a[1])} on ${fday(tms(a[0]))} to ${fp(b[1])} on ${fday(tms(b[0]))}, <b class="${b[1] >= a[1] ? "up" : "dn"}">${pct((b[1] / a[1] - 1) * 100)}</b>.</li><li><b>Highest quoted:</b> ${fp(hi[1])}, ${fday(tms(hi[0]))}.</li><li><b>Lowest quoted:</b> ${fp(lo[1])}, ${fday(tms(lo[0]))}.</li><li><b>Steps:</b> ${c.ev.length} dated news steps, listed below the chart.</li></ul>`;
    return;
  }
  const B = bars(c.id)[tf], n = B.length, when = b => tf === "1d" ? "on " + fday(b.t) : tf === "1w" ? "in the week of " + fday(b.t) : "in " + fmon(b.t);
  const unit = { "1d": "day", "1w": "week", "1mo": "month" }[tf];
  const a = B[0], z = B[n - 1], ch = (z.c / a.o - 1) * 100;
  let ih = 0, il = 0, iu = -1, idn = -1, mu = 0, md = 0, iv = 0;
  B.forEach((b, i) => { if (b.h > B[ih].h) ih = i; if (b.l < B[il].l) il = i; if (b.v > B[iv].v) iv = i;
    if (i) { const r = (b.c / B[i - 1].c - 1) * 100; if (r > mu) { mu = r; iu = i; } if (r < md) { md = r; idn = i; } } });
  const avg = B.reduce((s, b) => s + b.v, 0) / n, vx = B[iv].v / (avg || 1), vr = iv ? (B[iv].c / B[iv - 1].c - 1) * 100 : (B[iv].c / B[iv].o - 1) * 100;
  const off = (1 - z.c / B[ih].h) * 100;
  const vs = iv ? ` (${pct(vr)})` : "";
  let read = vr >= 0 ? `The heaviest volume came on a ${iv ? "rising " + unit : "green candle"}${vs}: the kind of ${unit} big buyers leave behind.` : `The heaviest volume came on a ${iv ? "falling " + unit : "red candle"}${vs}: heavy selling, a warning sign.`;
  read += off > 15 ? ` It ended ${Math.round(off)}% below its high, so the move had faded.` : off < 5 && ch > 0 ? " It ended near its high, so buyers were still in control." : "";
  el.innerHTML = head + `<ul>
   <li><b>Move:</b> ${fp(a.o)} to ${fp(z.c)}, <b class="${ch >= 0 ? "up" : "dn"}">${pct(ch)}</b> over ${n} ${tf === "1d" ? "trading day" : unit}s.</li>
   <li><b>High:</b> ${fp(B[ih].h)} ${when(B[ih])}.</li><li><b>Low:</b> ${fp(B[il].l)} ${when(B[il])}.</li>
   ${iu > 0 ? `<li><b>Biggest rise:</b> <b class="up">${pct(mu)}</b> ${when(B[iu])}.</li>` : ""}
   ${idn > 0 ? `<li><b>Biggest fall:</b> <b class="dn">${pct(md)}</b> ${when(B[idn])}.</li>` : ""}
   <li><b>Heaviest volume:</b> ${vx.toFixed(1)} times the average, ${when(B[iv])}.</li></ul>
   <p class="read"><b>Read it:</b> ${read}</p>`;
}
/* full-screen chart */
let FS = null, FSPH = null;
function fsClick(e) {
  const tv = e.target.closest("[data-tv]");
  if (tv) { const box = tv.parentElement, sv = FS.querySelector(".mchart"); sv.dataset.tf = tv.dataset.tv; for (const x of box.children) x.setAttribute("aria-pressed", x === tv); drawAny(sv); return; }
  if (e.target.closest("[data-fsx]")) closeFS();
}
function openFS(box) {
  if (FS) closeFS();
  FS = box; FSPH = document.createElement("div"); FSPH.style.height = box.offsetHeight + "px";
  box.replaceWith(FSPH); document.body.appendChild(box); box.addEventListener("click", fsClick);
  box.classList.add("fs"); document.body.classList.add("fsopen");
  history.pushState({ fs: 1 }, "", location.href);
  box.querySelector(".fsx").focus();
  if (box.requestFullscreen && matchMedia("(pointer:coarse)").matches) box.requestFullscreen().then(() => screen.orientation && screen.orientation.lock && screen.orientation.lock("landscape").catch(() => {})).catch(() => {});
}
function closeFS(fromPop) {
  if (!FS) return; const box = FS; FS = null;
  box.removeEventListener("click", fsClick); box.classList.remove("fs"); document.body.classList.remove("fsopen");
  if (FSPH) { FSPH.replaceWith(box); FSPH = null; }
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  if (!fromPop && history.state && history.state.fs) history.back();
  box.querySelector(".fsb").focus({ preventScroll: true });
}
addEventListener("popstate", () => closeFS(true));
addEventListener("keydown", e => { if (e.key === "Escape") closeFS(); });
document.addEventListener("fullscreenchange", () => { if (!document.fullscreenElement && FS) closeFS(); });
function drawCaseCandles(svg, c, tf, note) {
  const W = svg.clientWidth, H = svg.clientHeight; if (!W) return;
  const B = bars(c.id)[tf], n = B.length, fs = W < 420 ? 11 : 12;
  const top = 26, ph = H * 0.68, vb = H - 22, vh = H * 0.16, padL = 6, padR = 6;
  const hi = Math.max(...B.map(b => b.h)), lo = Math.min(...B.map(b => b.l)), vmax = Math.max(...B.map(b => b.v)) || 1;
  const step = (W - padL - padR) / n, bw = Math.max(1.2, Math.min(14, step * 0.66));
  const X = i => padL + step * i + step / 2, Y = v => top + (hi - v) / (hi - lo || 1) * (ph - top);
  const txt = (x, y, s, a = "start", w = 600) => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${fs}" font-weight="${w}" text-anchor="${a}" style="fill:var(--ink)" font-family="Inter,sans-serif">${s}</text>`;
  let g = "";
  B.forEach((b, i) => {
    const x = X(i), col = b.c >= b.o ? "var(--g)" : "var(--red)";
    g += `<line x1="${x.toFixed(1)}" x2="${x.toFixed(1)}" y1="${Y(b.h).toFixed(1)}" y2="${Y(b.l).toFixed(1)}" style="stroke:${col}" stroke-width="1"/>`;
    const y1 = Y(Math.max(b.o, b.c)), y2 = Y(Math.min(b.o, b.c));
    g += `<rect x="${(x - bw / 2).toFixed(1)}" y="${y1.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(1, y2 - y1).toFixed(1)}" style="fill:${col}" rx="${bw > 5 ? 1 : 0}"/>`;
    g += `<rect x="${(x - bw / 2).toFixed(1)}" y="${(vb - b.v / vmax * vh).toFixed(1)}" width="${bw.toFixed(1)}" height="${(b.v / vmax * vh).toFixed(1)}" style="fill:${col}" opacity=".3"/>`;
  });
  const ih = B.findIndex(b => b.h === hi), il = B.findIndex(b => b.l === lo);
  const find = t => { if (t < B[0].t - 4 * 864e5 || t > B[n - 1].end + 864e5) return -1; let k = B.findIndex(b => b.end >= t); return k < 0 ? n - 1 : k; };
  const placed = []; let shown = 0;
  c.ev.forEach((e, k) => {
    const i = find(tms(e[0])); if (i < 0) return; shown++;
    const x = X(i), hit = y => placed.some(p => Math.hypot(p[0] - x, p[1] - y) < 20);
    let cy = Y(B[i].h) - 14;
    while (hit(cy) && cy >= 10) cy -= 21;
    if (cy < 10) { cy = Y(B[i].l) + 16; while (hit(cy)) cy += 21; }
    placed.push([x, cy]);
    g += `<circle cx="${x.toFixed(1)}" cy="${cy.toFixed(1)}" r="9" style="fill:var(--ink)"/><text x="${x.toFixed(1)}" y="${(cy + 4).toFixed(1)}" font-size="11" font-weight="700" text-anchor="middle" style="fill:var(--bg)" font-family="Inter,sans-serif">${k + 1}</text>`;
  });
  const lab = (x0, y, s) => {
    const w = s.length * fs * 0.6, cl = x => Math.min(Math.max(x, w / 2 + 2), W - w / 2 - 2);
    const free = x => !placed.some(p => Math.abs(p[0] - x) < w / 2 + 11 && Math.abs(p[1] - (y - 4)) < 17);
    let x = cl(x0);
    for (const k of [1, -1, 2, -2, 3, -3]) { if (free(x)) break; x = cl(x0 + k * (w / 2 + 14)); }
    g += txt(x, y, s, "middle", 700);
  };
  lab(X(ih), Y(hi) - 8, `High ${fp(hi)}`);
  lab(X(il), Y(lo) + fs + 6, `Low ${fp(lo)}`);
  g += txt(padL, H - 6, fday(B[0].t), "start", 600) + txt(W - padR, H - 6, fday(B[n - 1].end), "end", 600);
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.innerHTML = g;
  if (note) {
    const per = { "1d": "one trading day", "1w": "one week", "1mo": "one month" }[tf];
    let m = `<b>Chart:</b> real NSE candles, ${n} candles, each one ${per}, ${fday(B[0].t)} to ${fday(B[n - 1].end)}. Green closed above its open, red below; bars at the bottom are volume.`;
    m += shown === c.ev.length ? " Numbered circles mark the news steps below." : ` ${shown} of ${c.ev.length} news steps fall inside these dates and are marked; tap News line to see them all.`;
    note.innerHTML = m;
  }
}
function drawCase(svg) {
  const W = svg.clientWidth, H = svg.clientHeight; if (!W) return;
  const c = D.cases[+svg.dataset.c], P = c.pts;
  const fs = W < 420 ? 11 : 12, padL = 10, padR = 10, top = 30, bot = H - 24;
  const t0 = tms(P[0][0]), t1 = tms(P[P.length - 1][0]);
  const ps = P.map(p => p[1]), lo = Math.min(...ps), hi = Math.max(...ps), span = hi - lo || 1;
  const X = t => padL + (t - t0) / (t1 - t0 || 1) * (W - padL - padR);
  const Y = v => top + (hi - v) / span * (bot - top);
  const at = t => { for (let k = 1; k < P.length; k++) { const a = tms(P[k - 1][0]), b = tms(P[k][0]); if (t <= b) return P[k - 1][1] + (P[k][1] - P[k - 1][1]) * ((t - a) / (b - a || 1)); } return P[P.length - 1][1]; };
  const txt = (x, y, s, a = "start", w = 600, cls = "") => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${fs}" font-weight="${w}" text-anchor="${a}" style="fill:var(--ink)" font-family="Inter,sans-serif"${cls}>${s}</text>`;
  let g = "";
  for (let y0 = +P[0][0].slice(0, 4) + 1; y0 <= +P[P.length - 1][0].slice(0, 4); y0++) {
    const x = X(tms(y0 + "-01-01"));
    g += `<line x1="${x}" x2="${x}" y1="${top - 6}" y2="${bot}" style="stroke:var(--line)" stroke-dasharray="3 3"/>` + txt(x + 3, bot - 5, y0, "start", 400);
  }
  const line = P.map((p, k) => (k ? "L" : "M") + X(tms(p[0])).toFixed(1) + " " + Y(p[1]).toFixed(1)).join("");
  g += `<path d="${line} L${X(t1)} ${bot} L${X(t0)} ${bot}Z" fill="currentColor" opacity=".12"/>`;
  g += `<path d="${line}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"${svg.dataset.drawn ? "" : ` pathLength="1" class="ln"`}/>`;
  svg.dataset.drawn = 1;
  P.forEach(p => { const x = X(tms(p[0])), y = Y(p[1]); g += p[2] ? `<circle cx="${x}" cy="${y}" r="3.5" style="fill:var(--bg)" stroke="currentColor" stroke-width="2"/>` : `<circle cx="${x}" cy="${y}" r="3.5" fill="currentColor"/>`; });
  const placed = [];
  c.ev.forEach((e, k) => {
    const t = Math.min(Math.max(tms(e[0]), t0), t1), x = X(t), y = Y(at(t));
    const up = y - 16 > top - 4;
    let cy = up ? y - 15 : y + 15, tries = 0;
    while (placed.some(p => Math.hypot(p[0] - x, p[1] - cy) < 20) && tries++ < 8) cy += up ? -21 : 21;
    if (cy < 10) cy = y + 15 + 21 * tries;
    placed.push([x, cy]);
    g += `<circle cx="${x}" cy="${cy}" r="9" style="fill:var(--ink)"/><text x="${x}" y="${cy + 4}" font-size="11" font-weight="700" text-anchor="middle" style="fill:var(--bg)" font-family="Inter,sans-serif">${k + 1}</text>`;
  });
  const f = P[0], l = P[P.length - 1];
  g += txt(X(t0), H - 7, `${fdate(f[0])} ${fp(f[1])}`, "start", 600);
  g += txt(X(t1), H - 7, `${fdate(l[0])} ${fp(l[1])}`, "end", 600);
  const im = ps.indexOf(c.dir === "down" ? lo : hi);
  if (im !== 0 && im !== P.length - 1) { const m = P[im], xm = X(tms(m[0])); g += txt(Math.min(Math.max(xm, 40), W - 40), c.dir === "down" ? Y(lo) + 16 : Y(hi) - 9, `${c.dir === "down" ? "Low" : "High"} ${fp(m[1])}`, "middle", 700); }
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.innerHTML = g;
}

/* ---------- setups: copy buttons and links to cases ---------- */
function setups() {
  const v = $("v-setups"); if (!v) return;
  v.addEventListener("click", async e => {
    const a = e.target.closest("[data-case]");
    if (a) {
      renderCases("all");
      setTimeout(() => { const d = $("case-" + a.dataset.case); if (d) { d.open = true; d.scrollIntoView({ block: "start" }); } }, 500);
      return;
    }
    const b = e.target.closest("[data-copy]"); if (!b) return;
    const pre = $(b.dataset.copy), msg = $(b.dataset.copy + "-msg");
    try {
      await navigator.clipboard.writeText(pre.textContent.trim());
      b.textContent = "Copied"; msg.textContent = "Copied. Paste it into any AI that has web search on.";
      setTimeout(() => { b.textContent = "Copy prompt"; }, 2500);
    } catch (err) {
      const r = document.createRange(); r.selectNodeContents(pre);
      const s = getSelection(); s.removeAllRanges(); s.addRange(r);
      msg.textContent = "Copying was blocked. The prompt is selected: copy it from your keyboard or the menu.";
    }
  });
}

/* ---------- track ---------- */
function track() {
  $("sources").innerHTML = D.sources.map(s => `
   <div class="card"><h3>${s.name}</h3><span class="pill">${s.when}</span>
    <p style="margin-top:8px">${s.what}</p><p class="note">${s.how}</p>
    <p class="src"><a href="${s.url}">${s.url.replace("https://", "")}</a></p></div>`).join("");
  const lag = [["Price and volume", 0, "Live"], ["Bulk and block deals", 1, "Same day"], ["FII/DII totals", 1, "Same day"], ["MF portfolios", 40, "Up to ~40 days"], ["Shareholding", 111, "Up to ~111 days"]];
  $("lag").innerHTML = lag.map(l => `<div class="trow"><span>${l[0]}</span><div class="trk"><i style="width:${Math.max(14, l[1] / 111 * 100)}%">${l[2]}</i></div></div>`).join("") +
    `<p class="note">Worst case: a buy on the first day of the period appears only at the next disclosure. Fund portfolios cover a month and come about 10 days later; shareholding covers a quarter and comes up to 21 days later.</p>`;
  $("routine").innerHTML = D.routine.map(r => `<li><span class="en">${r.en}</span> <span class="te">${r.te}</span></li>`).join("");
}

/* ---------- checklist ---------- */
const maxScore = D.checks.flatMap(g => g.items).filter(i => i[1] > 0).reduce((a, i) => a + i[1], 0);
function checks() {
  $("checks").innerHTML = D.checks.map(g => `<h3 style="margin-top:18px">${g.g}</h3>` + g.items.map(i => `
   <label class="ck${i[1] < 0 ? " neg" : ""}"><input type="checkbox" id="${i[0]}" data-c="${i[0]}"><span><span class="en">${i[2]}</span> <span class="te">${i[3]}</span></span><span class="wt">${i[1] > 0 ? "+" + i[1] : "Red flag"}</span></label>`).join("")).join("");
  $("checks").addEventListener("change", e => { const c = e.target.dataset.c; if (!c) return; S.checks[c] = e.target.checked; save(); score(); });
  $("stock").addEventListener("input", e => { S.stock = e.target.value; save(); });
  $("csave").addEventListener("click", () => {
    const name = S.stock.trim();
    if (!name) { $("cmsg").textContent = "Type a stock name first."; return; }
    const r = calcScore();
    S.saved = S.saved.filter(x => x.name.toLowerCase() !== name.toLowerCase());
    S.saved.unshift({ name, pos: r.pos, flags: r.flags, verdict: r.v, at: new Date().toLocaleDateString("en-IN") });
    S.saved = S.saved.slice(0, 30); save(); savedList();
    $("cmsg").textContent = `Saved ${name}.`;
  });
  $("cclear").addEventListener("click", () => { S.checks = {}; S.stock = ""; save(); syncChecks(); score(); $("cmsg").textContent = ""; });
  $("csaved").addEventListener("click", e => {
    const b = e.target.closest("[data-del]"); if (!b) return;
    S.saved.splice(+b.dataset.del, 1); save(); savedList();
  });
  syncChecks(); score(); savedList();
}
function syncChecks() {
  for (const i of D.checks.flatMap(g => g.items)) $(i[0]).checked = !!S.checks[i[0]];
  $("stock").value = S.stock;
}
function calcScore() {
  let pos = 0, flags = 0;
  for (const i of D.checks.flatMap(g => g.items)) if (S.checks[i[0]]) { if (i[1] > 0) pos += i[1]; else flags++; }
  let v, nx;
  if (flags) { v = "Red flag: skip unless it is resolved"; nx = "A red flag can wipe out every other sign. Most careful traders simply move on."; }
  else if (pos >= 12) { v = "Strong candidate for deeper research"; nx = "Plan an entry near a proper breakout, set the stop loss, and size it in the Risk tab before anything else."; }
  else if (pos >= 7) { v = "Watchlist: wait for confirmation"; nx = "Keep watching for a breakout on volume or a rise in fund holding."; }
  else { v = "Not yet"; nx = "Too few signs line up. There are always other stocks."; }
  return { pos, flags, v, nx };
}
function score() {
  const r = calcScore();
  $("cmeter").style.width = (r.pos / maxScore * 100) + "%";
  $("cmeter").style.background = r.flags ? "var(--red)" : "var(--g)";
  $("cscore").textContent = `${r.pos} of ${maxScore} points` + (r.flags ? `, ${r.flags} red flag${r.flags > 1 ? "s" : ""}` : "");
  $("cverdict").textContent = r.v;
  $("cverdict").style.color = r.flags ? "var(--red)" : "inherit";
  $("cnext").textContent = r.nx;
  $("cmini").textContent = `Score ${r.pos}/${maxScore}${r.flags ? ", red flag" : ""}: ${r.v}`;
}
function savedList() {
  $("csaved").innerHTML = S.saved.length ? S.saved.map((s, i) => `<li><b>${esc(s.name)}</b>: ${esc(s.pos)}/${maxScore}${s.flags ? `, ${esc(s.flags)} red flag(s)` : ""}. ${esc(s.verdict)} <span class="note">(${esc(s.at)})</span> <button class="btn ghost" style="min-height:36px;padding:0 10px" data-del="${i}" aria-label="Remove ${esc(s.name)}">Remove</button></li>`).join("") : `<li class="note">Nothing saved yet.</li>`;
}

/* ---------- quiz: two decks ---------- */
const decks = {
  concept: () => D.quiz.map(q => ({ h: "", q: q.q, o: q.o, a: q.a, w: q.w })),
  cases: () => D.types.flatMap(t => D.cases.filter(c => c.types[0] === t.id)).map(c => { const d = D.drills[c.id]; return { h: `${D.types.find(t => t.id === c.types[0]).name} · ${c.name}, ${c.yr}`, q: { en: D.scen[c.id][1], te: "" }, o: d[0], a: d[1], w: { en: `${D.scen[c.id][2]} Lesson: ${d[2]}`, te: c.te }, early: c.early || "" }; })
};
const deckState = () => { S.q = S.q || { deck: "concept", concept: { i: S.qi || 0, ans: S.qans || {} }, cases: { i: 0, ans: {} } }; return S.q; };
function quiz() {
  const st = deckState(), D2 = decks[st.deck](), ds = st[st.deck], total = D2.length;
  if (ds.n !== total) { ds.n = total; ds.i = 0; ds.ans = {}; }
  for (const b of document.querySelectorAll("#qdeck button")) b.setAttribute("aria-pressed", b.dataset.d === st.deck);
  const right = D2.filter((q, i) => ds.ans[i] === q.a).length;
  if (ds.i >= total) {
    $("quiz").innerHTML = `<h3>You got ${right} of ${total}</h3>
     <p class="en">${right >= total * 0.8 ? "Strong grasp. Now try the other set, or use the checklist on your own watchlist." : "Re-read the lessons or the case cards behind the ones you missed, then try again."}</p>
     <p class="te">${right >= total * 0.8 ? "బాగా అర్థమైంది. ఇప్పుడు రెండో set ప్రయత్నించండి, లేదా మీ watchlist మీద checklist వాడండి." : "తప్పిన వాటి పాఠాలు లేదా case cards మళ్ళీ చదివి, మళ్ళీ ప్రయత్నించండి."}</p>
     <button class="btn" id="qre">Start again</button>`;
    return;
  }
  const q = D2[ds.i], ans = ds.ans[ds.i], answered = ans !== undefined;
  $("quiz").innerHTML = `<div class="qhead"><span>Question ${ds.i + 1} of ${total}</span><span>Score ${right}</span></div>
   <div class="meter" style="margin:8px 0 12px"><i style="width:${ds.i / total * 100}%"></i></div>
   ${q.h ? `<p class="lab">${q.h}</p>` : ""}
   <h3${q.q.te ? ` class="en"` : ""}>${q.q.en}</h3>${q.q.te ? `<p class="te" style="font-weight:600">${q.q.te}</p>` : ""}
   ${q.o.map((o, i) => `<button class="opt${answered ? (i === q.a ? " ok" : i === ans ? " no" : "") : ""}" data-o="${i}"${answered ? " disabled" : ""}>${o}</button>`).join("")}
   ${answered ? `<div class="key">${ans === q.a ? "Right. " : "Not quite. "}<p class="en">${q.w.en}</p>${q.w.te ? `<p class="te">${q.w.te}</p>` : ""}${q.early ? `<p class="lab">What you could have spotted early</p><p>${q.early}</p>` : ""}</div>
   <p style="margin-top:12px"><button class="btn" id="qnext">${ds.i + 1 === total ? "See result" : "Next question"}</button></p>` : ""}`;
}
function quizEvents() {
  $("qdeck").addEventListener("click", e => { const b = e.target.closest("[data-d]"); if (!b) return; deckState().deck = b.dataset.d; save(); quiz(); });
  $("quiz").addEventListener("click", e => {
    const st = deckState(), ds = st[st.deck];
    const o = e.target.closest("[data-o]");
    if (o && ds.ans[ds.i] === undefined) { ds.ans[ds.i] = +o.dataset.o; save(); quiz(); return; }
    if (e.target.id === "qnext") { ds.i++; save(); quiz(); $("quiz").scrollIntoView({ block: "start" }); }
    if (e.target.id === "qre") { ds.i = 0; ds.ans = {}; save(); quiz(); }
  });
}

/* ---------- risk ---------- */
const cf = ["cap", "rk", "en", "sl", "mp"];
function risk() {
  for (const f of cf) { $(f).value = S.calc[f]; $(f).addEventListener("input", () => { S.calc[f] = $(f).value; save(); calc(); }); }
  $("rules").innerHTML = D.rules.map(r => `<li><span class="en">${r.en}</span> <span class="te">${r.te}</span></li>`).join("");
  calc();
}
function calc() {
  const c = Object.fromEntries(cf.map(f => [f, parseFloat(S.calc[f])]));
  const out = $("calcout"), msg = $("calcmsg");
  if (![c.cap, c.rk, c.en, c.sl].every(x => x > 0)) { out.innerHTML = ""; msg.textContent = "Fill in capital, risk, entry and stop loss."; streak(1); return; }
  if (c.sl >= c.en) { out.innerHTML = ""; msg.innerHTML = `<span class="warn">The stop loss must be below the entry price for a buy.</span>`; streak(c.rk); return; }
  const riskAmt = c.cap * c.rk / 100, per = c.en - c.sl;
  let qty = Math.floor(riskAmt / per), capped = false;
  const maxVal = c.mp > 0 ? c.cap * c.mp / 100 : Infinity;
  if (qty * c.en > maxVal) { qty = Math.floor(maxVal / c.en); capped = true; }
  const val = qty * c.en, loss = qty * per, stopPct = per / c.en * 100;
  out.innerHTML = [["Shares to buy", qty.toLocaleString("en-IN")], ["Money in the trade", inr(val)], ["Loss if stop hits", inr(loss)], ["Stop distance", stopPct.toFixed(1) + "%"], ["Target at 2R", inr(c.en + 2 * per)], ["Target at 3R", inr(c.en + 3 * per)]]
    .map(x => `<div><span class="note">${x[0]}</span><b>${x[1]}</b></div>`).join("");
  let m = `That is ${(val / c.cap * 100).toFixed(1)}% of your capital.`;
  if (capped) m += ` <span class="warn">Size was cut to stay within your ${c.mp}% limit for one stock.</span>`;
  if (qty < 1) m = `<span class="warn">Even one share risks more than your limit. Skip this trade or use a closer stop.</span>`;
  if (c.rk > 2) m += ` <span class="warn">Risking more than 2% per trade can empty an account fast.</span>`;
  if (stopPct > 15) m += ` <span class="warn">A stop more than 15% away usually means the entry is late.</span>`;
  msg.innerHTML = m;
  streak(c.rk);
}
function streak(r) {
  r = Math.min(Math.max(r || 1, 0.1), 50);
  $("streak").innerHTML = [5, 10, 20].map(n => { const left = Math.pow(1 - r / 100, n) * 100; return `<div class="lrow"><span>${n} losses</span><div class="trk"><i style="width:${Math.max(left, 12)}%">${left.toFixed(0)}% left</i></div></div>`; }).join("") +
    `<p class="note">At ${r}% risk per trade.</p>`;
}

/* ---------- boot ---------- */
function start(d) {
  load(d);
  setLang(S.lang);
  for (const b of document.querySelectorAll(".seg button")) b.addEventListener("click", () => setLang(b.dataset.l));
  home(); learn(); candles(); movers(); setups(); track(); checks(); quiz(); quizEvents(); risk();
  const calm = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  addEventListener("hashchange", () => (document.startViewTransition && !calm()) ? document.startViewTransition(route) : route());
  let tick = false;
  const onScroll = () => {
    tick = false;
    const el = document.documentElement, max = el.scrollHeight - el.clientHeight, y = el.scrollTop || 0;
    $("prog").style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    $("totop").classList.toggle("on", y > 900);
  };
  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
  $("totop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: calm() ? "auto" : "smooth" }));
  route();
  if (/[?&]selftest/.test(location.search)) { const t = document.createElement("script"); t.src = "selftest.js?v=21"; document.body.appendChild(t); }
  window.claude?.hot?.snapshot?.(() => S);
}
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
}
