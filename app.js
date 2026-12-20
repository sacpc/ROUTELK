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
let installPrompt=null;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;$("#installBtn").hidden=false});
$("#installBtn").addEventListener("click",async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;$("#installBtn").hidden=true});
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("/sw.js").catch(()=>{}))}
