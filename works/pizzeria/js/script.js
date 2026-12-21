'use strict';
(()=>{
const $=s=>document.querySelector(s);
const menu=[
 {n:'Маргарита',d:'Томати сан-марцано, моцарела фіор-ді-латте, базилік',p:219,i:'round',c:['veg'],b:'Класика'},
 {n:'Пепероні',d:'Подвійна пепероні, моцарела, орегано',p:269,i:'pep',c:['meat'],b:'Хіт'},
 {n:'Діавола',d:'Гостра салямі, халапеньйо, червона цибуля',p:289,i:'ham',c:['meat','hot'],b:'Гостра'},
 {n:'Верде',d:'Шпинат, рукола, моцарела, пармезан',p:249,i:'leaf',c:['veg']},
 {n:'Сальсіча',d:'Ковбаски, печериці, оливки, імбирна олія',p:279,i:'saus',c:['meat']},
 {n:'Помодоріні',d:'Черрі, розмарин, моцарела, оливкова олія',p:239,i:'hero',c:['veg']}];
let filt='all';
const drawMenu=()=>{$('#grid').innerHTML=menu.map((m,i)=>(filt==='all'||m.c.includes(filt))?`<article class="card"><div class="im"><img src="img/${m.i}.jpg" alt="Піца ${m.n}" loading="lazy">${m.b?`<span class="tag">${m.b}</span>`:''}</div><div class="bd"><h3>${m.n}</h3><p>${m.d}</p><div class="r"><b>${m.p} ₴</b><button data-i="${i}">У кошик</button></div></div></article>`:'').join('');
 document.querySelectorAll('#grid button').forEach(b=>b.addEventListener('click',()=>add(menu[b.dataset.i])))};
document.querySelectorAll('#filters button').forEach(b=>b.addEventListener('click',()=>{filt=b.dataset.f;document.querySelectorAll('#filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));drawMenu()}));
drawMenu();
const cart=[];
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),2200)};
const add=m=>{const f=cart.find(c=>c.n===m.n);f?f.q++:cart.push({...m,q:1});renderCart();const c=$('#cartBtn');c.classList.remove('bump');void c.offsetWidth;c.classList.add('bump');toast(`${m.n} у кошику`)};
const renderCart=()=>{$('#cnt').textContent=cart.reduce((a,c)=>a+c.q,0);$('#tot').textContent=cart.reduce((a,c)=>a+c.q*c.p,0)+' ₴';
 $('#items').innerHTML=cart.length?cart.map((c,i)=>`<div class="li"><img src="img/${c.i}.jpg" alt=""><div><b>${c.n}</b><small>${c.p} ₴</small></div><div class="qty"><button data-i="${i}" data-d="-1" aria-label="Менше">−</button><span>${c.q}</span><button data-i="${i}" data-d="1" aria-label="Більше">+</button></div></div>`).join(''):'<p class="empty">Тут поки порожньо. Додайте піцу з меню.</p>';
 document.querySelectorAll('.qty button').forEach(b=>b.addEventListener('click',()=>{const c=cart[b.dataset.i];c.q+=+b.dataset.d;if(c.q<1)cart.splice(b.dataset.i,1);renderCart()}))};
const dr=$('#dr');
$('#cartBtn').addEventListener('click',()=>dr.classList.add('on'));$('#drX').addEventListener('click',()=>dr.classList.remove('on'));
dr.addEventListener('click',e=>{if(e.target===dr)dr.classList.remove('on')});document.addEventListener('keydown',e=>{if(e.key==='Escape')dr.classList.remove('on')});
$('#checkout').addEventListener('click',()=>{if(!cart.length){toast('Спочатку додайте щось у кошик');return}dr.classList.remove('on');toast('Це демо: замовлення не надсилається, але кошик працює')});
renderCart();
const pad=n=>String(n).padStart(2,'0');const t=new Date();$('#hDate').value=`${t.getFullYear()}-${pad(t.getMonth()+1)}-${pad(t.getDate())}`;
$('#hf').addEventListener('submit',e=>{e.preventDefault();const p=$('#hTel');if(!p.value.trim()){p.style.outline='3px solid var(--yel)';return}p.style.outline='';toast('Заявку прийнято (демо): столик на '+$('#hP').value)});
})();
