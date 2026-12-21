const STORAGE_KEY = "routelk_demo_submissions_v1";
const routes = [
  {id:"demo-bus-01",type:"bus",number:"Demo route",from:"Galle",to:"Hikkaduwa",stops:["Galle","Boossa","Rathgama","Hikkaduwa"],status:"Demo only",source:"Illustrative sample — not verified",verified:null,description:"Sample local bus route record for testing the interface."},
  {id:"demo-train-01",type:"train",number:"Coast Line · sample",from:"Galle",to:"Colombo Fort",stops:["Galle","Hikkaduwa","Ambalangoda","Aluthgama","Colombo Fort"],status:"Demo only",source:"Check Sri Lanka Railways for current services",verified:null,description:"Sample coastal railway route record. No departure times are provided."},
  {id:"demo-express-01",type:"expressway",number:"Expressway · sample",from:"Galle",to:"Makumbura",stops:["Galle","Makumbura"],status:"Demo only",source:"Check Southern Province Road Passenger Transport Authority",verified:null,description:"Sample expressway service record for interface testing."},
  {id:"demo-bus-02",type:"bus",number:"Demo route",from:"Galle",to:"Matara",stops:["Galle","Weligama","Matara"],status:"Demo only",source:"Illustrative sample — not verified",verified:null,description:"Sample intercity bus route record for testing the interface."},
  {id:"demo-train-02",type:"train",number:"Coast Line · sample",from:"Matara",to:"Galle",stops:["Matara","Weligama","Galle"],status:"Demo only",source:"Check Sri Lanka Railways for current services",verified:null,description:"Sample coastal railway route record. No departure times are provided."},
  {id:"demo-express-02",type:"expressway",number:"Expressway · sample",from:"Galle",to:"Kadawatha",stops:["Galle","Kadawatha"],status:"Demo only",source:"Check Southern Province Road Passenger Transport Authority",verified:null,description:"Sample expressway service record for interface testing."}
];
let activeType = "all";
const $ = (s) => document.querySelector(s);
const escapeHTML = (s="") => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const typeLabel = t => ({bus:"Bus",train:"Train",expressway:"Expressway bus"}[t] || t);
const typeIcon = t => ({bus:"🚌",train:"🚆",expressway:"🛣️"}[t] || "🧭");
function getSubmissions(){try{return JSON.parse(localStorage.getItem(STORAGE_KEY)||"[]")}catch{return []}}
function saveSubmissions(items){localStorage.setItem(STORAGE_KEY,JSON.stringify(items))}

