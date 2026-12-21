const STORAGE_KEY = "routelk_demo_submissions_v1";
const ROUTE_SOURCES={bus:"https://www.sprpta.lk/?page_id=1120",train:"https://www.railway.gov.lk/web/index.php?id=1024&lang=en&option=com_content&view=article"};
const routes=[
{id:"bus-350",type:"bus",number:"350",from:"Galle",to:"Matara",stops:["Galle","Ahangama","Weligama","Mirissa","Matara"],status:"Route listed · times unverified",source:"Southern Provincial Road Passenger Transport Authority",verified:"Authority route directory",description:"Galle–Matara coastal corridor."},
{id:"bus-350-2",type:"bus",number:"350/2",from:"Habaraduwa",to:"Galle",stops:["Habaraduwa","Unawatuna","Galle"],status:"Route listed · times unverified",source:"Southern Provincial Road Passenger Transport Authority",verified:"Authority route directory",description:"Habaraduwa–Galle route."},
{id:"bus-386-1",type:"bus",number:"386/1",from:"Elpitiya",to:"Galle",stops:["Elpitiya","Baddegama","Galle"],status:"Route listed · times unverified",source:"Southern Provincial Road Passenger Transport Authority",verified:"Authority route directory",description:"Elpitiya–Galle route."},
{id:"bus-386-4",type:"bus",number:"386/4",from:"Elpitiya",to:"Karapitiya",stops:["Elpitiya","Baddegama","Galle","Karapitiya"],status:"Route listed · times unverified",source:"Southern Provincial Road Passenger Transport Authority",verified:"Authority route directory",description:"Elpitiya–Karapitiya route."},
{id:"bus-386-9",type:"bus",number:"386/9",from:"Baddegama",to:"Galle",stops:["Baddegama","Galle"],status:"Route listed · times unverified",source:"Southern Provincial Road Passenger Transport Authority",verified:"Authority route directory",description:"Baddegama–Galle route."},
{id:"bus-387-1",type:"bus",number:"387/1",from:"Aluthwala",to:"Galle",stops:["Aluthwala","Galle"],status:"Route listed · times unverified",source:"Southern Provincial Road Passenger Transport Authority",verified:"Authority route directory",description:"Aluthwala–Galle route."},
{id:"bus-388-1",type:"bus",number:"388/1",from:"Galle",to:"Ambalangoda",stops:["Galle","Hikkaduwa","Ambalangoda"],status:"Route listed · times unverified",source:"Southern Provincial Road Passenger Transport Authority",verified:"Authority route directory",description:"Galle–Ambalangoda route."},
{id:"bus-388-3",type:"bus",number:"388/3",from:"Hikkaduwa",to:"Galle",stops:["Hikkaduwa","Boossa","Galle"],status:"Route listed · times unverified",source:"Southern Provincial Road Passenger Transport Authority",verified:"Authority route directory",description:"Hikkaduwa–Galle route."},
{id:"bus-389",type:"bus",number:"389",from:"Galle",to:"Dodangoda",stops:["Galle","Dodangoda"],status:"Route listed · times unverified",source:"Southern Provincial Road Passenger Transport Authority",verified:"Authority route directory",description:"Galle–Dodangoda route."},
{id:"bus-523",type:"bus",number:"523",from:"Galle",to:"Talagaha",stops:["Galle","Talagaha"],status:"Route listed · times unverified",source:"Southern Provincial Road Passenger Transport Authority",verified:"Authority route directory",description:"Galle–Talagaha route."},
{id:"bus-525",type:"bus",number:"525",from:"Galle",to:"Wackwella",stops:["Galle","Wackwella"],status:"Route listed · times unverified",source:"Southern Provincial Road Passenger Transport Authority",verified:"Authority route directory",description:"Galle–Wackwella route."},
{id:"bus-528-1",type:"bus",number:"528/1",from:"Galle",to:"Hikkaduwa",stops:["Galle","Boossa","Rathgama","Hikkaduwa"],status:"Route listed · times unverified",source:"Southern Provincial Road Passenger Transport Authority",verified:"Authority route directory",description:"Galle–Hikkaduwa route."},
{id:"bus-529",type:"bus",number:"529",from:"Imaduwa",to:"Galle",stops:["Imaduwa","Galle"],status:"Route listed · times unverified",source:"Southern Provincial Road Passenger Transport Authority",verified:"Authority route directory",description:"Imaduwa–Galle route."},
{id:"bus-17-2a",type:"bus",number:"17/2-A",from:"Galle",to:"Sooriyawewa",stops:["Galle","Sooriyawewa"],status:"Route listed · times unverified",source:"Southern Provincial Road Passenger Transport Authority",verified:"Authority route directory",description:"Galle–Sooriyawewa route."},
{id:"bus-32-9",type:"bus",number:"32/9",from:"Tangalle",to:"Galle",stops:["Tangalle","Matara","Weligama","Galle"],status:"Route listed · times unverified",source:"Southern Provincial Road Passenger Transport Authority",verified:"Authority route directory",description:"Tangalle–Galle route."},
{id:"train-galle-colombo",type:"train",number:"Coast Line",from:"Galle",to:"Colombo Fort",stops:["Galle","Hikkaduwa","Ambalangoda","Aluthgama","Kalutara South","Panadura","Colombo Fort"],status:"Coast Line · check current timetable",source:"Sri Lanka Railways",verified:"Official railway timetable page",description:"Major stations only; individual trains may skip stops."},
{id:"train-galle-matara",type:"train",number:"Coast Line",from:"Galle",to:"Matara",stops:["Galle","Katugoda","Unawatuna","Talpe","Habaraduwa","Koggala","Kathaluwa","Ahangama","Midigama","Kumbalgama","Weligama","Polwathumodara","Mirissa","Kamburugamuwa","Walgama","Matara"],status:"Coast Line · check current timetable",source:"Sri Lanka Railways",verified:"Official railway timetable page",description:"Major stations only; individual trains may skip stops."},
{id:"train-matara-galle",type:"train",number:"Coast Line",from:"Matara",to:"Galle",stops:["Matara","Walgama","Kamburugamuwa","Mirissa","Polwathumodara","Weligama","Kumbalgama","Midigama","Ahangama","Kathaluwa","Koggala","Habaraduwa","Talpe","Unawatuna","Katugoda","Galle"],status:"Coast Line · check current timetable",source:"Sri Lanka Railways",verified:"Official railway timetable page",description:"Major stations only; individual trains may skip stops."},
{id:"train-colombo-galle",type:"train",number:"Coast Line",from:"Colombo Fort",to:"Galle",stops:["Colombo Fort","Panadura","Kalutara South","Aluthgama","Ambalangoda","Hikkaduwa","Galle"],status:"Coast Line · check current timetable",source:"Sri Lanka Railways",verified:"Official railway timetable page",description:"Major stations only; individual trains may skip stops."},

{id:"bus-350-return",type:"bus",number:"350",from:"Matara",to:"Galle",stops:["Matara","Mirissa","Weligama","Ahangama","Galle"],status:"Route listed · times unverified",source:"Southern Provincial Road Passenger Transport Authority",verified:"Authority route directory",description:"Return direction of the Galle–Matara coastal route."},
{id:"bus-388-1-return",type:"bus",number:"388/1",from:"Ambalangoda",to:"Galle",stops:["Ambalangoda","Hikkaduwa","Galle"],status:"Route listed · times unverified",source:"Southern Provincial Road Passenger Transport Authority",verified:"Authority route directory",description:"Return direction of the Galle–Ambalangoda route."},
{id:"bus-528-1-return",type:"bus",number:"528/1",from:"Hikkaduwa",to:"Galle",stops:["Hikkaduwa","Rathgama","Boossa","Galle"],status:"Route listed · times unverified",source:"Southern Provincial Road Passenger Transport Authority",verified:"Authority route directory",description:"Return direction of the Galle–Hikkaduwa route."},
{id:"bus-386-1-return",type:"bus",number:"386/1",from:"Galle",to:"Elpitiya",stops:["Galle","Baddegama","Elpitiya"],status:"Route listed · times unverified",source:"Southern Provincial Road Passenger Transport Authority",verified:"Authority route directory",description:"Return direction of the Elpitiya–Galle route."},
{id:"bus-529-return",type:"bus",number:"529",from:"Galle",to:"Imaduwa",stops:["Galle","Imaduwa"],status:"Route listed · times unverified",source:"Southern Provincial Road Passenger Transport Authority",verified:"Authority route directory",description:"Return direction of the Imaduwa–Galle route."},
{id:"expressway-coming-soon",type:"expressway",number:"Coming Soon",from:"Galle",to:"Islandwide",stops:["Galle","Islandwide"],status:"Coming Soon",source:"Expressway services will be added in a future update",verified:null,description:"Expressway bus routes are not available in this release."}
];

