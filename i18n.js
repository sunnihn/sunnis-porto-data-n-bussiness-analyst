/* Language switch (English / Bahasa Indonesia).
   All site text is authored in English. A dictionary (window.ID, filled by id-ui.js and id-data.js) maps each exact English string to
   its Indonesian version. A DOM walker swaps text nodes and a few attributes, remembers the English original, and a MutationObserver
   translates content that the page renders later (dialogs, filters, charts). Missing strings simply stay in English. */
(function(){
const ID=window.ID=window.ID||{};const RX=window.IDRX=window.IDRX||[];
let lang="en";try{lang=localStorage.getItem("lang")||((navigator.language||"").toLowerCase().startsWith("id")?"id":"en")}catch(e){}
const ATTRS=["aria-label","title","placeholder","alt","data-caption","content"];
const textOrig=new WeakMap(),attrOrig=new WeakMap();
const LOW={};let lowBuilt=0;
const MONTHS={May:"Mei",Aug:"Agu",Oct:"Okt",Dec:"Des"};
function lowMap(){const n=Object.keys(ID).length;if(n!==lowBuilt){for(const k in ID)LOW[k.toLowerCase()]=ID[k];lowBuilt=n}return LOW}
function core(k){
  if(ID[k]!=null)return ID[k];
  const lm=lowMap(),lk=k.toLowerCase();
  if(lm[lk]!=null&&k!==lk){const r=lm[lk];return k===k.toUpperCase()?r.toUpperCase():r}
  for(const[re,fn]of RX){const m=k.match(re);if(m)return fn(...m.slice(1))}
  const aff=k.match(/^([↓▤＋▶✦❚ ]+)(.+)$/);if(aff){const r=core(aff[2]);if(r!=null)return aff[1]+r}
  const suf=k.match(/^(.+?)( [↗→↓]+)$/);if(suf){const r=core(suf[1]);if(r!=null)return r+suf[2]}
  for(const sep of [" · "," — "," | "," / "]){if(k.includes(sep)){const parts=k.split(sep).map(p=>{const r=core(p);return r==null?p:r});const j=parts.join(sep);if(j!==k)return j}}
  const c=k.match(/^(.+), (.+)$/);if(c&&c[2].length<60){const a=core(c[1]),b=core(c[2]);if(a!=null||b!=null)return (a==null?c[1]:a)+", "+(b==null?c[2]:b)}
  return null}
const mon=s=>s.replace(/\b(\d{1,2} )?(May|Aug|Oct|Dec)( \d{4}|\b(?= [–-]))/g,(m,d,mo,y)=>(d||"")+MONTHS[mo]+y).replace(/\b(May|Aug|Oct|Dec) (\d{4})/g,(m,mo,y)=>MONTHS[mo]+" "+y).replace(/current \(CV\)/,"sekarang (CV)");
window.IDcore=core;
const t1=s=>{const k=s.trim();if(!k)return s;let r=core(k);if(r==null)r=k;r=mon(r);return r===k?s:s.replace(k,r)};
function node(n){
  if(n.nodeType===3){const p=n.parentNode;if(p&&/^(SCRIPT|STYLE)$/.test(p.nodeName))return;if(!textOrig.has(n))textOrig.set(n,n.nodeValue);const o=textOrig.get(n);const v=lang==="id"?t1(o):o;if(n.nodeValue!==v)n.nodeValue=v;return}
  if(n.nodeType!==1)return;
  if(/^(SCRIPT|STYLE)$/.test(n.nodeName))return;
  for(const a of ATTRS){if(!n.hasAttribute(a))continue;if(a==="content"&&n.nodeName!=="META")continue;if(n.nodeName==="META"&&!/description|og:description|og:title/.test((n.getAttribute("name")||"")+(n.getAttribute("property")||"")))continue;let m=attrOrig.get(n);if(!m){m={};attrOrig.set(n,m)}if(!(a in m))m[a]=n.getAttribute(a);const v=lang==="id"?t1(m[a]):m[a];if(n.getAttribute(a)!==v)n.setAttribute(a,v)}
  n.childNodes.forEach(node);
}
let busy=false;
const obs=new MutationObserver(ms=>{if(busy)return;busy=true;try{for(const m of ms)m.addedNodes.forEach(node)}finally{busy=false}});
function apply(){busy=true;try{node(document.documentElement);document.documentElement.lang=lang}finally{busy=false}
  document.title=lang==="id"?"Sunni's Supermarket World · Sunni Hanifah, Business Analyst & Data Analyst":"Sunni's Supermarket World · Sunni Hanifah, Business Analyst & Data Analyst";
  document.querySelectorAll("[data-lang]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.lang===lang)));}
function set(l){lang=l;try{localStorage.setItem("lang",l)}catch(e){}apply()}
window.tr=s=>lang==="id"?t1(s):s;window.getLang=()=>lang;window.setLang=set;
document.addEventListener("click",e=>{const b=e.target.closest("[data-lang]");if(b)set(b.dataset.lang)});
window.addEventListener("DOMContentLoaded",()=>{apply();obs.observe(document.body,{childList:true,subtree:true})});
if(document.readyState!=="loading"){/* script loaded late */}
})();
