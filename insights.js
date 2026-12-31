/* v2 insights: inline SVG charts computed at load time from data.js + data2.js.
   Only real counts and dates from the portfolio data are plotted. Nothing here is a performance metric. */
(function(){
const C={forest:"#1F643D",green:"#238C48",lime:"#D9EE98",cream:"#FFF8DF",yellow:"#FFE238",choc:"#795548",orange:"#FF914D",red:"#E74C3C",dark:"#163621"};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const MON={jan:0,feb:1,mar:2,apr:3,may:4,jun:5,jul:6,aug:7,sep:8,oct:9,nov:10,dec:11};
const SHORT={harisenin:"Harisenin.com",colorex:"Colorex ID",mihoyo:"miHoYo Analyst Camp",ta:"Teaching assistant, ITS",himadata:"HIMADATA ITS (head)",hde:"Heroes Day Esports ITS",gdg:"GDGoC ITS",hipmi:"HIPMI PT ITS","peta-scholar":"Peta Scholar",tdc:"TDC ITS",olfaction:"OLFACTION 2025",mentor:"HIMADATA mentoring",satria:"Satria Data SIC 2025",sosmas:"BEM ITS Sosmas",gerigi:"GERIGI ITS 2024"};

function parseRange(str){
  const parts=str.split(/\s*[–-]\s*/).map(p=>{const m=p.match(/^(?:(\d{1,2})\s*)?(?:([A-Za-z]{3})[a-z]*\s*)?(\d{4})?$/);return m?{d:m[1]?+m[1]:null,m:m[2]?MON[m[2].toLowerCase()]:null,y:m[3]?+m[3]:null}:{}});
  const last=parts[parts.length-1];
  parts.forEach(p=>{if(p.y==null)p.y=last.y;if(p.m==null&&p.d!=null)p.m=last.m});
  const a=parts[0],b=last,yearOnly=a.m==null&&b.m==null;
  const t=(p,end)=>p.y*12+(p.m!=null?p.m+((p.d||(end?28:1))-1)/31:(end?11.9:0));
  return {s:t(a,false),e:Math.max(t(b,true),t(a,false)+.5),yearOnly};
}
function hbars(items,o){
  const w=o.w||600,lw=o.lw||178,bh=o.bh||22,gap=o.gap||9,max=Math.max(...items.map(i=>i.v));
  const h=items.length*(bh+gap)+8,bw=w-lw-52;
  let g="";
  items.forEach((it,i)=>{
    const y=4+i*(bh+gap),len=Math.max(4,Math.round(it.v/max*bw/6)*6);
    const attrs=it.filter?' class="bar" role="button" tabindex="0" data-slide-filter="'+esc(it.filter)+'" aria-label="'+esc(it.label+": "+it.v+", show these cases")+'"':' class="bar"';
    g+='<g'+attrs+'><rect x="0" y="'+(y-2)+'" width="'+w+'" height="'+(bh+4)+'" fill="transparent"/><text x="'+(lw-10)+'" y="'+(y+bh/2+4)+'" text-anchor="end" class="vl">'+esc(it.label)+'</text><rect class="fill" x="'+lw+'" y="'+y+'" width="'+len+'" height="'+bh+'" fill="'+(it.color||o.color||C.green)+'" shape-rendering="crispEdges"/><rect x="'+lw+'" y="'+(y+bh-4)+'" width="'+len+'" height="4" fill="#00000026" shape-rendering="crispEdges"/><text x="'+(lw+len+8)+'" y="'+(y+bh/2+5)+'" class="vn">'+it.v+'</text></g>';
  });
  return '<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+esc(o.aria)+'" preserveAspectRatio="xMinYMin meet"><title>'+esc(o.aria)+'</title>'+g+'</svg>';
}
function timeline(){
  const rows=experiences.map(e=>({e,r:parseRange(e.date)})).sort((a,b)=>a.r.s-b.r.s);
  const y0=2023,y1=2027,w=1100,lw=210,rh=26,top=26,h=top+rows.length*rh+8,span=(y1-y0)*12;
  const x=m=>lw+(m-y0*12)/span*(w-lw-10);
  const col=t=>/Work|Internship|Professional/.test(t)?C.forest:/Academic|Mentorship/.test(t)?C.green:C.choc;
  let g="";
  for(let y=y0;y<=y1;y++){const xx=x(y*12);g+='<line x1="'+xx+'" y1="'+(top-6)+'" x2="'+xx+'" y2="'+(h-4)+'" stroke="#16362122"/>'+(y<y1?'<text x="'+(xx+4)+'" y="14" class="ax">'+y+'</text>':'')}
  rows.forEach(({e,r},i)=>{
    const y=top+i*rh,x1=x(r.s),x2=x(r.e);
    g+='<g class="bar" role="button" tabindex="0" data-role="'+esc(e.id)+'" aria-label="'+esc((SHORT[e.id]||e.org)+", "+e.date+", open details")+'"><rect x="0" y="'+(y-3)+'" width="'+w+'" height="'+(rh-1)+'" fill="transparent"/><text x="'+(lw-8)+'" y="'+(y+11)+'" text-anchor="end" class="vl">'+esc(SHORT[e.id]||e.org)+'</text><rect class="fill" x="'+x1+'" y="'+y+'" width="'+Math.max(6,x2-x1)+'" height="14" fill="'+col(e.type)+'"'+(r.yearOnly?' fill-opacity=".55" stroke="'+col(e.type)+'" stroke-dasharray="3 2"':'')+' shape-rendering="crispEdges"/></g>';
  });
  const names=rows.length;
  return '<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+esc("Timeline of "+names+" experiences from 2023 to 2026, as dated in the portfolio")+'"><title>Experience timeline 2023 to 2026</title>'+g+'</svg>';
}
function render(){
  const root=document.getElementById("insightGrid");if(!root)return;
  const catName=id=>(categories.find(c=>c[0]===id)||[0,id])[1];
  /* 1 aisles */
  const perCat=categories.map(c=>({label:c[1],v:projects.filter(p=>p.cat===c[0]).length,filter:c[0]})).sort((a,b)=>b.v-a.v);
  const c1=hbars(perCat,{aria:"Cases per aisle: "+perCat.map(i=>i.label+" "+i.v).join(", "),color:C.green,bh:34,gap:12});
  /* 2 tools */
  const tc={};projects.forEach(p=>(p.tags||[]).forEach(t=>tc[t]=(tc[t]||0)+1));
  const top=Object.entries(tc).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).slice(0,9).map(([k,v],i)=>({label:k,v,color:i===0?C.orange:C.forest}));
  const c2=hbars(top,{aria:"Most used tools and methods across cases: "+top.map(i=>i.label+" "+i.v).join(", ")});
  /* 4 competition results */
  const wins=awards.filter(a=>/^[123](st|nd|rd) Place/.test(a[0])).length;
  const fin=awards.filter(a=>/^Finalist/i.test(a[0])).length;
  const semi=awards.filter(a=>/semifinalist/i.test(a[0])).length;
  const comp=[{label:"Podium places",v:wins,color:C.yellow},{label:"Finalist",v:fin,color:C.orange},{label:"Semifinalist",v:semi,color:C.lime}];
  const mx=Math.max(wins,fin,semi,1);
  let col="";comp.forEach((it,i)=>{const bh=Math.round(it.v/mx*120/6)*6,x=30+i*118;col+='<g class="bar"><rect class="fillv" x="'+x+'" y="'+(150-bh)+'" width="84" height="'+bh+'" fill="'+it.color+'" stroke="'+C.dark+'" stroke-width="2" shape-rendering="crispEdges"/><text x="'+(x+42)+'" y="'+(142-bh)+'" text-anchor="middle" class="vbig">'+it.v+'</text><text x="'+(x+42)+'" y="172" text-anchor="middle" class="vl">'+it.label+'</text></g>'});
  const c4='<svg viewBox="0 0 400 184" role="img" aria-label="'+esc("Competition results: "+wins+" podium places, "+fin+" finalist, "+semi+" semifinalist")+'"><title>Competition results</title><line x1="14" y1="150" x2="386" y2="150" stroke="'+C.dark+'" stroke-width="2"/>'+col+'</svg>';
  /* 5 tracks */
  const both=projects.filter(p=>p.track&&p.track.length===2).length,da=projects.filter(p=>p.track&&p.track.length===1&&p.track[0]==="da").length,ba=projects.filter(p=>p.track&&p.track.length===1&&p.track[0]==="ba").length,rest=projects.length-both-da-ba;
  const segs=[["Data analysis",da,C.forest,"track-da"],["Both",both,C.orange,""],["Business analysis",ba,C.green,"track-ba"],["Other",rest,"#c9c9b4",""]].filter(s=>s[1]);
  let sx=0,bar="",lg="";const lightOn={"Data analysis":1,"Business analysis":1};
  segs.forEach(([n,v,c,f])=>{const wv=v/projects.length*560;bar+='<g'+(f?' class="bar" role="button" tabindex="0" data-slide-filter="'+f+'" aria-label="'+esc(n+": "+v+" cases, show")+'"':' class="bar"')+'><rect x="'+(20+sx)+'" y="10" width="'+Math.max(wv-3,3)+'" height="44" fill="'+c+'" stroke="'+C.dark+'" stroke-width="2" shape-rendering="crispEdges"/>'+(wv>26?'<text x="'+(20+sx+wv/2-1)+'" y="39" text-anchor="middle" class="vseg" fill="'+(lightOn[n]?C.cream:C.dark)+'">'+v+'</text>':'')+'</g>';lg+='<span><i style="background:'+c+'"></i>'+n+' '+v+'</span>';sx+=wv});
  const c5='<svg viewBox="0 0 600 64" role="img" aria-label="'+esc("Cases by skill emphasis: "+segs.map(s=>s[0]+" "+s[1]).join(", "))+'"><title>Cases by skill emphasis</title>'+bar+'</svg><div class="legend">'+lg+'</div><p class="viz-note">'+(da+both)+' of '+projects.length+' cases carry a Data Analyst emphasis and '+(ba+both)+' carry a Business Analyst emphasis. '+both+' carry both.</p>';
  const winsAll=wins;
  const kpi=[[projects.length,"project cases"],[experiences.length,"experiences"],[winsAll,"podium places"],[Object.keys(tc).length,"tools & methods"],[certs.length,"DQLab certificates"]];
  const topAisle=perCat[0],topTool=top[0];
  root.innerHTML='<div class="kpi-strip reveal">'+kpi.map(k=>'<div><b>'+k[0]+'</b><span>'+k[1]+'</span></div>').join("")+'</div>'
   +'<figure class="viz-card reveal"><figcaption><span class="metadata">Aisles</span><h3>'+esc(topAisle.label)+' holds the most cases</h3><p>'+perCat.map(i=>i.v).join(" + ")+' = '+projects.length+' cases across '+categories.length+' aisles. Select a bar to open that aisle.</p></figcaption>'+c1+'</figure>'
   +'<figure class="viz-card reveal"><figcaption><span class="metadata">Toolkit</span><h3>'+esc(topTool.label)+' appears in '+topTool.v+' cases</h3><p>Top tools and methods by number of cases that list them. Counts come from the project tags.</p></figcaption>'+c2+'</figure>'
   +'<figure class="viz-card wide reveal"><figcaption><span class="metadata">Timeline</span><h3>'+experiences.length+' experiences, 2023 to 2026</h3><p>Bars use the dates shown on each experience card. Dashed bars have a year but no month. Select a bar to read its STAR notes.</p></figcaption>'+timeline()+'<div class="legend"><span><i style="background:'+C.forest+'"></i>Work &amp; internships</span><span><i style="background:'+C.green+'"></i>Academic &amp; mentoring</span><span><i style="background:'+C.choc+'"></i>Organizations &amp; committees</span></div></figure>'
   +'<figure class="viz-card reveal"><figcaption><span class="metadata">Competitions</span><h3>'+wins+' podium places, '+fin+' finalist, '+semi+' semifinalist</h3><p>Counted from the awards list. Funding is listed separately and is not a competition result.</p></figcaption>'+c4+'</figure>'
   +'<figure class="viz-card reveal"><figcaption><span class="metadata">Skills</span><h3>One portfolio, two analyst tracks</h3><p>Each case is tagged by hand for its main emphasis. A case can sit in both tracks. Select a segment to filter the aisles.</p></figcaption>'+c5+'</figure>';
  root.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches('[role=button]')){e.preventDefault();e.target.dispatchEvent(new MouseEvent("click",{bubbles:true}))}});
}
window.renderInsights=render;
})();