const route350Stages=[
["Galle",0,0],["Sri Langama Provincial Office",34,1.7],["Dewata Junction",44,2.9],["Unawatuna Teaching College",56,4.7],["Dalawella",69,7.2],["Thalpe",82,9.7],["Habaraduwa Bus Stand",95,12.5],["Koggala Main Gate",108,14.4],["Kathaluwa",115,16.5],["Welhengoda",123,17.7],["Ahangama New Bus Stand",131,19.5],["Gowiyapana Sub Post Office",139,20.9],["Midigama Market Place",147,22.4],["Kubalgama Junction",155,24.7],["Weligama Bus Stand",163,27.7],["Weligama Pohora Gabadaawa",170,29.2],["Polathumodara",177,30.9],["Mirissa Junction",185,32.9],["Talaramba School",192,35.6],["Kamburugamuwa Junction",200,37.6],["Walgama Junction",207,39.9],["Nupe Junction",215,42.4],["Matara",223,44.3]
];
const routeContacts={
busStand:{name:"Galle Central Bus Stand",phone:"+94 91 223 4191",note:"Directory-listed contact; please confirm by calling."},
sprpta:{name:"SPRPTA Head Office, Galle",phone:"+94 91 223 4237",alt:"+94 91 222 7073",note:"Official SPRPTA contact page."},
sprptaGalle:{name:"SPRPTA Galle District Office",phone:"+94 91 222 2712",alt:"+94 91 302 1250",note:"First Floor, Galle Bus Stand."},
railway:{name:"Galle Railway Station",phone:"+94 91 223 4945",alt:"+94 91 223 2271",note:"Coast Line station contact / reservation counter respectively."}
};

