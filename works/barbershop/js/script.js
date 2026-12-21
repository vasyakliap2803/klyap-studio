'use strict';
(()=>{
const $=s=>document.querySelector(s);
const nav=$('#nav');const sc=()=>nav.classList.toggle('s',scrollY>40);addEventListener('scroll',sc,{passive:true});sc();
const svcs=[['Чоловіча стрижка','Машинка і ножиці, миття, укладка',550,'45 хв'],['Skin fade','Плавний перехід до нуля, контур бритвою',650,'60 хв'],['Стрижка і борода','Повний образ за один візит',850,'75 хв'],['Моделювання бороди','Форма, контур, гарячий рушник, олія',400,'30 хв'],['Королівське гоління','Небезпечна бритва, три рушники, бальзам',600,'45 хв'],['Батько і син','Дві стрижки, для сина до 12 років',900,'80 хв'],['Камуфляж сивини','Тонування, що виглядає природно',450,'25 хв']];
$('#svcList').innerHTML=svcs.map(s=>`<div class="row"><h3>${s[0]}<span>${s[3]}</span></h3><small>${s[1]}</small><span class="p">${s[2]} ₴</span></div>`).join('');
$('#fSvc').innerHTML=svcs.map((s,i)=>`<option value="${i}">${s[0]} — ${s[2]} ₴</option>`).join('');
const pad=n=>String(n).padStart(2,'0');const t=new Date();const today=`${t.getFullYear()}-${pad(t.getMonth()+1)}-${pad(t.getDate())}`;
const fDate=$('#fDate');fDate.value=today;fDate.min=today;let slot=null;
const renderSlots=()=>{const seed=[...fDate.value].reduce((a,c)=>a+c.charCodeAt(0),0);const times=[];for(let h=10;h<21;h++)times.push(pad(h)+':00');
 $('#slots').innerHTML=times.map((x,i)=>`<button type="button" ${((seed+i*7)%5===0)?'disabled':''} aria-pressed="${x===slot}">${x}</button>`).join('');
 document.querySelectorAll('#slots button').forEach(b=>b.addEventListener('click',()=>{slot=b.textContent;renderSlots();renderSum()}))};
const renderSum=()=>{const s=svcs[$('#fSvc').value];const d=fDate.value?new Date(fDate.value+'T12:00').toLocaleDateString('uk-UA',{weekday:'long',day:'numeric',month:'long'}):'—';
 $('#sum').innerHTML=`<div><span>Послуга</span><span>${s[0]}</span></div><div><span>Майстер</span><span>${$('#fM').value}</span></div><div><span>Коли</span><span>${d}${slot?', '+slot:''}</span></div><div><span>До сплати</span><span>${s[2]} ₴</span></div>`};
fDate.addEventListener('change',()=>{slot=null;renderSlots();renderSum()});$('#fSvc').addEventListener('change',renderSum);$('#fM').addEventListener('change',renderSum);
renderSlots();renderSum();
$('#f').addEventListener('submit',e=>{e.preventDefault();const n=$('#fName'),p=$('#fTel');[n,p].forEach(x=>x.style.borderColor=x.value.trim()?'':'#c8262f');
 if(!n.value.trim()||!p.value.trim()||!slot){if(!slot)$('#slots').animate([{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'none'}],{duration:300});return}
 const ok=$('#ok');ok.textContent='';const h=document.createElement('h3');h.textContent=`Дякуємо, ${n.value.trim()}!`;const pp=document.createElement('p');pp.textContent=`Чекаємо вас о ${slot}. Це демо-форма, тож заявка нікуди не надіслана.`;ok.append(h,pp);$('#f').style.display='none';ok.classList.add('on')});
})();
