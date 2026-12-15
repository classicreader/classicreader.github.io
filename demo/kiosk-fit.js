/* 체험판은 아무 때나 열어 보므로, 수업 시간이 아니면 오늘 수업 가운데 하나를 골라 보여 준다 */
(function(){
  var orig = window.updateClass;
  if(typeof orig !== "function") return;
  window.updateClass = function(){
    orig();
    if(S.curSlot) return;                       /* 진짜 수업 시간 → 원래대로 */
    var w = S.weeks && S.weeks[curWeek()];
    if(!w || !w.cells) return;
    /* 오늘 요일의 수업을 먼저 찾고(학생이 가장 많은 칸), 오늘 수업이 없으면(일요일 등) 아무 칸이나 */
    var todayCode = DAY_CODE[new Date().getDay()];
    /* 고르는 기준: ①아직 출석을 안 찍은 수업 먼저 ②배치된 학생이 많은 수업 */
    function pick(onlyToday){
      var b = null, bs = -1;
      for(var k in w.cells){
        if(onlyToday && k.split("-")[0] !== todayCode) continue;
        var c = w.cells[k];
        if(!c || !c.lv) continue;
        var n = (c.lv[0]||[]).length + (c.lv[1]||[]).length + (c.lv[2]||[]).length;
        if(!n) continue;
        var done = 0, mk = c.marks || {};
        for(var nm in mk){ if(mk[nm] && mk[nm].s) done++; }
        var score = (done ? 0 : 1000) + n;      /* 미출석 수업에 큰 가산점 */
        if(score > bs){ bs = score; b = k; }
      }
      return b;
    }
    var best = pick(true) || pick(false);
    if(!best) return;
    S.curSlot = best;
    var lbl = ((S.schedule && S.schedule.cells && S.schedule.cells[best]) || {}).l || "";
    S.curClassLabel = lbl;
    var bar = document.getElementById("classbar");
    if(bar){
      bar.className = "classbar";
      bar.textContent = "📍 지금 수업 — " + best.split("-")[1] + ":00 " + lbl + "  (체험판)";
    }
  };
  try{ updateClass(); if(typeof render === "function") render(); }catch(e){}
})();
/* 이름표 옆 작은 색은 띠 대신 AR 레벨 색 */
try{ window.beltColorOf=function(g){ var m=/([\d.]+)/.exec(g||""); return m?["#8A959C","#C79A2B","#C56A2D","#4F8A57","#3C7DA6","#7A5CA0","#9C0052"][Math.min(6,Math.floor(m[1]))]:"#E8EAED"; }; if(typeof render==="function") render(); }catch(e){}