let activeType = "all";
const $ = (s) => document.querySelector(s);
const escapeHTML = (s="") => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const typeLabel = t => ({bus:"Bus",train:"Train",expressway:"Expressway bus"}[t] || t);
const typeIcon = t => ({bus:"🚌",train:"🚆",expressway:"🛣️"}[t] || "🧭");
function getSubmissions(){try{return JSON.parse(localStorage.getItem(STORAGE_KEY)||"[]")}catch{return []}}
function saveSubmissions(items){localStorage.setItem(STORAGE_KEY,JSON.stringify(items))}

const busRecords=routes.filter(r=>r.type==="bus").map(r=>({id:r.id,label:"Route "+r.number,route:r.from+" – "+r.to,routeCode:r.number,from:r.from,to:r.to,type:"normal",operator:"Operator details not confirmed",registration:"Route listing · vehicle not identified",stops:r.stops,photo:"https://commons.wikimedia.org/wiki/Special:FilePath/LANKA_ASHOK_LEYLAND_BUS_AT_GALLE_SRI_LANKA_JAN_2013_(8493783409).jpg?width=1100",photoCredit:"calflier001 / Wikimedia Commons · CC BY-SA 2.0",source:ROUTE_SOURCES.bus,description:r.description}));
let activeBusType="all";
function renderBuses(){
  const query=($("#busSearch")?.value||"").trim().toLowerCase();
  const list=busRecords.filter(b=>(activeBusType==="all"||b.type===activeBusType)&&[b.label,b.route,b.from,b.to,b.operator].join(" ").toLowerCase().includes(query));
  $("#busCount").textContent=busRecords.length;
  $("#busGrid").innerHTML=list.length?list.map(b=>`<article class="bus-card" data-bus-id="${b.id}" tabindex="0" role="button" aria-label="View ${escapeHTML(b.label)} details">
    <div class="bus-photo"><img src="${b.photo}" alt="Sri Lankan public bus photograph" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1000&q=80'"><span class="bus-photo-badge">PHOTO REFERENCE</span></div>
    <div class="bus-card-body"><span class="tag">${typeLabel("bus")} · Public bus route</span><h3>${escapeHTML(b.label)}</h3><p>${escapeHTML(b.route)}</p><p>Authority route listing. Vehicle registration and operator details are not confirmed.</p><div class="bus-card-foot"><span>Main route points: ${b.stops.length}</span><button class="bus-open" type="button">View details →</button></div></div></article>`).join(""):'<div class="empty-state">No bus routes match your search.</div>';
  $("#busGrid").querySelectorAll("[data-bus-id]").forEach(card=>{
    const open=()=>openRouteDetail(card.dataset.busId);
    card.addEventListener("click",open);
    card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open()}});
  });
}
function showBusDetail(id){
  const b=busRecords.find(x=>x.id===id);if(!b)return;
  $("#busDetail").innerHTML=`<div class="bus-detail-hero"><img src="${b.photo}" alt="Sri Lankan bus reference photograph" onerror="this.src='https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1000&q=80'"><div class="bus-detail-title"><span class="tag">ROUTE DIRECTORY LISTING</span><h2>${escapeHTML(b.label)}</h2><p>${escapeHTML(b.route)}</p><p>This is a route-directory entry, not an individual bus or vehicle profile.</p><div class="bus-detail-stats"><div class="bus-stat"><small>Service type</small><strong>Public bus route</strong></div><div class="bus-stat"><small>Route code</small><strong>${escapeHTML(b.routeCode)}</strong></div><div class="bus-stat"><small>Vehicle registration</small><strong>Not listed</strong></div><div class="bus-stat"><small>Operator</small><strong>${escapeHTML(b.operator)}</strong></div></div></div></div>
  <div class="bus-detail-section"><h3>Main route points (not every stop)</h3><div class="stop-list">${b.stops.map((s,i)=>`<span class="stop-chip">${i+1}. ${escapeHTML(s)}</span>`).join("")}</div></div>
  <div class="bus-detail-section"><h3>Timetable & arrival information</h3><div class="timetable-note"><strong>Departure times and fares are not shown yet.</strong><br>Check the transport authority or local operator before travelling. ROUTELK does not show unverified times or fake live locations.</div></div>
  <p class="bus-source">Route source: <a href="${ROUTE_SOURCES.bus}" target="_blank" rel="noopener">Southern Provincial Road Passenger Transport Authority</a></p><p class="bus-source">Photo credit: ${escapeHTML(b.photoCredit)} · <a href="${b.source}" target="_blank" rel="noopener">View original photo source</a></p>`;
  $("#busDialog").showModal();
}
$("#busSearch").addEventListener("input",renderBuses);
document.querySelectorAll(".bus-filter").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".bus-filter").forEach(x=>x.classList.remove("active"));btn.classList.add("active");activeBusType=btn.dataset.busType;renderBuses()}));
$("#busDialogClose").addEventListener("click",()=>$("#busDialog").close());

