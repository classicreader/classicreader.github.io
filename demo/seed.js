/* 클래식리더 체험판 — 가상 자료 만들기
   모든 이름·책 기록·상담은 지어낸 것. 날마다 「오늘」에 맞춰 이 브라우저 안에서 새로 만들고, 바깥으로 보내지 않는다. */
(function(){
"use strict";
var VER="5", DAY=86400000, P=function(n){return (n<10?"0":"")+n;};
var ymd=function(d){return d.getFullYear()+"-"+P(d.getMonth()+1)+"-"+P(d.getDate());};
var add=function(s,n){var d=new Date(s+"T12:00:00"); d.setDate(d.getDate()+n); return ymd(d);};
var dow=function(s){return new Date(s+"T12:00:00").getDay();};
var monday=function(s){return add(s,-((dow(s)+6)%7));};
var HOL={}; ["2026-09-24","2026-09-25","2026-09-26","2026-10-03","2026-10-05","2026-10-09","2026-12-25","2026-12-29","2026-12-30","2026-12-31","2027-01-01","2027-02-06","2027-02-08","2027-02-09","2027-03-01","2027-05-05","2027-05-13","2027-07-17","2027-07-29","2027-07-30","2027-07-31","2027-08-16","2027-09-14","2027-09-15","2027-09-16","2027-10-04","2027-10-09","2027-10-11","2027-12-25","2027-12-27"].forEach(function(x){HOL[x]=1;});
var TODAY=ymd(new Date()), NOW=Date.now(), BUILD=VER+":"+TODAY;
var seed=0; for(var i=0;i<TODAY.length;i++) seed=(seed*31+TODAY.charCodeAt(i))>>>0;
var R=function(){ seed=(seed+0x6D2B79F5)>>>0; var t=seed; t=Math.imul(t^(t>>>15),t|1); t^=t+Math.imul(t^(t>>>7),t|61); return ((t^(t>>>14))>>>0)/4294967296; };
var pick=function(a){return a[Math.floor(R()*a.length)];}, between=function(a,b){return a+Math.floor(R()*(b-a+1));};
var r1=function(n){return Math.round(n*10)/10;};

/* ── 가짜 창고: 구글 대신 이 브라우저에만 적는다(관리 화면과 키오스크가 서로 이어지는 길) ── */
var CK="crdemo_cloud_";
function rows(st){ try{ return JSON.parse(localStorage.getItem(CK+st)||"null"); }catch(e){ return null; } }
function rev(st){ return Number(localStorage.getItem(CK+"rev_"+st)||0); }
function put(st,rw){ try{ localStorage.setItem(CK+st,JSON.stringify(rw)); localStorage.setItem(CK+"rev_"+st,String(rev(st)+1)); }catch(e){} return rev(st); }
function pack(o){ var t=JSON.stringify(o), rw=[["JSON"]]; for(var i=0;i<t.length;i+=45000) rw.push([t.slice(i,i+45000)]); return rw; }
var REAL=window.fetch?window.fetch.bind(window):null;
var res=function(txt,js){ return Promise.resolve({ok:true,status:200,text:function(){return Promise.resolve(txt!=null?txt:JSON.stringify(js));},json:function(){return Promise.resolve(js===undefined?null:js);}}); };
window.fetch=function(u,o){ u=String((u&&u.url)||u||"");
  if(/^https:\/\/www\.googleapis\.com\/(upload\/)?drive\/v3\//.test(u)) return REAL(u,o);   /* 서식함(docs.js)만: 사용자가 이은 자기 구글 드라이브 */
  if(u.indexOf("demo.invalid")<0){ if(/^https?:/.test(u)&&u.indexOf(location.origin)!==0) return Promise.reject(new Error("체험판은 바깥과 연결하지 않습니다")); return REAL(u,o); }
  var b=null; try{ b=o&&o.body?JSON.parse(o.body):null; }catch(e){}
  if(o&&String(o.method||"").toUpperCase()==="POST"){ if(!b||b.action||!b.store) return res("OK"); return res("OK:"+put(b.store,b.rows||[])); }
  var m=/[?&]store=([^&]+)/.exec(u), st=m?decodeURIComponent(m[1]):"", rw=rows(st)||[];
  if(/[?&]rev=1/.test(u)) return res(null,{rev:rev(st)});
  if(/[?&]v=2/.test(u)) return res(null,{rev:rev(st),rows:rw});
  return res(null,rw); };

/* ── 책 (제목·지은이는 실제 책, 레벨·점수는 체험용 예시 값) ── */
var BOOKS=[["Go, Dog. Go!","P. D. Eastman",1.2,.5],["Biscuit","Alyssa Satin Capucilli",1.4,.5],["Green Eggs and Ham","Dr. Seuss",1.5,.5],["Are You My Mother?","P. D. Eastman",1.6,.5],["Little Bear","Else H. Minarik",1.7,.5],["Nate the Great","M. W. Sharmat",2.0,.5],["The Cat in the Hat","Dr. Seuss",2.1,.5],["Danny and the Dinosaur","Syd Hoff",2.3,.5],["Amelia Bedelia","Peggy Parish",2.5,.5],["Dinosaurs Before Dark","Mary Pope Osborne",2.6,1],["Mercy Watson to the Rescue","Kate DiCamillo",2.7,.5],["Henry and Mudge","Cynthia Rylant",2.7,.5],["The Knight at Dawn","Mary Pope Osborne",2.9,1],["Frog and Toad Are Friends","Arnold Lobel",2.9,.5],["The Very Hungry Caterpillar","Eric Carle",2.9,.5],["Junie B. Jones and the Stupid Smelly Bus","Barbara Park",3.0,1],["Ivy + Bean","Annie Barrows",3.1,1],["Owl Moon","Jane Yolen",3.2,.5],["Sarah, Plain and Tall","Patricia MacLachlan",3.4,1],["Where the Wild Things Are","Maurice Sendak",3.4,.5],["Stellaluna","Janell Cannon",3.5,.5],["Corduroy","Don Freeman",3.5,.5],["The Chocolate Touch","Patrick S. Catling",3.7,2],["Because of Winn-Dixie","Kate DiCamillo",3.9,3],["Stone Fox","John R. Gardiner",4.0,1],["Fantastic Mr. Fox","Roald Dahl",4.1,1],["Charlotte's Web","E. B. White",4.4,5],["Number the Stars","Lois Lowry",4.5,4],["Holes","Louis Sachar",4.6,7],["Bridge to Terabithia","Katherine Paterson",4.6,5],["The Lightning Thief","Rick Riordan",4.7,13],["Wonder","R. J. Palacio",4.8,11],["The BFG","Roald Dahl",4.8,6],["Charlie and the Chocolate Factory","Roald Dahl",4.8,5],["Matilda","Roald Dahl",5.0,7],["Diary of a Wimpy Kid","Jeff Kinney",5.4,3],["Harry Potter and the Sorcerer's Stone","J. K. Rowling",5.5,12],["The Giver","Lois Lowry",5.7,7],["Hatchet","Gary Paulsen",5.7,7],["Stuart Little","E. B. White",6.0,3],["The Hobbit","J. R. R. Tolkien",6.6,16],["Little Women","Louisa May Alcott",7.9,33]]
 .map(function(b,i){ var w=Math.round(b[3]*100000/(10+b[2])*(b[3]<1?.35:1)/100)*100; return {id:"B"+P(i+1),t:b[0],a:b[1],lv:b[2],pt:b[3],w:w,n:b[2]<4?2:1}; });

/* ── 학생 (이름, 성별, 나이, 시작 AR, 지금 AR, 수업 요일 묶음, 북클럽) ── */
var PEOPLE=[["추이든","남",7,.8,1.3,0],["유하린","여",7,1.0,1.6,1],["채우주","남",7,1.1,1.5,2],["도연서","여",7,1.2,2.0,0],["마지호","남",8,1.6,2.2,1],["선우담","남",8,1.7,2.1,2],["길소율","여",8,1.9,2.7,0],["표건우","남",8,2.0,2.4,1],["명채원","여",9,2.2,3.1,2],["추시온","남",9,2.4,2.9,0],["반서아","여",9,2.3,3.0,1],["위준희","남",9,2.8,3.2,2],["예나윤","여",10,2.9,3.6,0,1],["탁민재","남",10,3.1,3.4,1],["국다온","여",10,3.0,3.9,2,1],["봉태양","남",11,3.5,4.2,0],["옥지안","여",11,3.6,4.5,1,1],["편도현","남",11,3.9,4.1,2],["하솔빈","여",12,4.2,5.0,0,1],["경하람","남",12,4.0,4.8,1],["음유나","여",12,4.6,5.4,2,1],["승윤성","남",13,5.0,5.7,0],["공리아","여",13,5.2,6.1,1,1],["빈재하","남",14,5.6,6.6,2,1]];
var TEL=function(i){return ["010","0000","00"+P(i+1)].join("-");};   /* 쓰이지 않는 번호 모양 */
var SCHOOL=["미금새싹초등학교","구미가온초등학교","금곡별빛초등학교"], MS=["미금한빛중학교"];
var PACK=[[["mon",15],["wed",15]],[["tue",15],["thu",15]],[["mon",17],["wed",17],["fri",17]],[["tue",17],["thu",17]],[["wed",16],["fri",16]],[["mon",18],["thu",18]],[["tue",18],["fri",18]],[["tue",16],["thu",16],["sat",11]]];
var T=["Grace","Daniel","Emma","Ryan"], IDX={mon:0,tue:1,wed:2,thu:3,fri:4,sat:5};
var ban=function(age){return age<=7?"1킨더(7이하)":age<=10?"2초주니어(8~10)":age<=13?"3초시니어(11~13)":"4청소년(14-19)";};
var lvOf=function(ar){return ar>=4?0:ar>=2.5?1:2;};

var Q=[["주인공이 마지막에 마음을 바꾼 까닭은 무엇일까요?","친구가 먼저 손을 내밀어 줘서 미안해진 것 같아요."],["내가 주인공이라면 어떻게 했을까요?","저라면 무서워도 같이 들어갔을 거예요."],["가장 기억에 남는 문장을 하나 골라 보세요.","“I can do it!” 포기하지 않는 말이라서 좋았어요."],["이 이야기에서 문제는 무엇이었고, 어떻게 풀렸나요?","길을 잃었는데 책을 펴서 힌트를 찾았어요."],["새로 알게 된 단어로 문장을 만들어 볼까요?","I was curious about the old house."],["책 속 장소 중 가 보고 싶은 곳은?","나무 위 집에 올라가서 책을 읽고 싶어요."],["두 인물은 무엇이 같고 무엇이 다른가요?","둘 다 겁이 많은데 한 명은 겁나도 해 봐요."],["다음 이야기를 이어서 말해 보세요.","아마 다시 만나서 같이 여행을 갈 것 같아요."]];
var MSG={hi:["줄거리를 처음·가운데·끝으로 또렷하게 말해 주었어요.","질문에 책 속 장면을 근거로 들어 대답했어요. 읽는 힘이 많이 자랐습니다.","스스로 다음 책을 골랐어요. 같은 시리즈를 이어 읽으면 좋겠습니다."],mid:["내용은 잘 이해했고, 새 단어 세 개를 문장으로 만들어 보았어요.","조금 긴 문장에서 멈칫했지만 다시 읽고 뜻을 찾아냈어요.","등장인물의 마음을 자기 말로 이야기했어요."],low:["조금 어려워한 책이라 한 단계 쉬운 책을 함께 골랐어요. 자신감을 먼저 채우겠습니다.","퀴즈에서 놓친 문제를 같이 다시 읽어 보았어요. 집에서도 5분만 소리 내어 읽어 주세요."]};

function ge2zpd(g){ var t=[[.5,.3,1.5],[1,1,2],[1.5,1.5,2.5],[2,2,3],[2.5,2.3,3.3],[3,2.6,3.6],[3.5,2.8,4],[4,3,4.5],[4.5,3.2,5],[5,3.4,5.4],[6,4,6.1],[7,4.3,7],[8,4.4,8]],i=0; while(i<t.length-2&&g>t[i+1][0])i++; var a=t[i],b=t[i+1],k=Math.max(0,Math.min(1,(g-a[0])/(b[0]-a[0]))); return [r1(a[1]+(b[1]-a[1])*k),r1(a[2]+(b[2]-a[2])*k)]; }

function make(){
  var st=[],cr={v:1,t:NOW,books:BOOKS.map(function(b){return Object.assign({},b);}),star:{},reads:[],talks:[],loans:[],goal:{},sent:{},bday:{}};
  var W=13, cur=monday(TODAY), weeks={}, plan={}, acc={}, last={}, atmap={}, lost={"표건우":1}, gone={"선우담":16};
  for(var w=W-1;w>=0;w--) weeks[add(cur,-7*w)]={t:NOW,cells:{}};
  PEOPLE.forEach(function(p,i){
    var n=p[0], by=(Number(TODAY.slice(0,4))-p[2])+"-"+P(1+(i*5)%12)+"-"+P(3+(i*7)%25), pk=PACK[i%PACK.length], s=p[3], e=p[4];
    if(i===6) by=(Number(TODAY.slice(0,4))-p[2])+TODAY.slice(4)==by?by:(Number(TODAY.slice(0,4))-p[2])+TODAY.slice(4);      /* 오늘 생일 한 명 */
    /* STAR: 석 달마다 다섯 번 */
    var last0=i%6===3?-112:i%5===1?-93:-(18+(i*9)%60), tests=[], k;
    for(k=4;k>=0;k--){ var g=r1(e-(e-s)*Math.pow(k/4,.45+(i*37%10)/8)); if(k===0)g=e; if(i===13&&k===1)g=3.4; if(i===7&&k===1)g=2.5; var z=ge2zpd(g); tests.push({d:add(TODAY,last0-k*91),ge:g,lo:z[0],hi:z[1],pr:Math.min(96,Math.round(38+(g-(p[2]-6.2))*14+R()*8))}); }
    cr.star[n]=tests; last[n]=add(TODAY,last0); cr.goal[n]=Math.round((e<2?6:e<4?10:18)*(.9+R()*.3));
    st.push({n:n,b:ban(p[2]),g:p[1],by:by,bd:by.slice(5),t:pk.length===3?"주3":"주2",e:null,p:[],grade:"AR "+e.toFixed(1),school:p[2]<7?"":(p[2]>=13?MS[0]:SCHOOL[i%3]),schoolGrade:"",schoolGradeY:"",note:"",joinDate:add(TODAY,i===1?-20:-(420+i*23)),reg:"월별",health:"",family:"",
      gd:[{r:"모",n:i===0||i===9?"추선영":p[0][0]+pick(["지현","은주","선영","혜진","수경","다혜"]),p:TEL(i===9?0:i)}],comps:[],evHist:[],demo:!!p[6],sid:"SDEMO"+P(i+1),_t:NOW});
    plan[n]=[];
    Object.keys(weeks).forEach(function(wk,wi){ pk.forEach(function(sl){ var d=add(wk,IDX[sl[0]]); if(d<st[i].joinDate) return; var key=sl[0]+"-"+sl[1], c=weeks[wk].cells[key]=weeks[wk].cells[key]||{lv:[[],[],[]],marks:{}}; c.lv[lvOf(e)].push(n); if(HOL[d]){ (weeks[wk].off=weeks[wk].off||{})[sl[0]]=1; return; } plan[n].push([d,wk,key]);
      if(d<TODAY){ var ab=R()<.08; if(gone[n]&&d>add(TODAY,-gone[n])) ab=true; if(lost[n]&&d>add(TODAY,-9)) ab=true; if(!gone[n]&&!lost[n]&&d>add(TODAY,-8)) ab=false;
        c.marks[n]={s:ab?"결석":"출석",k:"정규",m:ab?pick(["감기","가족여행","학교 행사","병원"]):"",t:NOW,by:""}; } }); });
    if(p[6]) Object.keys(weeks).forEach(function(wk){ var d=add(wk,5),c=weeks[wk].cells["sat-13"]=weeks[wk].cells["sat-13"]||{lv:[[],[],[]],marks:{}}; c.lv[lvOf(e)].push(n); if(d<TODAY&&!HOL[d]) c.marks[n]={s:R()<.9?"출석":"결석",k:"정규",m:"",t:NOW,by:""}; });
    acc[n]=plan[n].filter(function(x){ return x[0]>last[n]&&x[0]<TODAY&&weeks[x[1]].cells[x[2]].marks[n].s==="출석"; }).length;

    /* 읽기 기록: 나온 날마다 책 한두 권 → AR 퀴즈 → 북토킹 */
    var used={}, due=null;
    plan[n].forEach(function(x,xi){ if(x[0]>=TODAY||weeks[x[1]].cells[x[2]].marks[n].s!=="출석") return;
      if(R()>(e<3?.86:e<4.5?.5:.34)) return;
      var z=ge2zpd(s+(e-s)*(.75+.25*xi/plan[n].length)), pool=BOOKS.filter(function(b){return b.lv>=z[0]-.4&&b.lv<=z[1]+.2&&!used[b.id];}); if(!pool.length){ used={}; pool=BOOKS.filter(function(b){return b.lv>=z[0]-.4&&b.lv<=z[1]+.2;}); }
      var b=pick(pool); used[b.id]=1; var sc=i===13?pick([50,60,70,60]):pick([70,80,80,90,90,100,100]), tc=T[(i+xi)%4], q=pick(Q), u=sc>=90?5:sc>=80?4:sc>=70?3:2, rid="R"+n+xi;
      cr.reads.push({id:rid,n:n,b:b.id,d:x[0],sc:sc,pt:sc>=60?Math.round(b.pt*sc/10)/10:0});
      cr.talks.push({id:"K"+n+xi,n:n,b:b.id,d:x[0],tc:tc,bq:sc,vq:Math.max(50,Math.min(100,sc+between(-2,1)*10)),u:u,q:q[0],a:q[1],msg:pick(u>=5?MSG.hi:u>=3?MSG.mid:MSG.low),memo:"",sent:1});
    });
    /* 대출 */
    if(i%2===0||i%5===1){ var z2=cr.star[n][4], pool2=BOOKS.filter(function(b){return b.lv>=z2.lo&&b.lv<=z2.hi&&!cr.loans.some(function(l){return l.b===b.id&&!l.ret;});}); if(pool2.length){ var bb=pick(pool2), out=i%8===4?-17:i%6===0?-6:-between(1,5); cr.loans.push({id:"L"+i,n:n,b:bb.id,out:add(TODAY,out),due:add(TODAY,out+7),ret:null}); } }
    var bd=pick(BOOKS.slice(0,30)); cr.loans.push({id:"M"+i,n:n,b:bd.id,out:add(TODAY,-30-i),due:add(TODAY,-23-i),ret:add(TODAY,-24-i)});
  });
  /* 이번 주 질문과 대답 */
  var sq={},sqt={},sa={}; Object.keys(weeks).sort().forEach(function(wk,wi){ var q=Q[(wi+3)%Q.length]; sq[wk]=q[0]; sqt[wk]=NOW; sa[wk]={}; st.forEach(function(s,si){ if((si+wi)%5<(wk===cur?3:2)) return; sa[wk][s.n]={a:q[1],q:q[0],t:NOW-(W-wi)*DAY}; }); });
  /* 시간표 */
  var lb={14:"자유 독서",15:"리딩 코칭",16:"리딩 코칭",17:"리딩 코칭·북토킹",18:"상위 레벨 코칭",19:"자유 독서"}, cells={}, d,h; ["mon","tue","wed","thu","fri"].forEach(function(x){ for(h=13;h<=20;h++) cells[x+"-"+h]={l:lb[h]||"",c:lb[h]?"수업":"없음"}; });
  var sl={10:"자유 독서",11:"리딩 코칭",12:"레벨 상담",13:"북클럽",14:""}; cells["sat-9"]={l:"",c:"없음"}; for(h=10;h<=14;h++) cells["sat-"+h]={l:sl[h],c:h===13?"수업":sl[h]?"수업":"없음"};
  Object.keys(cells).forEach(function(k){ if(cells[k].c!=="없음") cells[k].t=T[(Number(k.split("-")[1])+IDX[k.split("-")[0]])%4]; });
  var photo={}, pal=["#455560","#9C0052","#5F7C6B","#B0763C","#4E6E8E","#7A5C86"]; st.forEach(function(s,i){ var c=pal[i%6]; photo[s.n]={d:"data:image/svg+xml;charset=utf-8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" fill="'+c+'" opacity=".16"/><circle cx="48" cy="40" r="17" fill="'+c+'"/><path d="M16 96c0-20 14-32 32-32s32 12 32 32z" fill="'+c+'"/><text x="48" y="47" text-anchor="middle" font-size="19" font-weight="700" fill="#fff" font-family="sans-serif">'+s.n[0]+'</text></svg>'),t:NOW}; });
  var exc={}; /* 확정 표시는 쓰지 않음 */
  var att={attV:1,schemaVer:2,absences:{"위준희":[{hid:"h1",from:add(TODAY,2),to:add(TODAY,9),reason:"가족여행",t:NOW}]},contactLog:{},dunLog:{},acctHold:{},longRegs:[],deletedLongIds:[],laManual:{},roster:{list:st,t:NOW},
    schedule:{v:1,t:NOW,cells:cells,coaches:T,coachClr:{Grace:"파",Daniel:"초",Emma:"노",Ryan:"보"},coachIni:{}},tempStudents:[],quitMapAtt:{map:{},t:0},refCntAtt:{},closedMapAtt:{map:{},t:0},closedTomb:{},saengAck:{map:{},t:0},saengByFix:{map:{},t:0},saengUrl:{v:"",t:0},
    weeks:weeks,archivedYears:{map:{},t:0},acc:{map:acc,t:NOW,tmap:st.reduce(function(o,s){o[s.n]=NOW;return o;},{})},accBase:{base:{},ref:{},t:0,tmap:{}},examAccDone:{map:{},t:0},sig:{q:sq,qt:sqt,a:sa,t:NOW},lastExam:{map:last,t:NOW},kkw:{list:[],t:0,info:{},dan:{}},examConfirm:{map:exc,t:NOW},
    examData:{meta:{date:add(TODAY,11),examiner:"원장",period:"정기 레벨테스트"},students:{},t:NOW},deletedStudents:{},reopenLog:{},regMoves:{},makeups:{},rosterFileV:1,savedAt:NOW};
  var embed={payments:[],expiryMap:{},deletedIds:[],holdMap:{},closedMap:{},quitMap:{},regTypeMap:{},regTypeT:{},refCntMap:{},refBaseMap:{},feeMemoMap:{},newStudents:[],histEdits:{},deletedStudents:{},reopenLog:{},longRegs:[],deletedLongIds:[],trash:[],dupDismissed:{},changeLog:[],monthClose:{},credits:[],att:att,savedAt:NOW};
  /* 업무 */
  var C=function(id,n,g,ag,via,dd,memo,stt,tr){return {id:id,pid:null,name:n,phone:TEL(id==="c4"?1:39+Number(id.slice(1))),ag:ag,gen:g,via:via,memo:memo,date:add(TODAY,dd),status:stt,trial:tr?1:0,trialKind:"",trialD:tr?add(TODAY,dd+3):"",dev:"원장실",_t:NOW};};
  var work={workV:1,t:NOW,manage:{},staff:{"행정":{name:"Emma",_t:NOW},"교육":{name:"Grace, Daniel",_t:NOW}},flags:{"탁민재":{reason:"퀴즈 정답률이 60%대 — 한 단계 쉬운 책으로 자신감부터",dev:"원장실",_t:NOW}},
    consult:{c1:C("c1","상담 문의 1 (가명 은하)","여","초3","전화",-1,"파닉스는 마쳤고 혼자 읽는 책을 못 고른다고 하심. 무료 레벨테스트 안내","",1),c2:C("c2","상담 문의 2 (가명 바다)","남","초1","소개",-3,"형이 다니고 있음. 주 2회 희망, 화·목 오후","",0),c3:C("c3","상담 문의 3 (가명 노을)","여","초5","온라인",-9,"해외 거주 2년, 현재 AR 4점대로 추정. 상위 레벨 시간 문의","추후",1),c4:C("c4","유하린","여","초1","방문",-27,"자유 독서 체험 뒤 등록","등록",1),c6:C("c6","상담 문의 5 (가명 새싹)","여","7세","온라인",-2,"내년 3월 초등 입학. 그림책을 좋아함. 둘러보기 희망","",0),c5:C("c5","상담 문의 4 (가명 햇살)","남","초4","전화",-14,"다른 학원 시간과 겹쳐 보류","미등록",0)},
    routines:{r1:{id:"r1",team:"행정",text:"반납함 비우고 책 제자리에 꽂기",_t:NOW},r2:{id:"r2",team:"교육",text:"오늘 북토킹 순서 확인",_t:NOW},r3:{id:"r3",team:"공동",text:"마감 전 열람실 정리·조명 확인",_t:NOW}},rchecks:{},
    tasks:{t1:{id:"t1",team:"행정",title:"연체 도서 학부모님께 안내",owner:"Emma",kind:"단기",start:"",due:TODAY,done:false,_t:NOW},t2:{id:"t2",team:"교육",title:"AR 4점대 새 책 목록 정하기",owner:"Daniel",kind:"단기",start:"",due:add(TODAY,2),done:false,_t:NOW},t3:{id:"t3",team:"공동",title:"방학 특강 안내문 만들기",owner:"",kind:"장기",start:add(TODAY,-5),due:add(TODAY,12),done:false,_t:NOW}},
    doneLog:{},events:{e1:{id:"e1",title:"Book Talk Day — 나만의 책 소개",type:"행사",date:add(TODAY,9),end:"",time:"16:00",place:"열람실",target:"AR 2점대 이상",desc:"좋아하는 책 한 권을 골라 1분 동안 소개합니다.",prep:[{id:"p1",item:"책 소개 카드 인쇄",owner:"Emma",due:add(TODAY,5),done:false},{id:"p2",item:"발표 순서 정하기",owner:"Grace",due:add(TODAY,7),done:false}],cue:[],cautions:[],dayof:{checks:{},manual:[]},review:{},status:"준비중",alerts:[],_t:NOW},e2:{id:"e2",title:"정기 레벨테스트 주간",type:"테스트",date:add(TODAY,11),end:add(TODAY,15),time:"",place:"열람실",target:"테스트 추천 학생",desc:"",prep:[],cue:[],cautions:[],dayof:{checks:{},manual:[]},review:{},status:"준비중",alerts:[],_t:NOW},e3:{id:"e3",title:"학부모 설명회 — 집에서 읽는 10분",type:"행사",date:add(TODAY,20),end:"",time:"11:00",place:"상담실",target:"학부모",desc:"",prep:[],cue:[],cautions:[],dayof:{checks:{},manual:[]},review:{},status:"준비중",alerts:[],_t:NOW}},
    logs:{},tombEvents:{},tombFlags:{},tombTasks:{},tombRoutines:{},tombBus:{},tombCar:{},tombDoneLog:{},tombConsult:{},tombFuel:{},car:{},bus:{},carInfo:{},feeCfg:{amts:{},_t:1},mgContact:{},carFuel:{},carFix:{},carFuelV:1,carMaint:{},carMaintSeeded:1,carMaintV:9};
  return {embed:embed,att:att,photo:{photoV:1,map:photo,t:NOW,savedAt:NOW},work:work,cr:cr};
}

/* ── 처음 열 때·날이 바뀌었을 때·?reset 일 때 새로 만든다 ── */
var LS=window.localStorage, isReset=/[?&]reset(=|&|$)/.test(location.search);
function wipe(){ var k=[],i; for(i=0;i<LS.length;i++){ var x=LS.key(i); if(x&&x.indexOf("crdemo")===0&&x!=="crdemo_seen") k.push(x); } k.forEach(function(x){LS.removeItem(x);}); }
function hash(p){ var x=5381,i=p.length; while(i) x=(x*33)^p.charCodeAt(--i); return String(x>>>0); }
try{
  if(LS.getItem("crdemo_build")!==BUILD||isReset){
    wipe(); var M=make(); put("att",pack(M.att)); put("photo",pack(M.photo)); put("work",pack(M.work));
    LS.setItem("crdemo_embed",JSON.stringify(M.embed)); LS.setItem("crdemo_cr",JSON.stringify(M.cr)); LS.setItem("crdemo_build",BUILD);
  }
  var set=function(k,v){ LS.setItem(k,v); };
  set("crdemo_pw_hash",hash("1234")); set("crdemo_emergency",hash("DEMO")); set("crdemo_access_key","DEMO"); set("crdemo_unlock_until",String(NOW+3650*DAY)); set("crdemo-kiosk-key","DEMO"); if(!LS.getItem("crdemo_role")) set("crdemo_role","admin"); if(!LS.getItem("crdemo_device")) set("crdemo_device","원장실");
  set("crdemo_school_seed_v1","1"); set("crdemo_backup_nag_ym",TODAY.slice(0,7)); set("crdemo_last_backup_day",String(NOW)); set("crdemo_last_backup",String(NOW));
  if(isReset) location.replace(location.pathname+location.hash);
}catch(e){ console.error("가상 자료를 만들지 못했습니다",e); }

window.CRSEED={ today:TODAY, add:add, dow:dow, monday:monday, ge2zpd:ge2zpd, teachers:T, questions:Q,
  embed:function(){ var el=document.getElementById("app-data"); if(el) el.textContent=LS.getItem("crdemo_embed")||"{}"; },
  load:function(){ try{ return JSON.parse(LS.getItem("crdemo_cr")); }catch(e){ return null; } },
  save:function(o){ o.t=Date.now(); LS.setItem("crdemo_cr",JSON.stringify(o)); },
  store:function(st){ var r=rows(st); if(!r) return null; try{ return JSON.parse(r.slice(1).map(function(x){return x[0];}).join("")); }catch(e){ return null; } } };
})();