const busRecords = [
  {id:"demo-bus-a",label:"Demo bus listing 01",route:"Galle – Hikkaduwa",routeCode:"Not verified",from:"Galle",to:"Hikkaduwa",type:"normal",operator:"Operator not confirmed",registration:"Not provided",stops:["Galle","Boossa","Rathgama","Hikkaduwa"],photo:"https://commons.wikimedia.org/wiki/Special:FilePath/LANKA_ASHOK_LEYLAND_BUS_AT_GALLE_SRI_LANKA_JAN_2013_(8493783409).jpg?width=1100",photoCredit:"calflier001 / Wikimedia Commons · CC BY-SA 2.0",source:"https://commons.wikimedia.org/wiki/File:LANKA_ASHOK_LEYLAND_BUS_AT_GALLE_SRI_LANKA_JAN_2013_(8493783409).jpg"},
  {id:"demo-bus-b",label:"Demo bus listing 02",route:"Galle – Matara",routeCode:"Not verified",from:"Galle",to:"Matara",type:"semi",operator:"Operator not confirmed",registration:"Not provided",stops:["Galle","Ahangama","Weligama","Matara"],photo:"https://commons.wikimedia.org/wiki/Special:FilePath/LANKA_ASHOK_LEYLAND_PUBLIC_BUS_GALLE_SRI_LANKA_JAN_2013_(8553448963).jpg?width=1100",photoCredit:"Stephen Mason / Wikimedia Commons · CC BY-SA 2.0",source:"https://commons.wikimedia.org/wiki/File:LANKA_ASHOK_LEYLAND_PUBLIC_BUS_GALLE_SRI_LANKA_JAN_2013_(8553448963).jpg"},
  {id:"demo-bus-c",label:"Demo bus listing 03",route:"Galle – Colombo",routeCode:"Not verified",from:"Galle",to:"Colombo",type:"normal",operator:"Operator not confirmed",registration:"Not provided",stops:["Galle","Hikkaduwa","Ambalangoda","Aluthgama","Panadura","Colombo"],photo:"https://commons.wikimedia.org/wiki/Special:FilePath/LANKA_ASHOK_LEYLAND_PUBLIC_BUSSES_AT_GALLE_SRI_LANKA_JAN_2013_(8554621470).jpg?width=1100",photoCredit:"Shankar S. / Wikimedia Commons",source:"https://commons.wikimedia.org/wiki/File:LANKA_ASHOK_LEYLAND_PUBLIC_BUSSES_AT_GALLE_SRI_LANKA_JAN_2013_(8554621470).jpg"},
  {id:"demo-bus-d",label:"Demo bus listing 04",route:"Galle – Makumbura",routeCode:"Not verified",from:"Galle",to:"Makumbura",type:"luxury",operator:"Operator not confirmed",registration:"Not provided",stops:["Galle","Makumbura"],photo:"https://commons.wikimedia.org/wiki/Special:FilePath/LANKA_ASHOK_LEYLAND_PUBLIC_BUSSES_AT_GALLE_SRI_LANKA_JAN_2013_(8553513929).jpg?width=1100",photoCredit:"Stephen Mason / Wikimedia Commons · CC BY-SA 2.0",source:"https://commons.wikimedia.org/wiki/File:LANKA_ASHOK_LEYLAND_PUBLIC_BUSSES_AT_GALLE_SRI_LANKA_JAN_2013_(8553513929).jpg"}
];
let activeBusType="all";
function renderBuses(){
  const query=($("#busSearch")?.value||"").trim().toLowerCase();
  const list=busRecords.filter(b=>(activeBusType==="all"||b.type===activeBusType)&&[b.label,b.route,b.from,b.to,b.operator].join(" ").toLowerCase().includes(query));
  $("#busCount").textContent=busRecords.length;
  $("#busGrid").innerHTML=list.length?list.map(b=>`<article class="bus-card" data-bus-id="${b.id}" tabindex="0" role="button" aria-label="View ${escapeHTML(b.label)} details">
    <div class="bus-photo"><img src="${b.photo}" alt="Sri Lankan public bus photograph" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1000&q=80'"><span class="bus-photo-badge">PHOTO REFERENCE</span></div>
    <div class="bus-card-body"><span class="tag">${typeLabel("bus")} · ${b.type==="normal"?"Normal":b.type==="semi"?"Semi-luxury":"Luxury"} (demo)</span><h3>${escapeHTML(b.label)}</h3><p>${escapeHTML(b.route)}</p><p>Bus registration and operator details not yet verified.</p><div class="bus-card-foot"><span>Route stops: ${b.stops.length}</span><button class="bus-open" type="button">View details →</button></div></div></article>`).join(""):'<div class="empty-state">No demo bus listings match your search.</div>';
  $("#busGrid").querySelectorAll("[data-bus-id]").forEach(card=>{
    const open=()=>showBusDetail(card.dataset.busId);
    card.addEventListener("click",e=>{if(e.target.closest("button")||e.target===card)open()});
    card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open()}});
  });
}
function showBusDetail(id){
  const b=busRecords.find(x=>x.id===id);if(!b)return;
  $("#busDetail").innerHTML=`<div class="bus-detail-hero"><img src="${b.photo}" alt="Sri Lankan bus reference photograph" onerror="this.src='https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1000&q=80'"><div class="bus-detail-title"><span class="tag">DEMO RECORD · NOT VERIFIED</span><h2>${escapeHTML(b.label)}</h2><p>${escapeHTML(b.route)}</p><p>This is a sample profile to demonstrate ROUTELK's bus information layout. It does not identify a specific operating vehicle.</p><div class="bus-detail-stats"><div class="bus-stat"><small>Bus category</small><strong>${b.type==="normal"?"Normal":b.type==="semi"?"Semi-luxury":"Luxury"} · sample</strong></div><div class="bus-stat"><small>Route code</small><strong>${escapeHTML(b.routeCode)}</strong></div><div class="bus-stat"><small>Registration</small><strong>${escapeHTML(b.registration)}</strong></div><div class="bus-stat"><small>Operator</small><strong>${escapeHTML(b.operator)}</strong></div></div></div></div>
  <div class="bus-detail-section"><h3>Route stops</h3><div class="stop-list">${b.stops.map((s,i)=>`<span class="stop-chip">${i+1}. ${escapeHTML(s)}</span>`).join("")}</div></div>
  <div class="bus-detail-section"><h3>Timetable & arrival information</h3><div class="timetable-note"><strong>No verified timetable is available for this demo listing.</strong><br>Departure times, fares and arrival estimates will be added after confirmation from the operator or transport authority. ROUTELK does not calculate a fake live position.</div></div>
  <p class="bus-source">Photo credit: ${escapeHTML(b.photoCredit)} · <a href="${b.source}" target="_blank" rel="noopener">View original photo source</a></p>`;
  $("#busDialog").showModal();
}
$("#busSearch").addEventListener("input",renderBuses);
document.querySelectorAll(".bus-filter").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".bus-filter").forEach(x=>x.classList.remove("active"));btn.classList.add("active");activeBusType=btn.dataset.busType;renderBuses()}));
$("#busDialogClose").addEventListener("click",()=>$("#busDialog").close());