function renderRoutes(list=routes){
  const filtered=list.filter(r=>activeType==="all"||r.type===activeType);
  $("#routeGrid").innerHTML=filtered.map(r=>'<article class="route-card" data-route-id="'+r.id+'" tabindex="0" role="button" aria-label="View '+escapeHTML(r.from)+' to '+escapeHTML(r.to)+' route details"><div class="route-card-top"><span class="route-icon">'+typeIcon(r.type)+'</span><span class="tag">'+typeLabel(r.type)+'</span></div><h3>'+escapeHTML(r.from)+' → '+escapeHTML(r.to)+'</h3><p>'+escapeHTML(r.number)+'</p><div class="route-meta"><span>'+r.stops.length+' listed stops</span><span class="status">● '+escapeHTML(r.status)+'</span></div><p>'+escapeHTML(r.source)+'</p><span class="route-card-hint">View route details →</span></article>').join("");
  $("#routeGrid").querySelectorAll("[data-route-id]").forEach(card=>{const open=()=>openRouteDetail(card.dataset.routeId);card.addEventListener("click",open);card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open()}})});
}

function contactCard(contact){
  return '<div class="route-contact"><div><strong>'+escapeHTML(contact.name)+'</strong><small>'+escapeHTML(contact.note)+'</small></div><a href="tel:'+contact.phone.replace(/[^+0-9]/g,"")+'">'+escapeHTML(contact.phone)+'</a>'+(contact.alt?'<a class="route-alt-phone" href="tel:'+contact.alt.replace(/[^+0-9]/g,"")+'">'+escapeHTML(contact.alt)+'</a>':'')+'</div>';
}
function openRouteDetail(id){
  const r=routes.find(x=>x.id===id);if(!r)return;
  const isBus=r.type==="bus",isTrain=r.type==="train",is350=r.number==="350"&&r.from==="Galle";
  const contactHtml=isBus?[routeContacts.busStand,routeContacts.sprptaGalle,routeContacts.sprpta].map(contactCard).join(""):isTrain?[routeContacts.railway].map(contactCard).join(""):"";
  const stopsHtml=is350?'<div class="fare-table-wrap"><table class="fare-table"><thead><tr><th>Stop / fare stage</th><th>Fare (Rs.)</th><th>Distance</th></tr></thead><tbody>'+route350Stages.map(function(s,i){return '<tr><td>'+(i+1)+'. '+escapeHTML(s[0])+'</td><td>'+s[1].toFixed(2)+'</td><td>'+s[2].toFixed(1)+' km</td></tr>'}).join("")+'</tbody></table></div>':'<ol class="route-stop-list">'+r.stops.map(function(s){return '<li>'+escapeHTML(s)+'</li>'}).join("")+'</ol><p class="route-muted">'+(isTrain?'These are station points on the Coast Line; not every train stops at every station.':'These are main route points, not a confirmed list of every bus stop.')+'</p>';
  const timingHtml=is350?'<div class="route-info-grid"><div><small>Official route distance</small><strong>44.30 km</strong></div><div><small>Published journey duration</small><strong>About 100 minutes</strong></div><div><small>Route fare stage table</small><strong>Updated 06 Jul 2026</strong></div></div><div class="timetable-note route-timetable-warning"><strong>Bus departure times and the number of buses assigned to this route are not listed in the fare-stage source.</strong><br>Call Galle Bus Stand or SPRPTA to confirm the next service. Waiting-time estimates will be added when a verified timetable or live feed is available.</div>':isTrain?'<div class="timetable-note"><strong>Train departure timetable is not loaded in ROUTELK yet.</strong><br>Train times can change by date and service. Check the official Sri Lanka Railways timetable or call Galle Railway Station before travelling.</div>':'<div class="timetable-note"><strong>Departure timetable not verified in ROUTELK yet.</strong><br>Bus count, next departure and waiting-time estimates are not currently published here. Please call the listed contact or check the official transport source. Live waiting times will appear only after a reliable live feed is connected.</div>';
  const sourceLink=isBus?'<a href="https://www.sprpta.lk/farestages.php?routenumber=350" target="_blank" rel="noopener">Official Route 350 fare stages</a> · <a href="https://spgps.lk/" target="_blank" rel="noopener">SPRPTA live bus map</a>':'<a href="https://railway.gov.lk/web/index.php?Itemid=&catid=49&id=172%3Acoast-line&lang=en&option=com_content&view=article" target="_blank" rel="noopener">Sri Lanka Railways Coast Line station directory</a> · <a href="https://seatreservation.railway.gov.lk/mtktwebslr/ticketprintinglocations" target="_blank" rel="noopener">Station contact directory</a>';
  $("#routeDetail").innerHTML='<div class="route-detail-head"><div><span class="tag">'+typeLabel(r.type)+' · '+escapeHTML(r.number)+'</span><h2>'+escapeHTML(r.from)+' → '+escapeHTML(r.to)+'</h2><p>'+escapeHTML(r.description||"Route information")+'</p></div><span class="route-detail-icon">'+typeIcon(r.type)+'</span></div><div class="route-detail-section"><h3>Service information</h3>'+timingHtml+'</div><div class="route-detail-section"><h3>'+(is350?'Official fare stages and stops':'Main route stops / stations')+'</h3>'+stopsHtml+'</div><div class="route-detail-section"><h3>Contact for confirmation</h3><div class="route-contact-list">'+contactHtml+'</div></div><div class="route-detail-section"><h3>Sources</h3><p class="route-source-links">'+sourceLink+'</p><p class="route-muted">ROUTELK separates verified published details from information that is not yet available. Contact numbers can change; please report outdated details.</p></div>';
  $("#routeDialog").showModal();
}

