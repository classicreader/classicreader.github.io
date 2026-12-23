/* 운영규정 고치는 칸 — 관리 프로그램(홈페이지 → 운영규정)과 체험판(행정 → 운영규정)이 함께 씀
   CRRules.form(자리, { value, prev, save(v) → Promise, link }) */
(function () {
  "use strict";
  const R = globalThis.CRRules, esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const CSS = `.crf{--w:#9C0052;font-size:16px;line-height:1.6;color:#25323B}.crf *{box-sizing:border-box}.crf details{background:#fff;border:1px solid #E9DDCA;border-radius:16px;margin:0 0 12px}.crf summary{cursor:pointer;padding:16px 18px;font-weight:700;font-size:17px;list-style:none;display:flex;gap:10px;align-items:baseline;flex-wrap:wrap}.crf summary::-webkit-details-marker{display:none}.crf summary small{font-weight:400;font-size:14px;color:#66727B}.crf summary::after{content:"펼치기";margin-left:auto;font-size:14px;font-weight:600;color:var(--w)}.crf details[open]>summary::after{content:"접기"}.crf .in{padding:0 18px 18px}
.crf .fl{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(230px,100%),1fr));gap:14px}.crf label{display:block;font-size:14.5px;font-weight:600}.crf label.wide{grid-column:1/-1}.crf label em{font-style:normal;font-weight:400;color:#66727B;display:block;font-size:13.5px}.crf .u{display:flex;align-items:center;gap:8px;margin-top:5px;font-weight:400}.crf input:not([type=checkbox]),.crf select,.crf textarea{font:inherit;font-size:16px;font-weight:400;width:100%;min-width:0;min-height:44px;padding:8px 11px;border:1px solid #CFC5B4;border-radius:10px;background:#FFFDF8;color:inherit}.crf .u input{flex:1}.crf .u span{flex:none;color:#4C5962}.crf textarea{min-height:96px;resize:vertical;margin-top:5px;display:block}.crf input:focus,.crf select:focus,.crf textarea:focus{outline:2px solid var(--w);outline-offset:1px}
.crf .dy{display:grid;grid-template-columns:92px 1fr 1fr;gap:8px;align-items:center;margin-bottom:8px}.crf .dy label{display:flex;align-items:center;gap:8px;font-size:16px;min-height:44px}.crf input[type=checkbox]{width:22px;height:22px;accent-color:var(--w);flex:none}.crf .dy.off input[type=time]{visibility:hidden}
.crf .co{border-top:1px solid #EFE6D8;padding:14px 0;display:grid;grid-template-columns:1.3fr 1fr .8fr 1.1fr 1.1fr auto;gap:10px;align-items:end}.crf .co:first-child{border-top:0;padding-top:0}@media(max-width:820px){.crf .co{grid-template-columns:1fr 1fr}.crf .co>button{grid-column:1/-1}}
.crf button{font:inherit;font-weight:600;min-height:44px;padding:9px 18px;border-radius:12px;border:1px solid #CFC5B4;background:#fff;color:#25323B;cursor:pointer}.crf button.p{background:var(--w);border-color:var(--w);color:#fff}.crf button:disabled{opacity:.45;cursor:default}.crf .bar{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:18px 0 6px}.crf .msg{border-radius:12px;padding:12px 16px;margin:12px 0;background:#F5F1E9}.crf .msg.bad{background:#FBE9EC;color:#7A1022}.crf .msg ul{margin:4px 0 0;padding-left:20px}.crf .msg b{font-weight:700}.crf table{border-collapse:collapse;width:100%;font-size:15px}.crf td,.crf th{text-align:left;padding:6px 8px;border-bottom:1px solid #E6DCCB;font-weight:400}`;
  const num = (k, l, u, lo, hi, em) => ({ k, l, u, lo, hi, em, t: "n" });
  const GR = [
    ["결석ㆍ보강ㆍ휴원", "알리는 때, 이월 횟수", [{ k: "notice", l: "결석은 언제까지 알려야 하나요", t: "s", o: ["전날", "이틀 전"] }, num("carry", "다음 달로 이월은 한 달에", "번까지", 0, 20), num("mkfull", "북토킹까지 하는 보강은 한 달에", "번까지", 0, 20, "0이면 제한을 적지 않습니다"), num("hold", "휴원하면 자리를 비워 두는 기간", "개월", 0, 12)]],
    ["책 대출", "권수, 날수, 늘리기", [num("loan", "한 번에 빌리는 책", "권", 1, 50), num("lday", "빌리는 기간", "일", 1, 60), num("lren", "늘려 주는 횟수", "번", 0, 10)]],
    ["납부와 할인", "안내 때, 늦을 때, 할인", [{ k: "payday", l: "교습비 안내하는 때", t: "x" }, num("sib", "형제자매 할인", "%", 0, 100, "0이면 할인을 적지 않습니다"), num("long", "2년 넘게 다닌 학생 할인", "%", 0, 100, "0이면 할인을 적지 않습니다"), num("owe1", "늦으면 문자를 보내는 날", "일 뒤", 1, 90), num("owe2", "전화로 상의하는 날", "일 뒤", 1, 90), num("owe3", "수업을 이어 갈지 정하는 날", "일 뒤", 1, 180), num("feenote", "교습비를 바꿀 때 미리 알리기", "일 전", 0, 180), { k: "etc", l: "따로 받는 기타경비", t: "x", em: "교육지원청에 등록한 것만. 없으면 비워 둡니다", w: 1 }]],
    ["그 밖의 안내", "휴관 알림, 주차, 차량, CCTV", [num("off", "쉬는 날은 미리 알리기", "일 전", 0, 60), num("level", "읽기 수준 확인", "개월마다", 1, 24), num("park", "무료 주차", "시간", 0, 24, "0이면 적지 않습니다"), num("reply", "불편한 점에 답하는 기한", "일 안", 1, 30), num("chg", "규정이 바뀌면 미리 알리기", "일 전", 0, 90), { k: "bus", l: "등하원 차량 안내", t: "x", em: "비워 두면 「등하원 차량은 다니지 않습니다」로 나옵니다", w: 1 }, { k: "cctv", l: "CCTV 안내", t: "a", em: "카메라가 있으면 목적, 위치, 보관하는 날수, 담당자를 적어 주세요. 비워 두면 조항이 나오지 않습니다", w: 1 }, { k: "more", l: "덧붙이는 조항", t: "a", em: "한 줄에 하나씩 「제목 | 내용」으로 적습니다. 예) 방학 특강 | 특강 시간과 금액은 따로 안내합니다", w: 1 }]],
  ];
  const fld = (f, v) => { const x = esc(v[f.k]);
    return `<label class="${f.w ? "wide" : ""}">${f.l}${f.em ? `<em>${f.em}</em>` : ""}${f.t === "n" ? `<span class="u"><input type="number" inputmode="numeric" data-k="${f.k}" min="${f.lo}" max="${f.hi}" value="${x}"><span>${f.u}</span></span>` : f.t === "s" ? `<span class="u"><select data-k="${f.k}">${f.o.map(o => `<option ${o === v[f.k] ? "selected" : ""}>${o}</option>`).join("")}</select></span>` : f.t === "a" ? `<textarea data-k="${f.k}" maxlength="2000">${x}</textarea>` : `<span class="u"><input data-k="${f.k}" maxlength="200" value="${x}"></span>`}</label>`; };
  const crow = c => `<div class="co"><label>과정 이름<span class="u"><input data-c="n" maxlength="24" value="${esc(c.n)}"></span></label><label>AR 범위<span class="u"><input data-c="ar" maxlength="24" value="${esc(c.ar)}"></span></label><label>수업 시간<span class="u"><input type="number" inputmode="numeric" data-c="min" min="10" max="300" value="${esc(c.min)}"><span>분</span></span></label><label>월 4회 금액<span class="u"><input type="number" inputmode="numeric" data-c="f4" min="0" step="1000" value="${esc(c.f4)}"><span>원</span></span></label><label>마지막 입실<span class="u"><input type="time" data-c="last" value="${esc(c.last)}"></span></label><button type="button" data-del aria-label="${esc(c.n)} 과정 빼기">빼기</button></div>`;

  R.form = function (el, o) {
    if (!document.getElementById("crfcss")) { const s = document.createElement("style"); s.id = "crfcss"; s.textContent = CSS; document.head.appendChild(s); }
    let base = R.merge(o.value), prev = o.prev || null;
    const $ = q => el.querySelector(q), $$ = q => [...el.querySelectorAll(q)];
    const g = (t, sub, inner, open) => `<details ${open ? "open" : ""}><summary>${t}<small>${sub}</small></summary><div class="in">${inner}</div></details>`;
    function paint(v) {
      el.innerHTML = `<div class="crf">` +
        g("여는 날과 시간표", "요일, 여는 시간, 입실 간격", v.days.map(([d, a, b], i) => `<div class="dy ${a ? "" : "off"}" data-d="${i}"><label><input type="checkbox" ${a ? "checked" : ""}> ${d}</label><input type="time" aria-label="${d}요일 여는 시간" value="${a || "13:00"}"><input type="time" aria-label="${d}요일 닫는 시간" value="${b || "19:30"}"></div>`).join("") + `<div class="fl" style="margin-top:14px">${fld(num("step", "몇 분마다 들어오나요", "분", 5, 120, "수업 시간표가 이 간격으로 저절로 만들어집니다"), v)}</div>`, 1) +
        g("과정과 교습비", "이름, 시간, 금액, 마지막 입실", `<div id="crfC">${v.courses.map(crow).join("")}</div><button type="button" data-add>＋ 과정 더하기</button><div class="fl" style="margin-top:16px">${fld(num("extra", "4회를 넘으면 한 번마다 더하는 금액", "원", 0, 1e6, "8회와 12회 금액은 저절로 계산됩니다"), v)}</div><div class="msg">교육지원청에 등록한 금액과 같아야 합니다. 금액을 바꾸면 변경 등록을 먼저 해 주세요.</div>`, 1) +
        GR.map(([t, s, f]) => g(t, s, `<div class="fl">${f.map(x => fld(x, v)).join("")}</div>`)).join("") +
        g("정식 규정으로 바꾸기", v.ok ? "지금 정식 규정" : "지금 검토용", `<label style="display:flex;gap:10px;align-items:center;font-size:16px"><input type="checkbox" data-ok ${v.ok ? "checked" : ""}> 원장님이 모두 확인했습니다. 「검토용」 표시를 뺍니다</label><div class="fl" style="margin-top:14px"><label>시행하는 날<span class="u"><input type="date" data-k="eff" value="${esc(v.eff)}"></span></label><label>판 번호<span class="u"><input data-k="ver" maxlength="10" value="${esc(v.ver)}"></span></label></div>`) +
        `<div data-msg aria-live="polite"></div><div class="bar"><button type="button" class="p" data-save>바뀐 곳 확인하고 저장</button><button type="button" data-prev ${prev ? "" : "disabled"}>저장하기 전으로</button><button type="button" data-def>처음 값으로</button></div></div>`;
      bind();
    }
    function read() {
      const v = JSON.parse(JSON.stringify(base));
      $$("[data-k]").forEach(i => { const k = i.dataset.k; v[k] = typeof R.DEF[k] === "number" ? Number(i.value || 0) : i.value.trim(); });
      v.days = $$("[data-d]").map((r, i) => { const [c, a, b] = r.querySelectorAll("input"); return [R.DEF.days[i][0], c.checked ? a.value : "", c.checked ? b.value : ""]; });
      v.courses = $$(".co").map(r => Object.fromEntries([...r.querySelectorAll("[data-c]")].map(i => [i.dataset.c, i.type === "number" ? Number(i.value || 0) : i.value.trim()])));
      v.ok = $("[data-ok]").checked ? 1 : 0;
      return R.merge(v);
    }
    const msg = (h, bad) => { const m = $("[data-msg]"); m.innerHTML = h ? `<div class="msg ${bad ? "bad" : ""}">${h}</div>` : ""; if (h) m.scrollIntoView({ block: "center" }); };
    const li = a => "<ul>" + a.map(x => `<li>${esc(x)}</li>`).join("") + "</ul>";
    async function put(v, done) {
      v.rev = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
      try { await o.save(v); prev = base; base = v; paint(v); msg(`<b>${done}</b>${o.link ? ` <a href="${esc(o.link)}" target="_blank" rel="noopener">규정에서 보기 ↗</a>` : ""}`); }
      catch (e) { msg(`<b>저장하지 못했어요.</b> ${esc(e.message || "잠시 뒤 다시 눌러 주세요")}`, 1); }
    }
    function ask(v) {
      const c = R.check(v), d = R.diff(base, v);
      if (c.bad.length) return msg(`<b>이 부분을 먼저 고쳐 주세요</b>${li(c.bad)}`, 1);
      if (!d.length) return msg("바뀐 곳이 없어요.");
      msg(`<b>이렇게 바뀝니다</b><table><tbody>${d.map(x => `<tr><td>${esc(x[0])}</td><td>${esc(x[1])} → <b>${esc(x[2])}</b></td></tr>`).join("")}</tbody></table>${c.warn.length ? `<p style="margin:10px 0 0"><b>살펴보세요</b></p>${li(c.warn)}` : ""}<div class="bar" style="margin-bottom:0"><button type="button" class="p" data-yes>이대로 저장</button><button type="button" data-no>더 고치기</button></div>`);
      $("[data-yes]").onclick = e => { e.target.disabled = true; put(v, "저장했어요."); }; $("[data-no]").onclick = () => msg("");
    }
    function bind() {
      $$("[data-d] input[type=checkbox]").forEach(c => c.onchange = () => c.closest(".dy").classList.toggle("off", !c.checked));
      const del = () => $$("[data-del]").forEach(b => b.onclick = () => { if ($$(".co").length < 2) return msg("과정은 하나 이상 있어야 해요.", 1); b.closest(".co").remove(); });
      del(); $("[data-add]").onclick = () => { if ($$(".co").length >= 8) return; $("#crfC").insertAdjacentHTML("beforeend", crow({ n: "", ar: "", min: 60, f4: 0, last: "17:40" })); del(); $$(".co").pop().querySelector("input").focus(); };
      $("[data-save]").onclick = () => { const r = $$(".co").find(x => !x.querySelector("[data-c=n]").value.trim()); if (r) return msg("이름이 비어 있는 과정이 있어요. 이름을 적거나 「빼기」를 눌러 주세요.", 1); ask(read()); };
      $("[data-prev]").onclick = () => prev && ask(R.merge(prev)); $("[data-def]").onclick = () => ask(R.merge({}));
    }
    paint(base);
    return { read };
  };
})();
