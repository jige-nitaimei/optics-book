(function(){
'use strict';
var D = window.DICT || [];
var KINDS = window.DICT_KINDS || {};
var CHAPTERS = window.DICT_CHAPTERS || [];
var $ = function(s){return document.querySelector(s);};
var $$ = function(s){return Array.prototype.slice.call(document.querySelectorAll(s));};
var LS='optics_book_v1';
var state={mastery:{},theme:'aurora',mode:'light'};
var F={kind:'all',ch:'all',year:'all',fig:false,hot:false,interactive:false,masteryMode:'all',q:''};
var THEMES=[{id:'aurora',name:'极光'},{id:'ember',name:'琥珀'},{id:'violet',name:'紫电'},{id:'mint',name:'薄荷'}];
var currentTheme='aurora',currentMode='light';
var MASTERY_LABELS=['未学','看过','会做','能讲'];
var byId={};

function load(){try{var x=JSON.parse(localStorage.getItem(LS)||'null');if(x&&x.mastery)state=Object.assign(state,x);}catch(e){}}
function save(){try{localStorage.setItem(LS,JSON.stringify(state));}catch(e){}}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function math(el){if(!el||!window.renderMathInElement)return;try{window.renderMathInElement(el,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false},{left:'\\(',right:'\\)',display:false},{left:'\\[',right:'\\]',display:true}],throwOnError:false});}catch(e){}}
function toast(msg){var t=$('#toast');if(!t)return;t.textContent=msg;t.hidden=false;clearTimeout(t._t);t._t=setTimeout(function(){t.hidden=true;},1600);}
function applyTheme(id,announce){
  var f=THEMES.filter(function(t){return t.id===id;})[0]||THEMES[0];currentTheme=f.id;document.body.setAttribute('data-theme',f.id);state.theme=f.id;save();
  var b=$('#themeBtn');if(b)b.textContent='[配色·'+f.name+']';if(announce)toast('配色：'+f.name);
}
function applyMode(id,announce){
  var m=(id==='dark')?'dark':'light';currentMode=m;document.body.setAttribute('data-mode',m);state.mode=m;save();
  var b=$('#modeBtn');if(b)b.textContent=(m==='light')?'[白日]':'[深夜]';if(announce)toast(m==='light'?'白日模式':'深夜模式');
}
function kindLabel(k){return KINDS[k]||k;}
function chapName(ch){var c=CHAPTERS.filter(function(x){return x.id===Number(ch);})[0];return c?c.name:'通用';}
function masteryOf(id){return Number(state.mastery[id]||0);}
function setMastery(id,v){state.mastery[id]=Number(v)||0;save();renderList();var d=$('#detail');if(d&&d.dataset.id===id)openDetail(id,false);}
function matches(e){
  if(F.kind!=='all'&&e.kind!==F.kind)return false;
  if(F.ch!=='all'&&Number(e.ch)!==Number(F.ch))return false;
  if(F.year!=='all'&&(e.years||[]).indexOf(F.year)<0)return false;
  if(F.fig&&!e.fig)return false;
  if(F.interactive&&!e.lab)return false;
  if(F.hot&&(e.hot||3)<5)return false;
  var m=masteryOf(e.id);
  if(F.masteryMode==='low'&&m>=2)return false;
  if(F.masteryMode==='high'&&m<2)return false;
  var q=F.q.trim().toLowerCase();
  if(q){
    var blob=[e.title,e.en,e.aliases,e.plain,e.formula,e.conditions,e.why,e.example,e.pitfall,(e.tags||[]).join(' '),(e.years||[]).join(' '),e.source,e.id].join(' ').toLowerCase();
    if(blob.indexOf(q)<0)return false;
  }
  return true;
}
function renderHero(){
  var box=$('#bookHero');if(!box)return;
  var mastered=D.filter(function(e){return masteryOf(e.id)>=2;}).length;
  box.innerHTML='<div class="hero-kicker">// OPTICS BOOK // DICTIONARY</div><h1>光学总复习字典</h1><div class="hero-sub">按 12 类线索找：概念 / 公式 / 模型 / 条件 / 物理量 / 数学 / 方法 / 易错 / 图解 / 实验 / 真题 / 推导。<br>每条含：一句话、公式与条件、为什么、例子、坑、关联；155 个词条，覆盖 7 章 + 傅里叶 + 数学工具。</div><div class="hero-stats"><span class="hero-stat"><b>'+D.length+'</b>词条</span><span class="hero-stat"><b>12</b>类线索</span><span class="hero-stat"><b>9</b>个章节</span><span class="hero-stat"><b>'+mastered+'</b>已掌握</span></div><div class="hero-links"><a class="badge" href="https://jige-nitaimei.github.io/optics-sprint/" target="_blank" rel="noopener">[60分钟急救↗]</a><a class="badge" href="./docs/光学诊断准备手册.pdf" target="_blank" rel="noopener">[19页手册 PDF]</a><a class="badge" href="#entry=me_60">[先看：60分钟路线]</a><button class="badge" id="randomBtn" type="button">[随机复习]</button></div>';
}
function renderFilters(){
  var k=$('#kindFilters');if(k){
    var counts={};D.forEach(function(e){counts[e.kind]=(counts[e.kind]||0)+1;});
    k.innerHTML='<button class="chip'+(F.kind==='all'?' on':'')+'" data-kind="all">全部</button>'+Object.keys(KINDS).map(function(key){return '<button class="chip'+(F.kind===key?' on':'')+'" data-kind="'+key+'">'+esc(KINDS[key])+'<span class="dim"> '+((counts[key]||0))+'</span></button>';}).join('');
    $$('#kindFilters .chip').forEach(function(b){b.addEventListener('click',function(){F.kind=b.dataset.kind;renderAll();});});
  }
  var c=$('#chapterFilters');if(c){
    c.innerHTML='<button class="chip'+(F.ch==='all'?' on':'')+'" data-ch="all">全部</button>'+CHAPTERS.map(function(x){return '<button class="chip'+(String(F.ch)===String(x.id)?' on':'')+'" data-ch="'+x.id+'">'+esc(x.name)+'</button>';}).join('');
    $$('#chapterFilters .chip').forEach(function(b){b.addEventListener('click',function(){F.ch=b.dataset.ch;renderAll();});});
  }
  var y=$('#yearFilters');if(y){
    y.innerHTML='<button class="chip'+(F.year==='all'?' on':'')+'" data-year="all">全部年份</button>'+['2021','2022','2023','2024','2025'].map(function(v){return '<button class="chip'+(F.year===v?' on':'')+'" data-year="'+v+'">'+v+'</button>';}).join('');
    $$('#yearFilters .chip').forEach(function(b){b.addEventListener('click',function(){F.year=b.dataset.year;renderAll();});});
  }
  var s=$('#specialFilters');if(s){
    s.innerHTML='<button class="chip'+(F.fig?' on':'')+'" data-sp="fig">有图</button><button class="chip'+(F.interactive?' on':'')+'" data-sp="interactive">有互动</button><button class="chip'+(F.hot?' on':'')+'" data-sp="hot">高频 5</button><button class="chip'+(F.masteryMode==='low'?' on':'')+'" data-sp="low">未掌握</button><button class="chip'+(F.masteryMode==='high'?' on':'')+'" data-sp="high">已掌握</button>';
    $$('#specialFilters .chip').forEach(function(b){b.addEventListener('click',function(){var sp=b.dataset.sp;if(sp==='fig')F.fig=!F.fig;else if(sp==='interactive')F.interactive=!F.interactive;else if(sp==='hot')F.hot=!F.hot;else if(sp==='low')F.masteryMode=(F.masteryMode==='low'?'all':'low');else if(sp==='high')F.masteryMode=(F.masteryMode==='high'?'all':'high');renderAll();});});
  }
}
function renderList(){
  var box=$('#entryList');if(!box)return;
  var list=D.filter(matches);
  var n=list.length;
  var m=$('#resultMeta');if(m)m.innerHTML='<b>'+n+'</b> / '+D.length+' 条'+(F.kind!=='all'?' · 类型：'+esc(kindLabel(F.kind)):'')+(F.ch!=='all'?' · 第'+F.ch+'章':'')+(F.year!=='all'?' · '+F.year:'')+(F.q?' · 搜索：'+esc(F.q):'');
  var mm=$('#masteryMeta');if(mm)mm.textContent='已掌握 '+D.filter(function(e){return masteryOf(e.id)>=2;}).length+' 条';
  if(!n){box.innerHTML='<div class="no-result">没有匹配的词条。清空筛选或换个关键词。</div>';return;}
  box.innerHTML=list.map(function(e){
    var m=masteryOf(e.id);return '<article class="d-card" data-id="'+e.id+'"><div class="d-meta"><span class="d-kind kind-'+e.kind+'">'+esc(kindLabel(e.kind))+'</span><span>第'+e.ch+'章</span>'+(e.hot>=5?'<span style="color:var(--bad)">高频</span>':'')+(e.years&&e.years.length?'<span>'+e.years.join('/')+'</span>':'')+'</div><h3>'+esc(e.title)+'</h3><div class="d-preview">'+esc(e.plain)+'</div><div class="d-tags">'+(e.tags||[]).slice(0,4).map(function(t){return '<span class="d-tag">'+esc(t)+'</span>';}).join('')+(e.lab?'<span class="d-tag" style="color:var(--ok)">互动</span>':'')+'</div><div class="d-status m'+m+'">掌握 '+m+'/3 · '+MASTERY_LABELS[m]+'</div></article>';
  }).join('');
  $$('#entryList .d-card').forEach(function(c){c.addEventListener('click',function(){openDetail(c.dataset.id,true);});});
}
function openDetail(id,push){
  var e=byId[id];if(!e)return;
  var wrap=$('#detailWrap'),d=$('#detail');if(!wrap||!d)return;
  d.dataset.id=id;
  var m=masteryOf(id);
  var rel=(e.related||[]).filter(function(x){return byId[x];});
  var f='';
  if(e.formula)f+='<div class="detail-sec"><div class="sec-label">公式 / 条件</div><div class="detail-formula">'+e.formula+'</div>'+(e.conditions?'<div class="detail-cond"><b>成立条件：</b>'+esc(e.conditions)+'</div>':'')+'</div>';
  else if(e.conditions)f+='<div class="detail-sec"><div class="sec-label">成立条件</div><div class="detail-cond">'+esc(e.conditions)+'</div></div>';
  if(e.why)f+='<div class="detail-sec"><div class="sec-label">为什么 / 怎么理解</div><div class="detail-why">'+esc(e.why)+'</div></div>';
  if(e.example)f+='<div class="detail-sec"><div class="sec-label">例子 / 往年题</div><div class="detail-example">'+esc(e.example)+'</div></div>';
  if(e.pitfall)f+='<div class="detail-sec"><div class="sec-label">易错点</div><div class="detail-pit">'+esc(e.pitfall)+'</div></div>';
  if(e.fig)f+='<div class="detail-fig"><img src="'+esc(e.fig)+'" alt="'+esc(e.title)+'"></div>';
  var lab='';
  if(e.labLink==='fresnel')lab='<a class="btn" href="./lab/fresnel.html" target="_blank" rel="noopener">[ 打开菲涅尔实验室 ]</a>';
  else if(e.labLink==='sprint')lab='<a class="btn" href="https://jige-nitaimei.github.io/optics-sprint/" target="_blank" rel="noopener">[ 打开 60 分钟站 ]</a>';
  else if(e.labLink==='pdf')lab='<a class="btn" href="./docs/光学诊断准备手册.pdf" target="_blank" rel="noopener">[ 打开 PDF ]</a>';
  var src=[];
  if(e.years&&e.years.length)src.push('往年：'+e.years.join(' / '));
  if(e.source)src.push('来源：'+e.source);
  if(e.id)src.push('ID：'+e.id);
  d.innerHTML='<div class="detail-head"><div class="dh-main"><div class="detail-kicker"><span class="d-kind kind-'+e.kind+'">'+esc(kindLabel(e.kind))+'</span><span>第'+e.ch+'章 · '+esc(chapName(e.ch))+'</span>'+(e.hot>=5?'<span style="color:var(--bad)">高频 5/5</span>':'')+'</div><h2>'+esc(e.title)+'</h2>'+(e.en?'<div class="detail-en">'+esc(e.en)+'</div>':'')+(e.aliases?'<div class="detail-en">别名：'+esc(e.aliases)+'</div>':'')+'</div><button class="btn detail-close" id="detailClose" type="button">[ 关闭 ]</button></div><div class="detail-actions"><span class="small dim">掌握度：</span>'+MASTERY_LABELS.map(function(l,i){return '<button class="m-btn'+(m===i?' on':'')+'" data-m="'+i+'">'+i+' · '+l+'</button>';}).join('')+'</div><div class="detail-body"><div class="detail-sec"><div class="sec-label">一句话</div><div class="detail-plain">'+esc(e.plain)+'</div></div>'+f+(e.lab?'<div class="detail-sec"><div class="sec-label">互动</div><div id="labHost"></div></div>':'')+'</div><div class="detail-links">'+lab+'</div>'+(rel.length?'<div class="detail-sec"><div class="sec-label">相关词条</div><div class="detail-related">'+rel.map(function(x){return '<button class="rel-btn" data-rel="'+x+'">'+esc(byId[x].title)+'</button>';}).join('')+'</div></div>':'')+'<div class="detail-meta">'+src.map(function(x){return '<b>'+esc(x)+'</b>';}).join(' · ')+'</div>';
  wrap.hidden=false;document.body.style.overflow='hidden';
  math(d);var lh=$('#labHost');if(lh&&e.lab&&window.LABS)window.LABS.mount(lh,e.lab);window.scrollTo({top:0,behavior:'instant'});
  var cb=$('#detailClose');if(cb)cb.addEventListener('click',closeDetail);
  $$('#detail .m-btn').forEach(function(b){b.addEventListener('click',function(){setMastery(id,parseInt(b.dataset.m,10));});});
  $$('#detail [data-rel]').forEach(function(b){b.addEventListener('click',function(){openDetail(b.dataset.rel,true);});});
  if(push){try{history.replaceState(null,'','#entry='+encodeURIComponent(id));}catch(e){location.hash='entry='+id;}}
}
function closeDetail(){var w=$('#detailWrap');if(w)w.hidden=true;document.body.style.overflow='';try{history.replaceState(null,'',location.pathname+location.search);}catch(e){}}
function renderAll(){renderHero();renderFilters();renderList();}
var quizOnlyWrong=false;
function renderPapers(){
  var box=$('#paperBody');if(!box)return;
  var P=window.OPTICS_PAPERS||[],C=window.OPTICS_CALC||[],T=window.OPTICS_TEMPLATES||[];
  var html='<div class="paper-grid">'+P.map(function(p){return '<div class="paper-card"><div class="paper-year">'+esc(p.year)+'</div><div class="paper-struct">'+esc(p.structure||'')+'</div><div class="paper-calc">计算：'+esc((p.calc||[]).join(' / '))+'</div><div class="paper-note">'+esc(p.note||'')+'</div><div class="detail-links"><a class="btn" href="./'+esc(p.file)+'" target="_blank" rel="noopener">[ 原卷 ]</a>'+(p.answer?'<a class="btn" href="./'+esc(p.file)+'" target="_blank" rel="noopener">[ 2021 答案 ]</a>':'')+'</div></div>';}).join('')+'</div>';
  html+='<div class="callout"><b>5 套卷 25 道计算的主线：</b>几何 5/5、干涉 5/5、衍射/光栅/波带 5/5、偏振 5/5；散射/量子客观 5/5；4f 0/5 主计算。每题下面都配了图、破题和词条，先按模型练，再用整卷。</div>';
  html+='<div class="paper-week">5 套卷计算题图解（25 道）</div><div class="calc-grid">'+C.map(function(c){return '<div class="calc-card"><div class="calc-head"><h4>'+esc(c.year)+' Q'+c.no+' · '+esc(c.title)+'</h4><span class="calc-year">'+esc(c.model)+'</span></div>'+(c.fig?'<div class="calc-fig"><img src="'+esc(c.fig)+'" alt="'+esc(c.title)+'"></div>':'')+'<div class="calc-prompt">'+esc(c.prompt||'')+'</div><div class="calc-key"><b>破题：</b>'+esc(c.key||'')+'</div><div class="calc-answer"><b>答案/关键：</b>'+esc(c.answer||'')+'</div><div class="calc-trap"><b>坑：</b>'+esc(c.trap||'')+'</div><div class="calc-rel">'+(c.related||[]).map(function(id){var e=byId[id];return e?'<button class="rel-btn" data-entry="'+id+'">'+esc(e.title)+'</button>':'';}).join('')+'</div></div>';}).join('')+'</div>';
  if(T.length){html+='<div class="paper-week">7 个题型模板（从“保命诊断”搬过来）</div><div class="template-grid">'+T.map(function(t){return '<div class="template-card"><h4>'+esc(t.title)+'</h4><div class="t-when">什么时候用：'+esc(t.when||'')+'</div><ol>'+(t.steps||[]).map(function(x){return '<li>'+x+'</li>';}).join('')+'</ol><div class="t-pit">坑：'+esc(t.pitfall||'')+'</div><div class="small dim">例：'+esc(t.example||'')+'</div></div>';}).join('')+'</div>';}
  box.innerHTML=html;
  math(box);
  $$('#paperBody [data-entry]').forEach(function(b){b.addEventListener('click',function(){openDetail(b.dataset.entry,true);});});
}
function renderChapters(){
  var box=$('#chapterBody');if(!box)return;
  var C=window.OPTICS_CHAPTERS||[];
  function links(ids){return (ids||[]).map(function(id){var e=byId[id];return e?'<button class="rel-btn" data-entry="'+id+'">'+esc(e.title)+'</button>':'';}).join('');}
  box.innerHTML='<div class="chapter-grid">'+C.map(function(c){return '<div class="chapter-card"><div class="chapter-head"><h3>第'+c.id+'章 · '+esc(c.name)+'</h3><span class="ch-weight">'+esc(c.weight||'')+'</span></div><div class="chapter-intro">'+esc(c.intro||'')+'</div><div class="chapter-block"><b>必会</b>'+links(c.must)+'</div><div class="chapter-block"><b>易错</b>'+links(c.traps)+'</div><div class="detail-links"><button class="btn" data-chap="'+c.id+'">[ 进字典看全章 ]</button></div></div>';}).join('')+'</div>';
  $$('#chapterBody [data-entry]').forEach(function(b){b.addEventListener('click',function(){openDetail(b.dataset.entry,true);});});
  $$('#chapterBody [data-chap]').forEach(function(b){b.addEventListener('click',function(){F.ch=b.dataset.chap;F.kind='all';F.q='';F.year='all';F.fig=false;F.hot=false;F.interactive=false;F.masteryMode='all';var si=$('#search');if(si)si.value='';renderAll();var t=$('#tabs button[data-view="dict"]');if(t)t.click();});});
}
function renderQuiz(){
  var box=$('#quizBody');if(!box)return;
  var Q=window.OPTICS_QUIZ||[];state.quiz=state.quiz||{};
  var answered=0,correct=0;
  Q.forEach(function(q){if(state.quiz[q.id]){answered++;if(state.quiz[q.id].sel===q.ans)correct++;}});
  var wrong=answered-correct;
  var list=Q.filter(function(q){return !quizOnlyWrong||(state.quiz[q.id]&&state.quiz[q.id].sel!==q.ans);});
  var html='<div class="quiz-head"><span>16 题诊断 · 已答 <b>'+answered+'</b> / '+Q.length+' · 正确 <b>'+correct+'</b> · 错题 <b>'+wrong+'</b></span><span>点击选项即判；错题自动记在本机</span></div>';
  html+='<div class="quiz-tools"><button class="btn'+(quizOnlyWrong?' on':'')+'" id="quizWrongBtn" type="button">[ 只看错题 '+wrong+' ]</button><button class="btn" id="quizResetBtn" type="button">[ 重置练习 ]</button><a class="btn" href="https://jige-nitaimei.github.io/optics-sprint/" target="_blank" rel="noopener">[ 旧60分钟站 ]</a></div>';
  if(!list.length){html+='<div class="no-result">'+(quizOnlyWrong?'当前没有错题。':'没有题目。')+'</div>';}
  html+=list.map(function(q){var rec=state.quiz[q.id];var answeredQ=!!rec;var sel=rec?rec.sel:-1;var opts=(q.options||[]).map(function(o,i){var cls='';if(answeredQ){if(i===q.ans)cls=' ok';else if(i===sel)cls=' bad';}else if(i===sel)cls=' sel';return '<button class="q-option'+cls+'" data-q="'+q.id+'" data-opt="'+i+'" '+(answeredQ?'disabled':'')+'>'+String.fromCharCode(65+i)+'. '+esc(o)+'</button>';}).join('');var exp=answeredQ?'<div class="quiz-exp"><b>答案：'+String.fromCharCode(65+q.ans)+'. '+esc((q.options||[])[q.ans]||'')+'</b><br>'+esc(q.exp||'')+'</div>':'';return '<div class="quiz-card"><div class="quiz-meta">'+esc(q.source||'')+' · 第'+q.ch+'章</div><div class="quiz-q">'+esc(q.q||'')+'</div>'+(q.fig?'<div class="quiz-fig"><img src="'+esc(q.fig)+'" alt=""></div>':'')+opts+exp+'</div>';}).join('');
  box.innerHTML=html;
  var wb=$('#quizWrongBtn');if(wb)wb.addEventListener('click',function(){quizOnlyWrong=!quizOnlyWrong;renderQuiz();});
  var rb=$('#quizResetBtn');if(rb)rb.addEventListener('click',function(){if(confirm('清空 16 题诊断记录？')){state.quiz={};save();quizOnlyWrong=false;renderQuiz();}});
  $$('#quizBody .q-option').forEach(function(b){b.addEventListener('click',function(){var y=window.scrollY;state.quiz[b.dataset.q]={sel:parseInt(b.dataset.opt,10)};save();renderQuiz();window.scrollTo(0,y);});});
}
function renderPlan(){
  var box=$('#planBody');if(!box)return;
  var P=window.OPTICS_PLAN||[],daily=window.OPTICS_DAILY||[];
  state.plan=state.plan||{};
  var doneN=0;P.forEach(function(p){if(state.plan[String(p.day)])doneN++;});
  function card(p){
    var done=!!state.plan[String(p.day)];
    return '<div class="plan-card'+(done?' done':'')+'"><div class="pc-head"><div><div class="plan-day">DAY '+p.day+' · '+esc(p.phase)+'</div><div class="plan-title">'+esc(p.title)+'</div></div><div class="plan-min">'+p.minutes+' 分钟</div></div><ul class="plan-tasks">'+(p.tasks||[]).map(function(t){return '<li>'+esc(t)+'</li>';}).join('')+'</ul><div class="plan-entries">'+(p.entries||[]).map(function(id){var e=byId[id];return e?'<button class="rel-btn" data-entry="'+id+'">'+esc(e.title)+'</button>':'';}).join('')+'</div><div class="plan-check">✓ '+esc(p.check)+'</div><label class="plan-check-label"><input type="checkbox" data-day="'+p.day+'" '+(done?'checked':'')+'> 今天完成</label></div>';
  }
  var html='<div class="plan-progress">已完成 <b>'+doneN+' / '+P.length+' 天</b> · 每天 60–100 分钟；先做任务，再打勾。</div>';
  html+='<div class="daily-loop">'+daily.map(function(d){return '<div><b>'+esc(d.time)+'</b> · '+esc(d.what)+'</div>';}).join('')+'</div>';
  html+='<div class="callout">只剩 7 天：只做 D1 公式/几何、D3 薄膜、D4 迈克尔逊/FP、D6 单缝、D7 光栅、D8 波带片、D10 偏振。4f 只认图，不要当主线。</div>';
  var groups=[['第一周 · 地基',P.filter(function(p){return p.day<=7;})],['第二周 · 重点 / 套卷',P.filter(function(p){return p.day>7;})]];
  groups.forEach(function(g){if(!g[1].length)return;html+='<div class="plan-week">'+g[0]+'</div><div class="plan-grid">'+g[1].map(card).join('')+'</div>';});
  html+='<div class="paper-week">章节地图（必会 / 易错）</div><div id="chapterBody"></div>';
  var cards=window.OPTICS_CARDS||[];
  if(cards.length){html+='<details class="cards-details"><summary>18 张速记卡（旧保命卡的精华）</summary><div class="cards-grid">'+cards.map(function(c){return '<div class="card-mini"><div class="cm-ch">第'+c.ch+'章</div><b>'+esc(c.title)+'</b><div class="cm-formula">'+(c.formula||'')+'</div><div>'+esc(c.use||'')+'</div><div class="cm-pit">'+esc(c.pitfall||'')+'</div></div>';}).join('')+'</div></details>';}
  box.innerHTML=html;
  renderChapters();math(box);
  $$('#planBody input[data-day]').forEach(function(cb){cb.addEventListener('change',function(){state.plan[cb.dataset.day]=cb.checked;save();renderPlan();toast(cb.checked?'Day '+cb.dataset.day+' 完成':'已取消');});});
  $$('#planBody [data-entry]').forEach(function(b){b.addEventListener('click',function(){openDetail(b.dataset.entry,true);});});
}
function renderLabs(){
  var box=$('#labBody');if(!box)return;
  var labs=(window.LABS&&window.LABS.list)?window.LABS.list():[];
  if(!labs.length){box.innerHTML='<div class="no-result">实验室加载失败。</div>';return;}
  box.innerHTML='<div class="lab-grid">'+labs.map(function(l){return '<div class="lab-page-card"><h3>'+esc(l.title)+'</h3><p>'+esc(l.note||'')+'</p><div id="lab-'+l.id+'"></div></div>';}).join('')+'</div><div class="callout">这些图和字典里的“互动”是同一套；想先看某个词条，回字典点“有互动”。<a class="btn" href="./lab/fresnel.html" target="_blank" rel="noopener">[ 菲涅尔实验室 ]</a></div>';
  labs.forEach(function(l){var host=document.getElementById('lab-'+l.id);if(host)window.LABS.mount(host,l.id);});
}
function randomReview(){var pool=D.filter(function(e){return masteryOf(e.id)<2;});if(!pool.length){toast('全部已掌握，很棒');return;}var e=pool[Math.floor(Math.random()*pool.length)];openDetail(e.id,true);}
function renderAbout(){
  var box=$('#aboutBody');if(!box)return;
  box.innerHTML='<div class="about"><p><b>这是“光学总复习网页”的第一块：字典。</b>先把资料范围内的概念、公式、模型、条件、物理量、数学工具、方法、易错、图解、实验、真题、推导，做成可以按线索查找和掌握的词条。现在合并成“两周全面复习”：14 天计划 + 章节地图 + 5 套真题 25 道计算题图解 + 16 题诊断/错题本 + 9 类互动实验室 + 155 词条字典。旧的 60 分钟站保留为旧版。</p><h3>收录范围</h3><ul><li>5 套 A 卷 2021–2025；2021 参考答案；</li><li>USTC《光学复习指导》Fall 2020（7 章基本要求/专题/作业/模拟）；</li><li>赵凯华、钟锡华《光学（重排本）》的章节与符号；</li><li>27 题作业（4f/正弦光栅/空间频率）；</li><li>19 页《光学诊断准备手册》和旧 60 分钟站。</li></ul><h3>原卷（放在词条里对照）</h3><div class="detail-links"><a class="btn" href="./papers/2021秋光学A期末考试试卷及答案.pdf" target="_blank" rel="noopener">2021 卷+答案</a><a class="btn" href="./papers/2022秋光学A期末考试试题.pdf" target="_blank" rel="noopener">2022</a><a class="btn" href="./papers/2023秋光学A期末考试试卷.pdf" target="_blank" rel="noopener">2023</a><a class="btn" href="./papers/2024秋光学A期末考试试卷.pdf" target="_blank" rel="noopener">2024</a><a class="btn" href="./papers/25FaOpticsAfinal.pdf" target="_blank" rel="noopener">2025</a></div><h3>怎么用</h3><ol><li>先按“12 类线索/章节/年份”筛；</li><li>点词条看“一句话→公式→条件→为什么→例子→坑→关联”；</li><li>标记掌握度：0 未学 / 1 看过 / 2 会做 / 3 能讲；</li><li>隔 1/3/7 天回看“未掌握”的词条；</li><li>先看高频 5/5，再看低频 4f。</li></ol><h3>后续升级路线</h3><div class="roadmap"><div class="rm"><b>1 · 字典</b><br>当前：155 词条、两周计划、章节地图、真题 25 题图解、16 题诊断、9 类实验室。</div><div class="rm"><b>2 · 两周主线 + 真题</b><br>接 14 天计划、每章正文/推导、每日打卡。</div><div class="rm"><b>3 · 互动 + 整卷</b><br>接 5 套卷整卷、互动实验室、模考/错题。</div></div><h3>边界</h3><ul><li>词条是“资料范围内的复习地图”，不是教材全文；引用以教材/题目为准。</li><li>2021 答案为原卷；其余例子/答案是按题面整理；扫描卷 OCR 可能有字形误差。</li><li>5 套期末未把傅里叶 4f 当主计算；字典中仍保留，但标“低频”。</li><li>不替代手算；公式/单位/半波损失/符号要自己写。</li></ul><div class="callout">下一步优先：先把 155 词条里所有“高频 5/5”标记为 2/3；再用“未掌握”筛选做二轮。</div></div>';
}
function init(){
  D.forEach(function(e){byId[e.id]=e;});
  load();currentTheme=state.theme||'aurora';currentMode=state.mode||'light';applyTheme(currentTheme,false);applyMode(currentMode,false);
  var tb=$('#themeBtn');if(tb)tb.addEventListener('click',function(){var i=0;THEMES.forEach(function(t,k){if(t.id===currentTheme)i=k;});applyTheme(THEMES[(i+1)%THEMES.length].id,true);});
  var mb=$('#modeBtn');if(mb)mb.addEventListener('click',function(){applyMode(currentMode==='light'?'dark':'light',true);});
  $$('#tabs button').forEach(function(b){b.addEventListener('click',function(){var v=b.dataset.view;$$('#tabs button').forEach(function(x){x.classList.toggle('on',x.dataset.view===v);});$$('section.view').forEach(function(s){s.classList.toggle('on',s.id==='view-'+v);});if(v==='about')renderAbout();if(v==='plan')renderPlan();if(v==='papers')renderPapers();if(v==='quiz')renderQuiz();if(v==='labs')renderLabs();window.scrollTo({top:0,behavior:'smooth'});});});
  var si=$('#search');if(si)si.addEventListener('input',function(){F.q=si.value;renderList();});
  var cf=$('#clearFilters');if(cf)cf.addEventListener('click',function(){F={kind:'all',ch:'all',year:'all',fig:false,hot:false,interactive:false,masteryMode:'all',q:''};if(si)si.value='';renderAll();toast('筛选已清空');});
  var bg=$('#detailBg');if(bg)bg.addEventListener('click',closeDetail);document.addEventListener('click',function(e){if(e.target&&e.target.id==='randomBtn')randomReview();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeDetail();});
  window.addEventListener('hashchange',function(){var m=location.hash.match(/^#entry=(.+)/);if(m)openDetail(decodeURIComponent(m[1]),false);else closeDetail();});
  renderAll();renderAbout();renderPlan();
  var m=location.hash.match(/^#entry=(.+)/);if(m)openDetail(decodeURIComponent(m[1]),false);
}
document.addEventListener('DOMContentLoaded',init);
})();