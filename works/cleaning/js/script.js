'use strict';
(()=>{
const $=s=>document.querySelector(s);
const types=[{n:'Підтримуюча',d:'35 ₴/м²',r:35,s:1},{n:'Генеральна',d:'60 ₴/м²',r:60,s:1.8},{n:'Після ремонту',d:'85 ₴/м²',r:85,s:2.5}];
const extras=[['Миття вікон',400],['Всередині холодильника',300],['Духовка і витяжка',350],['Балкон',250],['Прасування, 1 год',200],['Хімчистка дивана',900]];
const freqs=[{n:'Разово',d:'без знижки',k:0},{n:'Раз на 2 тижні',d:'−10%',k:.1},{n:'Щотижня',d:'−15%',k:.15}];
let ty=0,fr=0,total=0,shown=0;
const seg=(el,arr,cur,cb)=>{el.innerHTML=arr.map((t,i)=>`<button type="button" aria-pressed="${i===cur}">${t.n}<small>${t.d}</small></button>`).join('');[...el.children].forEach((b,i)=>b.addEventListener('click',()=>{[...el.children].forEach(x=>x.setAttribute('aria-pressed',x===b));cb(i)}))};
seg($('#type'),types,ty,i=>{ty=i;calc()});seg($('#freq'),freqs,fr,i=>{fr=i;calc()});
$('#ex').innerHTML=extras.map((e,i)=>`<label><input type="checkbox" id="ex${i}">${e[0]}<small>+${e[1]}</small></label>`).join('');
$('#ex').addEventListener('change',()=>calc());
const area=$('#area');area.addEventListener('input',()=>calc());
const fmt=n=>Math.round(n).toLocaleString('uk-UA')+' ₴';
const anim=to=>{const from=shown,t0=performance.now();const st=t=>{const k=Math.min((t-t0)/400,1);shown=from+(to-from)*(1-(1-k)**3);$('#price').textContent=fmt(shown);if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)};
const calc=()=>{const a=+area.value,t=types[ty];$('#areaO').textContent=a+' м²';
 const on=extras.filter((e,i)=>$('#ex'+i).checked);const ex=on.reduce((s,e)=>s+e[1],0);const full=Math.max(a*t.r+ex,900);total=full*(1-freqs[fr].k);
 anim(total);$('#price').textContent=fmt(total);$('#old').textContent=freqs[fr].k?fmt(full):'';
 const hours=(a/22)*t.s+on.length*.6;const crew=Math.max(1,Math.min(4,Math.ceil(hours/4)));
 $('#dur').textContent=`≈ ${Math.max(2,Math.round(hours/crew*2)/2).toString().replace('.',',')} год`;$('#crew').textContent=crew===1?'1 клінер':`${crew} клінери`};
calc();
const C={'Кухня':['Миємо фасади й ручки шаф','Знежирюємо плиту і фартух','Чистимо мийку і змішувач','Протираємо техніку зовні','Миємо підлогу і плінтуси','Виносимо сміття'],
 'Ванна':['Прибираємо наліт з плитки','Дезінфікуємо унітаз','Миємо ванну або душову','Поліруємо дзеркала і хром','Чистимо шви плитки','Миємо підлогу'],
 'Кімнати':['Пилососимо килими й меблі','Витираємо пил з усіх поверхонь','Миємо дзеркала і скло','Застеляємо ліжко','Протираємо вимикачі й двері','Миємо підлогу і плінтуси']};
const keys=Object.keys(C);
$('#tabs').innerHTML=keys.map((k,i)=>`<button aria-pressed="${i===0}">${k}</button>`).join('');
const showT=k=>{$('#items').innerHTML=C[k].map((x,i)=>`<li style="animation-delay:${i*50}ms"><i>✓</i>${x}</li>`).join('')};
[...$('#tabs').children].forEach((b,i)=>b.addEventListener('click',()=>{[...$('#tabs').children].forEach(x=>x.setAttribute('aria-pressed',x===b));showT(keys[i])}));
showT(keys[0]);
const md=$('#md');const pad=n=>String(n).padStart(2,'0');const d=new Date();d.setDate(d.getDate()+1);$('#mDate').value=`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
$('#order').addEventListener('click',()=>{$('#mSum').textContent=`${types[ty].n}, ${area.value} м², ${freqs[fr].n.toLowerCase()}: ${fmt(total)}`;md.classList.add('on');setTimeout(()=>$('#mName').focus(),50)});
$('#mX').addEventListener('click',()=>md.classList.remove('on'));
md.addEventListener('click',e=>{if(e.target===md)md.classList.remove('on')});document.addEventListener('keydown',e=>{if(e.key==='Escape')md.classList.remove('on')});
$('#mf').addEventListener('submit',e=>{e.preventDefault();const n=$('#mName'),p=$('#mTel');[n,p].forEach(x=>x.style.borderColor=x.value.trim()?'':'#e0301e');if(!n.value.trim()||!p.value.trim())return;
 const f=$('#mf');f.textContent='';const h=document.createElement('h3');h.style.fontSize='26px';h.textContent=`Дякуємо, ${n.value.trim()}!`;const pp=document.createElement('p');pp.style.color='var(--mute)';pp.textContent='Це демо-форма, тож заявка нікуди не надіслана.';const b=document.createElement('button');b.type='button';b.className='btn b';b.textContent='Закрити';b.onclick=()=>md.classList.remove('on');f.append(h,pp,b)});
})();
