/* ===== SD STUDIO - CONFIGURAZIONE =====
   Qui modifichi dati di contatto e menu: valgono per TUTTE le pagine. */
const CFG={brand:"SD STUDIO",email:"davidesebastiani.coaching@gmail.com",phone:"3922889106",
ig:"https://www.instagram.com/davidesebastiani_/",yt:"",tiktok:"",linkedin:"",
web3key:"INSERISCI_CHIAVE_WEB3FORMS"}; // chiave gratuita su web3forms.com
const NAV=[["Fotografia","fotografia.html"],["Video","video.html"],["Eventi","eventi.html"],["Content Creator","content-creator.html"]]; // aggiungi qui nuovi servizi
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const here=location.pathname.split("/").pop()||"index.html";
$("#site-header").innerHTML=`<header class="nav"><a class="logo" href="index.html">${CFG.brand}</a><nav><div class="dd"><button class="dd-b" aria-haspopup="true">Servizi &#9662;</button><div class="dd-m">${NAV.map(([n,u])=>`<a href="${u}">${n}</a>`).join("")}</div></div><a href="contatti.html" class="${here=="contatti.html"?"on":""}">Info &amp; Contatti</a></nav><button class="burger" aria-label="Menu"><span></span><span></span></button></header>`;
const soc=[["Instagram",CFG.ig],["YouTube",CFG.yt],["TikTok",CFG.tiktok],["LinkedIn",CFG.linkedin]].filter(s=>s[1]);
$("#site-footer").innerHTML=`<footer><span>&copy; ${new Date().getFullYear()} ${CFG.brand} - Ancona, Grottammare, San Benedetto del Tronto</span><span>${soc.map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join(" &nbsp; ")} &nbsp; <a href="mailto:${CFG.email}">${CFG.email}</a></span></footer>`;
const nav=$(".nav"),sc=()=>nav.classList.toggle("sc",scrollY>40);sc();addEventListener("scroll",sc,{passive:true});
$(".burger").onclick=()=>document.body.classList.toggle("open");
$$(".nav nav a").forEach(a=>a.addEventListener("click",()=>document.body.classList.remove("open")));
/* transizione tra pagine */
document.addEventListener("click",e=>{const a=e.target.closest("a[href]");if(!a||a.target||a.classList.contains("item")||/^(#|mailto|tel|http)/.test(a.getAttribute("href")))return;e.preventDefault();document.body.classList.add("out");setTimeout(()=>location.href=a.href,250)});
addEventListener("pageshow",()=>document.body.classList.remove("out"));
/* comparsa allo scroll */
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("show");io.unobserve(x.target)}}),{threshold:.1});
$$(".reveal").forEach(el=>io.observe(el));
/* filtri galleria */
$$(".filters button").forEach(b=>b.onclick=()=>{$$(".filters button").forEach(x=>x.classList.remove("on"));b.classList.add("on");
$$(".grid .item").forEach(i=>i.style.display=(b.dataset.f=="all"||i.dataset.cat==b.dataset.f)?"":"none")});
/* lightbox: foto e video */
const lb=$("#lb"),lc=$(".lb-c",lb),close=()=>{lb.classList.remove("on");lc.innerHTML=""};
$$(".item").forEach(i=>i.addEventListener("click",e=>{e.preventDefault();const y=i.dataset.yt;lc.className="lb-c"+(i.dataset.v?" v":"");
if(y){lc.innerHTML=y=="YOUTUBE_ID"?`<p style="padding:2rem">Sostituisci YOUTUBE_ID con l'ID del tuo video YouTube.</p>`:`<iframe src="https://www.youtube-nocookie.com/embed/${y}?autoplay=1" allow="autoplay;fullscreen" allowfullscreen></iframe>`}
else if(i.dataset.full)lc.innerHTML=`<img src="${i.dataset.full}" alt="">`;lb.classList.add("on")}));
lb.onclick=e=>{if(e.target==lb||e.target.classList.contains("lb-x"))close()};addEventListener("keydown",e=>e.key=="Escape"&&close());
/* modulo contatti */
const f=$("#cf");if(f)f.onsubmit=async e=>{e.preventDefault();const st=$("#st");let ok=true;
$$("[required]",f).forEach(x=>{const bad=!x.value.trim()||(x.type=="email"&&!/^\S+@\S+\.\S+$/.test(x.value));x.classList.toggle("err",bad);if(bad)ok=false});
if(!ok){st.textContent="Controlla i campi evidenziati in rosso.";return}
const d=Object.fromEntries(new FormData(f));
if(CFG.web3key.startsWith("INSERISCI")){location.href=`mailto:${CFG.email}?subject=${encodeURIComponent("Richiesta "+d.servizio+" da "+d.nome)}&body=${encodeURIComponent(`Email: ${d.email}\nData evento: ${d.data||"-"}\nBudget: ${d.budget||"-"}\n\n${d.messaggio}`)}`;return}
st.textContent="Invio in corso...";try{const r=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({access_key:CFG.web3key,subject:"Nuova richiesta dal sito",...d})});
if((await r.json()).success){st.textContent="Messaggio inviato. Ti rispondo al più presto.";f.reset()}else throw 0}catch{st.textContent="Invio non riuscito. Scrivimi a "+CFG.email}};
