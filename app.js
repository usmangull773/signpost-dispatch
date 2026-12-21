{
const $=i=>document.getElementById(i),nav=$('nav'),menu=$('menu');
const shut=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded',false);nav.querySelectorAll('details').forEach(d=>d.open=false)};
menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open')));
document.addEventListener('click',e=>{if(e.target.closest('nav a')||!e.target.closest('header'))shut();else nav.querySelectorAll('details').forEach(d=>{if(!d.contains(e.target))d.open=false})});
document.addEventListener('keydown',e=>e.key==='Escape'&&shut());
if($('deal')){
const li=[...$('deal').children],still=matchMedia('(prefers-reduced-motion:reduce)').matches;let tm;
const play=()=>{clearInterval(tm);if(still)return;let n=1;const draw=()=>li.forEach((l,i)=>l.classList.toggle('off',i>=n));draw();tm=setInterval(()=>{n++;draw();if(n>=li.length)clearInterval(tm)},1500)};
$('again').addEventListener('click',play);play();
const T=[...$('tabs').children],pick=i=>T.forEach((b,j)=>{b.setAttribute('aria-selected',i===j);b.tabIndex=i===j?0:-1;$(b.getAttribute('aria-controls')).hidden=i!==j});
T.forEach((b,i)=>{b.addEventListener('click',()=>pick(i));b.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const n=(i+d+T.length)%T.length;pick(n);T[n].focus()}})});
}
if($('loadcalc')){
const usd=(n,d=0)=>(n<0?'-$':'$')+Math.abs(n).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
const make=(box,p,F,run)=>{$(box).innerHTML=F.map(([l,v,a,b,s],i)=>`<div class="fld"><label for="${p}n${i}">${l}</label><input type="number" id="${p}n${i}" value="${v}" min="${a}" max="${b}" step="any" inputmode="decimal"><input type="range" id="${p}r${i}" value="${v}" min="${a}" max="${b}" step="${s}" aria-label="${l}"></div>`).join('');
const go=()=>run(F.map((_,i)=>Math.max(0,+$(p+'n'+i).value||0)));$(box).addEventListener('input',e=>{const m=e.target.id.match(/^(\w)([nr])(\d)$/);$(m[1]+(m[2]==='n'?'r':'n')+m[3]).value=e.target.value;go()});go()};
const bars=(p,v,t)=>v.forEach((x,i)=>{$(p+'b'+i).style.width=Math.max(0,x)/t*100+'%'});
make('loadcalc','a',[['Load pays ($)',2300,300,8000,50],['Loaded miles',781,50,3000,1],['Empty miles to pickup',45,0,500,5],['Miles per gallon',6.5,4,20,.1],['Diesel price ($ per gallon)',3.8,2,7,.05],['Dispatch fee (%)',6,0,15,.5]],([r,l,d,g,f,c])=>{const mi=l+d,gas=g?mi/g*f:0,cut=r*c/100,left=r-gas-cut;$('aout').textContent=usd(mi?left/mi:0,2);bars('a',[left,gas,cut],Math.max(r,gas+cut)||1);[left,gas,cut].forEach((x,i)=>$('ao'+i).textContent=usd(x))});
make('costcalc','c',[['Truck and trailer payment ($ a month)',2200,0,6000,50],['Insurance ($ a month)',1200,0,4000,50],['Other fixed costs ($ a month)',500,0,3000,25],['Miles a month, empty included',9000,1000,15000,100],['Diesel price ($ per gallon)',3.8,2,7,.05],['Miles per gallon',6.5,4,20,.1],['Repairs and tires ($ a mile)',.2,0,1,.01],['Your own pay ($ a mile)',.6,0,1.5,.01]],([t,n,o,m,f,g,rep,pay])=>{const fix=m?(t+n+o)/m:0,gas=g?f/g:0,v=[fix,gas,rep,pay],s=v.reduce((a,b)=>a+b,0);$('cout').textContent=usd(s,2);bars('c',v,s||1);v.forEach((x,i)=>$('co'+i).textContent=usd(x,2))});
}
if($('fq')){const Q=[...document.querySelectorAll('#fl details')];$('fq').addEventListener('input',()=>{const s=$('fq').value.trim().toLowerCase();let n=0;Q.forEach(d=>{const ok=d.textContent.toLowerCase().includes(s);d.hidden=!ok;n+=ok});$('fz').hidden=n>0})}
if($('cf')){
$('cf').addEventListener('submit',e=>{e.preventDefault();const t=[['Name','name'],['Company','co'],['Phone','tel'],['Email','mail'],['MC / USDOT','mc'],['Equipment','eq'],['Trucks','num'],['Factoring','fac'],['Details','msg']].map(([l,k])=>[l,$('f-'+k).value.trim()]).filter(x=>x[1]).map(x=>x.join(': ')).join('\n'),m='New carrier setup\n'+t;
$('out').value=m;$('wa').href='https://wa.me/15550100142?text='+encodeURIComponent(m);$('em').href='mailto:dispatch@example.com?subject='+encodeURIComponent('Carrier setup')+'&body='+encodeURIComponent(m);$('cp').textContent='Copy message';$('cf').hidden=true;$('done').hidden=false;$('done').focus()});
$('ed').addEventListener('click',()=>{$('done').hidden=true;$('cf').hidden=false;$('f-name').focus()});
$('cp').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('out').value);$('cp').textContent='Copied'}catch{$('out').select();$('cp').textContent='Press Ctrl+C to copy'}});
}
}
