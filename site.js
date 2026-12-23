// 홈페이지 — 공지·교습비·연락처·서가 숫자는 관리 프로그램에서 받아 그림(학생 자료 없음)
(function () {
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const DAY = ["일", "월", "화", "수", "목", "금", "토"];
  const API = (document.getElementById("crapi")?.content || "").replace(/\/$/, "");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 머리 줄: 내려가면 밑줄, 휴대폰 메뉴 열고 닫기
  const hd = $("#hd"), menu = $("#menu"), burger = $("#burger");
  addEventListener("scroll", () => hd.classList.toggle("on", scrollY > 8), { passive: true });
  const setMenu = open => { menu.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); burger.textContent = open ? "✕" : "☰"; };
  burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  menu.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
  addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

  // 천천히 나타나기(동작 줄이기 설정이면 바로)
  const rv = document.querySelectorAll(".rv");
  if (calm || !("IntersectionObserver" in window)) rv.forEach(el => el.classList.add("in"));
  else {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    rv.forEach(el => io.observe(el));
  }

  // 숫자 세어 올라가기
  const NUM = { nbooks: ["권", "서가의 원서"], ncap: ["명", "한 반 정원"], ndays: ["회", "한 주에 오는 날"] };
  function count(k, n) {
    if (!n) return; // 숫자가 없으면 처음 적힌 사실을 그대로 둠
    const li = $(`[data-n="${k}"]`); li.innerHTML = `<b><span id="${k}"></span><small>${NUM[k][0]}</small></b><span>${NUM[k][1]}</span>`;
    const el = $("#" + k);
    if (calm || !("IntersectionObserver" in window)) { el.textContent = n.toLocaleString("ko-KR"); return; }
    el.textContent = "0";
    const io = new IntersectionObserver(es => {
      if (!es[0].isIntersecting) return; io.disconnect();
      const t0 = performance.now(), dur = 1200;
      const step = t => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(n * e).toLocaleString("ko-KR"); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
    io.observe(el);
  }

  // 소식이 하나도 없으면 빈 칸을 보이지 않음(메뉴에서도 숨김)
  const newsOff = off => { $("#news").hidden = off; menu.querySelector('a[href="#news"]').hidden = off; };

  const para = t => String(t || "").split(/\n\s*\n/).map(p => `<p>${esc(p.trim())}</p>`).join("");

  fetch(API + "/api/public").then(r => r.json()).then(p => {
    $("#notready").hidden = !!p.ready;
    document.body.classList.toggle("draft", !p.ready);
    if (p.ready) $("#robots").content = "index,follow";

    // 사진: 관리 프로그램 「홈페이지 → 사진」에서 올린 것이 있으면 바꿔 끼움(없으면 임시 그림 그대로)
    const im = p.images || {};
    document.querySelectorAll("[data-img]").forEach(el => {
      const k = im[el.dataset.img] ? el.dataset.img : el.dataset.img === "hero_m" && im.hero ? "hero" : ""; if (!k) return; // 휴대폰 사진이 없으면 PC 사진으로
      const u = `${API}/api/img/${k}?v=${encodeURIComponent(im[k])}`;
      if (el.tagName === "SOURCE") el.srcset = u; else el.src = u;
      el.closest(".brandpic")?.classList.add("photo"); // 진짜 사진이 오면 브랜드 그림 꾸밈을 걷음
    });

    // 숫자 띠
    count("nbooks", p.books || 0);
    const caps = (p.classes || []).map(c => c.capacity).filter(Boolean);
    count("ncap", caps.length ? Math.max(...caps) : 0);
    const days = (p.classes || []).map(c => String(c.days).split(",").filter(Boolean).length);
    count("ndays", days.length ? Math.max(...days) : 0);

    // 반
    $("#classes").innerHTML = (p.classes || []).map(c => `<div class="cls"><b>${esc(c.name)}</b><span>${String(c.days).split(",").map(d => DAY[d]).join("·")} ${esc(c.start_time)}~${esc(c.end_time)}</span></div>`).join("");

    // 서가 — 단계마다 한 권
    const lvl = a => a < 2 ? "그림책" : a < 3 ? "리더스북" : a < 4 ? "얼리 챕터북" : a < 6 ? "챕터북" : "소설 · 고전";
    $("#books").innerHTML = (p.shelf || []).map(b => `<div class="book"><div><b>${esc(b.title)}</b><br><small>${esc(b.author || "")}</small></div><span class="lv">${lvl(+b.atos)} · AR ${esc(b.atos)}</span></div>`).join("");

    // 가르치는 사람 · 편지 · 종교 안내(설정에 쓴 것이 있을 때만 바꿈)
    if (p.director_name) $("#dname").textContent = p.director_name;
    if (p.director_bio) $("#dbio").textContent = p.director_bio;
    if (p.vice_name) $("#vname").textContent = p.vice_name;
    if (p.vice_bio) $("#vbio").textContent = p.vice_bio;
    if (p.letter) { const L = $("#letter"); L.innerHTML = para(p.letter) + `<p class="sign">원장 · 부원장 드림</p>`; L.hidden = false; }
    if (p.religion_text) $("#religion").textContent = p.religion_text;

    // 이용안내
    if (p.hours) $("#hours").textContent = p.hours;
    if (p.address) $("#addr").textContent = p.address;
    if (p.ready && p.fee_text) $("#fee").innerHTML = `<p class="fee">${esc(p.fee_text)}</p><p class="small" style="margin-top:8px">교육지원청에 신고한 교습비예요.</p>`;

    // 소식
    $("#posts").innerHTML = (p.posts || []).map(x => `<article class="post"><time>${esc(String(x.created_at).slice(0, 10).replace(/-/g, ". "))}</time><h3>${esc(x.title)}</h3><p>${esc(x.body)}</p></article>`).join("") || "";
    newsOff(!(p.posts || []).length);

    // 학원 광고 표시: 명칭·등록번호·교습비
    const legal = [p.academy_name, p.reg_no ? `학원 등록번호 ${p.reg_no}` : "", p.owner_name ? `대표 ${p.owner_name}` : "", p.biz_no ? `사업자등록번호 ${p.biz_no}` : "", p.address, p.phone].filter(Boolean);
    $("#flegal").textContent = legal.join(" · ");
    if (p.phone) $("#mtel").href = "tel:" + p.phone.replace(/[^\d+]/g, ""); else $("#mtel").classList.add("off");
    if (p.kakao && /^https:\/\/(pf\.kakao\.com|open\.kakao\.com)\//.test(p.kakao)) { $("#mkakao").href = p.kakao; $("#mkakao").target = "_blank"; $("#mkakao").rel = "noopener"; } else $("#mkakao").classList.add("off");
  }).catch(() => { newsOff(true); $("#notready").hidden = false; });

  // 상담 예약
  const f = $("#cform"), msg = $("#cmsg");
  f.addEventListener("submit", async e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(f)); d.agree = f.agree.checked;
    if (!d.parent_name.trim() || d.phone.replace(/\D/g, "").length < 9) { msg.textContent = "보호자 성함과 연락처를 적어 주세요."; return; }
    if (!d.agree) { msg.textContent = "개인정보 수집·이용에 동의해 주세요."; return; }
    const b = f.querySelector("button"); b.disabled = true; msg.textContent = "보내는 중…";
    try {
      const r = await fetch(API + "/api/consult", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(d) });
      const j = await r.json().catch(() => { throw new TypeError("연결"); });
      if (!r.ok) throw new Error(j.error);
      f.reset(); msg.textContent = "잘 받았어요. 하루 안에 연락드릴게요. 감사합니다!";
    } catch (err) { msg.textContent = (err instanceof TypeError ? "지금은 보내지 못했어요(연결 문제)" : (err.message || "보내지 못했어요")) + " — 전화나 카카오톡으로 문의해 주세요."; }
    b.disabled = false;
  });
})();
