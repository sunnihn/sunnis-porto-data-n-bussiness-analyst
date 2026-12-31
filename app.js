const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
const asset=f=>window.EMBEDDED?.[f]||"assets/"+f;
const catName=id=>categories.find(x=>x[0]===id)?.[1]||id;
const toolCatalog={
 "Python":["python","Programming and automation","Clean, transform and analyze data; build analytical models."],
 "R":["r","Statistical computing","Statistical testing, exploratory analysis and reproducible visualizations."],
 "SQL":[null,"Data query language","Join, filter, aggregate and validate structured records."],
 "Excel":["excel","Spreadsheet analytics","Pivot summaries, data checks, scenario analysis and reporting."],
 "Power BI":["powerbi","Business intelligence","Interactive dashboards, KPI reporting and business monitoring."],
 "Tableau":["tableau","Data visualization","Visual exploration, geographic comparisons and dashboard storytelling."],
 "Looker Studio":["lookerstudio","Business intelligence","Interactive reports and connected dashboard views."],
 "Streamlit":["streamlit","Analytics application","Share analysis and models through an interactive web application."],
 "Pandas":["pandas","Python library","Clean, reshape, join and summarize tabular data."],
 "NumPy":["numpy","Python library","Numerical arrays, calculations and vectorized transformations."],
 "Matplotlib":["matplotlib","Python library","Build analytical plots and communicate patterns."],
 "Seaborn":["seaborn","Python library","Explore statistical distributions and variable relationships."],
 "Minitab":["minitab","Statistical software","Time-series analysis, statistical tests and model diagnostics."],
 "SPSS":["spss","Statistical software","Statistical analysis and quantitative research."],
 "MySQL":["mysql","Database software","Query, organize and manage relational data."],
 "Pentaho Data Integration":["pentaho","Training / ETL software","Introduce job and transformation workflows for data integration."],
 "R Shiny":["shiny","R web framework","Create interactive analysis interfaces."],
 "ggplot2":["ggplot2","R visualization library","Create statistical graphics with layered visual encoding."],
 "igraph":[null,"Network analysis library","Analyze network structure and relationships."],
 "HTML":["html","Web technology","Structure analytical web pages."],
 "CSS":["css","Web technology","Style dashboards and interactive data stories."],
 "JavaScript":["javascript","Web technology","Build interactive interfaces and charts."],
 "MediaPipe Pose":["mediapipe","Pose estimation framework","Extract body-landmark information for posture analysis."],
 "WebRTC":["webrtc","Web technology","Support live camera input in a browser."]
};
const toolkitGroups=[
 ["Data extraction & preparation",["SQL","MySQL","Excel","Pandas","NumPy","Pentaho Data Integration"]],
 ["Statistics & modelling",["Python","R","Minitab","SPSS","igraph"]],
 ["Visualization & business intelligence",["Power BI","Tableau","Looker Studio","Matplotlib","Seaborn","ggplot2"]],
 ["Interactive analytics & web",["Streamlit","R Shiny","HTML","CSS","JavaScript","MediaPipe Pose","WebRTC"]]
];
const tint={"Excel":"#217346","Power BI":"#e1ab00","Tableau":"#e87627","WebRTC":"#333333","MediaPipe Pose":"#0097a7"};
function toolGlyph(t){const r=toolCatalog[t];if(r&&r[0])return '<span class="tool-logo"><img alt="" loading="lazy" src="'+asset("logo-"+r[0]+(r[0]==="pentaho"?".jpg":".svg"))+'"'+(tint[t]?' style="--logo-tint:'+tint[t]+'"':'')+'></span>';return '<span class="tool-symbol" aria-hidden="true">'+(t==="SQL"?"▤":r?"◆":"✦")+'</span>'}
function tool(t){const r=toolCatalog[t];return '<span class="tool '+(r?'software-tag':'method-tag')+'" title="'+esc(r?r[2]:"Analytical method or skill")+'">'+toolGlyph(t)+esc(t)+'</span>'}
const tools=ts=>[...new Set(ts||[])].map(tool).join("");
function toolkit(){return toolkitGroups.map(([name,names])=>'<section class="tool-aisle"><h3>'+esc(name)+'</h3><div class="tool-cards">'+names.map(t=>{const r=toolCatalog[t];return '<article class="tool-card">'+toolGlyph(t)+'<div><h4>'+esc(t)+'</h4><span class="tool-kind">'+esc(r[1])+'</span><p>'+esc(r[2])+'</p></div></article>'}).join("")+'</div></section>').join("")}
const visualSteps={
 shelf:["Shelf observations","SKU performance","Assortment comparison","Space allocation"],"retail-r":["Retail records","EDA in R","Purchase patterns","Retail insights"],basket:["Transactions","Association rules","Support & lift","Cross-selling"],pack:["Pack & price data","Normalize unit price","Compare price tiers","Pack strategy"],
 absa:["Product reviews","Text preprocessing","IndoBERT + hybrid model","Aspect sentiment dashboard"],bale:["Customer feedback","Aspect classification","Sentiment patterns","Service priorities"],tourism:["Tourism reviews","Sentiment + LDA","Theme analysis","Visual reporting"],unilever:["Logistics context","Process mapping","Supply-chain review","Recommendations"],rice:["Rice time series","Stationarity & ACF","ARIMA selection","Forecast interpretation"],sambar:["EV battery evidence","SOH & survival","Condition triage","Distribution concept"],
 business:["Market evidence","Consumer needs","Business model","Positioning"],pefindo:["Financial indicators","Data preparation","K-Means comparison","Performance dashboard"],priceplay:["Prices & wages","Normalize affordability","Geographic comparison","Data story"],"tourism-bi":["Destination data","Model & filter","Power BI visuals","Tourism insights"],metaflow:["Process inputs","Scenario simulation","Compare outputs","Command dashboard"],
 peta:["Education flows","Geographic data","Map patterns","Regional story"],bokem:["Statistical inputs","R calculations","ggplot2 charts","Shiny interaction"],employment:["Employment data","Excel preparation","EDA & summaries","Dashboard"],macro:["Regional data","Model specification","Econometric testing","Interpretation"],network:["Interaction data","Network structure","R + igraph","Relationship analysis"],tegak:["Camera input","Pose landmarks","Posture analysis","Risk feedback"],booksaniest:["Retail journey","HTML & CSS","Storefront prototype","User experience"],
 petir:["Regional indicators","K-Means vulnerability","ANN-BPN concept","Maintenance priority"],sipedas:["Research evidence","Risk patterns","Proposed ML workflow","Explainable decision support"],"jalan-kita":["Road-condition data","Regression & K-Means","Regional map","Route priorities"]
};
const roleSteps={harisenin:["Participant onboarding","KPI monitoring","Issue coordination","Service handover"],colorex:["Audience research","Segment insights","Marketing content","Internal alignment"],mihoyo:["Business problem","Market perspective","Analysis learning","Business insights"],ta:["Prepare materials","Guide practice","Review student work","Feedback"],himadata:["Identify opportunities","Plan activities","Coordinate teams","Review delivery"],hde:["Partner research","Sponsor proposal","Negotiation","Partnership"],gdg:["Research opportunities","Partner outreach","Coordination","Sponsorship"],hipmi:["Assess startup needs","Business mentoring","Support activities","Development"],tdc:["Identify F&B ideas","Market research","Business modelling","Venture learning"],"peta-scholar":["Research scholarship","Organize information","Validate details","Share insights"],olfaction:["Design methodology","Develop materials","Coordinate event","Review delivery"],mentor:["Frame cases","Guide analysis","Review storytelling","Team feedback"],satria:["Allocate roles","Statistical analysis","Infographic story","Competition submission"]};
function flowVisual(item,role=false){const steps=(role?roleSteps:visualSteps)[item.id]||["Research","Analysis","Interpretation","Output"];return '<div class="workflow-visual"><div class="workflow-head"><span class="metadata">'+(role?"RESPONSIBILITY MAP":"ANALYSIS AT A GLANCE")+'</span><span class="workflow-badge">'+(item.status==="In preparation"?"PLANNED WORKFLOW":"WORKFLOW SUMMARY")+'</span></div><div class="workflow-grid">'+steps.map((x,i)=>'<div class="workflow-step"><span class="workflow-icon" aria-hidden="true">'+["▤","◈","▥","✓"][i]+'</span><small>0'+(i+1)+'</small><b>'+esc(x)+'</b></div>').join("")+'</div><p class="workflow-caption">Illustrative process map · '+(role?"Responsibility summary":"Derived from the case description; not a measured result")+'.</p></div>'}
const shades=[["#2b5039","#f9f4df"],["#cbd7bf","#233a2b"],["#6c865e","#fff9e7"],["#dfceb0","#403b2e"],["#3c6245","#fff9e4"],["#9bb18d","#233a2b"]];
const chapters=[
 ["#about","About Me","Background & skills","✳"],
 ["#projects","Projects","Business & data analytics","▤"],
 ["#experience","Experience","Professional & academic","▣"],
 ["#leadership","Leadership","Organizations & committees","♧"],
 ["#awards","Awards","Competitions & funding","✶"],
 ["#credentials","Credentials","Training & certificates","✓"]
];
let currentFilter="all",searchTerm="",view="shelf",saved=[],opened=null,observer,toastTimer;
try{saved=JSON.parse(localStorage.getItem("sunni-library-bookmarks")||"[]");if(!Array.isArray(saved))saved=[]}catch{}
const dialog=$("#bookDialog"),imageDialog=$("#imageDialog"),savedDialog=$("#savedDialog");
function bookColor(i){return '--bc:'+shades[i%shades.length][0]+';--btc:'+shades[i%shades.length][1]}
const spritePositions=Array.from({length:12},(_,i)=>((i%4)/3*100)+"% "+(Math.floor(i/4)/2*100)+"%");
const skuTypes=["Potato chips","Biscuits","Cereal box","Milk carton","Tea bottle","Orange juice","Instant noodles","Cooking oil","Canned food","Laundry detergent","Shampoo","Hand soap"];
const skuPrices=[8900,12500,27900,18900,6500,10900,3500,24900,15900,22900,31900,18500];
const formatPrice=n=>"Rp "+n.toLocaleString("id-ID");
function packageImage(i){const n=i%12;return '<span class="package-visual" role="img" aria-label="'+skuTypes[n]+'" style="--pack-position:'+spritePositions[n]+'"></span>'}
function priceTag(i){return '<span class="sku-price" aria-label="Illustrative SKU price '+formatPrice(skuPrices[i%12])+'">'+formatPrice(skuPrices[i%12])+'<span>DEMO</span></span>'}
function chapterBook(c,i){const n=[0,4,3,9,8,11][i];return '<a class="sku-product nav-product" href="'+c[0]+'" aria-label="Explore '+esc(c[1])+'">'+packageImage(n)+priceTag(n)+'<span class="sku-ticket"><strong>'+esc(c[1])+'</strong><small>'+esc(c[2])+'</small><span class="sku-action">Explore ↗</span></span></a>'}
const indexedProjects=new Map(projects.map((p,i)=>[p.id,i]));
function projectBook(p,i){const n=indexedProjects.get(p.id)%12;return '<button class="sku-product project-book" data-project="'+esc(p.id)+'" title="'+esc(p.name)+'" aria-label="Open '+esc(p.name)+'">'+packageImage(n)+priceTag(n)+'<span class="sku-ticket"><span class="sku-status">'+esc(p.status)+'</span><strong>'+esc(p.name)+'</strong><small>'+esc(p.tags.slice(0,2).join(' · '))+'</small><span class="sku-action">View project ↗</span></span></button>'}
const slides=[
{tab:"Entrance",label:"WELCOME TO THE MARKET",title:"Sunni Hanifah.",desc:"Business Analyst & Data Analyst with an interest in FMCG. Explore my work through the aisles.",cta:"Enter the market",href:"#library",sub:"About me",subHref:"#about",scene:0,icon:"✦"},
{tab:"Snacks",label:"SNACKS & RETAIL",title:"What sells?",desc:"Explore assortment, shelf productivity, retail transactions and basket analysis.",cta:"Shop retail analytics",filter:"retail",scene:1,icon:"▦"},
{tab:"Drinks",label:"BEVERAGES & PRICING",title:"Price it right.",desc:"Understand pack size, price architecture and value from the consumer’s perspective.",cta:"Shop pricing cases",filter:"pricing",scene:2,icon:"▤"},
{tab:"Home care",label:"HOME & PERSONAL CARE",title:"Hear the customer.",desc:"Use consumer sentiment, research and segmentation to uncover what customers need.",cta:"Shop consumer insights",filter:"consumer",scene:3,icon:"♧"},
{tab:"Pantry",label:"PANTRY & OPERATIONS",title:"Keep shelves stocked.",desc:"Connect supply, demand and commercial decisions through analytics.",cta:"Shop supply-chain cases",filter:"supply",scene:4,icon:"▣"},
{tab:"Checkout",label:"CHECKOUT COUNTER",title:"Your project cart.",desc:"Save the cases you want to revisit, then review them with the cashier. No payment or purchase.",cta:"Open my cart",cart:true,scene:5,icon:"✓"}
];
let activeSlide=0,slideTimer=null;
const scenePositions=["0% 0%","50% 0%","100% 0%","0% 100%","50% 100%","100% 100%"];
function renderSlide(index){
 activeSlide=(index+slides.length)%slides.length;
 const s=slides[activeSlide];
 const cta=s.filter?'<button class="primary slide-cta" data-slide-filter="'+s.filter+'">'+esc(s.cta)+' ↗</button>':s.cart?'<button class="primary slide-cta" data-open-cart>'+esc(s.cta)+' ↗</button>':'<a class="primary slide-cta" href="'+s.href+'">'+esc(s.cta)+' ↗</a>';
 $("#slideCopy").innerHTML='<span class="aisle-label">'+esc(s.label)+'</span><h1>'+esc(s.title)+'</h1><p>'+esc(s.desc)+'</p><div class="slide-actions">'+cta+(s.sub?'<a class="plain" href="'+s.subHref+'">'+esc(s.sub)+' →</a>':'')+'</div>'+(activeSlide===0?'<div class="pixel-pills"><span>BUSINESS ANALYSIS</span><span>DATA ANALYSIS</span><span>FMCG</span></div>':'<span class="slide-index">AISLE '+(activeSlide+1)+' / '+slides.length+'</span>');
 const pic=$("#slidePicture");pic.style.setProperty("--scene-position",scenePositions[s.scene]);pic.setAttribute("aria-label","Pixel art supermarket "+s.tab+" scene");$("#sceneCaption").textContent=s.tab.toUpperCase();
 $("#slideTabs").innerHTML=slides.map((item,i)=>'<button class="slide-tab '+(i===activeSlide?'active':'')+'" data-slide="'+i+'" aria-pressed="'+(i===activeSlide)+'"><span>'+item.icon+'</span>'+esc(item.tab)+'</button>').join("");
}
function stopTour(){clearInterval(slideTimer);slideTimer=null;$("#playSlides").textContent="▶ Tour";$("#playSlides").setAttribute("aria-pressed","false")}
function toggleTour(){if(slideTimer){stopTour();return}$("#playSlides").textContent="Ⅱ Pause";$("#playSlides").setAttribute("aria-pressed","true");slideTimer=setInterval(()=>renderSlide(activeSlide+1),5500)}
function projectList(p){return '<article class="list-card reveal"><span class="metadata">'+esc(p.status)+' · '+esc(catName(p.cat))+'</span><h3>'+esc(p.name)+'</h3><div class="minitools">'+tools(p.tags.slice(0,4))+'</div><p>'+esc(p.star[0])+'</p><button class="textlink" data-project="'+p.id+'">Read case ↗</button></article>'}
function renderProjects(){
 let ps=projects.filter(p=>(currentFilter==="all"||p.cat===currentFilter||(currentFilter.startsWith("track-")&&(p.track||[]).includes(currentFilter.slice(6))))&&(!searchTerm||(p.name+" "+p.tags.join(" ")+" "+p.status+" "+catName(p.cat)).toLowerCase().includes(searchTerm.toLowerCase())));
 const shelf=$("#projectShelf");shelf.className=view==="list"?"project-list":"";
 if(!ps.length){shelf.innerHTML='<p>No projects match your search. <button class="textlink" id="resetFilter">Reset filters</button></p>';return}
 if(view==="list")shelf.innerHTML=ps.map(projectList).join("");
 else shelf.innerHTML=categories.map(c=>[c,ps.filter(p=>p.cat===c[0])]).filter(x=>x[1].length).map(([c,items])=>'<article class="shelf-row reveal"><div class="row-heading"><h3>'+esc(c[1])+'</h3><span>'+items.length+' '+(items.length===1?'project':'projects')+'</span></div><div class="project-books">'+items.map(projectBook).join("")+'</div><div class="ledge"></div><div class="row-foot">Illustrative shelf prices • Select a product to read the case study.</div></article>').join("");
 reveal();
}
function renderFilters(){$("#filters").innerHTML=[["all","All projects"],["track-da","Data Analyst track"],["track-ba","Business Analyst track"],...categories].map(c=>'<button class="'+(c[0]===currentFilter?'active':'')+'" data-filter="'+c[0]+'">'+esc(c[1])+'</button>').join("")}
function recordPhoto(e){const f=(e.photos||[])[0];return f?'<button class="record-photo" data-role="'+e.id+'" aria-label="Open photos and details for '+esc(e.role)+'"><img src="'+asset(f[0])+'" alt="'+esc(f[1])+'" loading="lazy"><span>'+(e.photos.length)+' photos</span></button>':''}
function record(e){return '<article class="record reveal">'+recordPhoto(e)+'<span class="record-symbol">'+esc(e.org.split(" ").map(w=>w[0]).slice(0,2).join(""))+'</span><span class="metadata">'+esc(e.type)+'</span><h3>'+esc(e.role)+'</h3><p><strong>'+esc(e.org)+'</strong></p><span class="record-period">'+esc(e.date)+'</span><p>'+esc(e.summary||e.output||e.star[2])+'</p>'+((e.responsibilities||[]).length?'<ul class="record-duties">'+e.responsibilities.slice(0,2).map(d=>'<li>'+esc(d)+'</li>').join("")+'</ul>':'')+'<button class="textlink" data-role="'+e.id+'">Full responsibilities & STAR ↗</button></article>'}
const awardGroups=[
 ["Competition wins",a=>/^[123](st|nd|rd) Place/.test(a[0])],
 ["Finalists & semifinalists",a=>/finalist/i.test(a[0])],
 ["Project funding & team grant",a=>/funding|grant|awardee/i.test(a[0])],
 ["Speaking & academic recognition",a=>!/^[123](st|nd|rd) Place|finalist|funding|grant|awardee/i.test(a[0])]
];
function awardCard(a){const link=a[1].includes("Hasanuddin")?"sipedas":a[1]==="Satria Data SIC"?"jalan-kita":null;return '<article class="award reveal"><strong>'+esc(a[0])+'</strong><h3>'+esc(a[1])+'</h3><p>'+esc(a[2])+'</p>'+(link?'<button class="textlink" data-project="'+link+'">View related submission ↗</button>':"")+'</article>'}
function certificate(c){const file="certificate-"+c[0]+".jpg";return '<article class="certificate reveal"><button data-image="'+file+'" data-caption="'+esc(c[1])+'" aria-label="Enlarge '+esc(c[1])+' certificate" style="padding:0;width:100%"><img class="cert-image" src="'+asset(file)+'" loading="lazy" alt="DQLab certificate for '+esc(c[1])+'"></button><div class="metadata">DQLab · '+esc(c[2])+'</div><h3>'+esc(c[1])+'</h3><span class="caption">'+esc(c[0])+'</span></article>'}
const mapDepartments=[
 ["retail","Snacks & fresh","18%","15%"],
 ["pricing","Chilled drinks","50%","17%"],
 ["consumer","Personal & home care","82%","17%"],
 ["commercial","Pantry & promotions","17%","59%"],
 ["supply","Stockroom & operations","50%","59%"],
 ["bi","Cash register & reporting","83%","55%"]
];
function cssImage(f){let u=asset(f);if(u.startsWith("data:")&&u.length>1500000){try{const bin=atob(u.split(",")[1]),a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);u=URL.createObjectURL(new Blob([a],{type:u.slice(5,u.indexOf(";"))}))}catch(e){}}return 'url("'+u+'")'}
function renderWorld(){
 document.documentElement.style.setProperty("--entry-image",cssImage("market-entry.png"));
 document.documentElement.style.setProperty("--map-image",cssImage("store-map.png"));
 $("#mapHotspots").innerHTML=mapDepartments.map(([cat,name,x,y],i)=>'<button class="map-pin" style="left:'+x+';top:'+y+'" data-slide-filter="'+cat+'" aria-label="Aisle '+(i+1)+': '+esc(catName(cat))+'"><b>'+String(i+1).padStart(2,"0")+'</b><span>'+esc(name)+'</span></button>').join("")+'<button class="map-pin pay-pin" style="left:83%;top:80%" data-open-cart>▤ Checkout</button>';
 $("#mapDirectory").innerHTML=mapDepartments.map(([cat,name],i)=>'<button class="department" data-slide-filter="'+cat+'"><b>'+String(i+1).padStart(2,"0")+'</b><span><strong>'+esc(catName(cat))+'</strong><small>'+esc(name)+' · '+projects.filter(p=>p.cat===cat).length+' cases</small></span><span>↗</span></button>').join("");
 const products=Array.from({length:24},(_,i)=>'<span class="run-product">'+packageImage(i)+(i<12?priceTag(i):priceTag(i+3))+'</span>').join("");
 $("#shelfMarquee").innerHTML='<div class="shelf-track"><div class="shelf-group">'+products+'</div><div class="shelf-group">'+products+'</div></div>';
}
function showStatic(){
 $("#toolDock").innerHTML=tools(["Python","SQL","R","Excel","Power BI","Tableau","Looker Studio","Streamlit"]);
 $("#toolkitGallery").innerHTML=toolkit();
 $("#chapterShelf").innerHTML=chapters.map(chapterBook).join("");
 document.documentElement.style.setProperty("--pack-sprite",'url("'+asset("pixel-products.png")+'")');
 document.documentElement.style.setProperty("--scene-sprite",'url("'+asset("pixel-aisles.png")+'")');
 
 renderWorld();
 renderSlide(0);
 $("#workRecords").innerHTML=experiences.filter(e=>!["Organization","Committee","Mentorship"].includes(e.type)).map(record).join("");
 $("#leaderRecords").innerHTML=[["Organizations",["Organization"]],["Committees",["Committee"]],["Mentoring",["Mentorship"]]].map(([t,types])=>'<h3 class="group-heading">'+t+'</h3><div class="record-grid">'+experiences.filter(e=>types.includes(e.type)).map(record).join("")+'</div>').join("");
 $("#competitionEvidence").innerHTML=competitionGallery();
 $("#awardRecords").innerHTML=awardGroups.map(([t,fn])=>'<h3 class="group-heading">'+t+'</h3><div class="award-grid">'+awards.filter(fn).map(awardCard).join("")+'</div>').join("");
 $("#certificateRecords").innerHTML=certs.map(certificate).join("")+'<article class="certificate reveal"><button data-image="duolingo-practice.webp" data-caption="Duolingo practice test, unofficial estimate" style="padding:0;width:100%"><img class="cert-image" src="'+asset("duolingo-practice.webp")+'" alt="Duolingo English Test practice score screenshot" loading="lazy"></button><div class="metadata">Practice result · Not certified</div><h3>Duolingo English Test practice</h3><span class="caption">Estimated range 115–125; not an official test result.</span></article>';
 $("#otherCredentials").innerHTML='<h3 class="group-heading" style="grid-column:1/-1">Additional qualifications</h3>'+moreCredentials.map(c=>'<article class="record reveal"><span class="metadata">'+esc(c.issuer)+' · '+esc(c.period)+'</span><h3>'+esc(c.name)+'</h3><p>'+esc(c.note)+'</p><span class="record-period">CV record · certificate image not attached</span></article>').join("");
 renderFilters();renderProjects();updateSaved();
 if(window.renderInsights)renderInsights();
 initHero();fillDynamic();
 reveal();
}
function fillDynamic(){
 $$("[data-asset]").forEach(el=>{el.src=asset(el.dataset.asset)});
 const n=projects.length,x=experiences.length,w=awards.filter(a=>/^[123](st|nd|rd) Place/.test(a[0])).length;
 $$("[data-count]").forEach(el=>{const k=el.dataset.count;el.textContent=k==="projects"?n:k==="experiences"?x:k==="wins"?w:k==="certs"?certs.length:k==="aisles"?categories.length:""});
}
function initHero(){
 const art=$(".world-art"),btn=$("#heroPause");if(!art||!btn)return;
 const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
 if(reduce)art.classList.add("paused");
 const sync=()=>{const p=art.classList.contains("paused");btn.setAttribute("aria-pressed",String(p));btn.textContent=p?"▶ Play motion":"❚❚ Pause motion"};
 btn.addEventListener("click",()=>{art.classList.toggle("paused");sync()});sync();window.syncHero=sync;
}
function reveal(){
 if(!("IntersectionObserver"in window)||matchMedia("(prefers-reduced-motion: reduce)").matches){$$(".reveal").forEach(e=>e.classList.add("in"));return}
 observer?.disconnect();observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{if(isIntersecting){target.classList.add("in");observer.unobserve(target)}}),{threshold:.07});
 $$(".reveal:not(.in)").forEach((e,i)=>{e.style.transitionDelay=(i%3)*45+"ms";observer.observe(e)})
}
function field(label,content){return content?'<div class="field"><h3>'+esc(label)+'</h3><p>'+esc(content)+'</p></div>':""}
function star(stages){return ["Situation","Task","Action","Result"].map((label,i)=>'<article class="star-stage"><div class="star-letter">'+label[0]+'</div><div><h3>'+label+'</h3><p>'+esc(stages[i])+'</p></div></article>').join("")}
function evidencePhoto(file,caption){return '<button class="evidence-photo" data-image="'+esc(file)+'" data-caption="'+esc(caption)+'"><img src="'+asset(file)+'" alt="'+esc(caption)+'" loading="lazy"><span>'+esc(caption)+' ↗</span></button>'}
function evidenceDocs(p){return (p.documents||[]).map(([file,label])=>'<a class="textlink evidence-doc" href="'+asset(file)+'" download="'+esc(file)+'">↓ '+esc(label)+'</a>').join("")}
function evidence(p){return p.asset?'<div class="evidence">'+evidencePhoto(p.asset,p.name+' (original evidence)')+(p.gallery||[]).map(([f,c])=>evidencePhoto(f,c)).join("")+evidenceDocs(p)+(p.evidenceNote?'<p class="evidence-note">'+esc(p.evidenceNote)+'</p>':'')+'<span class="metadata">Provided evidence · Click to enlarge</span></div>':'<div class="evidence noimage"><strong>'+(p.url?'Project link available':p.status==="In preparation"?'Research in preparation':'Evidence pending')+'</strong><p>'+(p.url?'Open the original interactive deliverable. A screenshot is not included in this draft.':'No supporting image is attached for this case.')+'</p>'+(p.url?'<a href="'+esc(p.url)+'" target="_blank" rel="noopener" class="textlink">Open original project ↗</a>':'')+'</div>'}
function competitionGallery(){return '<div class="competition-board"><span class="metadata">ORIGINAL COMPETITION WORK</span><h3>Competition evidence gallery</h3><p>Original submissions, linked case studies and supporting documents.</p><div class="competition-grid">'+competitionWorks.map(w=>'<article class="competition-card">'+evidencePhoto(w.asset,w.title+' (infographic)')+'<div class="competition-content"><span class="metadata">'+esc(w.competition)+'</span><h3>'+esc(w.title)+'</h3><p>'+esc(w.subtitle)+'</p><div class="all-tools">'+tools(w.tags)+'</div><p class="evidence-note">'+esc(w.note)+'</p>'+(w.gallery||[]).map(([f,c])=>'<button class="textlink" data-image="'+esc(f)+'" data-caption="'+esc(c)+'">View presentation cover ↗</button>').join("")+evidenceDocs(w)+'<button class="primary" data-project="'+esc(w.id)+'">Read case study ↗</button></div></article>').join("")+'</div></div>'}
function projectDetail(p){
 return '<div class="book-detail"><div class="book-head"><div><span class="metadata">'+esc(catName(p.cat))+' · '+esc(p.status)+(p.period?' · '+esc(p.period):'')+'</span><h2 id="bookTitle">'+esc(p.name)+'</h2></div><button data-save="'+p.id+'" class="save-button '+(saved.includes(p.id)?"on":"")+'">'+(saved.includes(p.id)?"✓ In cart":"＋ Add to cart")+'</button></div><div class="spread"><section class="left-page">'+field("Role",p.role||p.context||"Academic / independent project")+field("Business question",p.question||p.star[1])+field("Data & context",p.data||p.context||p.star[0])+flowVisual(p)+evidence(p)+'<div class="field"><h3>Tools & methods</h3><div class="all-tools">'+tools(p.tags)+'</div></div>'+field("Output",p.output||p.star[3])+field("Analytical workflow",p.workflow)+field("Metrics to evaluate, not reported results",p.kpi)+field("FMCG decision opportunity",p.decision)+'<div class="detail-actions">'+(p.url?'<a class="primary" target="_blank" rel="noopener" href="'+esc(p.url)+'">View project ↗</a>':'')+'</div></section><section class="right-page"><h3>The STAR method.</h3>'+star(p.star)+'<div class="impact"><h3>FMCG relevance</h3><p>'+esc(p.impact)+'</p></div></section></div></div>';
}
function roleDetail(e){
 const duties=(e.responsibilities||[]).map(d=>'<li>'+esc(d)+'</li>').join("");
 return '<div class="book-detail"><div class="book-head"><div><span class="metadata">'+esc(e.type)+' · '+esc(e.date)+'</span><h2 id="bookTitle">'+esc(e.role)+'</h2><p>'+esc(e.org)+'</p></div></div><div class="spread"><section class="left-page">'+field("Role overview",e.summary)+field("Organization & period",e.org+' · '+e.date)+(duties?'<div class="field"><h3>Key responsibilities</h3><ul class="detail-duties">'+duties+'</ul></div>':'')+(e.skills?'<div class="field"><h3>Tools & skills</h3><div class="all-tools">'+tools(e.skills)+'</div></div>':'')+flowVisual(e,true)+field("Documented output",e.output||e.star[3])+field("Source & evidence",e.evidence)+(e.photos&&e.photos.length?'<div class="evidence role-gallery"><strong>Documentation photos</strong><div class="gallery-grid">'+e.photos.map(([f,c])=>evidencePhoto(f,c)).join("")+'</div><span class="metadata">Click to enlarge. Group photos include other people; shown from the portfolio owner\'s own records.</span></div>':'<div class="evidence noimage"><strong>Supporting documentation</strong><p>No photograph is attached to this role in the supplied files.</p></div>')+'</section><section class="right-page"><h3>The STAR method.</h3>'+star(e.star)+'<div class="role-lenses"><h3>How this translates to analytics</h3>'+field("Data Analyst",e.da)+field("Business Analyst",e.ba)+field("FMCG industry application",e.fmcg)+field("KPI examples / documented scope",e.metrics)+'</div></section></div></div>';
}
function showProject(id,origin){const p=projects.find(p=>p.id===id);if(!p)return;const open=()=>{opened={type:"project",id};$("#windowName").textContent="Project case study";$("#bookBody").innerHTML=projectDetail(p);if(!dialog.open)dialog.showModal();dialog.scrollTop=0;$("#closeBook").focus();};if(origin?.classList.contains("sku-product")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){const r=origin.getBoundingClientRect(),clone=origin.cloneNode(true);clone.classList.add("flight");clone.style.cssText+=";left:"+r.left+"px;top:"+r.top+"px;width:"+r.width+"px;height:"+r.height+"px;--tx:"+(innerWidth/2-r.left-r.width/2)+"px;--ty:"+(innerHeight/2-r.top-r.height/2)+"px";document.body.append(clone);requestAnimationFrame(()=>requestAnimationFrame(()=>clone.classList.add("go")));setTimeout(()=>{clone.remove();open()},310)}else open()}
function showRole(id){const e=experiences.find(x=>x.id===id);if(!e)return;opened={type:"role",id};$("#windowName").textContent="Experience details";$("#bookBody").innerHTML=roleDetail(e);if(!dialog.open)dialog.showModal();dialog.scrollTop=0;$("#closeBook").focus()}
function toast(s){$("#toast").textContent=s;$("#toast").classList.add("on");clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("#toast").classList.remove("on"),1800)}
function updateSaved(){saved=saved.filter(id=>projects.some(p=>p.id===id));$("#count").textContent=saved.length;$("#footerCount").textContent=saved.length;$$("[data-save]").forEach(b=>{const on=saved.includes(b.dataset.save);b.classList.toggle("on",on);b.textContent=on?"✓ In cart":"＋ Add to cart"});$("#savedBody").innerHTML=saved.length?'<div class="receipt-header">PROJECT RECEIPT <span>'+saved.length+' SAVED</span></div>'+saved.map(id=>projects.find(p=>p.id===id)).map(p=>'<div class="saved-item"><button class="textlink" data-project="'+p.id+'">'+esc(p.name)+' ↗</button><button class="remove" data-remove="'+p.id+'" aria-label="Remove '+esc(p.name)+'">×</button></div>').join(""):'<p>Your cart is empty. Open a project and add it to your cart.</p>';try{localStorage.setItem("sunni-library-bookmarks",JSON.stringify(saved))}catch{}}
function openImage(file,caption){imageDialog.classList.remove("zoomed");$("#zoomEvidence").setAttribute("aria-pressed","false");$("#zoomEvidence").textContent="＋ Actual size";const img=imageDialog.querySelector("img");img.src=asset(file);img.alt=caption;imageDialog.querySelector("p").textContent=caption;imageDialog.showModal()}
$("#zoomEvidence").addEventListener("click",()=>{const z=imageDialog.classList.toggle("zoomed");$("#zoomEvidence").setAttribute("aria-pressed",String(z));$("#zoomEvidence").textContent=z?"− Fit to screen":"＋ Actual size"});
document.addEventListener("click",e=>{
 let control=e.target.closest("[data-slide]");if(control){stopTour();renderSlide(Number(control.dataset.slide));return}
 control=e.target.closest("[data-slide-filter]");if(control){currentFilter=control.dataset.slideFilter;searchTerm="";$("#search").value="";view="shelf";$("#toggleView").textContent="List view";renderFilters();renderProjects();document.querySelector("#projects").scrollIntoView({behavior:"smooth"});return}
 if(e.target.closest("[data-open-cart]")){updateSaved();savedDialog.showModal();return}

 let el=e.target.closest("[data-project]");if(el){if(savedDialog.open)savedDialog.close();showProject(el.dataset.project,el);return}
 el=e.target.closest("[data-role]");if(el){showRole(el.dataset.role);return}
 el=e.target.closest("[data-image]");if(el){openImage(el.dataset.image,el.dataset.caption);return}
 el=e.target.closest("[data-save],[data-remove]");if(el){const id=el.dataset.save||el.dataset.remove;const on=saved.includes(id);saved=on?saved.filter(i=>i!==id):[...saved,id];updateSaved();toast(on?"Removed from cart":"Added to cart");return}
 el=e.target.closest("[data-filter]");if(el){currentFilter=el.dataset.filter;renderFilters();renderProjects();return}
 if(e.target.closest("#toggleView")){view=view==="shelf"?"list":"shelf";$("#toggleView").textContent=view==="shelf"?"List view":"Shelf view";renderProjects();return}
 if(e.target.closest("#resetFilter")){currentFilter="all";searchTerm="";$("#search").value="";renderFilters();renderProjects();return}
 el=e.target.closest("[data-jump]");if(el&&!el.dataset.dragged){location.hash=el.dataset.jump;return}
 if(e.target.closest("nav a")){$(".nav").classList.remove("open");$("#menu").setAttribute("aria-expanded","false")}
});
$("#search").addEventListener("input",e=>{searchTerm=e.target.value;renderProjects()});
$("#closeBook").onclick=()=>dialog.close();$(".close-image").onclick=()=>imageDialog.close();$(".close-saved").onclick=()=>savedDialog.close();$("#saved").onclick=()=>{updateSaved();savedDialog.showModal()};
$("#menu").onclick=()=>{let on=$(".nav").classList.toggle("open");$("#menu").setAttribute("aria-expanded",on)};
for(const d of [dialog,imageDialog,savedDialog])d.addEventListener("click",e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});
$("#slidePrev").onclick=()=>{stopTour();renderSlide(activeSlide-1)};
$("#slideNext").onclick=()=>{stopTour();renderSlide(activeSlide+1)};
$("#playSlides").onclick=toggleTour;
$("#slidePicture").addEventListener("keydown",e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();stopTour();renderSlide(activeSlide+(e.key==="ArrowRight"?1:-1))}});
document.addEventListener("visibilitychange",()=>{if(document.hidden&&slideTimer)stopTour()});
showStatic();
