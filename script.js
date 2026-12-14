const I={"entrance": "images/entrance.jpg", "club": "images/club.jpg", "salon": "images/salon.jpg", "court": "images/court.jpg", "turf": "images/turf.jpg", "gym": "images/gym.jpg", "roof": "images/roof.jpg", "room": "images/room.jpg", "exterior": "images/exterior.jpg", "pool": "images/pool.jpg", "r0": "images/r0.jpg", "r1": "images/r1.jpg", "r2": "images/r2.jpg", "r3": "images/r3.jpg"},$=i=>document.getElementById(i),C=v=>Math.min(Math.max(v,0),1),E=v=>1-(1-C(v))**3;
const R=[['Standard Royal Room',350,'King bed, 45sqm, city view, rain shower, smart TV, minibar, free WiFi. Breakfast for 2 and rooftop access.'],['Deluxe Beach View Room',480,'King bed, private balcony, beach view, bathtub and rain shower. Breakfast for 2 and a free cocktail.'],['Executive Suite',750,'85sqm with separate living room, jacuzzi and butler. Breakfast, airport pickup and VIP cabana.'],['Presidential Palace Suite',1500,'150sqm, private cabana, chef, butler and jacuzzi. All meals and luxury airport pickup.']];
$('track').innerHTML=R.map((r,i)=>`<article class="box"><div class="pic"><img data-p="r${i}" alt="${r[0]}"></div><div><h3>${r[0]}, $${r[1].toLocaleString()} a night</h3><p>${r[2]}</p><button class="btn" data-i="${i}">Book this room</button></div></article>`).join('');
const J=()=>(Math.random()-.5)*2.6,ring=(x,y,a,b,t=1.12,n=22)=>Array.from({length:n+1},(_,i)=>{const q=i/n*6.283*t-2;return[x+Math.cos(q)*a,y+Math.sin(q)*b]});
const K={line:[300,20,[[[4,12],[90,7],[200,13],[296,6]],[[60,18],[240,14]]]],oval:[200,120,[ring(100,60,94,52)]],oval2:[100,100,[ring(50,50,48,47,1.2,34)]],
sun:[100,100,[ring(50,50,18,18),...Array.from({length:8},(_,i)=>{const c=Math.cos(i*.785),s=Math.sin(i*.785);return[[50+c*28,50+s*28],[50+c*44,50+s*44]]})]],
waves:[300,44,[0,1].map(r=>Array.from({length:31},(_,i)=>[i*10,12+r*18+Math.sin(i*.9+r)*7]))],
palm:[100,120,[[[52,116],[46,80],[50,44]],[[50,44],[30,26],[8,38]],[[50,44],[38,12],[16,10]],[[50,44],[66,12],[88,14]],[[50,44],[76,30],[94,46]],[[20,116],[82,114]]]],
star:[100,100,[[[50,6],[63,40],[96,40],[68,60],[80,94],[50,72],[20,94],[32,60],[4,40],[37,40],[50,6]]]],
glass:[100,100,[[[14,14],[86,14],[50,52],[14,14]],[[50,52],[50,88]],[[28,90],[72,88]],[[62,32],[82,2]]]],
ball:[100,100,[ring(50,50,42,42),[[50,8],[46,50],[52,92]],[[8,50],[50,46],[92,52]]]],arrow:[100,100,[[[10,14],[22,56],[52,76],[86,76]],[[68,60],[88,76],[68,92]]]]};
const path=p=>p.map((q,i)=>{if(!i)return`M${q[0]+J()} ${q[1]+J()}`;const o=p[i-1];return`Q${(o[0]+q[0])/2+J()*2} ${(o[1]+q[1])/2+J()*2} ${q[0]+J()} ${q[1]+J()}`}).join('');
document.querySelectorAll('[data-k]').forEach(s=>{const[w,h,l]=K[s.dataset.k];s.setAttribute('viewBox',`0 0 ${w} ${h}`);s.setAttribute('aria-hidden','true');s.innerHTML=[0,1,2].map(v=>`<g style="display:${v?'none':'inline'}">${l.map(p=>`<path pathLength="1" stroke-dasharray="1 1" d="${path(p)}"/><path pathLength="1" stroke-dasharray="1 1" opacity=".45" d="${path(p)}"/>`).join('')}</g>`).join('')});
const words=$('words');words.innerHTML=words.textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');
const deck=$('deck');[['pool','Pool at dusk'],['exterior','The Palace'],['entrance','Arrival at night'],['roof','Rooftop'],['r3','Presidential suite'],['turf','Football court'],['club','Lounge'],['salon','Salon'],['gym','Gym'],['court','Basketball']].forEach(([k,n])=>deck.insertAdjacentHTML('beforeend',`<figure><img data-p="${k}" alt="${n}"><figcaption>${n}</figcaption></figure>`));
document.querySelectorAll('[data-p]').forEach(e=>e.src=I[e.dataset.p]);
const S=[...document.querySelectorAll('.s')],cards=[...deck.children],flat=matchMedia('(prefers-reduced-motion: reduce)').matches;
let total=0;const at=S.map(s=>{const a=total;total+=+s.dataset.l||1;return a});
let cur=scrollY/innerHeight,t0;
if(flat)document.documentElement.classList.add('flat');else{$('space').style.height=total*100+'vh';requestAnimationFrame(frame)}
function frame(now){t0??=now;cur+=(scrollY/innerHeight-cur)*.12;const intro=C((now-t0-800)/1400);
S.forEach((s,i)=>{const L=+s.dataset.l||1,u=cur-at[i],last=i==S.length-1;const en=i?C((u+.4)/.45):intro,ex=last?0:C((u-L+.4)/.4),on=(i==0||u>-.4)&&(last||u<L);
s.style.visibility=on?'visible':'hidden';if(!on)return;s.style.opacity=Math.min(i?C(en*2):1,1-ex);s.style.zIndex=i;
s.querySelectorAll('.a').forEach((el,j)=>{const k=E(en*1.7-j*.1),m=1-k,c=el.classList;el.style.opacity=k;el.style.transform=c.contains('z')?`scale(${1.25-.25*k+Math.max(u,0)*.06})`:c.contains('l')?`translateX(${-m*30}vw)`:c.contains('r')?`translateX(${m*30}vw)`:`translateY(${m*90-ex*60}px)`});
s.querySelectorAll('[data-n]').forEach(b=>b.textContent=Math.round(b.dataset.n*E(en)));
s.querySelectorAll('.k').forEach(v=>{const k=E(en*1.3-.3),boil=Math.floor(now/170)%3;[...v.children].forEach((g,n)=>g.style.display=n==boil?'inline':'none');v.style.opacity=k?1:0;v.querySelectorAll('path').forEach(p=>p.style.strokeDashoffset=1-k)});
if(i==1)words.querySelectorAll('span').forEach((w,n,all)=>w.style.opacity=.15+.85*C((u+.3)/.7*all.length-n));
if(s.id=='rooms')$('track').style.translate=`calc(${-C(u/(L-.8))*3} * (var(--cw) + 20px))`;
if(s.id=='views'){const q=C(u/(L-.8))*(cards.length-1);cards.forEach((f,j)=>{const d=j-q,b=Math.max(d,0);f.style.zIndex=50-j;f.style.transform=d<0?`translateY(${d*125}vh) rotate(${d*5}deg)`:`translateY(${-b*5.5}vh) scale(${1-b*.08})`;f.style.filter=b>.05?`blur(${Math.min(b,3)*2.5}px) brightness(${Math.max(1-b*.25,.3)})`:'none';f.style.opacity=C(3.5-d);f.style.visibility=d<-1||d>3.5?'hidden':'visible'})}});
$('bar').style.transform=`scaleX(${C(cur/(total-1))})`;requestAnimationFrame(frame)}
const go=id=>{const i=S.findIndex(s=>s.id==id);if(flat)S[i].scrollIntoView();else scrollTo({top:(at[i]+.1)*innerHeight,behavior:'smooth'})};
document.querySelectorAll('a[href^="#"]:not(#send)').forEach(a=>a.onclick=e=>{e.preventDefault();go(a.getAttribute('href').slice(1))});
R.forEach((r,i)=>$('room').add(new Option(r[0],i)));
function calc(){const r=R[$('room').value],d=(new Date($('out').value)-new Date($('in').value))/864e5;let m=`Hello Palace Hotel, I would like to book the ${r[0]} for ${$('g').value} guest(s). Payment: ${$('pay').value}.`,t='Choose your dates to see the total.';
if(d>0){const v='$'+(r[1]*d*1.1).toLocaleString('en-US',{maximumFractionDigits:2});t=`${d} night(s), including 10% tax: ${v}`;m+=` ${$('in').value} to ${$('out').value}, total ${v}.`}$('total').textContent=t;$('wa').href='https://wa.me/2347000000000?text='+encodeURIComponent(m)}
$('book').oninput=calc;calc();document.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{$('room').value=b.dataset.i;calc();go('book')});
$('send').onclick=e=>{e.currentTarget.href='mailto:reservations@palacehotel.com?subject=Website%20enquiry&body='+encodeURIComponent($('ms').value)};
