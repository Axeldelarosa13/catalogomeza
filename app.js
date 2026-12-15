'use strict';
const $=id=>document.getElementById(id);
const key='meza-favoritos';
const favorites=new Set();
try {for(const id of JSON.parse(localStorage.getItem(key)||'[]'))favorites.add(id)}catch{}
const categories=['Cocina','Hogar','Descanso','Electrodomésticos','Exterior'];
const paths=[
 'M3 10h18v7q0 3-3 3H6q-3 0-3-3zM2 7h20M9 7V4h6v3M1 12h2m18 0h2',
 'M2 11 12 3l10 8M5 9v12h5v-7h4v7h5V9',
 'M2 19V6m20 13v-7H2v5h20M5 12V8h5v4m2 0V8h7q3 0 3 4',
 'M5 2h14v20H5zM8 5h1m3 0h4M17 14a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
 'M12 7a5 5 0 1 1 0 10 5 5 0 1 1 0-10M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2'
];
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const code=p=>String(p.id).padStart(2,'0');
const url=p=>location.origin+location.pathname+'#producto-'+p.id;
const wa=p=>'https://wa.me/5213151203120?text='+encodeURIComponent('Hola, ¿me comparten precio y disponibilidad de '+p.name+' (artículo '+code(p)+')? '+url(p));
let products=[],active='Todos',limit=16,current,slide=0;
function matches(p){
 if(active==='Favoritos'?!favorites.has(p.id):active!=='Todos'&&active!==p.cat)return false;
 const query=normalize($('search').value);
 if(/^\d+$/.test(query))return p.id===Number(query);
 const words=normalize(p.name+' '+p.cat).split(' ');
 return query.split(' ').every(q=>words.some(w=>w.startsWith(q)||q.length>4&&q.endsWith('s')&&(w===q.slice(0,-1)||q.endsWith('es')&&w===q.slice(0,-2))));
}
function paintSaved(){
 $('saved').textContent='♡ '+favorites.size;
 $('saved').setAttribute('aria-label','Ver favoritos ('+favorites.size+')');
 $('saved').setAttribute('aria-pressed',active==='Favoritos');
 document.querySelectorAll('[data-save]').forEach(b=>{
   const yes=favorites.has(+b.dataset.save);
   b.textContent=yes?'♥':'♡';b.setAttribute('aria-pressed',yes);
 });
 if(current){
   const yes=favorites.has(current.id);
   $('saveItem').textContent=yes?'♥ Guardado':'♡ Guardar';
   $('saveItem').setAttribute('aria-pressed',yes);
 }
}
function draw(){
 const items=products.filter(matches),sort=$('sort').value;
 if(sort!=='default')items.sort((a,b)=>a.name.localeCompare(b.name,'es')*(sort==='az'?1:-1));
 const shown=items.slice(0,limit);
 $('count').textContent='Mostrando '+shown.length+' de '+items.length+' artículos';
 $('reset').hidden=active==='Todos'&&!$('search').value&&sort==='default';
 document.querySelectorAll('[data-cat]').forEach(b=>{
   b.classList.toggle('active',b.dataset.cat===active);b.setAttribute('aria-pressed',b.dataset.cat===active);
 });
 $('grid').innerHTML=shown.map(p=>`<article class="product">
 <button class="product-photo" data-open="${p.id}" aria-label="Ver ${p.name}, artículo ${code(p)}"><img src="${p.img}" alt="${p.name}" loading="lazy" decoding="async"></button>
 <div class="product-body"><div class="line"><span class="product-cat">${p.cat} · ${code(p)}</span><button class="heart" aria-label="Favorito, ${p.name}" data-save="${p.id}"></button></div>
 <h3>${p.name}</h3><div class="product-bottom"><button class="more" data-open="${p.id}">Ver detalles ↗</button><a class="wa-mini" href="${wa(p)}" target="_blank" rel="noopener">Consultar precio</a></div></div></article>`).join('')||
 '<div class="no-results">'+(active==='Favoritos'&&!favorites.size?'Toca el corazón de un artículo para guardarlo en este navegador.':'No encontramos artículos. Prueba con otra palabra o limpia los filtros.')+'</div>';
 $('loadMore').style.display=items.length>limit?'inline-block':'none';
 $('loadMore').textContent='Ver más artículos ('+Math.max(0,Math.min(16,items.length-limit))+' más)';
 paintSaved();
}
function toggle(id){
 if(favorites.has(id))favorites.delete(id);else favorites.add(id);
 try{localStorage.setItem(key,JSON.stringify([...favorites]))}catch{}
 if(active==='Favoritos')draw();else paintSaved();
}
function select(c,scroll=false){
 active=c;limit=16;
 if(scroll){$('search').value='';$('catalogo').scrollIntoView()}
 draw();
}
function route(){
 const p=products.find(x=>'#producto-'+x.id===location.hash);
 if(!p){if($('modal').open)$('modal').close();current=null;return}
 current=p;
 $('modalImg').src=p.img;$('modalImg').alt=p.name;
 $('modalCat').textContent=p.cat+' · Artículo '+code(p);
 $('modalTitle').textContent=p.name;
 $('modalDesc').textContent=p.desc;
 $('modalAsk').href=wa(p);$('notice').textContent='';
 paintSaved();
 if(!$('modal').open)$('modal').showModal();
 document.querySelector('.modal-card').scrollTop=0;
}
function closeItem(){
 if(history.state?.mezaItem)history.back();
 else{history.replaceState(null,'','#catalogo');route();$('catalogo').scrollIntoView()}
}
function feature(){
 const p=products.find(x=>x.id===[2,58,43,59,44][slide]);
 $('feature').dataset.open=p.id;$('feature').setAttribute('aria-label','Ver '+p.name);
 $('feature').firstElementChild.src=p.img;$('feature').firstElementChild.alt=p.name;
 $('label').textContent=p.name;
}
function menu(show){
 $('nav').classList.toggle('open',show);$('menu').textContent=show?'×':'☰';
 $('menu').setAttribute('aria-expanded',show);$('menu').setAttribute('aria-label',show?'Cerrar menú':'Abrir menú');
}
$('menu').onclick=()=>menu(!$('nav').classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
$('year').textContent=new Date().getFullYear();
async function init(){
 const response=await fetch('products.json?v=10');
 if(!response.ok)throw Error('Catálogo no disponible');
 products=await response.json();
 $('categoryTiles').innerHTML=categories.map((c,i)=>`<button class="category-tile" data-tile="${c}"><span class="symbol"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[i]}"/></svg></span><b>${c}</b><small>${products.filter(p=>p.cat===c).length} artículos</small></button>`).join('');
 $('filters').innerHTML=['Todos',...categories,'Favoritos'].map(c=>`<button class="chip" data-cat="${c}">${c}</button>`).join('');
 document.addEventListener('click',e=>{
   if(!e.target.closest('#menu'))menu(false);
   const b=e.target.closest('button');if(!b)return;
   const d=b.dataset;
   if(d.open){history.pushState({mezaItem:true},'','#producto-'+d.open);route()}
   if(d.save)toggle(+d.save);
   if(d.tile)select(d.tile,true);
   if(d.cat)select(d.cat);
 });
 $('prev').onclick=()=>{slide=(slide+4)%5;feature()};
 $('next').onclick=()=>{slide=(slide+1)%5;feature()};
 $('saved').onclick=()=>select(active==='Favoritos'?'Todos':'Favoritos',true);
 $('search').oninput=$('sort').onchange=()=>{limit=16;draw()};
 $('reset').onclick=()=>{$('search').value='';$('sort').value='default';select('Todos')};
 $('loadMore').onclick=()=>{limit+=16;draw()};
 $('saveItem').onclick=()=>toggle(current.id);
 $('copy').onclick=async()=>{
   const link=url(current);
   try{await navigator.clipboard.writeText(link);$('notice').textContent='Enlace copiado'}catch{$('notice').textContent=link}
 };
 $('close').onclick=closeItem;
 $('modal').oncancel=e=>{e.preventDefault();closeItem()};
 $('modal').onclick=e=>{if(e.target===$('modal'))closeItem()};
 window.addEventListener('popstate',route);window.addEventListener('hashchange',route);
 feature();draw();route();
 if(location.hash==='#catalogo')$('catalogo').scrollIntoView({behavior:'instant'});
}
init().catch(e=>{$('count').textContent='No se pudo cargar el catálogo.';$('grid').innerHTML='<button class="load" onclick="location.reload()">Volver a intentar</button>';console.error(e)});
