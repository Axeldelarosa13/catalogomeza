(()=>{'use strict';
const PHONE='5213151203120', $=s=>document.querySelector(s);
const names=[
['Cilindro de gas LP 10 kg','Hogar'],
['Set de cocina rosa','Cocina'],
['Batería de cocina rosa','Cocina'],
['Ollas y sartenes rosa','Cocina'],
['Cocina con batería de ollas','Cocina'],
['Set de ollas turquesa','Cocina'],
['Batería de cocina rosa con utensilios','Cocina'],
['Preparación en cocina','Cocina'],
['Juego de sartenes negros','Cocina'],
['Batería de cocina negra','Cocina'],
['Batería de cocina negra con accesorios','Cocina'],
['Batería de cocina acero inoxidable','Cocina'],
['Juego de cuchillos blanco marmolado','Cocina'],
['Batería de cocina rosa','Cocina'],
['Vajilla blanca 16 piezas','Cocina'],
['Vajilla roja 30 piezas','Cocina'],
['Especiero giratorio','Cocina'],
['Organizador de baño','Hogar'],
['Juego de cama','Descanso'],
['Cortina de baño','Descanso'],
['Colcha negra y gris','Descanso'],
['Toalla azul rey','Descanso'],
['Cobertor infantil BTS','Descanso'],
['Juego de cuchillos acabado madera','Cocina'],
['Juego de cuchillos marmolado café','Cocina'],
['Ventilador de pedestal Mytek 20 pulgadas','Electrodomésticos'],
['Cajonera de 4 cajones','Hogar'],
['Juego de cuchillos blanco marmolado','Cocina'],
['Cubre sillón','Descanso'],
['Juego de sartenes turquesa','Cocina'],
['Mesa barra multiusos','Hogar'],
['Estante Duna de 5 niveles','Hogar'],
['Mesa barra Triana','Hogar'],
['Silla Acapulco mecedora','Exterior'],
['Almohada Sognare Colors blanca','Descanso'],
['Silla reclinable Zero Gravity','Exterior'],
['Almohada Sognare Colors negra','Descanso'],
['Cajonera de 10 cajones','Hogar'],
['Vaporera El Abuelo 90 litros','Cocina'],
['Silla camastro','Exterior'],
['Ventilador de techo','Electrodomésticos'],
['Juego de cocina negro','Cocina'],
['Lavadora Acros 15 kg','Electrodomésticos'],
['Vajilla de cerámica negra 30 piezas','Cocina'],
['Ventilador de pedestal','Electrodomésticos'],
['Refrigerador Midea una puerta','Electrodomésticos'],
['Set de ollas turquesa','Cocina'],
['Juego de ollas y sartenes','Cocina'],
['Licuadora Oster','Electrodomésticos'],
['Horno eléctrico Mabe 10 litros','Electrodomésticos'],
['Protector impermeable de bambú','Descanso'],
['Olla a presión premium','Cocina'],
['Set de ollas de aluminio','Cocina'],
['Set de cocina rosa','Cocina'],
['Mesa barra multiusos','Hogar'],
['Ventilador de pedestal','Electrodomésticos'],
['Juego de sartenes','Cocina'],
['Kit de especias giratorio','Cocina'],
['Plancha T-fal azul','Electrodomésticos'],
['Ventilador de piso 20 pulgadas','Electrodomésticos'],
['Sartenes con tapa','Cocina'],
['Colcha negra y gris','Descanso'],
['Organizador para baño','Hogar'],
['Juego de sartenes turquesa','Cocina'],
['Malteadora RCA','Electrodomésticos'],
['Portagarrafón con alacena','Hogar'],
['Hielera Nordic 45 litros','Exterior'],
['Microondas AUCMA','Electrodomésticos'],
['Ventilador de pedestal Mytek','Electrodomésticos'],
['Vaporera de acero inoxidable','Cocina'],
['Mesa plegable','Hogar'],
['Termo King 5 galones','Exterior'],
['Termo 3.8 litros','Exterior'],
['Mesa barra multiusos','Hogar'],
['Mesa barra Triana','Hogar'],
['Silla Acapulco','Exterior'],
['Almohada Sognare Colors','Descanso'],
['Silla reclinable Zero Gravity','Exterior'],
['Juego de cuchillos','Cocina'],
['Cajonera de 10 cajones','Hogar'],
['Batería de cocina de acero inoxidable','Cocina'],
['Armario alto Porto','Hogar']
];
const products=names.map((x,i)=>({id:i+1,name:x[0],cat:x[1],img:`assets/producto-${String(i+1).padStart(3,'0')}.webp`}));
const cats=['Todos','Cocina','Hogar','Descanso','Electrodomésticos','Exterior'];
const icons={Cocina:'♨',Hogar:'⌂',Descanso:'☾',Electrodomésticos:'⚡',Exterior:'☀'};
let active='Todos',limit=16,query='';
const wa=p=>`https://wa.me/${PHONE}?text=${encodeURIComponent(`Hola, me interesa ${p.name} (artículo ${String(p.id).padStart(2,'0')}) del catálogo de Novedades Meza. ¿Me comparten precio y disponibilidad?`)}`;
function visible(){let arr=products.filter(p=>(active==='Todos'||p.cat===active)&&(`${p.name} ${p.cat} ${p.id}`).toLocaleLowerCase('es').includes(query));const s=$('#sort').value;if(s==='az')arr.sort((a,b)=>a.name.localeCompare(b.name,'es'));if(s==='za')arr.sort((a,b)=>b.name.localeCompare(a.name,'es'));return arr}
function openProduct(id){const p=products.find(x=>x.id===id);if(!p)return;$('#modalImg').src=p.img;$('#modalImg').alt=p.name;$('#modalCat').textContent=p.cat;$('#modalTitle').textContent=p.name;$('#modalDesc').textContent='Consulta con nosotros el precio, características, colores disponibles y existencia de este artículo.';$('#modalAsk').href=wa(p);$('#modal').classList.add('open');document.body.style.overflow='hidden';$('#close').focus()}
function close(){ $('#modal').classList.remove('open');document.body.style.overflow=''}
function draw(){const arr=visible(),shown=arr.slice(0,limit);$('#count').textContent=`Mostrando ${shown.length} de ${arr.length} artículos`;$('#grid').innerHTML=shown.length?shown.map(p=>`<article class="product"><button class="product-photo" data-open="${p.id}" aria-label="Ver ${p.name}"><img src="${p.img}" alt="${p.name}" loading="lazy"><span class="product-tag">${p.cat}</span></button><div class="product-body"><span class="product-cat">${p.cat}</span><h3>${p.name}</h3><div class="product-bottom"><button class="more" data-open="${p.id}">VER DETALLES ↗</button><a class="wa-mini" href="${wa(p)}" target="_blank" rel="noopener">Consultar precio</a></div></div></article>`).join(''):'<div class="no-results">No encontramos artículos con esa búsqueda. Prueba con otra palabra o categoría.</div>';$('#grid').querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>openProduct(+b.dataset.open)));$('#loadMore').style.display=arr.length>limit?'inline-block':'none';$('#loadMore').textContent=`VER MÁS ARTÍCULOS (${Math.min(arr.length-limit,16)} más)`}
$('#filters').innerHTML=cats.map(c=>`<button class="chip ${c==='Todos'?'active':''}" data-cat="${c}">${c}</button>`).join('');
$('#categoryTiles').innerHTML=cats.slice(1).map(c=>`<button class="category-tile" data-tile="${c}"><span class="symbol">${icons[c]}</span><b>${c}</b><small>${products.filter(p=>p.cat===c).length} artículos</small></button>`).join('');
$('#filters').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{active=b.dataset.cat;limit=16;$('#filters').querySelector('.active')?.classList.remove('active');b.classList.add('active');draw()}));
$('#categoryTiles').querySelectorAll('[data-tile]').forEach(b=>b.addEventListener('click',()=>{active=b.dataset.tile;limit=16;$('#filters').querySelector('.active')?.classList.remove('active');$('#filters').querySelector(`[data-cat="${active}"]`)?.classList.add('active');draw();$('#catalogo').scrollIntoView({behavior:'smooth'})}));
$('#search').addEventListener('input',e=>{query=e.target.value.trim().toLocaleLowerCase('es');limit=16;draw()});$('#sort').addEventListener('change',()=>{limit=16;draw()});$('#loadMore').addEventListener('click',()=>{limit+=16;draw()});
$('#close').addEventListener('click',close);$('#modal').addEventListener('click',e=>{if(e.target.id==='modal')close()});document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});$('#year').textContent=new Date().getFullYear();const menu=$('#menu'),nav=$('#nav');menu.addEventListener('click',()=>{nav.classList.toggle('open');menu.textContent=nav.classList.contains('open')?'×':'☰'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.textContent='☰'}));draw();
})();
