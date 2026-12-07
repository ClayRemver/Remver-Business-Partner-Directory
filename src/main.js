import "./style.css";
import "./portal.js";
import "./application.js";
import { REMVER_LOGO } from "./remver-logo.js";
document.querySelectorAll("[data-remver-logo]").forEach(img=>img.src=REMVER_LOGO);

const listings = [
 {name:"Sample Business Advisory (Demo)",tag:"Planning support for founders building their next chapter.",pillar:"START",services:["Business planning","Startup advisory"],location:"Demo location",relations:["Services","Partnerships"],initials:"SB",tone:"lavender"},
 {name:"Example Operations Studio (Demo)",tag:"Helping small teams build better systems and processes.",pillar:"RUN",services:["Operations","Technology"],location:"Demo location",relations:["Services","Collaboration"],initials:"EO",tone:"mint"},
 {name:"Illustrative Growth Collective (Demo)",tag:"A placeholder profile for growth and brand services.",pillar:"GROW",services:["Branding","Marketing"],location:"Demo location",relations:["Services","Partnerships","Collaboration"],initials:"IG",tone:"peach"}
];
let relation="Any relationship", saved=[];
const $=id=>document.getElementById(id);
function toast(msg){$("toast").textContent=msg;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2600)}
function filtered(){const q=$("query").value.toLowerCase(), p=$("pillar").value, loc=$("location").value.toLowerCase();return listings.filter(x=>{const text=[x.name,x.tag,x.pillar,x.location,...x.services].join(" ").toLowerCase();const rel=relation==="Any relationship"||(relation==="Hire a provider"&&x.relations.includes("Services"))||(relation==="Explore a partnership"&&x.relations.includes("Partnerships"))||(relation==="Find a collaborator"&&x.relations.includes("Collaboration"));return text.includes(q)&&(p==="All pillars"||x.pillar===p)&&x.location.toLowerCase().includes(loc)&&rel})}
function render(){const data=filtered();$("resultCount").textContent=data.length+" preview "+(data.length===1?"listing":"listings");$("listingGrid").innerHTML=data.map(x=>'<article class="provider-card"><div class="provider-top"><div class="avatar '+x.tone+'">'+x.initials+'</div><button class="save '+(saved.includes(x.name)?"saved":"")+'" data-save="'+x.name+'" aria-label="Save profile">'+(saved.includes(x.name)?"♥":"♡")+'</button></div><label class="provider-pillar">'+x.pillar+'</label><h3>'+x.name+'</h3><p class="provider-tag">'+x.tag+'</p><div class="tags">'+x.services.map(s=>"<span>"+s+"</span>").join("")+'</div><div class="provider-location">⌖ '+x.location+' <small>· Demo</small></div><div class="provider-foot"><span>⇄ '+x.relations.join(" · ")+'</span><button data-profile="'+x.name+'">↗</button></div></article>').join("");if(!data.length)$("listingGrid").innerHTML='<div class="empty"><h3>No preview profiles match those filters</h3><p>Try another search or clear your filters. Real listings appear after provider applications are approved.</p><button class="btn btn-dark" id="emptyClear">Clear search</button></div>'}
$("listingGrid").addEventListener("click",e=>{const save=e.target.closest("[data-save]");if(save){const name=save.dataset.save;saved=saved.includes(name)?saved.filter(n=>n!==name):saved.concat(name);render();return}if(e.target.closest("[data-profile]"))window.showProfile(e.target.closest("[data-profile]").dataset.profile);if(e.target.closest("#emptyClear"))clear()});
["query","pillar","location"].forEach(id=>$(id).addEventListener("input",render));
document.querySelectorAll("[data-relation]").forEach(b=>b.addEventListener("click",()=>{relation=b.dataset.relation;document.querySelectorAll("[data-relation]").forEach(x=>x.classList.toggle("active",x===b));render()}));
document.querySelectorAll("[data-pillar]").forEach(b=>b.addEventListener("click",()=>{$("pillar").value=b.dataset.pillar;render();$("directory").scrollIntoView({behavior:"smooth"})}));
document.querySelectorAll("[data-scroll]").forEach(b=>b.addEventListener("click",()=>$(b.dataset.scroll).scrollIntoView({behavior:"smooth"})));
function clear(){$("query").value="";$("pillar").value="All pillars";$("location").value="";relation="Any relationship";document.querySelectorAll("[data-relation]").forEach(x=>x.classList.toggle("active",x.dataset.relation===relation));render()}
$("clearFilters").addEventListener("click",clear);$("searchBtn").addEventListener("click",render);$("hideDemo").addEventListener("click",()=>$("demoBanner").hidden=true);
const modal=$("modal");document.querySelectorAll("[data-open-apply]").forEach(b=>b.addEventListener("click",()=>modal.classList.add("open")));$("closeModal").addEventListener("click",()=>modal.classList.remove("open"));modal.addEventListener("click",e=>{if(e.target===modal)modal.classList.remove("open")});
$("applyForm").addEventListener("submit",e=>{e.preventDefault();$("modalContent").innerHTML='<div class="success-mark">✓</div><h2>Interest noted</h2><p>This is a frontend-only preview. No application has been sent or stored.</p><button class="btn btn-dark" id="successClose">Close</button>';$("successClose").addEventListener("click",()=>modal.classList.remove("open"))});
document.querySelectorAll("[data-signin]").forEach(b=>b.addEventListener("click",()=>window.openPortal("signin")));
$("mobileMenu").addEventListener("click",()=>$("nav").classList.toggle("nav-open"));
render();