function renderRoutes(list=routes){
  const filtered=list.filter(r=>activeType==="all"||r.type===activeType);
  $("#routeGrid").innerHTML=filtered.map(r=>`<article class="route-card"><div class="route-card-top"><span class="route-icon">${typeIcon(r.type)}</span><span class="tag">${typeLabel(r.type)}</span></div><h3>${escapeHTML(r.from)} → ${escapeHTML(r.to)}</h3><p>${escapeHTML(r.number)}</p><div class="route-meta"><span>${r.stops.length} listed stops</span><span class="status">● ${escapeHTML(r.status)}</span></div><p>${escapeHTML(r.source)}</p></article>`).join("");
}
function findRoutes(){
  const from=$("#from").value.trim().toLowerCase(),to=$("#to").value.trim().toLowerCase();
  if(!from&&!to){$("#searchResults").innerHTML='<div class="empty-state">Enter a starting point or destination to search.</div>';return}
  const matches=routes.filter(r=>{
    const a=r.stops.map(s=>s.toLowerCase()),start=from? a.indexOf(from):-1,end=to?a.indexOf(to):-1;
    if(from&&to)return start>=0&&end>start;
    return from?a.includes(from):a.includes(to);
  });
  $("#searchResults").innerHTML=`<h3 class="result-title">${matches.length} matching demo route${matches.length===1?"":"s"}</h3>`+(matches.length?`<div class="result-list">${matches.map(r=>`<article class="result-item"><div><span class="tag">${typeLabel(r.type)}</span><strong style="display:block;margin-top:7px">${escapeHTML(r.from)} → ${escapeHTML(r.to)}</strong><p>${escapeHTML(r.stops.join(" · "))}</p><p>${escapeHTML(r.source)}</p></div><span class="status">Demo</span></article>`).join("")}</div>`:'<div class="empty-state">No matching route in this small demo dataset. Try another place or submit a route suggestion below.</div>')+`<div class="notice">Demo data only. No live departures, fares or journey durations are available yet.</div>`;
}
$("#searchBtn").addEventListener("click",findRoutes);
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