function findRoutes(){
  const from=$("#from").value.trim().toLowerCase(),to=$("#to").value.trim().toLowerCase();
  if(!from&&!to){$("#searchResults").innerHTML='<div class="empty-state">Enter a starting point or destination to search.</div>';return}
  const matches=routes.filter(r=>r.type!=="expressway"&&r.stops&&r.stops.length>1).filter(r=>{
    const a=r.stops.map(s=>s.toLowerCase()),start=from? a.indexOf(from):-1,end=to?a.indexOf(to):-1;
    if(from&&to)return start>=0&&end>start;
    return from?a.includes(from):a.includes(to);
  });
  $("#searchResults").innerHTML=`<h3 class="result-title">${matches.length} matching route${matches.length===1?"":"s"}</h3>`+(matches.length?`<div class="result-list">${matches.map(r=>`<article class="result-item route-result-click" data-route-id="${r.id}" tabindex="0" role="button"><div><span class="tag">${typeLabel(r.type)}</span><strong style="display:block;margin-top:7px">${escapeHTML(r.from)} → ${escapeHTML(r.to)}</strong><p>${escapeHTML(r.stops.join(" · "))}</p><p>${escapeHTML(r.source)}</p></div><span class="status">View details →</span></article>`).join("")}</div>`:'<div class="empty-state">No matching bus or train route found. Try another place or submit a route suggestion below.</div>')+`<div class="notice">Route directory information only. Confirm current stops, departures and fares with the operator before travelling.</div>`;
}
$("#searchBtn").addEventListener("click",findRoutes);
$("#searchResults").addEventListener("click",e=>{const card=e.target.closest("[data-route-id]");if(card)openRouteDetail(card.dataset.routeId)});
$("#searchResults").addEventListener("keydown",e=>{const card=e.target.closest("[data-route-id]");if(card&&(e.key==="Enter"||e.key===" ")){e.preventDefault();openRouteDetail(card.dataset.routeId)}});
$("#routeDialogClose").addEventListener("click",()=>$("#routeDialog").close());
$("#from").addEventListener("keydown",e=>{if(e.key==="Enter")findRoutes()});
$("#to").addEventListener("keydown",e=>{if(e.key==="Enter")findRoutes()});
$("#swapBtn").addEventListener("click",()=>{const a=$("#from").value;$("#from").value=$("#to").value;$("#to").value=a});
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(b=>{b.classList.remove("active");b.setAttribute("aria-selected","false")});btn.classList.add("active");btn.setAttribute("aria-selected","true");activeType=btn.dataset.type;renderRoutes()}));
$("#contributionForm").addEventListener("submit",e=>{
  e.preventDefault();const f=new FormData(e.currentTarget);
  const item={id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),name:f.get("name").trim(),type:f.get("type"),from:f.get("from").trim(),to:f.get("to").trim(),number:f.get("number").trim(),details:f.get("details").trim(),status:"pending",createdAt:new Date().toISOString()};
  if(!item.from||!item.to){return}
  const all=getSubmissions();all.unshift(item);saveSubmissions(all);
  $("#formMessage").textContent="Thanks! Your suggestion is saved as pending in this browser demo.";
  e.currentTarget.reset();
});
const dialog=$("#adminDialog");
$("#adminOpen").addEventListener("click",()=>{renderAdmin();dialog.showModal()});
$("#adminClose").addEventListener("click",()=>dialog.close());
function renderAdmin(){
 const items=getSubmissions();
 $("#submissionList").innerHTML=items.length?items.map(x=>`<article class="submission"><strong>${escapeHTML(x.from)} → ${escapeHTML(x.to)}</strong><p>${typeLabel(x.type)} · ${escapeHTML(x.number||"No route number")} · Submitted by ${escapeHTML(x.name)}</p><p>${escapeHTML(x.details||"No additional details")}</p><p>Status: <b>${escapeHTML(x.status)}</b> · ${new Date(x.createdAt).toLocaleString()}</p>${x.status==="pending"?`<div class="submission-actions"><button class="mini-btn approve" data-action="approved" data-id="${escapeHTML(x.id)}">Approve (demo)</button><button class="mini-btn reject" data-action="rejected" data-id="${escapeHTML(x.id)}">Reject</button></div>`:""}</article>`).join(""):'<div class="empty-state">No submissions yet. Try submitting a route suggestion.</div>';
 $("#submissionList").querySelectorAll("[data-action]").forEach(b=>b.addEventListener("click",()=>{const all=getSubmissions();const item=all.find(x=>x.id===b.dataset.id);if(item){item.status=b.dataset.action;saveSubmissions(all);renderAdmin()}}));
}
$("#exportBtn").addEventListener("click",()=>{const blob=new Blob([JSON.stringify(getSubmissions(),null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="routelk-demo-submissions.json";a.click();URL.revokeObjectURL(url)});
$("#clearBtn").addEventListener("click",()=>{if(confirm("Clear all locally saved demo submissions?")){localStorage.removeItem(STORAGE_KEY);renderAdmin()}});
$("#year").textContent=new Date().getFullYear();
renderRoutes();
renderBuses();
let installPrompt=null;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;$("#installBtn").hidden=false});
$("#installBtn").addEventListener("click",async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;$("#installBtn").hidden=true});
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("/sw.js").catch(()=>{}))}


