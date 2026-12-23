/* 클래식리더 체험판 — 운영규정: 위쪽 단추 · 「행정 → 운영규정」에서 시간표·금액 고치기 · 링크 보내기 (2026-12-23)
   글과 값의 원본은 site/rules/core.js. 여기서 고친 값은 이 기기에만 남음(crrules_demo — 날이 바뀌어도 그대로, 「처음 값으로」로 되돌림) */
(window.CR_MODS=window.CR_MODS||[]).push(function(K){ "use strict";
var X=window.CRX,V=K.V,LS=window.localStorage,KEY="crrules_demo",URL0="https://classicreader.github.io/rules/", at="../rules/?demo=1", box=null;
var get=function(k){try{return JSON.parse(LS.getItem(k)||"null");}catch(e){return null;}};
window.CR_rules=function(){ window.open(at,"_blank","noopener"); };
function mount(){ var h=document.getElementById("ruleForm"); if(!h) return; if(!box){ box=document.createElement("div"); CRRules.form(box,{value:get(KEY)||{},prev:get(KEY+"_prev"),link:at,save:function(v){ return new Promise(function(ok,no){ try{ LS.setItem(KEY+"_prev",LS.getItem(KEY)||"{}"); LS.setItem(KEY,JSON.stringify(v)); ok(); }catch(e){ no(new Error("이 기기에 저장할 자리가 없어요")); } }); }}); } if(h.firstChild!==box) h.appendChild(box); }
K.ruleTab=function(){ setTimeout(mount,0);
  return '<div class="c"><h3>운영규정</h3><p>보호자께 드리는 약속입니다. 아래 링크 하나로 누구에게나 보낼 수 있어요.</p><div class="row wr" style="gap:8px"><button class="b p" onclick="CR_rules()">운영규정 보기</button><button class="b" onclick="CRX.ruleCopy()">링크 복사</button><button class="b" onclick="CRX.msgTo(\'rules\',\'\')">안내 문구 보내기</button></div></div>'
  +'<div class="say tip">여기는 연습하는 체험판이라, 고친 값이 <b>이 기기에서만</b> 보입니다. 모든 분이 보는 규정은 원장님 계정으로 <a href="https://classicreader-admin.classicreader-dev.workers.dev/#site/rules" target="_blank" rel="noopener">정식 관리 프로그램</a>에서 고칩니다. 화면은 이곳과 똑같습니다.</div>'
  +'<div id="ruleForm"></div><p class="mu">원비 계산에 쓰는 수강료 표는 따로 있습니다. 금액이 바뀌면 <button class="b s" onclick="CRX.pt(\'설정\')">수강료 표 고치기</button>도 함께 해 주세요.</p>'; };
X.ruleCopy=function(){ var ok=function(){K.say("링크를 복사했어요. 카톡에 붙여 넣으세요");}; if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(URL0).then(ok,function(){window.prompt("이 주소를 복사해 주세요",URL0);}); else window.prompt("이 주소를 복사해 주세요",URL0); };
if(location.hash==="#rules"){ V.ot="규정"; state.moTab="form"; }
});
