{
const $=i=>document.getElementById(i),nav=$('nav'),menu=$('menu');
const shut=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded',false);nav.querySelectorAll('details').forEach(d=>d.open=false)};
menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open')));
document.addEventListener('click',e=>{if(e.target.closest('nav a')||!e.target.closest('header'))shut();else nav.querySelectorAll('details').forEach(d=>{if(!d.contains(e.target))d.open=false})});
document.addEventListener('keydown',e=>e.key==='Escape'&&shut());
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// a small truck follows your scroll in the header; the four steps play as you scroll through them
const trips=[...document.querySelectorAll('.journey')].map(el=>({el,li:[...el.querySelectorAll('.js li')],sc:[...el.querySelectorAll('.sc')],lane:el.querySelector('.lane'),at:-1}));
trips.forEach(t=>t.el.classList.toggle('live',!calm));
const setStep=(t,n)=>{if(t.at===n)return;t.at=n;t.li.forEach((l,i)=>{l.classList.toggle('on',i===n);l.classList.toggle('done',i<n);l.firstElementChild.setAttribute('aria-expanded',i===n)});t.sc.forEach((s,i)=>s.classList.toggle('on',i===n))};
const move=(t,q)=>{const v=t.lane.lastElementChild,x=q*(t.lane.clientWidth-v.getBoundingClientRect().width);v.style.transform=`translateX(${x}px)`;t.lane.firstElementChild.style.width=x+'px'};
const span=t=>t.el.offsetHeight-innerHeight,pinned=t=>!calm&&getComputedStyle(t.el.firstElementChild).position==='sticky';
let due=0;const roll=()=>{due=0;const m=document.documentElement,p=Math.min(1,scrollY/Math.max(1,m.scrollHeight-innerHeight)),g=$('prog');g.children[0].style.width=p*100+'%';g.children[1].style.transform=`translateX(${p*innerWidth-54}px)`;
trips.forEach(t=>{const r=t.el.getBoundingClientRect();if(!r.width||calm)return;if(pinned(t)){const q=Math.min(1,Math.max(0,-r.top/span(t)));setStep(t,Math.min(3,Math.floor(q*4)));move(t,q)}else if(!t.hand){const q=Math.min(1,Math.max(0,(innerHeight-r.top)/(r.height+innerHeight*.4)));setStep(t,Math.min(3,Math.floor(q*4)));move(t,q)}})};
trips.forEach(t=>{setStep(t,0);t.li.forEach((l,i)=>l.firstElementChild.addEventListener('click',()=>{if(pinned(t))scrollTo({top:t.el.getBoundingClientRect().top+scrollY+span(t)*(i+.5)/4,behavior:'smooth'});else{t.hand=true;setStep(t,i);move(t,(i+.5)/4)}}))});
const ask=()=>{if(!due)due=requestAnimationFrame(roll)};addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);addEventListener('hashchange',ask);roll();
if($('deal')){
// sky and horn
const hero=$('hero'),tb=[...document.querySelectorAll('.dash [data-t]')];
tb.forEach(b=>b.addEventListener('click',()=>{hero.dataset.time=b.dataset.t;tb.forEach(x=>x.setAttribute('aria-pressed',x===b))}));
if(!calm)hero.querySelector('.rig').animate([{translate:'-110vw 0'},{translate:'0 0'}],{duration:1900,easing:'cubic-bezier(.12,.75,.25,1)'});
let ac;$('horn').addEventListener('click',()=>{const rig=hero.querySelector('.rig');rig.classList.remove('honk');rig.getBoundingClientRect();rig.classList.add('honk');setTimeout(()=>rig.classList.remove('honk'),900);
try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();const t=ac.currentTime,g=ac.createGain(),f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=1100;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16,t+.06);g.gain.setValueAtTime(.16,t+.7);g.gain.linearRampToValueAtTime(0,t+.95);f.connect(g).connect(ac.destination);[147,185,220,294].forEach(h=>{const o=ac.createOscillator();o.type='sawtooth';o.frequency.value=h;o.connect(f);o.start(t);o.stop(t+1)})}catch{}});
// example negotiations
const usd=n=>'$'+n.toLocaleString('en-US'),D=[['Dallas, TX to Atlanta, GA','Dry van, 781 loaded miles, 38,000 lb',781,1950,2450,2300],['Fresno, CA to Phoenix, AZ','Reefer, 590 loaded miles, 41,000 lb',590,1600,2100,1950],['Gary, IN to Nashville, TN','Flatbed, 445 loaded miles, 46,000 lb',445,1150,1650,1480]];
const li=[...$('deal').children];let tm,di=0;
const play=()=>{clearInterval(tm);const d=D[di];$('dl').textContent=d[0];$('di').textContent=d[1];[usd(d[3]),usd(d[4]),usd(d[5]),'$'+(d[5]/d[2]).toFixed(2)+' a mile'].forEach((x,i)=>li[i].querySelector('b').textContent=x);if(calm)return;let n=1;const draw=()=>li.forEach((l,i)=>l.classList.toggle('off',i>=n));draw();tm=setInterval(()=>{n++;draw();if(n>=li.length)clearInterval(tm)},1100)};
$('again').addEventListener('click',()=>{di=(di+1)%D.length;play()});play();
// negotiation game: the broker has a hidden limit and three points of patience
const G=[['Memphis, TN to Orlando, FL','Dry van',830,1900,2350,2700],['Laredo, TX to Kansas City, MO','Reefer',930,2150,2600,3050],['Savannah, GA to Louisville, KY','Flatbed',690,1700,2100,2500],['Salt Lake City, UT to Portland, OR','Dry van',765,1650,2000,2400]];
let gi=0,offer,open,limit,mood,L;const log=$('glog'),acts=$('gacts'),pips=[...document.querySelectorAll('.mood i')];
const down=()=>log.scrollTop=log.scrollHeight;
const say=(t,c='')=>{const p=document.createElement('p');p.className=c;p.textContent=t;log.append(p);down();return p};
const btn=(t,fn,c='')=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.className=c;b.addEventListener('click',fn);acts.append(b)};
const paint=()=>{$('goffer').innerHTML=`${usd(offer)}<small>$${(offer/L[2]).toFixed(2)} a mile</small>`;pips.forEach((x,i)=>x.classList.toggle('on',i<mood))};
const end=(h,...t)=>{const p=say('','end'),b=document.createElement('b');b.textContent=h;p.append(b,...t);down();acts.innerHTML='';btn('Try another load',()=>{gi=(gi+1)%G.length;start();acts.querySelector('button').focus()},'yes')};
const finish=rate=>{offer=rate;paint();const up=rate-open,gap=limit-rate;end(`Booked at ${usd(rate)}`,up?`You raised it by ${usd(up)}. `:'You took the first offer. ',gap>0?`The broker would have paid ${usd(limit)}, so ${usd(gap)} stayed on the table.`:'That was the most this broker could pay. Well played.')};
const walk=()=>{say('I will pass on this one. Thanks for your time.','me');end('You walked away',`Sometimes that is the right call. This broker could have paid ${usd(limit)}.`)};
const opts=()=>{acts.innerHTML='';btn(`Accept ${usd(offer)}`,()=>{say(`${usd(offer)} works. Send the rate confirmation.`,'me');finish(offer)},'yes');if(mood>0)[100,250,450].forEach(a=>btn(`Ask ${usd(offer+a)}`,()=>counter(offer+a)));else btn('Walk away',walk)};
const counter=r=>{say(`I need ${usd(r)} to move this one.`,'me');acts.innerHTML='';setTimeout(()=>{
if(r<=limit&&(r>=limit-150||mood<3)){say(`Fine, ${usd(r)}. You drive a hard bargain.`);return finish(r)}
const wild=r>limit*1.12;mood=Math.max(0,mood-(wild?2:1));offer=Math.min(limit,Math.max(offer,Math.round((offer+(Math.min(r,limit)-offer)*.5)/25)*25));
say(mood===0?`${usd(offer)} is my final offer. Take it or leave it.`:wild?`${usd(r)}? That is far too high. I can do ${usd(offer)}.`:`I cannot do ${usd(r)}. How about ${usd(offer)}?`);paint();opts();acts.querySelector('button').focus({preventScroll:true})},calm?0:650)};
const start=()=>{L=G[gi];open=offer=L[3];limit=Math.round((L[4]+Math.random()*(L[5]-L[4]))/25)*25;mood=3;log.innerHTML='';$('glane').textContent=L[0];$('ginfo').textContent=`${L[1]}, ${L[2]} miles`;paint();say(`I have a ${L[1].toLowerCase()} load, ${L[0]}. It pays ${usd(offer)}. Do you want it?`);opts()};start();
const T=[...$('tabs').children],pick=i=>T.forEach((b,j)=>{b.setAttribute('aria-selected',i===j);b.tabIndex=i===j?0:-1;$(b.getAttribute('aria-controls')).hidden=i!==j});
T.forEach((b,i)=>{b.addEventListener('click',()=>pick(i));b.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const n=(i+d+T.length)%T.length;pick(n);T[n].focus()}})});
}
// cards lean toward the pointer
if(!calm&&matchMedia('(hover:hover)').matches)document.querySelectorAll('.svc a,.plans>div,.offer').forEach(c=>{c.classList.add('tilt');c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(800px) rotateX(${-y*9}deg) rotateY(${x*9}deg)`});c.addEventListener('pointerleave',()=>c.style.transform='')});
// money figures count up the first time they are seen
if(!calm){const seen=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;seen.unobserve(e.target);const m=e.target.textContent.match(/^(\D*)([\d,]+)(.*)$/);if(!m)return;const n=+m[2].replace(/,/g,''),t0=performance.now(),f=t=>{const k=Math.min(1,(t-t0)/1100);e.target.textContent=k<1?m[1]+Math.round(n*(1-(1-k)**3)).toLocaleString('en-US')+m[3]:m[0];if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}),{threshold:.6});document.querySelectorAll('.money b,.plans .p').forEach(x=>seen.observe(x))}
if($('usmap')){
const C=[...document.querySelectorAll('.city')].map(g=>({g,n:$('base').options[g.dataset.c].text,x:+g.dataset.x,y:+g.dataset.y,lo:g.dataset.lo*Math.PI/180,la:g.dataset.la*Math.PI/180}));
const dist=(a,b)=>7918*Math.asin(Math.sqrt(Math.sin((b.la-a.la)/2)**2+Math.cos(a.la)*Math.cos(b.la)*Math.sin((b.lo-a.lo)/2)**2));
const base=i=>{const a=C[i],to=C.filter(c=>c!==a).map(c=>({c,d:dist(a,c)})).filter(o=>o.d>200).sort((p,q)=>p.d-q.d).slice(0,5);
C.forEach(c=>{c.g.classList.toggle('on',c===a);c.g.classList.toggle('to',to.some(o=>o.c===c))});
$('arcs').innerHTML=to.map((o,k)=>{const c=o.c,d=`M${a.x} ${a.y}Q${(a.x+c.x)/2} ${(a.y+c.y)/2-Math.hypot(a.x-c.x,a.y-c.y)*.22} ${c.x} ${c.y}`;return `<path class="arc" pathLength="1" style="animation-delay:${k*.12}s" d="${d}"/>`+(calm?'':`<g><path d="M-15-8H5V7H-15zM7-4H14L18 2V7H7z" fill="#e8bc55" stroke="#062c3a" stroke-width="1.500"/><animateMotion dur="${(2.500+o.d/260).toFixed(1)}s" begin="0s" repeatCount="indefinite" rotate="auto" path="${d}"/></g>`)}).join('')+`<circle class="ping" cx="${a.x}" cy="${a.y}" r="9"/>`;
$('lanes').innerHTML=to.map((o,k)=>{const h=Math.round(o.d*1.17/55);return `<li style="animation-delay:${k*.07}s"><b>${o.c.n}</b><span>about ${h} hours, ${h>11?Math.ceil(h/11)+' days':'1 day'}</span></li>`}).join('')};
C.forEach((c,i)=>c.g.addEventListener('click',()=>{$('base').value=i;base(i)}));$('base').addEventListener('change',()=>base(+$('base').value));base(+$('base').value);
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
$('out').value=m;$('wa').href='https://wa.me/923706750865?text='+encodeURIComponent(m);$('em').href='mailto:usman@loadbookers.com?subject='+encodeURIComponent('Carrier setup')+'&body='+encodeURIComponent(m);$('cp').textContent='Copy message';$('cf').hidden=true;$('done').hidden=false;$('done').focus()});
$('ed').addEventListener('click',()=>{$('done').hidden=true;$('cf').hidden=false;$('f-name').focus()});
$('cp').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('out').value);$('cp').textContent='Copied'}catch{$('out').select();$('cp').textContent='Press Ctrl+C to copy'}});
}
}
