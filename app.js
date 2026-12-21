(function(){
"use strict";
window.GUIDE=window.GUIDE||{};window.GUIDE5=window.GUIDE5||{};
const UI={
 en:{html:"en",hideBars:"Hide top bar",showBars:"Show top bar",hide:"Hide English",show:"Show English",collapse:"Collapse grammar",expand:"Expand grammar",ph:"Search all chapters: 도록, 저렴하다, fluent…",g:"Grammar",dv:"Dialogue vocab",xv:"Extended vocab",ch:n=>"Chapter "+n,search:"Search",count:(g,v)=>g+" grammar · "+v+" vocab",none:"No matches. Try the dictionary form (저렴하다) or an English word.",ext:"확장",fail:"Couldn't load this language. Check that the data folder was uploaded."},
 ja:{html:"ja",hideBars:"上部バーを隠す",showBars:"上部バーを表示",hide:"訳を隠す",show:"訳を表示",collapse:"文法を閉じる",expand:"文法を開く",ph:"全課を検索：도록、저렴하다、流暢…",g:"文法",dv:"会話語彙",xv:"拡張語彙",ch:n=>"第"+n+"課",search:"検索",count:(g,v)=>"文法 "+g+" · 語彙 "+v,none:"見つかりませんでした。辞書形（저렴하다）や日本語の単語で検索してみてください。",ext:"확장",fail:"この言語のデータを読み込めませんでした。"},
 zh:{html:"zh-CN",hideBars:"隐藏顶部栏",showBars:"显示顶部栏",hide:"隐藏译文",show:"显示译文",collapse:"收起语法",expand:"展开语法",ph:"搜索全部课：도록、저렴하다、流利…",g:"语法",dv:"会话词汇",xv:"扩展词汇",ch:n=>"第"+n+"课",search:"搜索",count:(g,v)=>"语法 "+g+" · 词汇 "+v,none:"没有结果。请试试词典形（저렴하다）或中文词语。",ext:"확장",fail:"无法加载该语言的数据。"},
 tw:{html:"zh-TW",hideBars:"隱藏頂端列",showBars:"顯示頂端列",hide:"隱藏譯文",show:"顯示譯文",collapse:"收起文法",expand:"展開文法",ph:"搜尋全部課：도록、저렴하다、流利…",g:"文法",dv:"會話詞彙",xv:"延伸詞彙",ch:n=>"第"+n+"課",search:"搜尋",count:(g,v)=>"文法 "+g+" · 詞彙 "+v,none:"沒有結果。請試試字典形（저렴하다）或中文詞語。",ext:"확장",fail:"無法載入這個語言的資料。"},
 tr:{html:"tr",hideBars:"Üst çubuğu gizle",showBars:"Üst çubuğu göster",hide:"Çeviriyi gizle",show:"Çeviriyi göster",collapse:"Dilbilgisini daralt",expand:"Dilbilgisini genişlet",ph:"Tüm bölümlerde ara: 도록, 저렴하다, akıcı…",g:"Dilbilgisi",dv:"Diyalog kelimeleri",xv:"Ek kelimeler",ch:n=>n+". Bölüm",search:"Arama",count:(g,v)=>g+" dilbilgisi · "+v+" kelime",none:"Sonuç yok. Sözlük biçimini (저렴하다) ya da Türkçe bir kelimeyi deneyin.",ext:"확장",fail:"Bu dilin verileri yüklenemedi."}
};
// Short labels for the bottom bar; the full names from practice.js stay as the accessible name
const NAV={en:{guide:"Guide",test:"Vocab",read:"Reading",listen:"Listening",write:"Writing"},
 ja:{guide:"ガイド",test:"単語",read:"読解",listen:"聞き取り",write:"作文"},
 zh:{guide:"指南",test:"单词",read:"阅读",listen:"听力",write:"写作"},
 tw:{guide:"指南",test:"單字",read:"閱讀",listen:"聽力",write:"寫作"},
 tr:{guide:"Rehber",test:"Kelime",read:"Okuma",listen:"Dinleme",write:"Yazma"}};
const $=s=>document.querySelector(s);
const main=$("#main"),chips=$("#chips"),q=$("#q"),sel=$("#lang"),quizBtn=$("#quiz"),expBtn=$("#expand");
const hl=s=>s.replace(/\*\*(.+?)\*\*/g,"<mark>$1</mark>");
const esc=s=>s.replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
const store={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
// Books: each level keeps its own chapter numbers. To add 5-2 later, append {id:"5-2",lv:5,from:11,to:20}
// and push chapters 11–20 into the guide5-*.js files.
const BOOKS=[{id:"4-1",lv:4,from:1,to:10},{id:"4-2",lv:4,from:11,to:20},{id:"5-1",lv:5,from:1,to:10}];
const SRC={4:{file:"guide-",data:l=>GUIDE[l]},5:{file:"guide5-",data:l=>GUIDE5[l]}};
// Traditional Chinese (Taiwan) has its own files only for some levels so far. Anything it doesn't have yet,
// a whole level or single chapters, shows the Simplified Chinese version instead.
const ALT={tw:{base:"zh",levels:[5]}};
const langsFor=(L,l)=>{const a=ALT[l];return !a?[l]:a.levels.includes(L)?[a.base,l]:[a.base]};
const dataFor=(L,l)=>{const ls=langsFor(L,l),base=SRC[L].data(ls[0]);if(ls.length<2)return base;
  const own=new Map((SRC[L].data(ls[1])||[]).map(c=>[c.n,c]));return (base||[]).map(c=>own.get(c.n)||c)};
const bookOf=(lv,n)=>BOOKS.find(b=>b.lv===lv&&n>=b.from&&n<=b.to)||BOOKS[0];
const valid=(lv,n)=>BOOKS.some(b=>b.lv===lv&&n>=b.from&&n<=b.to);
let lang="en",lv=5,cur=1,allOpen=true,DATA={},t=UI.en;
// Modes: the study guide, or one of the practice tabs in practice.js
const MODES=["guide","test","read","listen","write"];
let mode=MODES.includes(store.get("mode"))?store.get("mode"):"guide";
const D=()=>DATA[lv]||[];

function grammar(g,label){
  return `<details class="gcard" ${allOpen?"open":""}><summary>${label?`<span class="res-ch">${label}</span>`:""}<span class="gform">${g.f}</span><span class="ggloss en">${g.en}</span></summary>
  <div class="gbody"><p class="core">${g.core}</p>
  <div class="forms"><table>${g.forms.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("")}</table></div>
  <ul class="rules">${g.rules.map(r=>`<li>${r}</li>`).join("")}</ul>
  <div class="exs">${g.ex.map(e=>`<div class="ex"><div class="ko" lang="ko">${hl(e[0])}</div><div class="en">${e[1]}</div></div>`).join("")}</div></div></details>`;
}
function vocab(r,tag){
  return `<div class="v"><div class="vtop"><span class="vw" lang="ko">${r[0]}</span><span class="en">${r[1]}</span>${tag?`<span class="tag">${tag}</span>`:""}</div>
  <p class="vnote">${r[2]}</p><div class="vex"><div lang="ko">${hl(r[3])}</div><div class="ex-en en">${r[4]}</div></div></div>`;
}
function chapter(n){
  const c=D().find(x=>x.n===n);if(!c){main.innerHTML="";return}
  let h=`<div class="ch-head"><span class="num">${lv}급 · 제${c.n}과 · ${t.ch(c.n)}</span><h2 lang="ko">${c.t}</h2><p>${c.en}</p></div>`;
  c.units.forEach(u=>{
    h+=`<section class="unit"><div class="unit-head"><span class="u">${c.n}-${u.n}</span><h3 lang="ko">${u.t}</h3></div>
    <div class="sec-label">문법 · ${t.g}</div>${u.g.map(g=>grammar(g)).join("")}
    <div class="sec-label">대화 어휘 · ${t.dv}</div><div class="vlist">${u.v.map(r=>vocab(r)).join("")}</div>
    <div class="sec-label">확장 어휘 · ${t.xv}</div><div class="vlist">${u.x.map(r=>vocab(r)).join("")}</div></section>`;
  });
  main.innerHTML=h;
}
function search(term){
  const s=term.toLowerCase().replace(/^-/,"");
  const strip=x=>x.replace(/<[^>]+>/g,"").toLowerCase();
  const gs=[],vs=[];
  [lv,...Object.keys(DATA).map(Number).filter(x=>x!==lv)].forEach(L=>(DATA[L]||[]).forEach(c=>c.units.forEach(u=>{
    const lab=`${L}급 ${c.n}-${u.n} ${u.t}`;
    u.g.forEach(g=>{if(strip(g.f).includes(s)||strip(g.en).includes(s))gs.push(grammar(g,lab))});
    u.v.forEach(r=>{if((r[0]+" "+r[1]).toLowerCase().includes(s))vs.push(vocab(r,lab))});
    u.x.forEach(r=>{if((r[0]+" "+r[1]).toLowerCase().includes(s))vs.push(vocab(r,lab+" · "+t.ext))});
  })));
  main.innerHTML=`<div class="ch-head"><span class="num">${t.search}</span><h2>“${esc(term)}”</h2><p>${t.count(gs.length,vs.length)}</p></div>`+
   (gs.length?`<div class="sec-label">문법 · ${t.g}</div>${gs.join("")}`:"")+
   (vs.length?`<div class="sec-label">어휘</div><div class="vlist">${vs.join("")}</div>`:"")+
   (!gs.length&&!vs.length?`<p class="empty">${t.none}</p>`:"");
}
function renderChips(){
  const b=bookOf(lv,cur);
  document.querySelectorAll(".book").forEach(x=>x.setAttribute("aria-pressed",x.dataset.b===b.id));
  chips.innerHTML=D().filter(c=>c.n>=b.from&&c.n<=b.to).map(c=>`<button class="chip" role="tab" data-n="${c.n}" aria-selected="${c.n===cur&&!q.value}"><b>${c.n}과</b> <span lang="ko">${c.t}</span></button>`).join("");
  const sel=chips.querySelector('[aria-selected="true"]');if(sel)chips.scrollLeft=sel.offsetLeft-chips.offsetLeft-(chips.clientWidth-sel.offsetWidth)/2;
}
function render(){
  const term=q.value.trim();renderChips();renderModes();
  document.body.classList.toggle("practice",!term&&mode!=="guide");
  if(term)search(term);
  else if(mode==="guide"||!window.PRACTICE)chapter(cur);
  else PRACTICE.render(mode,{lv,n:cur,chapter:D().find(x=>x.n===cur),book:bookOf(lv,cur),data:DATA,lang});
}
// Icons for the mode bar (24px line icons, drawn here so the site needs no icon font)
const ICON={
 guide:'<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v15H5.5A1.5 1.5 0 0 0 4 20.5z"/><path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v15h5.5a1.5 1.5 0 0 1 1.5 1.5z"/>',
 test:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="m8.5 12 2.5 2.5 5-5"/>',
 read:'<path d="M7 3.5h7l4 4V19a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 19V5a1.5 1.5 0 0 1 1-1.5z"/><path d="M9 12h6M9 15.5h6M13.5 4v4h4"/>',
 listen:'<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3.5" y="14" width="4" height="6" rx="1.5"/><rect x="16.5" y="14" width="4" height="6" rx="1.5"/>',
 write:'<path d="M14.5 5.5l4 4L9 19H5v-4z"/><path d="M12.5 7.5l4 4"/>'
};
function renderModes(){
  modesEl.innerHTML=MODES.map(m=>{const on=m===mode&&!q.value.trim();const full=window.PRACTICE?PRACTICE.label(lang,m):m;return `<button class="mode" data-m="${m}" aria-pressed="${on}"${on?' aria-current="page"':""} aria-label="${full}" title="${full}"><span class="mi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[m]}</svg></span><span class="ml" aria-hidden="true">${(NAV[lang]||NAV.en)[m]}</span></button>`}).join("");
}
function setHash(){
  history.replaceState(null,"",location.pathname+location.search+(lv===4?"#ch"+cur:"#"+lv+"-ch"+cur)+(mode==="guide"?"":"/"+mode));
}
function go(n,scroll,L){
  if(L)lv=L;cur=n;q.value="";render();store.set("pos",lv+":"+n);setHash();
  if(scroll)window.scrollTo({top:0});
  const el=chips.querySelector(`[data-n="${n}"]`);if(el)el.scrollIntoView({inline:"center",block:"nearest"});
}
function applyUI(){
  document.documentElement.lang=t.html;
  q.placeholder=t.ph;
  quizBtn.textContent=document.body.classList.contains("quiz")?t.show:t.hide;
  expBtn.textContent=allOpen?t.collapse:t.expand;
  // hide / show top bar buttons (their click handling is inline in index.html); missing in an older cached index.html
  const barsBtn=document.getElementById("bars"),barsLbl=document.getElementById("showbars-l");
  if(barsBtn){barsBtn.setAttribute("aria-label",t.hideBars);barsBtn.title=t.hideBars}
  if(barsLbl)barsLbl.textContent=t.showBars;
  sel.value=lang;
}
function load(L,l){
  return new Promise((ok,bad)=>{
    if(SRC[L].data(l))return ok();
    const s=document.createElement("script");
    s.src=SRC[L].file+l+".js"+(window.V?"?v="+window.V:"");s.onload=ok;s.onerror=bad;
    document.head.appendChild(s);
  });
}
function setLang(l){
  if(!UI[l])l="en";
  Promise.all(Object.keys(SRC).flatMap(L=>langsFor(+L,l).map(x=>load(+L,x)))).then(()=>{
    lang=l;t=UI[l];DATA={};Object.keys(SRC).forEach(L=>DATA[L]=dataFor(+L,l));
    store.set("lang",l);applyUI();render();
  },()=>{main.innerHTML=`<p class="empty">${(UI[l]||UI.en).fail}</p>`});
}

const booksEl=document.getElementById("books"),modesEl=document.getElementById("modes");
modesEl.addEventListener("click",e=>{const x=e.target.closest(".mode");if(!x)return;mode=x.dataset.m;store.set("mode",mode);q.value="";render();setHash();window.scrollTo({top:0})});
booksEl.innerHTML=BOOKS.map(b=>`<button class="book" data-b="${b.id}" aria-pressed="false">${b.id}</button>`).join("");
booksEl.addEventListener("click",e=>{const x=e.target.closest(".book");if(!x)return;const b=BOOKS.find(y=>y.id===x.dataset.b);if(bookOf(lv,cur)!==b||q.value)go(b.from,true,b.lv)});
chips.addEventListener("click",e=>{const b=e.target.closest(".chip");if(b)go(+b.dataset.n,true)});
let tm;q.addEventListener("input",()=>{clearTimeout(tm);tm=setTimeout(()=>{if(q.value.trim())render();else go(cur)},150)});
sel.addEventListener("change",()=>setLang(sel.value));
quizBtn.addEventListener("click",()=>{const on=document.body.classList.toggle("quiz");quizBtn.setAttribute("aria-pressed",on);quizBtn.textContent=on?t.show:t.hide});
main.addEventListener("click",e=>{const en=e.target.closest(".en");if(en&&document.body.classList.contains("quiz")){e.preventDefault();en.classList.toggle("shown")}});
expBtn.addEventListener("click",()=>{allOpen=!allOpen;document.querySelectorAll(".gcard").forEach(d=>d.open=allOpen);expBtn.textContent=allOpen?t.collapse:t.expand});

// starting chapter: #5-ch3 (5급) or #ch3 (4급) in the URL, else last visited, else 5-1 chapter 1.
// A practice tab can follow: #5-ch3/test, /read, /listen, /write
const m=location.hash.match(/^#(?:(\d)-)?ch(\d+)(?:\/(\w+))?$/);
if(m&&m[3]&&MODES.includes(m[3]))mode=m[3];else if(m)mode="guide";
const saved=(store.get("pos")||"").match(/^(\d):(\d+)$/);
if(m&&valid(+(m[1]||4),+m[2])){lv=+(m[1]||4);cur=+m[2]}
else if(saved&&valid(+saved[1],+saved[2])){lv=+saved[1];cur=+saved[2]}
// starting language: ?lang=ja in the URL, else last used, else browser language
let start=null;
try{start=new URLSearchParams(location.search).get("lang")}catch(e){}
if(start&&/^zh-(tw|hk|mo|hant)/i.test(start))start="tw";
if(!UI[start])start=store.get("lang");
if(!UI[start]){const full=(navigator.language||"en").toLowerCase(),nav=/^zh-(tw|hk|mo|hant)/.test(full)?"tw":full.slice(0,2);start=UI[nav]?nav:"en"}
setLang(start);
})();
