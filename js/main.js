/* ===== SD STUDIO - CONFIGURAZIONE =====
   Qui modifichi dati di contatto e menu: valgono per TUTTE le pagine. */
const CFG={brand:"SD STUDIO",email:"davidesebastiani.coaching@gmail.com",phone:"3922889106",
ig:"https://www.instagram.com/davidesebastiani_/",yt:"",tiktok:"",linkedin:"",
web3key:"INSERISCI_CHIAVE_WEB3FORMS"}; // chiave gratuita su web3forms.com
const NAV=[["Fotografia","fotografia.html"],["Video","video.html"],["Eventi","eventi.html"],["Social Content","content-creator.html"]]; // aggiungi qui nuovi servizi
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const here=location.pathname.split("/").pop()||"index.html";
$("#site-header").innerHTML=`<header class="nav"><a class="logo" href="index.html">${CFG.brand}</a><nav><div class="dd"><button class="dd-b" aria-haspopup="true">Servizi &#9662;</button><div class="dd-m">${NAV.map(([n,u])=>`<a href="${u}">${n}</a>`).join("")}</div></div><a href="contatti.html" class="${here=="contatti.html"?"on":""}">Info &amp; Contatti</a></nav><button class="burger" aria-label="Menu"><span></span><span></span></button></header>`;
const soc=[["Instagram",CFG.ig],["YouTube",CFG.yt],["TikTok",CFG.tiktok],["LinkedIn",CFG.linkedin]].filter(s=>s[1]);
$("#site-footer").innerHTML=`<footer><span>&copy; ${new Date().getFullYear()} ${CFG.brand} - Ancona, Grottammare, San Benedetto del Tronto</span><span>${soc.map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join(" &nbsp; ")} &nbsp; <a href="mailto:${CFG.email}">${CFG.email}</a></span></footer>`;
const nav=$(".nav"),sc=()=>nav.classList.toggle("sc",scrollY>40);sc();addEventListener("scroll",sc,{passive:true});
$(".burger").onclick=()=>document.body.classList.toggle("open");
$$(".nav nav a").forEach(a=>a.addEventListener("click",()=>document.body.classList.remove("open")));
/* transizione tra pagine */
document.addEventListener("click",e=>{const a=e.target.closest("a[href]");if(!a||a.target||/^(#|mailto|tel|http)/.test(a.getAttribute("href")))return;e.preventDefault();document.body.classList.add("out");setTimeout(()=>location.href=a.href,250)});
addEventListener("pageshow",()=>document.body.classList.remove("out"));
/* animazioni: comparsa automatica degli elementi allo scroll */
$$("main h2,main .lead,main .card,main .steps li,main .about-photo,main .about-text>*,main .gear,main .setup figure,main .item,main .albums-nav,main .band .btns,main .two>*,main .marq,main .more").forEach(el=>{if(!el.closest(".hero,.hero-s")&&!el.parentElement.closest(".reveal"))el.classList.add("reveal")});
$$(".about-photo,.setup figure").forEach(e=>e.classList.add("from-l"));$$(".gear").forEach(e=>e.classList.add("from-r"));
$$(".grid,.cards,.steps,.about-text,.albums-nav,.two").forEach(g=>[...g.children].forEach((c,i)=>c.style.setProperty("--d",Math.min(i*.09,.5)+"s")));
const pg=document.createElement("div");pg.className="prog";document.body.appendChild(pg);const hero=$(".hero");
addEventListener("scroll",()=>{const h=document.documentElement.scrollHeight-innerHeight;pg.style.transform=`scaleX(${h>0?scrollY/h:0})`;if(hero&&scrollY<hero.offsetHeight)hero.style.setProperty("--py",Math.min(scrollY*.25,hero.offsetHeight*.14))},{passive:true});
/* comparsa allo scroll */
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("show");io.unobserve(x.target)}}),{threshold:.1});
$$(".reveal").forEach(el=>io.observe(el));
/* filtri galleria */
$$(".filters button").forEach(b=>b.onclick=()=>{$$(".filters button").forEach(x=>x.classList.remove("on"));b.classList.add("on");
$$(".grid .item").forEach(i=>i.style.display=(b.dataset.f=="all"||i.dataset.cat==b.dataset.f)?"":"none")});
/* lightbox: foto e video, con frecce tra le foto dello stesso album */
const lb=$("#lb"),lc=$(".lb-c",lb);let cur=[],ix=0;
lb.insertAdjacentHTML("beforeend",'<button class="lb-p" aria-label="Precedente">&#8249;</button><button class="lb-n" aria-label="Successivo">&#8250;</button>');
const show=n=>{ix=(n+cur.length)%cur.length;const i=cur[ix],y=i.dataset.yt;lc.className="lb-c"+(i.dataset.v?" v":"");
lc.innerHTML=y?(y=="YOUTUBE_ID"?`<p style="padding:2rem">Sostituisci YOUTUBE_ID con l'ID del tuo video YouTube.</p>`:`<iframe src="https://www.youtube-nocookie.com/embed/${y}?autoplay=1" allow="autoplay;fullscreen" allowfullscreen></iframe>`):`<img src="${i.dataset.full}" alt="${i.querySelector("img")?.alt||""}">`;
lb.classList.add("on");lb.classList.toggle("single",cur.length<2)};
const close=()=>{lb.classList.remove("on");lc.innerHTML=""};
$$(".item[data-full],.item[data-yt]").forEach(i=>i.addEventListener("click",e=>{e.preventDefault();cur=$$(".item[data-full],.item[data-yt]",i.closest(".album,.grid")||document);show(cur.indexOf(i))}));
$(".lb-p").onclick=()=>show(ix-1);$(".lb-n").onclick=()=>show(ix+1);
lb.onclick=e=>{if(e.target==lb||e.target.classList.contains("lb-x"))close()};
addEventListener("keydown",e=>{if(!lb.classList.contains("on"))return;if(e.key=="Escape")close();if(e.key=="ArrowLeft")show(ix-1);if(e.key=="ArrowRight")show(ix+1)});
let sx=0;lb.addEventListener("touchstart",e=>sx=e.touches[0].clientX,{passive:true});
lb.addEventListener("touchend",e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50&&cur.length>1)show(ix+(d<0?1:-1))});
/* caroselli degli album */
$$(".rail").forEach(r=>{const w=r.parentElement;w.insertAdjacentHTML("beforeend",'<button class="rb p" aria-label="Indietro">&#8249;</button><button class="rb n" aria-label="Avanti">&#8250;</button>');
$(".rb.p",w).onclick=()=>r.scrollBy({left:-r.clientWidth*.8,behavior:"smooth"});$(".rb.n",w).onclick=()=>r.scrollBy({left:r.clientWidth*.8,behavior:"smooth"})});
/* modulo contatti */
const f=$("#cf");if(f)f.onsubmit=async e=>{e.preventDefault();const st=$("#st");let ok=true;
$$("[required]",f).forEach(x=>{const bad=!x.value.trim()||(x.type=="email"&&!/^\S+@\S+\.\S+$/.test(x.value));x.classList.toggle("err",bad);if(bad)ok=false});
if(!ok){st.textContent="Controlla i campi evidenziati in rosso.";return}
const d=Object.fromEntries(new FormData(f));
if(CFG.web3key.startsWith("INSERISCI")){location.href=`mailto:${CFG.email}?subject=${encodeURIComponent("Richiesta "+d.servizio+" da "+d.nome)}&body=${encodeURIComponent(`Email: ${d.email}\nData evento: ${d.data||"-"}\nBudget: ${d.budget||"-"}\n\n${d.messaggio}`)}`;return}
st.textContent="Invio in corso...";try{const r=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({access_key:CFG.web3key,subject:"Nuova richiesta dal sito",...d})});
if((await r.json()).success){st.textContent="Messaggio inviato. Ti rispondo al più presto.";f.reset()}else throw 0}catch{st.textContent="Invio non riuscito. Scrivimi a "+CFG.email}};
