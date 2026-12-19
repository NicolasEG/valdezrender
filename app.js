
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const paths={heart:'M20.8 5.5C18 2.5 14 3 12 6 10 3 6 2.5 3.2 5.5 0 9 3 14 12 21 21 14 24 9 20.8 5.5Z',search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',bag:'M4 7h16l1 14H3L4 7ZM8 9V6a4 4 0 0 1 8 0v3',right:'M4 12h16m-6-6 6 6-6 6',left:'M20 12H4m6-6-6 6 6 6',sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',x:'M5 5l14 14M19 5 5 19',menu:'M2 6h20M2 12h20M2 18h20',filter:'M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',plus:'M4 12h16M12 4v16',minus:'M4 12h16',trash:'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7'}
const icon=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[k]}"/></svg>`
all('[data-icon]').forEach(e=>e.innerHTML=icon(e.dataset.icon))
const slides=[
['Especial verano','Tu piel,','tu verano.','Descubrí protectores solares y cuidados para disfrutar del sol en familia.','Explorar solares','S',[47,46,48]],
['Cuidado corporal','Tu piel,','tu rutina.','Encontrá cremas, geles y emulsiones para hidratar tu piel todos los días.','Ver corporales','C',[2,3,4]],
['Cuidado capilar','Tu pelo,','tu estilo.','Shampoos, cremas de peinado y matizadores para cuidar tu color.','Ver capilares','P',[7,11,8]]]
const banner=$('#hero'),auto=$('#auto'),motion=matchMedia('(prefers-reduced-motion: reduce)')
let slide=0,timer,paused=motion.matches,inView=true,touching=false
const backgrounds=all('.backdrop')
function schedule(){
  clearTimeout(timer)
  if(paused||document.hidden||!inView||touching||$('dialog').open||$('nav').classList.contains('open'))return
  timer=setTimeout(()=>{
    if($('#scene').contains(document.activeElement))return schedule()
    hero(slide+1)
  },8000)
}
function setPaused(value){
  paused=value
  auto.setAttribute('aria-label',paused?'Reanudar rotación':'Pausar rotación')
  auto.innerHTML=paused?'<svg viewBox="0 0 24 24"><path d="M7 4L20 12L7 20Z" fill="currentColor"/></svg>':'<svg viewBox="0 0 24 24"><path d="M8 5V19M16 5V19" style="stroke-width:3"/></svg>'
  schedule()
}
auto.onclick=()=>setPaused(!paused)
setPaused(paused)
motion.addEventListener('change',e=>setPaused(e.matches))
document.addEventListener('visibilitychange',schedule)
new IntersectionObserver(([e])=>{inView=e.intersectionRatio>=.25;schedule()},{threshold:[0,.25]}).observe(banner)
const watchRotation=new MutationObserver(schedule)
watchRotation.observe($('dialog'),{attributes:true,attributeFilter:['open']})
watchRotation.observe($('nav'),{attributes:true,attributeFilter:['class']})
banner.addEventListener('pointerdown',()=>{touching=true;schedule()})
for(const event of ['pointerup','pointercancel','blur'])window.addEventListener(event,()=>{if(touching){touching=false;schedule()}})
for(const i of slides.flatMap(s=>s[6])){const pic=new Image();pic.src='assets/'+i+'.webp'}
function hero(j){
slide=(j+3)%3
banner.dataset.slide=slide
backgrounds.forEach((e,k)=>e.classList.toggle('visible',k===slide))
schedule()
let [tag,a,b,sub,cta,c,imgs]=slides[slide]
$('#tag').textContent=tag;$('h1').innerHTML=a+'<br><em>'+b+'</em>';$('#subtitle').textContent=sub
$('#cta').innerHTML=cta+icon('right');$('#cta').onclick=()=>choose(c)
$('#scene').innerHTML=imgs.map(i=>`<button aria-label="${item(i).n}" onclick="detail(${i})"><img src="assets/${i}.webp" alt=""></button>`).join('')
$('#dots').innerHTML=slides.map((s,k)=>`<button aria-label="${s[0]}" class="${slide===k?'on':''}" onclick="hero(${k})"></button>`).join('')
}
const item=i=>productos.find(p=>p.i===i), cats={T:'Todos',S:'Protección solar',A:'Post solar',B:'Bronceado',C:'Corporal',P:'Capilar',I:'Infantil'}
hero(0);$('#prev').onclick=()=>hero(slide-1);$('#next').onclick=()=>hero(slide+1)
let start;$('#hero').ontouchstart=e=>start=e.touches[0].clientX;$('#hero').ontouchend=e=>{let dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>65)hero(slide-Math.sign(dx))}
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem('valdez-'+k))??d}catch{return d}}
let cart=read('cart',{}),fav=read('fav',[]),cat='T',brand='',only=false,limit=12,sort='',tm
const modal=$('#modal'),input=$('input'),grid=$('#grid'),query=$('#query')
function save(){
try{localStorage.setItem('valdez-cart',JSON.stringify(cart));localStorage.setItem('valdez-fav',JSON.stringify(fav))}catch{}
$('#count').textContent=Object.values(cart).reduce((a,b)=>a+b,0)
$('#favoritos').classList.toggle('liked',only)
}
function toast(t){$('#toast').textContent=t;$('#toast').classList.add('up');clearTimeout(tm);tm=setTimeout(()=>$('#toast').classList.remove('up'),2100)}
function choose(c='T'){cat=c;only=false;brand=sort=input.value='';query.hidden=true;limit=12;render()}
function go(){$('#catalogo').scrollIntoView()}
$('nav').onclick=e=>{if(e.target.dataset.cat)choose(e.target.dataset.cat);$('nav').classList.remove('open')}
$('#menu').onclick=()=>$('nav').classList.toggle('open')
document.addEventListener('click',e=>{if(!e.target.closest('nav,#menu'))$('nav').classList.remove('open')})
$('#buscar').onclick=()=>{choose();query.hidden=false;go();input.focus({preventScroll:true})}
$('#favoritos').onclick=()=>{let on=!only;choose();only=on;render();go()}
input.oninput=()=>{limit=12;render()}
$('#query button').onclick=()=>choose()
const norm=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/[^a-z0-9]/g,'')
const order=[17,2,40,12,37,46,15,13,30,1,20,5]
productos.sort((a,b)=>(order.indexOf(a.i)+1||90)-(order.indexOf(b.i)+1||90))
let io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target)}}),{rootMargin:'60px'})
const heart=i=>`<button class="heart ${fav.includes(i)?'liked':''}" aria-label="Favorito" aria-pressed="${fav.includes(i)}" data-id="${i}" onclick="like(${i})">${icon('heart')}</button>`
function like(i){
fav=fav.includes(i)?fav.filter(x=>x!==i):[...fav,i];save()
all(`[data-id="${i}"]`).forEach(e=>{e.classList.toggle('liked',fav.includes(i));e.setAttribute('aria-pressed',fav.includes(i))})
if(only)render()
}
function render(){
save()
$('h2').textContent=only?'Mis favoritos':'Nuestro catálogo'
$('#cats').innerHTML=Object.entries(cats).map(([k,v])=>`<button class="${k===cat?'sel':''}" onclick="cat='${k}';limit=12;render()">${v}</button>`).join('')
const chips=$('#cats'),chip=chips.querySelector('.sel');if(chip)chips.scrollLeft=chip.offsetLeft-chips.offsetLeft-(chips.clientWidth-chip.offsetWidth)/2;
let list=productos.filter(p=>(cat==='T'||cat===p.c)&&(!only||fav.includes(p.i))&&(!brand||p.b===brand)&&input.value.split(/\s+/).every(w=>norm(p.b+p.n+p.v+cats[p.c]).includes(norm(w))))
if(sort)list.sort((a,b)=>a[sort].localeCompare(b[sort],'es',{numeric:true}))
$('#params').innerHTML=brand||sort||!query.hidden||only?`${list.length} resultados ${brand} <button onclick="choose()">Limpiar filtros ×</button>`:''
io.disconnect()
let seen=new Set();grid.innerHTML=list.slice(0,limit).map(({i,f,b,n,v})=>{let single=seen.has(f);seen.add(f);return `<article class="${single?'solo c'+i%4:''}"><button class="pic" onclick="detail(${i})" aria-label="Ver ${n}"><img src="assets/${single?i:'f'+f}.webp" alt="${b} ${n}" loading="lazy"><span>Ver producto ${icon('right')}</span></button>${heart(i)}<div class="info"><button onclick="detail(${i})"><small>${b}</small><strong>${n}</strong><span>${v}</span></button><button class="add" aria-label="Agregar ${n}" onclick="add(${i},1)">${icon('plus')}</button></div></article>`}).join('')||`<p class="empty">${only&&!fav.length?'Tocá el corazón de un producto para guardarlo acá.':'No hay productos con esos filtros.'}<button class="outline" onclick="choose()">Ver catálogo</button></p>`
all('article').forEach(e=>io.observe(e));$('#more').hidden=list.length<=limit
}
$('#more').onclick=()=>{limit+=12;render()}
render()
function show(kind,html){
modal.className=kind;modal.innerHTML=`<button class="close" aria-label="Cerrar" onclick="modal.close()">${icon('x')}</button>`+html
if(!modal.open)modal.showModal()
modal.scrollTop=0
}
modal.onclick=e=>{if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}}
$('#filter').onclick=()=>{show('panel',`<h3>Filtros</h3><label>Categoría<select id="categoria">${Object.entries(cats).map(([key,name])=>`<option value="${key}">${name}</option>`).join("")}</select></label><label>Marca<select id="marca"><option value="">Todas las marcas</option>${[...new Set(productos.map(p=>p.b))].sort().map(b=>`<option>${b}</option>`).join('')}</select></label><label>Ordenar por<select id="orden"><option value="">Destacados</option><option value="n">Nombre · A a Z</option><option value="b">Marca · A a Z</option></select></label><button class="primary" id="apply">Aplicar filtros</button><button onclick="choose();modal.close()">Restablecer</button>`);$('#categoria').value=cat;$('#marca').value=brand;$('#orden').value=sort;$('#apply').onclick=()=>{cat=$('#categoria').value;brand=$('#marca').value;sort=$('#orden').value;limit=12;modal.close();render()}}
const qty=(i,n)=>`<div class="qty"><button aria-label="Restar" onclick="adjust(${i},-1)">${icon('minus')}</button><b>${n}</b><button aria-label="Sumar" onclick="adjust(${i},1)">${icon('plus')}</button></div>`
let units=1
function detail(i){
units=1;let {b,n,d,f,v,c}=item(i)
show('detail',`<div class="product">${heart(i)}<img id="mainpic" src="assets/${i}.webp" alt="${n}"><div class="thumbs">${[i,'f'+f,...([40,41].includes(i)?['f21']:[]),...(i===14?['f7']:[])].map((a,j)=>`<button aria-label="Imagen ${j+1}" onclick="$('#mainpic').src=this.firstChild.src;$('#mainpic').classList.toggle('full',${j>0})"><img src="assets/${a}.webp" alt=""></button>`).join('')}</div></div><div class="details"><small>${b} · ${cats[c]}</small><h3>${n}</h3><b>${v}</b><p>${d}</p><p class="note">Precio y disponibilidad a consultar por unidad.</p><div class="buy">${qty(i,1)}<button class="primary" onclick="add(${i},units);bag()">Agregar al carrito ${icon('bag')}</button></div></div>`)
}
function adjust(i,n){
if(modal.className==='detail'){$('.qty b').textContent=units=Math.min(99,Math.max(1,units+n));return}
cart[i]=Math.min(99,Math.max(1,cart[i]+n));save();bag()
}
function add(i,n){let total=(cart[i]||0)+n;cart[i]=Math.min(99,total);save();if(!modal.open)toast(total>99?'Máximo de 99 unidades':`Agregado · ${item(i).n}`)}
$('#bolsa').onclick=bag
function bag(){
const list=Object.keys(cart).map(Number),scroll=$('.basket')?.scrollTop||0,active=/^\d{8,15}$/.test(whatsapp)
show('panel',`<h3>Mi carrito (${ $('#count').textContent })</h3>`+(list.length?`<div class="basket">${list.map(i=>{let p=item(i);return `<div class="line"><img src="assets/${i}.webp" alt=""><div><small>${p.b}</small><strong>${p.n} · ${p.v}</strong>${qty(i,cart[i])}</div><button aria-label="Eliminar" onclick="delete cart[${i}];save();bag()">${icon('trash')}</button></div>`}).join('')}</div><div class="bottom"><p>Consultá el precio y la disponibilidad de tu selección.</p><button class="primary" id="send">${active?'Enviar por WhatsApp':'Copiar pedido'} ${icon('right')}</button><button onclick="modal.close()">Seguir comprando</button></div>`:`<p>Tu carrito está vacío.</p><button class="primary" onclick="modal.close();go()">Explorar catálogo</button>`))
if(!list.length)return
$('.basket').scrollTop=scroll
$('#send').onclick=async()=>{
let msg='¡Hola, Valdez! Quisiera consultar precio y disponibilidad de estos productos:\n\n'+list.map(i=>`${cart[i]} × ${item(i).b} ${item(i).n} · ${item(i).v}`).join('\n')+'\n\n¿Cuál sería el total? ¡Gracias!'
if(active)return window.open('https://wa.me/'+whatsapp+'?text='+encodeURIComponent(msg),'_blank','noopener')
try{await navigator.clipboard.writeText(msg);$('#send').textContent='Pedido copiado ✓'}catch{let t=document.createElement('textarea');t.value=msg;$('.bottom').prepend(t);t.select();$('#send').textContent=document.execCommand('copy')?'Pedido copiado ✓':'Seleccioná y copiá el pedido'}
}
}
window.addEventListener('scroll',()=>{let y=scrollY; $('header').classList.toggle('scrolled',y>12);if(y<1000)$('#scene').style.setProperty('--y',y*.07+'px');all('nav a').forEach((a,i)=>a.classList.toggle('active',$('#catalogo').getBoundingClientRect().top>150?i===0:a.dataset.cat===cat||i===1&&(innerWidth<=850||!['S','P','C'].includes(cat))))},{passive:true})


