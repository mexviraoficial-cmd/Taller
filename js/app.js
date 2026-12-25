/* ===== Funciones ===== */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],lig='target="_blank" rel="noopener"';
const wa=t=>`https://wa.me/${DATOS.whatsapp}?text=${encodeURIComponent(t)}`,abre=t=>open(wa(t),'_blank','noopener');
const hora=h=>`${h%12||12}:00 ${h<12?'a.m.':'p.m.'}`,DIA=['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
const lista=a=>a.join(', ').replace(/, ([^,]*)$/,' y $1');
const ahora=new Date(new Date().toLocaleString('en-US',{timeZone:'America/Merida'})),hoy=ahora.getDay(),hAct=ahora.getHours()+ahora.getMinutes()/60,HOY=HORARIO[hoy];
/* Llena dirección, horario, enlaces, mapa y fotos en la página que se está viendo */
function datos(){
$$('[data-dir]').forEach(e=>e.textContent=DATOS.direccion);
$$('[data-wa]').forEach(e=>{e.href=wa(e.dataset.wa);e.target='_blank';e.rel='noopener'});
$$('[data-mapa]').forEach(e=>{e.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(DATOS.nombre+', '+DATOS.direccion);e.target='_blank';e.rel='noopener'});
let d=1;while(!HORARIO[(hoy+d)%7])d++;const s=(hoy+d)%7,t=HOY&&hAct>=HOY[0]&&hAct<HOY[1]?`Abierto hasta las ${hora(HOY[1])}`:HOY&&hAct<HOY[0]?`Abrimos hoy a las ${hora(HOY[0])}`:`Cerrado. Abrimos ${d===1?'mañana':'el '+DIA[s].toLowerCase()} a las ${hora(HORARIO[s][0])}`;
$$('[data-abierto]').forEach(e=>e.textContent=t);
const g=[];[1,2,3,4,5,6,0].forEach(i=>{const t=HORARIO[i]?hora(HORARIO[i][0])+' a '+hora(HORARIO[i][1]):'Cerrado',u=g.at(-1);u&&u.t===t?u.b=i:g.push({a:i,b:i,t})});
$$('[data-horario]').forEach(e=>e.innerHTML=g.map(x=>`<tr><th scope="row">${DIA[x.a]}${x.b!==x.a?' a '+DIA[x.b].toLowerCase():''}</th><td>${x.t}</td></tr>`).join(''));
if(!DATOS.direccion.includes('000'))$$('[data-vermapa]').forEach(e=>e.innerHTML=`<iframe title="Mapa de ${DATOS.nombre}" loading="lazy" src="https://www.google.com/maps?q=${encodeURIComponent(DATOS.direccion)}&output=embed"></iframe>`);
if(DATOS.fachada)$$('[data-fachada]').forEach(e=>e.innerHTML=`<img src="${DATOS.fachada}" alt="Fachada de ${DATOS.nombre}">`);
$$('[data-i]').forEach(e=>{e.src=F[e.dataset.i]||getComputedStyle(document.documentElement).getPropertyValue('--'+e.dataset.i).trim().slice(4,-1).replace(/^["']|["']$/g,'');e.removeAttribute('data-i')})}
/* Cada botón del menú abre su propia página: #/servicios, #/servicios/frenos... */
function ruta(e){
const [a,b]=location.hash.replace(/^#\/?/,'').split('/'),id=a||'inicio',P=PAGINAS[id]?.(b)||PAGINAS.inicio(),plantilla=$(`template[data-p="${P.p||id}"]`)||$('template[data-p="inicio"]');
$('#v').innerHTML=P.html||plantilla.innerHTML;P.fn?.();datos();
document.title=P.t?`${P.t} | ${DATOS.nombre}`:TITULO;
$$('header a[href^="#/"]').forEach(x=>{const r=x.getAttribute('href').slice(2);r&&(r===a||r===`${a}/${b}`)?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current')});
document.body.classList.remove('abre');$('#bm').setAttribute('aria-expanded','false');
alCambiar?.(id,b);animar(id);
if(e){scrollTo({top:0,behavior:'instant'});const h=$('#v h1');h.tabIndex=-1;h.focus({preventScroll:true})}}
addEventListener('hashchange',ruta);
$('#bm').onclick=()=>$('#bm').setAttribute('aria-expanded',document.body.classList.toggle('abre'));
document.addEventListener('click',e=>{const x=e.target.closest('[data-ir]');if(x){e.preventDefault();document.body.classList.remove('abre');$(x.dataset.ir).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
const m=e.target.closest('.sub a,.con>a');if(m){const c=m.closest('.con');c.classList.add('no');c.onmouseleave=()=>c.classList.remove('no');m.blur()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){document.body.classList.remove('abre');document.activeElement?.closest?.('.con')&&document.activeElement.blur()}});

const dudas=()=>$('#dl').innerHTML=DUDAS.map(([p,r])=>`<div><dt>${p}</dt><dd>${r}</dd></div>`).join('');
const desde=s=>`Desde $${s.p}`,img=(f,a)=>`<img data-i="${f}" alt="${a}">`;
const PAGINAS={
inicio:()=>({fn(){dudas();$('#si').innerHTML=SERVICIOS.map(s=>`<li><a href="#/servicios/${s.id}"><h3>${s.n}</h3><p>${s.d}</p><b>${desde(s)}</b></a></li>`).join('')}}),
servicios(id){const s=SERVICIOS.find(x=>x.id===id);if(!s)return{t:'Servicios y precios',fn(){$('#st').innerHTML=SERVICIOS.map(s=>`<li>${s.foto?img(s.foto,s.n):`<div class="dj">${DIB[s.id]||''}</div>`}<div><h2 style="font-size:1.900rem">${s.n}</h2><p>${s.x}</p><div class="pi"><b>${desde(s)}</b><a class="b" href="#/servicios/${s.id}">Ver ${s.n.toLowerCase()}</a></div></div><div class="fi"><p><b>${s.id==='aceite'?'Incluye':'Revisamos'}</b>${s.r.join('. ')}.</p><p><b>Cada cuánto</b>${MAS[s.id].t}</p><p><b>Urgencia</b>${MAS[s.id].u}</p></div></li>`).join('')}};
const M=MAS[id];return{t:s.n+' en Mérida',html:`<div class="enc${s.foto?'':' sf'}"><div class="w pp"><div><p class="miga"><a href="#/servicios">Servicios</a> / ${s.n}</p><h1><em>${s.n}</em></h1><p class="l">${s.x}</p><a class="b n" href="#" data-ir="#cotizar">Cotizar ${s.n.toLowerCase()}</a></div><div class="pan"><h2>En corto</h2><dl><div><dt>Precio</dt><dd>${desde(s)}</dd></div><div><dt>Urgencia</dt><dd>${M.u}</dd></div><div><dt>Revísalo</dt><dd>${M.t}</dd></div><div><dt>Incluye</dt><dd>${s.d}</dd></div></dl></div></div></div>
${s.foto?`<div class="foto fot2">${img(s.foto,s.n)}</div>`:''}<div class="det"><div class="w"><div><section><h2>${s.id==='aceite'?'Qué incluye':'Qué revisamos'}</h2><ul class="pun">${s.r.map(x=>`<li>${x}</li>`).join('')}</ul></section><section><h2>Señales de que lo necesitas</h2><table class="sen"><thead><tr><th scope="col">Lo que notas</th><th scope="col">Lo que puede ser</th></tr></thead><tbody>${s.s.map(([a,b])=>`<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join('')}</tbody></table></section><section class="avi"><h2>¿Puedo seguir manejando?</h2><p>${s.a}</p></section><section><h2>Si lo dejas pasar</h2><p>${M.si}</p></section><section><h2>Cada cuánto y cómo cuidarlo</h2><p style="margin-bottom:12px">${s.c}</p><ul class="pun">${M.cu.map(x=>`<li>${x}</li>`).join('')}</ul></section><section><h2>De qué depende el precio</h2><table class="sen"><tbody>${M.pr.map(([a,b])=>`<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join('')}</tbody></table><p style="margin-top:22px">Te damos el total después de revisarlo y antes de cambiar cualquier pieza.</p></section><section><h2>Palabras que vas a oír</h2><dl class="glo">${M.gl.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section><section><h2>Preguntas</h2><div class="acc">${M.q.map(([a,b])=>`<details><summary>${a}</summary><p>${b}</p></details>`).join('')}</div></section></div>
<aside class="lad"><h3>Todos los servicios</h3>${SERVICIOS.map(x=>`<a href="#/servicios/${x.id}"${x===s?' aria-current="page"':''}>${x.n}</a>`).join('')}</aside></div></div><div class="rel"><div class="w"><h2>Suele revisarse junto con</h2>${M.rel.map(x=>`<a href="#/servicios/${x}">${SERVICIOS.find(s=>s.id===x).n}</a>`).join('')}</div></div>`}},
fallas:()=>({t:'Fallas del coche: qué puede ser',fn(){const M=SERVICIOS.filter(s=>s.id!=='aceite');
$('#g').innerHTML=M.map((s,i)=>`<details${i?'':' open'}><summary>${s.n}</summary><div class="op" style="grid-template-columns:1fr">${s.s.map(([x,q])=>`<label><input type="checkbox" value="${x}" data-s="${s.id}"><span><b>${x}</b><br>${q}</span></label>`).join('')}<p style="padding:10px 0 0 34px"><a href="#/servicios/${s.id}">Ver todo sobre ${s.n.toLowerCase()}</a></p></div></details>`).join('');
$('#g').onchange=()=>{const c=$$('#g :checked'),k=SERVICIOS.filter(s=>c.some(x=>x.dataset.s===s.id));$('#tt').hidden=!c.length;$('#cu').innerHTML=c.length?`Revisión de ${lista(k.map(s=>s.n.toLowerCase()))}<b>Desde $${k.reduce((t,s)=>t+s.p,0).toLocaleString('es-MX')}</b>`:''};
$('#ev').onclick=()=>abre(`Hola, quiero una cotización. Le noto esto a mi coche:\n${$$('#g :checked').map(x=>'- '+x.value).join('\n')}`)}}),
mantenimiento:()=>({t:'Mantenimiento por kilometraje',fn(){$('#ks').innerHTML=[10,20,30,40,50,60,70,80,90,100,110,120].map(k=>`<option value="${k}"${k===40?' selected':''}>${k},000 km</option>`).join('');
const pinta=()=>{const v=+$('#ks').value,T=MANT.filter(m=>v%m[1]===0);$('#pz').innerHTML=T.map(m=>`<li class="si"><a href="#/servicios/${m[3]}">${m[0]}</a><p class="nt">${m[2]} Cada ${m[1]},000 km.</p></li>`).join('');$('#mw').dataset.wa=`Hola, mi coche tiene cerca de ${v},000 km. Quiero el servicio de: ${lista(T.map(m=>m[0].toLowerCase()))}.`;datos()};$('#ks').onchange=pinta;pinta();
$('#mt').innerHTML=MANT.map(m=>`<tr><th scope="row">${m[0]}</th><td class="q">${m[1]},000 km</td><td>${m[2]}</td></tr>`).join('')}}),
contacto:()=>({t:'Dónde estamos',fn:dudas})};
$('#ms').innerHTML=SERVICIOS.map(s=>`<a href="#/servicios/${s.id}">${s.n}</a>`).join('');
$('#sel').innerHTML=['No sé qué tiene',...SERVICIOS.map(s=>s.n),'Mantenimiento por kilometraje'].map(x=>`<option>${x}</option>`).join('');
/* El formulario ya sale con el servicio de la página donde estás */
function alCambiar(a,b){$('#sel').value=a==='servicios'&&SERVICIOS.find(s=>s.id===b)?.n||(a==='mantenimiento'?'Mantenimiento por kilometraje':'No sé qué tiene')}
$('#f').onsubmit=e=>{e.preventDefault();const d=new FormData(e.target);abre(`Hola, quiero una cotización.\nCoche: ${d.get('m')} ${d.get('a')}\nNecesito: ${d.get('s')}`)};

/* ===== Portada y personalidad ===== */
const SELLO='',FIRMA='Taller mecánico en Mérida',PIN='<path d="M12-78a8 8 0 01-9 11l-13 13-6-6 13-13a8 8 0 0111-9l-5 5 1 5 4 1z" fill="#fff" transform="translate(0 4)"/>';
const I=(c)=>`<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${c}</svg>`;
const DIB={frenos:I('<g class="gir"><circle cx="50" cy="50" r="42"/><circle cx="50" cy="50" r="13"/><path d="M50 18v8M50 74v8M18 50h8M74 50h8M28 28l5 5M67 67l5 5M28 72l5-5"/></g><path d="M70 12c18 9 26 30 19 50l-16-7c4-12 0-24-10-30z" fill="var(--y)" stroke="var(--g)"/>'),
motor:I('<g class="hel"><path d="M22 38h12l8-10h26l8 12h8v32H74l-8 10H40L28 70h-6zM10 44v24M10 56h12M92 46v20M46 28V16M38 16h22"/><path d="M53 40L44 56h12l-8 15" stroke-width="6"/></g>'),
suspension:I('<path d="M50 4v14M50 82v14M34 18h32M34 82h32"/><g class="hel"><path d="M34 28l32-6M34 42l32-14M34 56l32-14M34 70l32-14M34 80l32-10"/></g>'),
clima:I('<g class="gir"><path d="M50 8v84M14 29l72 42M14 71l72-42M50 24l-11-10M50 24l11-10M50 76l-11 10M50 76l11 10M28 37l-14 3M28 37l-4-14M72 63l14-3M72 63l4 14M28 63l-14-3M28 63l-4 14M72 37l14 3M72 37l4-14"/></g>'),
aceite:I('<path d="M8 46h12l14 14h40l18-24M20 46v32h54V60M40 60V48h18v12M34 48h30"/><path class="hel" d="M92 48c5 8 7 11 7 15a7 7 0 01-14 0c0-4 2-7 7-15z" fill="currentColor" stroke="none"/>'),
llantas:I('<g class="gir"><circle cx="50" cy="50" r="43" stroke-width="8" stroke-dasharray="12 5" stroke-linecap="butt"/><circle cx="50" cy="50" r="28"/><circle cx="50" cy="50" r="7"/><path d="M50 22v21M50 57v21M22 50h21M57 50h21"/></g>'),
bateria:I('<path d="M8 28h84v56H8zM20 28V16h16v12M64 28V16h16v12M20 48h14M66 48h14M73 41v14"/><path class="hel" d="M54 38L42 58h14l-9 17" stroke-width="6"/>'),
escape:I('<path d="M4 34h16l10 14h12M42 34h38v30H42zM80 50h14M50 42v14M61 42v14M72 42v14"/><g class="hel"><path d="M66 80c6-6 12 4 18-2s10 0 12-3M44 90c6-6 12 4 18-2"/></g>')};
PAGINAS.inicio=()=>({fn(){dudas();$('#si').innerHTML=SERVICIOS.map((s,i)=>`<li><a href="#/servicios/${s.id}"><span class="no">${String(i+1).padStart(2,'0')}</span>${DIB[s.id]||''}<h3>${s.n}</h3><p>${s.d}</p><p class="fi">${s.r.slice(0,2).join('. ')}.</p><div class="pie"><b>${desde(s)}</b><span>${MAS[s.id].t}</span></div></a></li>`).join('')}});
/* El coche avanza por la pista conforme bajas */
let pista=null;function traza(){const v=$('#via');if(!v){pista=null;return}const W=v.clientWidth,H=v.clientHeight,ch=W<700;let P=[[ch?34:W/2,-10]];$$('#via li').forEach((l,i)=>P.push([ch?34+(i%2?9:-9):W*(i%2?.4:.6)-(i%2?-W*.06:W*.06)+(i%2?-W*.03:W*.03),l.offsetTop+l.offsetHeight/2]));P.push([ch?34:W/2,H+10]);
const hz=!ch&&v.matches('.corta');if(hz){const c=$$('#via li').map(l=>l.offsetLeft+34);P=[[-260,92],...c.map((x,i)=>[x,i%2?112:44]),[W+260,70]]}else if(!ch)P=P.map((p,i)=>i&&i<P.length-1?[W/2+(i%2?48:-48),p[1]]:p);
const d=hz?P.map((p,i)=>i?`C${(P[i-1][0]+p[0])/2} ${P[i-1][1]} ${(P[i-1][0]+p[0])/2} ${p[1]} ${p[0]} ${p[1]}`:`M${p}`).join(''):P.map((p,i)=>i?`C${P[i-1][0]} ${(P[i-1][1]+p[1])/2} ${p[0]} ${(P[i-1][1]+p[1])/2} ${p[0]} ${p[1]}`:`M${p}`).join('');$$('#via path.as,#via path.ra').forEach(x=>x.setAttribute('d',d));pista=$('#via .ra');mueve()}
function mueve(){if(!pista)return;const r=$('#via').getBoundingClientRect(),L=pista.getTotalLength(),k=quieto?.5:$('#via').matches('.corta')&&r.width>=700?Math.max(.17,Math.min(.84,(innerHeight*.92-r.top)/(innerHeight*.8))):Math.max(.03,Math.min(.97,(innerHeight*.55-r.top)/r.height)),a=pista.getPointAtLength(k*L),b=pista.getPointAtLength(k*L+2);$('#auto').setAttribute('transform',`translate(${a.x} ${a.y}) rotate(${Math.atan2(b.y-a.y,b.x-a.x)*57.3})`)}
addEventListener('scroll',()=>requestAnimationFrame(mueve),{passive:true});addEventListener('resize',traza);document.fonts?.ready.then(traza);
const fin=traza;

const BAND={servicios:['d_lift','Coche en el elevador durante la revisión'],fallas:['d_motorv','Muchas fallas del motor empiezan con una luz en el tablero'],mantenimiento:['d_aceite','El aceite se cambia por kilómetros o por tiempo, lo que llegue primero'],contacto:['d_naves','Interior del taller'],nosotros:['d_llantas','Llantas en el taller']};
const FOTOS_S={frenos:'d_frenoc',suspension:'d_lift'};
const KICK={'Lo que más nos preguntan':['Dudas','Si la tuya no está, mándala por WhatsApp con marca, modelo y año.','d_frenoc','Caliper y disco: lo que se revisa en frenos'],'Preguntas frecuentes':['Dudas','Si la tuya no está, mándala por WhatsApp con marca, modelo y año.'],'¿No sabes cuál pedir?':['Orientación','Empieza por lo que notas, no por la pieza. Si tienes dos síntomas a la vez, dinos los dos: ayudan a ubicar la falla.','d_llantas'],'Se gasta aunque no lo uses':['Por tiempo','Un coche que casi no sale también envejece. El hule se reseca, los líquidos juntan humedad y la batería se descarga sola.','d_motorv'],'Antes de venir':['Tu visita','Seis cosas que ahorran tiempo el día que lo traes.','d_dos'],'Se prendió una luz':['Tablero',''],'Para qué sirve cada cosa':['Tabla completa',''],'Horario':['Cuándo',''],'¿Cuánto me va a costar?':['Cotización','']};

/* Etiqueta y explicación de cada sección, y foto en las páginas interiores */
function arregla(id){$$('#v .det section').forEach(s=>{const h=s.querySelector(':scope>h2');if(!h||!/De qué depende|Palabras que|Cada cuánto/.test(h.textContent))return;const d=document.createElement('details');d.className='vmd';const u=document.createElement('summary');u.append(h);d.append(u,...s.childNodes);s.className='una';s.append(d)});
const pp=$('#v .enc .w.pp');if(pp){const f=$('#v .fot2');f?(f.className='ph fs',pp.querySelector('.pan').before(f)):pp.querySelector('.pan').insertAdjacentHTML('beforebegin',`<div class="dj fs">${DIB[location.hash.split('/').pop()]||''}</div>`)}
const e=$('#v .enc.sf');if(e&&BAND[id]&&!e.querySelector('.pp')){e.classList.add('cf');e.querySelector('.w').insertAdjacentHTML('beforeend',`<figure class="ph"><img data-i="${BAND[id][0]}" alt=""><figcaption>${BAND[id][1]}</figcaption></figure>`)}
$$('#v h2,.cot h2,.pru h2').forEach(h=>{const k=KICK[h.textContent.replace(/\s+/g,' ').trim()];if(!k||h.matches('.sinfoto')||h.previousElementSibling?.matches('.kic'))return;const d=document.createElement('div');d.className='lat';h.before(d);d.innerHTML='';d.append(h);d.insertAdjacentHTML('beforeend',(k[1]?`<p class="nt">${k[1]}</p>`:'')+(k[2]?`<figure><div class="ph"><img data-i="${k[2]}" alt=""></div>${k[3]?`<figcaption style="padding-top:7px">${k[3]}</figcaption>`:''}</figure>`:''))});datos()}
/* ===== Movimiento y croquis ===== */
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;if(!quieto&&'IntersectionObserver'in window)document.documentElement.classList.add('mv');
/* El croquis se dibuja solo con la dirección: "Calle 45 #000 entre 60 y 62". Pares: norte a sur. Nones: oriente a poniente. */
function croquis(){const m=DATOS.direccion.match(/calle (\d+)\D.*? (?:entre|x) (\d+) y (\d+)/i);$$('[data-croquis]').forEach(e=>{if(!m){e.innerHTML='';return}
const [,c,a,b]=m.map(Number),lo=Math.min(a,b),hi=Math.max(a,b),non=c%2,h=non?[c-2,c,c+2]:[lo-2,lo,hi,hi+2],J=[-3,-2,-1,0,1,2,3,4],v=non?J.map(i=>hi-2*i):[c+4,c+2,c,c-2,c-4];
const X=non?J.map(i=>290+220*i):[-100,150,400,650,900],Y=non?[95,300,505]:[30,205,395,570];let n=0;e.innerHTML='<i></i>';const red=e.closest('.ubi')&&typeof giro!=='undefined',V=600*e.clientWidth/(e.clientHeight||440),Q=Math.max(800,V),xt=red?232:non?Math.max(180,400-V/2+62):Math.max(275,400-V/2+62),xn=red?600:Math.min(620,400+V/2-48);
const L=(d,p)=>`<path class="c${p?' p':''}" pathLength="1" style="--n:${n++}" d="${d}"/>`;
const px=non?400:436,py=non?268:300;
e.innerHTML=`<svg class="cq" viewBox="${400-Q/2} 0 ${Q} 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Croquis: ${DATOS.nombre} en la calle ${c}, entre ${a} y ${b}">${v.map((k,i)=>k===c?'':L(`M${X[i]} -20V620`)).join('')}${h.map((k,i)=>k===c?'':L(`M-400 ${Y[i]}H1200`)).join('')}${non?L('M-400 300H1200',1):L('M400 -20V620',1)}
${v.map((k,i)=>k>0?`<text x="${X[i]}" y="${non?205:120}" text-anchor="middle" transform="rotate(-90 ${X[i]} ${non?205:120})" dy="6">Calle ${k}</text>`:'').join('')}${h.map((k,i)=>k>0?`<text x="${xt}" y="${Y[i]+6}" text-anchor="middle">Calle ${k}</text>`:'').join('')}
<g transform="translate(${px} ${py})"><circle class="onda" r="12" fill="none" stroke="var(--mk)" stroke-width="4" opacity="0"/><g class="pin"><path d="M0 0C-13-24-34-39-34-64a34 34 0 0168 0C34-39 13-24 0 0z" fill="var(--mk)"/>${PIN}</g></g>
<g transform="translate(${xn} 400)"><path d="M0-22L9 14 0 7-9 14z" fill="var(--mt)"/><text y="34" text-anchor="middle">Norte</text></g></svg>`})}
let io;function animar(id){
document.body.dataset.pag=id;arregla(id);cortes();borde();croquis();
$$('#v h1').forEach(h=>{if(!h.previousElementSibling?.matches('.kk'))h.insertAdjacentHTML('beforebegin',`<p class="kk">${SELLO}<span>${FIRMA}</span></p>`)});
$$('#v .miga').forEach(m=>{const k=m.nextElementSibling;k?.matches('.kk')&&m.before(k)});
if(!document.documentElement.classList.contains('mv')){$$('h1,h2,.ph,[data-croquis],.rvx').forEach(e=>e.classList.add('in'));fin();return}
io?.disconnect();io=new IntersectionObserver(es=>{let k=0;es.forEach(e=>{if(!e.isIntersecting)return;e.target.style.setProperty('--d',Math.min(k++,7)*90+'ms');e.target.classList.add('in');io.unobserve(e.target);if(e.target.matches('.ph'))setTimeout(()=>e.target.classList.add('fin'),2200)})},{rootMargin:'0px 0px -7% 0px',threshold:.06});
/* título palabra por palabra */
$$('#v h1').forEach(h=>{let n=0;[...h.childNodes].forEach(x=>{if(x.nodeType===3){const f=document.createDocumentFragment();x.textContent.split(/(\s+)/).forEach(p=>{if(!p.trim()){f.append(p);return}const s=document.createElement('span');s.className='pal';s.textContent=p;s.style.setProperty('--n',n++);f.append(s)});x.replaceWith(f)}else{x.classList.add('pal');x.style.setProperty('--n',n++)}});io.observe(h)});
$$('#v h2,#v li,#v details,#v .g3>div,#v dl>div,#v tbody tr,#v .ph,#v .enc p,#v .enc .b,#v .por p,#v figcaption,.nt,#v .bs,#v .lug,#v section p,#v .pan,.cot h2,.cot form,.pru h2,.pru form,.pru dl').forEach(e=>{if(e.closest('.no-rv')||e.closest('.sem')||e.closest('.kk')||e.matches('.ph figcaption')||(e.parentElement.closest('.rv')&&!e.matches('.ph')))return;e.classList.add('rv');io.observe(e)});
$$('#v [data-croquis],.rvx').forEach(e=>io.observe(e));fin()}
let primera=1;addEventListener('hashchange',()=>{if(quieto)return;const c=$('#cor');c.classList.remove('va');c.offsetWidth;c.classList.add('va')});

PAGINAS.nosotros=()=>({t:'Cómo trabajamos'});
const tres=()=>{const q=document.createElement('template');q.innerHTML='<dl id="dl"></dl>';const v=$('#d3');const w=document.createElement('div');w.innerHTML='<dl id="dl"></dl>';w.hidden=true;v.append(w);dudas();const a=[...w.querySelectorAll('#dl>div')].slice(0,3).map(d=>`<details><summary>${d.querySelector('dt').innerHTML}</summary><p>${d.querySelector('dd').innerHTML}</p></details>`).join('');v.innerHTML=a};
/* Llanta de servicios: gira hasta dejar el elegido junto al texto */
let giro=0;PAGINAS.inicio=()=>({fn(){tres();const L=$('#lla');giro=0;$('#si').innerHTML=SERVICIOS.map((s,i)=>`<li style="--i:${i}"><button type="button" data-n="${i}" aria-label="${s.n}">${DIB[s.id]}</button></li>`).join('');
const pon=i=>{const s=SERVICIOS[i];let m=-i*45;while(m-giro>180)m-=360;while(m-giro<-180)m+=360;giro=m;L.style.setProperty('--g0',m+'deg');$$('#si button').forEach((b,k)=>b.setAttribute('aria-pressed',k===i));$('#sc').innerHTML=DIB[s.id];$('#sd').innerHTML=`<h3>${s.n}</h3><p class="d">${s.x}</p><p style="margin-top:14px;font-weight:600">${s.id==='aceite'?'Incluye':'Revisamos'}</p><ul class="rv2" style="margin-top:4px">${s.r.slice(0,3).map(x=>`<li>${x}</li>`).join('')}</ul><dl class="dt2"><div><dt>Precio</dt><dd>${desde(s)}</dd></div><div><dt>Cada cuánto</dt><dd>${MAS[s.id].t}</dd></div></dl><div class="bs"><a class="b n" href="#/servicios/${s.id}">Conoce más</a><a class="mas" href="#/servicios">Ver los 8 servicios</a></div>`};
$('#si').onclick=e=>{const b=e.target.closest('button');b&&pon(+b.dataset.n)};pon(0)}});
/* Cortes de sección en forma de carretera */
const CUR=['M0 78C240 10 430 6 700 58S1180 116 1440 34','M0 30C300 112 520 104 760 56S1220 4 1440 74','M0 60C200 100 420 96 640 48S1100 0 1440 60'];
const corte=(n,c)=>{const d=CUR[n%3],via=n%2===0;return `<svg class="cor-s" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="${d}V121H0Z" fill="${c}"/>${via?`<path d="${d}" fill="none" stroke="#0E2A30" stroke-width="30" vector-effect="non-scaling-stroke"/><path d="${d}" fill="none" stroke="#FFC53A" stroke-width="3" stroke-dasharray="18 15" vector-effect="non-scaling-stroke"/>`:''}</svg>`};
function borde(){const s=$('#bor');if(!s)return;const p=s.parentElement,f=p.querySelector('.ph').getBoundingClientRect(),r=p.getBoundingClientRect(),ch=innerWidth<=980;let W,H,d,z;
if(ch){W=r.width;H=90;s.style.cssText=`left:0;top:${f.height-66}px;width:${W}px;height:${H}px`;d=`M-10 26C${W*.3} 84 ${W*.62} -8 ${W+10} 46`;z=d+`V${H+2}H-10Z`}else{W=260;H=r.height;s.style.cssText=`left:${f.width-150}px;top:0;width:${W}px;height:${H}px`;d=`M150 -20C-30 ${H*.24} 250 ${H*.46} 120 ${H*.7}S130 ${H*.95} 190 ${H+20}`;z=d+`H${W}V-20Z`}
s.setAttribute('viewBox',`0 0 ${W} ${H}`);s.innerHTML=`<path d="${z}" fill="#FFC53A"/><path id="bv" d="${d}" fill="none" stroke="#0E2A30" stroke-width="${ch?30:46}"/><path d="${d}" fill="none" stroke="#FFF3D8" stroke-width="3" stroke-dasharray="18 15"/><g id="ba">${$('#auto').innerHTML}</g>`;
const v=$('#bv'),L=v.getTotalLength(),e=ch?.62:1,u=k=>{const a=v.getPointAtLength(k*L),b=v.getPointAtLength(k*L+2);$('#ba')?.setAttribute('transform',`translate(${a.x} ${a.y}) rotate(${Math.atan2(b.y-a.y,b.x-a.x)*57.3}) scale(${ch?.66:.9})`)};
if(quieto||borde.ya){u(.6);return}borde.ya=1;const t0=performance.now();(function g(t){const x=Math.max(0,Math.min(1,(t-t0-350)/2600));u(.02+.58*(1-(1-x)**3));x<1&&$('#ba')&&requestAnimationFrame(g)})(t0)}

/* Cambia los cortes rectos por la forma del negocio, según el color de cada sección */
function cortes(){$$('.cor-s').forEach(e=>e.remove());$$('.con-c').forEach(e=>e.classList.remove('con-c'));const B=[...$('#v').children,$('.cot,.pru'),$('footer')].filter(e=>e&&e.offsetHeight>8);const col=e=>{for(;e;e=e.parentElement){const c=getComputedStyle(e).backgroundColor;if(c&&!/, 0\)$|transparent/.test(c))return c}return '#fff'};let n=0;
B.forEach((e,i)=>{const s=B[i+1];if(!s)return;const a=col(e),b=col(s);if(a===b)return;e.classList.add('con-c');e.insertAdjacentHTML('beforeend',corte(n++,b,s))})}
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(borde,150)});document.fonts?.ready.then(()=>setTimeout(borde,60));addEventListener('load',borde);
/* fotos */
const F={d_aceite:'img/d_aceite.webp',d_aceiteg:'img/d_aceiteg.webp',d_blanco:'img/d_blanco.webp',d_dos:'img/d_dos.webp',d_frenoc:'img/d_frenoc.webp',d_lift:'img/d_lift.webp',d_llantas:'img/d_llantas.webp',d_motor:'img/d_motor.webp',d_motorv:'img/d_motorv.webp',d_naves:'img/d_naves.webp'};datos();ruta();
