// Chart self-test. Loads only when the address has ?selftest. Checks every chart in a real browser and lists the results.
(async () => {
  const $ = id => document.getElementById(id), wait = (ms = 60) => new Promise(r => setTimeout(r, ms));
  const frames = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  const out = [], fail = [];
  const ok = (name, cond, why) => { out.push([name, !!cond]); if (!cond) fail.push(name + (why ? " (" + why + ")" : "")); };
  const bad = s => /NaN|undefined|Infinity/.test(s);
  const go = async v => { location.hash = v; await wait(450); await frames(); };

  // home chart
  await go("home");
  const hc = $("chart"); ok("Home chart", hc && hc.querySelectorAll("path,rect,line").length > 5 && !bad(hc.innerHTML));

  // lesson candle chart, every timeframe
  await go("learn");
  for (const b of document.querySelectorAll("#tfbtn button")) {
    b.click(); await frames(); const sv = $("cchart");
    ok("Lesson chart " + b.textContent, sv.querySelectorAll("rect").length > 8 && !bad(sv.innerHTML), sv.querySelectorAll("rect").length + " shapes");
  }

  // every case
  await go("movers");
  const all = document.querySelector('#filt [data-f="all"]'); if (all) all.click(); await frames();
  let n = 0;
  for (const c of D.cases) {
    const card = $("case-" + c.id); if (!card) { ok(c.name, false, "card missing"); continue; }
    card.open = true; card.scrollIntoView({ block: "center" }); await frames(); await wait(30);
    const sv = card.querySelector(".mchart"), ck = $("ck-" + c.id);
    const views = D.ohlc && D.ohlc[c.id] ? ["1d", "1w", "1mo", "line"] : ["line"];
    let good = true, why = [];
    for (const tv of views) {
      const b = card.querySelector(`[data-tv="${tv}"]`); if (b) { b.click(); await frames(); }
      const h = sv.innerHTML, shapes = tv === "line" ? sv.querySelectorAll("path,circle").length : sv.querySelectorAll("rect").length;
      const pts = ck ? ck.querySelectorAll("li").length : 0;
      if (!sv.clientWidth || shapes < 3 || bad(h) || pts < 3 || bad(ck.innerHTML)) { good = false; why.push(`${tv}: ${shapes} shapes, ${pts} points`); }
    }
    if (D.ohlc && D.ohlc[c.id]) { const b = card.querySelector('[data-tv="1d"]'); if (b) { b.click(); await frames(); } }
    // full screen
    const box = card.querySelector(".cbox"); card.querySelector("[data-fs]").click(); await frames(); await wait(80);
    const big = box.classList.contains("fs") && sv.clientHeight > 250 && getComputedStyle(box).position === "fixed";
    if (!big) { good = false; why.push("full screen did not open, height " + sv.clientHeight); }
    box.querySelector("[data-fsx]").click(); await frames();
    if (box.classList.contains("fs") || !card.contains(box)) { good = false; why.push("full screen did not close"); }
    ok(c.name + (D.ohlc && D.ohlc[c.id] ? "" : " (news line only)"), good, why.join("; "));
    card.open = false; n++;
  }

  const pass = out.filter(x => x[1]).length;
  const el = document.createElement("div"); el.id = "selftest";
  el.setAttribute("style", "position:fixed;inset:auto 8px 8px 8px;max-height:45vh;overflow:auto;z-index:999;background:#fff;color:#06222e;border:2px solid #06222e;border-radius:12px;padding:10px;font:13px/1.4 Inter,sans-serif");
  el.innerHTML = `<b>SELFTEST ${fail.length ? "FAIL" : "PASS"}: ${pass} of ${out.length} checks passed (${n} cases, width ${innerWidth}px)</b>` +
    (fail.length ? `<ol>${fail.map(f => `<li>${f}</li>`).join("")}</ol>` : "<p>Every chart drew, every view switched, key points showed, full screen opened and closed.</p>");
  document.body.appendChild(el); el.scrollIntoView();
})();
