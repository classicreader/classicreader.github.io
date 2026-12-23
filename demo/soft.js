/* 클래식리더 체험판 — 부드러운 화면: 화면 머리 그림 · 3단계 사용법 · 큰 바로가기 · 무엇이든 찾기 · 되돌리기 · 글씨 크게 (2026-12-23) */
(window.CR_MODS=window.CR_MODS||[]).push(function(K){ "use strict";
var D=K.D,V=K.V,E=K.E,J=K.J,T0=K.T0,X=window.CRX,S=window.CR_SCREEN,P=window.CR_PHONE, LS=window.localStorage;
var get=function(k){try{return LS.getItem("crdemo_ui_"+k);}catch(e){return null;}}, set=function(k,v){try{LS.setItem("crdemo_ui_"+k,v);}catch(e){}};

/* ── 화면 머리: 그림 + 처음 쓰는 분을 위한 세 걸음 ── */
var HD={
 "오늘":["today",["아이가 오면 이름을 눌러요","「오늘 챙길 일」을 위에서부터 하나씩 해요","다 끝나면 「마감 보고」를 보내요"]],
 "원비":["pay",["달을 고르고 「청구서 만들기」를 눌러요","「안내 문구 보내기」로 가정에 알려요","돈이 들어오면 「받기」를 눌러 적어요"]],
 "문구":["msg",["보낼 상황을 골라요","학생을 고르면 이름과 금액이 저절로 채워져요","「복사하기」를 누르고 카톡에 붙여 넣어요"]],
 "행정":["form",["위에서 하고 싶은 일을 골라요","「서식」에서는 종이 이름을 눌러 화면에서 바로 적어요","「발행하고 보관」을 누르면 「보관함」에 모여요"]],
 "북토킹":["talk",["이야기할 학생을 골라요","읽은 책과 퀴즈 점수를 골라요","한마디를 적고 저장해요"]],
 "도서":["book",["책 이름을 적어 찾아요","「빌려주기」를 누르고 학생을 골라요","돌아온 책은 「반납」을 눌러요"]],
 "성장":["grow",null],"AR":["grow",null] };
function deco(h,k){ var d=HD[k], a='<div class="cr"><div class="hd">'; if(!d||h.indexOf(a)!==0) return h;
  var i=a.length, n=1, r=/<(\/?)div\b[^>]*>/g, m; r.lastIndex=i; while(n&&(m=r.exec(h))) n+=m[1]?-1:1; if(n) return h; var end=r.lastIndex;
  var tv=get("tip_"+k), hid=tv==="off"||(!tv&&k==="오늘"&&isPhoneView()), tip=!d[1]?"":hid?"":'<div class="tip3"><b>이렇게 하면 돼요</b><ol>'+d[1].map(function(x){return '<li>'+x+'</li>';}).join("")+'</ol><button class="tx" onclick="CRX.tip('+J(k)+',0)">알겠어요, 접기</button></div>';
  return '<div class="cr"><div class="hero"><div class="hd">'+h.slice(i,end-6)+(d[1]&&hid?'<button class="b how" onclick="CRX.tip('+J(k)+',1)">사용법 보기</button>':'')+'</div><img src="img/u-'+d[0]+'.webp" alt="" width="420" height="278"></div>'+tip+h.slice(end); }
Object.keys(HD).forEach(function(k){ var f=S[k]; if(!f) return; var g=function(){return deco(f(),k);}; Object.keys(P).forEach(function(p){ if(P[p]===f) P[p]=g; }); S[k]=g; });

/* ── 큰 바로가기: 말로 고르기 ── */
var IC={in:'<path d="M20 6L9 17l-5-5"/>',abs:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',pay:'<circle cx="12" cy="12" r="9"/><path d="M8 9l2 7 2-6 2 6 2-7M7 12h10"/>',msg:'<path d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5z"/>',book:'<path d="M12 6c-2-2-5-2-8-2v14c3 0 6 0 8 2 2-2 5-2 8-2V4c-3 0-6 0-8 2zM12 6v14"/>',con:'<path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2"/><circle cx="9.5" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/>',form:'<path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v7H6z"/>',end:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',find:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',undo:'<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>'};
var ic=function(k,s){return '<svg width="'+(s||24)+'" height="'+(s||24)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[k]+'</svg>';};
var GO=[["in","아이가 왔어요","출석 적기","CRX.toIn()"],["abs","못 온다고 연락 왔어요","결석·보강 정하기","CRX.absNew()"],["pay","원비를 받았어요","받은 돈 적기","CRX.goPay()"],["msg","안내 문자를 보내요","글 골라 복사하기","CRX.top('문구')"],["book","책을 빌려줘요","빌려주기·반납","CRX.top('도서')"],["con","새 학생이 왔어요","등록 순서 보기","V_off('신규')"],["form","서식을 써요","고지서·영수증·신청서","V_off('서식')"],["end","오늘을 마쳐요","마감 보고 쓰기","CRX.msgTo('end','')"]];
K.goTiles=function(){ return '<div class="go8" aria-label="바로가기">'+GO.map(function(g){return '<button class="go1 g-'+g[0]+'" onclick="'+g[3]+'"><i>'+ic(g[0])+'</i><span><b>'+g[1]+'</b><small>'+g[2]+'</small></span></button>';}).join("")+'</div>'; };
K.hi=function(){ var h=new Date().getHours(); return h<5?"늦은 시간까지 수고하셨어요":h<11?"좋은 아침이에요":h<17?"좋은 오후예요":h<21?"오늘도 애쓰셨어요":"늦은 시간까지 수고하셨어요"; };
K.findBtn=function(c){ return '<button class="'+(c||"b")+' findb" onclick="CRX.find()">'+ic("find",17)+(c==="catLink"?'찾기':'무엇이든 찾기')+'</button>'; };

/* ── 무엇이든 찾기 ── */
var L=null; function list(){ if(L) return L; L=[
 ["출석 적기","아이 왔어요 등원 체크","CRX.top('오늘')"],["결석 적기","못 와요 아파요 감기 여행 보강 이월","CRX.x();CRX.absNew()"],["보강·이월 정하기","보충 결석 다음 달","CRX.pt('보강')"],["청구서 만들기","원비 수강료 이번 달 다음 달 계산","CRX.pt('수납')"],["받은 원비 적기","입금 납부 카드 현금 돈 받았어요 수납","CRX.goPay()"],["밀린 원비 보기","미납 안 낸 독촉","CRX.pt('미납')"],["환불 계산","퇴원 그만 돌려주기 반환","CRX.pt('환불')"],["지출 적기","월세 급여 비용 손익 장부 세금","CRX.pt('장부')"],["수강료 표·쉬는 날 바꾸기","휴원일 공휴일 할인 계좌 설정 형제","CRX.pt('설정')"],
 ["새 학생 등록 순서","신규 입학 처음","V_off('신규')"],["학생 이름·연락처 새로 넣기","등록 신규 추가","openStuM()"],["오늘 할 일 목록","업무 체크 청소","V_off('할일')"],["선생님 근무시간","급여 월급 시급 알바 강사 근무표","V_off('선생님')"],["스탬프 세기","마켓데이 도장 선물","V_off('스탬프')"],["운영규정 보기","규정 약속 규칙 시간표 환불 기준 링크","CR_rules()"],["운영규정 고치기","시간표 금액 보강 횟수 대출 바꾸기 규정","V_off('규정')"],["보관한 서식 찾기","서식함 보관함 발행 구글 드라이브 저장 신청서 원서 검색","CRX.dTab('box')"],["비치 서류 점검","교육청 교육지원청 게시 연수","V_off('점검')"],
 ["책 찾기·빌려주기","도서 대출 원서","CRX.bt('책장')"],["빌려 간 책 반납","돌려받기 대출","CRX.bt('대출')"],["늦은 책 보기","연체 안 가져온","CRX.loanLate()"],["북토킹 적기","책 이야기 퀴즈 점수 한마디","CRX.top('북토킹')"],["읽기 성장 보기","그래프 리포트 권수","CRX.top('성장')"],["레벨테스트 결과 넣기","STAR AR 시험","CRX.top('AR')"]].map(function(x){return ["할 일"].concat(x);});
 (K.TPL||[]).forEach(function(t){ L.push(["문구",t[2],t[1]+" 문자 카톡 안내 보내기","CRX.msgTo("+J(t[0])+",'')"]); });
 (K.FORMS||[]).forEach(function(f){ L.push(["서식",f[2],f[1]+" 인쇄 종이 출력 발행 쓰기","CRX.form("+J(f[0])+")"]); });
 return L; }
K.finder=list;
var nz=function(s){return String(s).replace(/\s/g,"").toLowerCase();};
function hits(q){ var a=list(), w=q.trim().split(/\s+/).map(nz).filter(Boolean); if(!w.length) return a.filter(function(x){return x[0]==="할 일";}).slice(0,8);
  var o=K.act().filter(function(s){return nz(s.n).indexOf(nz(q))>=0;}).slice(0,6).map(function(s){return ["학생",s.n,"","CRX.x();CRX.stu("+J(s.n)+")"];});
  var sc=function(x){ var t=nz(x[1]), k=nz(x[2]), c=0; for(var i=0;i<w.length;i++){ var u=w[i]; if(t.indexOf(u)===0)c+=4; else if(t.indexOf(u)>=0)c+=3; else if(k.indexOf(u)>=0)c+=1; else if(u.length>2&&(t.indexOf(u.slice(0,2))>=0||k.indexOf(u.slice(0,2))>=0))c+=.5; else return 0; } return c+(x[0]==="할 일"?.4:0); };
  return o.concat(a.map(function(x){return [sc(x),x];}).filter(function(x){return x[0]>0;}).sort(function(a,b){return b[0]-a[0];}).slice(0,9).map(function(x){return x[1];})); }
function fl(q){ var h=hits(q); return h.length?h.map(function(x){return '<button class="row" onclick="CRX.x();'+x[3]+'"><span class="tg '+({"할 일":"w","문구":"gr","서식":"o","학생":""}[x[0]]||"")+'">'+x[0]+'</span><span class="m">'+E(x[1])+'</span></button>';}).join(""):'<div class="empty">찾지 못했어요. 「환불」, 「결석」처럼 짧게 적어 보세요</div>'; }
document.addEventListener("keydown",function(e){ if((e.metaKey||e.ctrlKey)&&e.key==="k"){ e.preventDefault(); X.find(); } });

/* ── 방금 한 일 되돌리기 ── */
var persist=window.persistAtt, sv=CRSEED.save, base="", stack=[], arm=0, tm=0, q=0;
var snap=function(){ return JSON.stringify({D:D,W:state.weeks,G:STUDENTS.map(function(s){return [s.n,s.grade];})}); };
function put(a,b){ if(Array.isArray(a)&&Array.isArray(b)){ a.length=0; b.forEach(function(x){a.push(x);}); return; } Object.keys(a).forEach(function(k){if(!(k in b))delete a[k];}); Object.keys(b).forEach(function(k){ var x=a[k],y=b[k]; if(x&&y&&typeof x==="object"&&typeof y==="object"&&Array.isArray(x)===Array.isArray(y)) put(x,y); else a[k]=y; }); }
function look(){ q=0; var n; try{ n=snap(); }catch(e){ return; } if(n===base) return; var was=base; base=n; if(!was||Date.now()-arm>2500) return; stack.push(was); if(stack.length>15) stack.shift(); chip(); }
function touch(){ if(!q) q=setTimeout(look,60); }
CRSEED.save=function(o){ sv.call(CRSEED,o); touch(); }; window.persistAtt=function(){ var r=persist.apply(this,arguments); touch(); return r; };
document.addEventListener("click",function(e){ if(e.target.closest&&e.target.closest(".cr")) arm=Date.now(); },true); document.addEventListener("change",function(e){ if(e.target.closest&&e.target.closest(".cr")) arm=Date.now(); },true);
function chip(){ var c=document.getElementById("crUndo"); if(!c){ c=document.createElement("div"); c.id="crUndo"; c.setAttribute("role","status"); document.body.appendChild(c); } c.className=isPhoneView()?"ph on":"on"; c.innerHTML='<span>적어 두었어요</span><button onclick="CRX.undo()">'+ic("undo",17)+'방금 한 일 되돌리기</button>'; clearTimeout(tm); tm=setTimeout(function(){c.className=c.className.replace("on","");},9000); }
function undo(){ var s=stack.pop(), c=document.getElementById("crUndo"); if(!s) return K.say("되돌릴 일이 없어요"); s=JSON.parse(s); var t=Date.now();
  Object.keys(state.weeks).forEach(function(w){ var a=state.weeks[w], b=s.W[w]; if(!a||!b||!a.cells) return; Object.keys(a.cells).forEach(function(k){ var m=(a.cells[k]||{}).marks, o=((b.cells||{})[k]||{}).marks||{}; if(!m) return; Object.keys(m).forEach(function(n){ if(JSON.stringify(m[n])===JSON.stringify(o[n])) return; m[n]=Object.assign({s:"",k:"정규",m:"",by:""},o[n]||{},{t:t}); a.t=t; }); }); });
  put(D,s.D); s.G.forEach(function(g){ var x=K.stu(g[0]); if(x&&x.grade!==g[1]){ x.grade=g[1]; x._t=t; } });
  V.f=null; sv.call(CRSEED,D); persist(); base=snap(); K.ovx(); if(c) c.className=""; K.go(); K.say("되돌렸어요"); if(stack.length) setTimeout(chip,1600); }
setTimeout(function(){ base=snap(); },400);

/* ── 글씨 크게 ── */
var big=function(){ document.documentElement.classList.toggle("crBig",get("big")==="1"); }; big();

Object.assign(X,{ undo:undo, tip:function(k,v){ set("tip_"+k,v?"on":"off"); K.go(); }, big:function(){ set("big",get("big")==="1"?"0":"1"); big(); K.go(); },
  toIn:function(){ var e=document.getElementById("crIn"); if(!e) return; e.scrollIntoView({behavior:"smooth",block:"center"}); e.classList.remove("wink"); void e.offsetWidth; e.classList.add("wink"); K.say("온 아이의 이름을 눌러 주세요"); },
  pt:function(t){ V.pt=t; X.top("원비"); }, bt:function(t){ V.bt=t; X.top("도서"); },
  goPay:function(){ V.pt="미납"; X.top("원비"); }, find:function(){ K.ov("무엇이든 찾기",'<input id="crFq" autocomplete="off" placeholder="학생 이름이나 할 일을 적어 보세요 (예: 환불)" style="width:100%" oninput="CRX.fq(this.value)" onkeydown="if(event.key===\'Enter\'&&!event.isComposing&&event.keyCode!==229){var b=document.querySelector(\'#crFl button\');if(b)b.click();}"><div id="crFl">'+fl("")+'</div>'); },
  fq:function(v){ document.getElementById("crFl").innerHTML=fl(v); } });
});