// Accessible theme preference: Light, Dark, or follow the operating system.
(()=>{
  const root=document.documentElement;
  const toggle=document.querySelector("#themeToggle");
  const menu=document.querySelector("#themeMenu");
  const icon=document.querySelector("#themeIcon");
  if(!toggle||!menu||!icon)return;
  const preferenceKey="routelk_theme_preference_v1";
  const media=window.matchMedia("(prefers-color-scheme: dark)");
  const valid=["light","dark","system"];
  let preference="system";
  try{const saved=localStorage.getItem(preferenceKey);if(valid.includes(saved))preference=saved}catch{}
  function applyTheme(){
    const effective=preference==="system"?(media.matches?"dark":"light"):preference;
    root.dataset.theme=effective;
    root.style.colorScheme=effective;
    icon.textContent=effective==="dark"?"☾":effective==="light"?"☀":"◐";
    toggle.setAttribute("aria-label","Colour theme: "+preference+". Choose theme");
    menu.querySelectorAll("[data-theme-choice]").forEach(button=>{
      button.setAttribute("aria-checked",String(button.dataset.themeChoice===preference));
    });
    const meta=document.querySelector('meta[name="theme-color"]');
    if(meta)meta.content=effective==="dark"?"#0c1b27":"#102a43";
  }
  function closeMenu(){menu.hidden=true;toggle.setAttribute("aria-expanded","false")}
  toggle.addEventListener("click",()=>{
    const opening=menu.hidden;
    menu.hidden=!opening;
    toggle.setAttribute("aria-expanded",String(opening));
  });
  menu.querySelectorAll("[data-theme-choice]").forEach(button=>button.addEventListener("click",()=>{
    preference=button.dataset.themeChoice;
    try{localStorage.setItem(preferenceKey,preference)}catch{}
    applyTheme();closeMenu();toggle.focus();
  }));
  document.addEventListener("click",event=>{if(!event.target.closest(".theme-control"))closeMenu()});
  document.addEventListener("keydown",event=>{if(event.key==="Escape"&&!menu.hidden){closeMenu();toggle.focus()}});
  if(media.addEventListener)media.addEventListener("change",()=>{if(preference==="system")applyTheme()});
  else if(media.addListener)media.addListener(()=>{if(preference==="system")applyTheme()});
  applyTheme();
})();
