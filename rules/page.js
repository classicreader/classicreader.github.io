/* 운영규정 페이지 — core.js의 글과 값으로 그림. 고친 값은 관리 프로그램에 저장된 것을 창구(/api/public)에서 받음.
   ?demo=1 은 체험판에서 연 것: 그 기기에서 연습으로 고친 값을 보여 줌(다른 사람에게는 보이지 않음) */
(function () {
  "use strict";
  const R = globalThis.CRRules, $ = s => document.querySelector(s), API = ($("#crapi").content || "").replace(/\/$/, "");
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const demo = /[?&]demo=1/.test(location.search), HERE = "https://classicreader.github.io/rules/";
  let B = null, word = "";
  const tx = s => { let h = esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>"); if (word) h = h.split(/(<[^>]+>)/).map(p => p[0] === "<" ? p : p.split(new RegExp("(" + esc(word).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi")).map((x, i) => i % 2 ? `<mark>${x}</mark>` : x).join("")).join(""); return h; };
  const calcs = {
    1: v => `<div class="calc" data-calc="1"><h4>환불 금액 계산해 보기</h4><div class="r"><label>낸 교습비(원)<input type="number" inputmode="numeric" name="p" value="${R.fee(v, v.courses[0], 8)}"></label><label>그 달 수업 횟수<input type="number" inputmode="numeric" name="t" min="1" value="8"></label><label>지난 수업 횟수<input type="number" inputmode="numeric" name="d" min="0" value="2"></label></div><output></output></div>`,
    2: v => `<div class="calc" data-calc="2"><h4>한 달 교습비 계산해 보기</h4><div class="r"><label>과정<select name="c">${v.courses.map((c, i) => `<option value="${i}">${esc(c.n)}</option>`).join("")}</select></label><label>그 달 수업 횟수<input type="number" inputmode="numeric" name="n" min="1" max="31" value="8"></label></div><output></output></div>`,
  };
  function bl(b, v) {
    if (b.s) return `<p>${tx(b.s)}</p>`; if (b.nt) return `<p class="nt">${tx(b.nt)}</p>`;
    if (b.ol) return `<ol>${b.ol.map(x => `<li>${tx(x)}</li>`).join("")}</ol>`;
    if (b.st) return `<ol class="st">${b.st.map(x => `<li><b>${tx(x[0])}</b>${tx(x[1])}</li>`).join("")}</ol>`;
    if (b.tb) return `<div class="tw" tabindex="0"><table class="${b.tt ? "tt" : ""}">${b.cap ? `<caption>${tx(b.cap)}</caption>` : ""}<thead><tr>${b.tb[0].map(x => `<th scope="col">${tx(x)}</th>`).join("")}</tr></thead><tbody>${b.tb[1].map(r => `<tr>${r.map((x, i) => i ? `<td>${tx(x)}</td>` : `<th scope="row">${tx(x)}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    if (b.calc) return calcs[b.calc](v);
    if (b.law) return `<p class="law">근거: ${b.law.map(([k, x]) => `<a href="${esc(R.LAW[k][2])}" target="_blank" rel="noopener" title="${esc(R.LAW[k][1])}">${esc(R.LAW[k][0])}</a> ${esc(x)}`).join(", ")}</p>`;
    return "";
  }
  const flat = a => a.t + " " + JSON.stringify(a.b.filter(b => !b.law && !b.calc)).replace(/[*"{}[\]]/g, " ");
  function paint() {
    const v = B.v, w = word.toLowerCase(); let hit = 0;
    const h = B.ch.map(c => { const as = c.a.filter(a => !w || flat(a).toLowerCase().includes(w)); hit += as.length; return as.length ? `<section class="ch"><h2>제${c.no}장 ${esc(c.t)}</h2>${as.map(a => `<article class="art" id="${a.id}"><h3><a href="#${a.id}"><span>제${a.no}조</span>${tx(a.t)}</a></h3>${a.b.map(b => bl(b, v)).join("")}</article>`).join("")}</section>` : ""; }).join("");
    $("#body").innerHTML = (w ? `<p role="status">「${esc(word)}」이(가) 들어간 조항 ${hit}개입니다. <button type="button" id="all">모두 보기</button></p>` : "") + (h || `<p class="none">찾는 말이 없습니다. 「보강」, 「환불」처럼 짧게 적어 보세요.</p>`);
    const all = $("#all"); if (all) all.onclick = () => { $("#q").value = word = ""; paint(); };
    document.querySelectorAll("[data-calc]").forEach(calc);
  }
  function calc(box) {
    const v = B.v, out = box.querySelector("output"), g = n => Number(box.querySelector(`[name=${n}]`).value);
    const run = box.dataset.calc === "1" ? () => { const r = R.refund(g("p"), g("t"), g("d")); out.innerHTML = r ? `<b>${R.won(r.back)}</b><br>${r.why}${r.rate === 1 ? "이라 전부 돌려드립니다." : r.rate ? `이라 ${r.rate > .6 ? "3분의 2" : "2분의 1"}을 돌려드립니다.` : "라서 돌려드릴 금액이 없습니다."}` : "지난 횟수는 그 달 수업 횟수보다 많을 수 없습니다."; }
      : () => { const c = v.courses[g("c")], n = g("n"); out.innerHTML = n > 0 && n < 32 ? `<b>${R.won(R.fee(v, c, n))}</b>${v.sib ? `<br>형제 할인을 받으면 ${R.won(Math.round(R.fee(v, c, n) * (100 - v.sib) / 100))}` : ""}` : "횟수를 1에서 31 사이로 적어 주세요."; };
    box.oninput = run; run();
  }
  function show(rules, pub, note) {
    B = R.book(rules, pub); const v = B.v;
    $("#meta").innerHTML = [v.ok ? "정식 규정" : "검토용", "판 " + v.ver, v.eff ? "시행 " + R.dateK(v.eff) : "시행일은 정하는 중", "고친 날 " + R.dateK(v.rev)].map(x => `<span>${esc(x)}</span>`).join(" · ");
    const band = $("#band"); band.hidden = false;
    if (demo) band.innerHTML = `체험판에서 연 화면입니다. 여기서 고친 값은 이 기기에만 보입니다. <a href="../demo/app.html?t=${encodeURIComponent("행정")}#rules">시간표ㆍ금액 고치기</a>`;
    else if (note) band.textContent = note;
    else if (!v.ok) band.textContent = "검토용입니다. 원장님이 확인하신 뒤 정식 규정이 됩니다."; else band.hidden = true;
    $("#quick").innerHTML = [["table", "시간표"], ["fee", "교습비"], ["make", "보강"], ["refund", "환불"], ["loan", "책 빌리기"], ["sick", "아플 때"]].map(x => `<a href="#${x[0]}">${x[1]}</a>`).join("");
    $("#toc").innerHTML = B.ch.map(c => `<b>${c.no}. ${esc(c.t)}</b>${c.a.map(a => `<a href="#${a.id}">${esc(a.t)}</a>`).join("")}`).join("");
    paint(); jump();
  }
  const jump = () => { const e = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1))); if (e) e.scrollIntoView(); };

  let tm; $("#q").addEventListener("input", e => { clearTimeout(tm); tm = setTimeout(() => { word = e.target.value.trim(); paint(); }, 150); });
  // 찾는 중에 차례·바로가기를 누르면 모두 보기로 돌아간 뒤 그 조항으로
  document.addEventListener("click", e => { const a = e.target.closest('#toc a,#quick a'); if (!a) return; if (word) { $("#q").value = word = ""; paint(); } if (innerWidth <= 900) $("#tocd").open = false; });
  const wide = () => { if (innerWidth > 900) $("#tocd").open = true; }; wide(); addEventListener("resize", wide);
  addEventListener("scroll", () => { $("#up").hidden = scrollY < 900; }, { passive: true });
  $("#print").onclick = () => { if (word) { $("#q").value = word = ""; paint(); } print(); };
  $("#copy").onclick = async e => { const b = e.target; try { await navigator.clipboard.writeText(HERE); b.textContent = "복사했어요"; } catch { prompt("이 주소를 복사해 주세요", HERE); } setTimeout(() => b.textContent = "링크 복사", 1800); };

  const parse = s => { try { return typeof s === "string" ? JSON.parse(s || "{}") : s || {}; } catch { return {}; } };
  if (demo) { let s = ""; try { s = localStorage.getItem("crrules_demo"); } catch { /* 저장 칸을 못 쓰면 처음 값 */ } return show(parse(s), {}); }
  if (!API) return show({}, {});
  let done = 0; const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 6000), first = setTimeout(() => { if (!done) show({}, {}, "가장 최근에 고친 내용을 확인하고 있습니다."); }, 1500);
  fetch(API + "/api/public", { signal: ctl.signal }).then(r => { if (!r.ok) throw 0; return r.json(); })
    .then(p => { done = 1; show(parse(p.rules), p); })
    .catch(() => { done = 1; show({}, {}, "최근에 고친 내용을 받지 못했습니다. 잠시 뒤 다시 열어 주세요."); })
    .finally(() => { clearTimeout(t); clearTimeout(first); });
})();
