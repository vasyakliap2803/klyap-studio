'use strict';
(()=>{
const $=s=>document.querySelector(s);
const M={'Кава':['art',[['Еспресо','18 г, 30 мл, 27 секунд',45],['Капучино','класичні третини',70],['Флет вайт','подвійний шот, тонка піна',80],['Лате','на вівсяному +15 ₴',80],['Фільтр дня','V60 або батч',65]]],
 'Холодне':['ice',[['Айс-латте','еспресо, молоко, лід',85],['Колд брю','18 годин настоювання',80],['Еспресо-тонік','тонік, апельсин',90],['Лимонад','обліпиха і розмарин',85]]],
 'Не кава':['heart',[['Какао','з маршмелоу',75],['Матча лате','церемоніальна матча',95],['Чай листовий','чайник 500 мл',70]]],
 'З печі':['crois',[['Круасан','масляний, 82%',55],['Синабон','з вершковим кремом',75],['Тост з авокадо','яйце пашот',165],['Баскський чізкейк','',110]]]};
const keys=Object.keys(M);
$('#tabs').innerHTML=keys.map((k,i)=>`<button aria-pressed="${i===0}">${k}</button>`).join('');
const show=k=>{$('#items').innerHTML=M[k][1].map((x,i)=>`<div class="it" style="animation-delay:${i*50}ms"><span>${x[0]}${x[1]?`<small>${x[1]}</small>`:''}</span><b>${x[2]} ₴</b></div>`).join('');const im=$('#mImg');im.style.opacity=0;setTimeout(()=>{im.src=`img/${M[k][0]}.jpg`;im.style.opacity=1},200)};
[...$('#tabs').children].forEach((b,i)=>b.addEventListener('click',()=>{[...$('#tabs').children].forEach(x=>x.setAttribute('aria-pressed',x===b));show(keys[i])}));
show(keys[0]);
const B=[['Ефіопія Іргачеф','Квіткова, бергамот і персик. Для фільтра.',[90,40,70]],['Колумбія Уїла','Карамель, червоне яблуко, какао.',[60,65,75]],['Бразилія Серрадо','Шоколад і горіх. Основа нашого еспресо.',[30,90,60]]];
$('#bns').innerHTML=B.map(b=>`<div class="bn"><h3>${b[0]}</h3><p>${b[1]}</p>${['Кислотність','Тіло','Солодкість'].map((t,i)=>`<div class="pr"><span>${t}</span><div><i style="width:${b[2][i]}%"></i></div></div>`).join('')}</div>`).join('');
const cup='<svg viewBox="0 0 24 24"><path d="M4 8h13v5a6 6 0 01-6 6H10a6 6 0 01-6-6zM17 10h2a2.5 2.5 0 010 5h-2" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>';
const gift='<svg viewBox="0 0 24 24"><path d="M4 10h16v10H4zM2 7h20v3H2zM12 7v13" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
$('#stamps').innerHTML=[0,1,2,3,4].map(i=>`<button aria-label="Штамп ${i+1}">${cup}</button>`).join('')+`<button aria-label="Безкоштовна кава">${gift}</button>`;
const btns=[...$('#stamps').children];let n=2;
const upd=()=>{btns.slice(0,5).forEach((b,i)=>b.classList.toggle('on',i<n));$('#left').textContent=n<5?`ще ${5-n}`:'готово!';$('#lmsg').textContent=n<5?'П\'ять штампів, і наступна чашка безкоштовна.':'Шоста кава за наш рахунок. Покажіть картку бариста.'};
btns.slice(0,5).forEach((b,i)=>b.addEventListener('click',()=>{n=n===i+1?i:i+1;upd()}));upd();
const now=new Date(),h=now.getHours()+now.getMinutes()/60,we=[0,6].includes(now.getDay()),o=we?9:7.5;
$('#openNow').textContent=(h>=o&&h<21)?'Зараз відчинено, до 21:00':`Зараз зачинено, відкриємось о ${we?'9:00':'7:30'}`;
if(!(h>=o&&h<21))$('.dot').style.background='#c8a684';
})();
