/* Vetrina: costruisce le gallerie da js/album.js (foto) e js/video.js (video YouTube) */
const _p=(a,[c,t,r])=>`<a href="#" class="item reveal" data-full="img/foto/${c}-full.jpg" style="aspect-ratio:${r}"><img loading="lazy" src="img/foto/${c}.jpg" alt="${a.nome}${t?": "+t:""}">${t?`<span class="cap">${t}</span>`:""}</a>`;
const _v=v=>`<a href="#" class="item reveal" data-yt="${v.id}"${v.v?' data-v="1"':""} style="aspect-ratio:${v.v?"9/16":"16/9"}"><img loading="lazy" src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="${v.titolo}"><span class="cap">${v.titolo}</span></a>`;
const _vids=cat=>(typeof VIDEO!="undefined"?VIDEO:[]).map((v,i)=>({...v,i})).filter(v=>!cat||v.cat==cat).sort((a,b)=>(b.data||"").localeCompare(a.data||"")||b.i-a.i);
function vetrinaVideo(id,cat,album){const el=document.getElementById(id),vs=_vids(cat);let h=vs.map(_v).join("");
if(album&&typeof ALBUM!="undefined"){const a=ALBUM.find(x=>x.id==album);if(a)h+=a.foto.map(f=>_p(a,f)).join("")}
if(!h){if(el.hasAttribute("data-hide")){el.closest("section").hidden=true;return}h='<p class="vuoto">I primi contenuti sono in arrivo. Nel frattempo guarda gli <a class="more" href="fotografia.html">album fotografici</a>.</p>'}
el.innerHTML=h;if(vs.length&&vs.every(v=>v.v))el.classList.add("v")}
function vetrinaHome(id){const el=document.getElementById(id),all=[];
(typeof ALBUM!="undefined"?ALBUM:[]).forEach((a,ai)=>a.foto.forEach((f,pi)=>all.push({d:f[3]||"",k:ai,p:pi,a:a.id,h:_p(a,f)})));
_vids().forEach(v=>all.push({d:v.data||"",k:1e3+v.i,p:0,a:"v",h:_v(v)}));
all.sort((x,y)=>y.d.localeCompare(x.d)||y.k-x.k||x.p-y.p);
const n={},pick=[];all.forEach(x=>{if(pick.length<6&&(n[x.a]=(n[x.a]||0)+1)<=3)pick.push(x)});
all.forEach(x=>{if(pick.length<6&&!pick.includes(x))pick.push(x)});
el.innerHTML=pick.length?pick.map(x=>x.h).join(""):'<p class="vuoto">Presto qui i miei ultimi lavori.</p>'}
