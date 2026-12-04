const GR='grinch.png';
const $=i=>document.getElementById(i),NS='xmlns="http://www.w3.org/2000/svg"';
const U=s=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);
const wait=ms=>new Promise(r=>setTimeout(r,ms)),rnd=Math.random;
const OY=60,VW=400,VH=620,GH=100;
const COL=['#ff4fa3','#35e0ff','#ffe14d','#b46bff','#ff5a5a','#5cff9d','#ff9a3d','#6aa8ff'];
const STEPS=[[150,490],[262,445],[140,388],[265,335],[150,282],[248,230],[165,182],[228,138]];
const DECOR=[[72,505],[330,500],[205,505],[80,445],[320,440],[205,418],[70,395],[330,392],[205,360],[100,330],[300,300],[205,290],[110,245],[275,262],[205,232],[240,185],[190,150],[200,110]];
const STAR=[200,44];
const HP='M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z';
const heart=(c,f)=>`<svg ${NS} viewBox="-1.5 -1.5 27 27"><path d="${HP}" fill="${c}" fill-opacity="${f}" stroke="${c}" stroke-width="2.6" stroke-linejoin="round"/><path d="${HP}" fill="none" stroke="#fff" stroke-opacity=".92" stroke-width=".9" stroke-linejoin="round"/><path d="M6.8 6.4c-1.5.6-2.4 2-2.2 3.5" fill="none" stroke="#fff" stroke-opacity=".9" stroke-width="1.4" stroke-linecap="round"/></svg>`;
const starP=(cx,cy,R,r)=>{let p='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,d=i%2?r:R;p+=(i?'L':'M')+(cx+Math.cos(a)*d).toFixed(1)+' '+(cy+Math.sin(a)*d).toFixed(1)}return p+'Z'};
const R_=(w,x)=>200+x,L_=(w,x)=>200-x;
const tier=(a,b,w)=>{const R=x=>200+x,L=x=>200-x;return `M200 ${a}C${R(w*.15)} ${a+(b-a)*.35} ${R(w*.6)} ${a+(b-a)*.55} ${R(w)} ${b}Q${R(w*.7)} ${b+6} ${R(w*.5)} ${b-10}Q${R(w*.3)} ${b+8} 200 ${b-6}Q${L(w*.3)} ${b+8} ${L(w*.5)} ${b-10}Q${L(w*.7)} ${b+6} ${L(w)} ${b}C${L(w*.6)} ${a+(b-a)*.55} ${L(w*.15)} ${a+(b-a)*.35} 200 ${a}Z`};
const rim=(b,w)=>{const R=x=>200+x,L=x=>200-x;return `M${L(w)} ${b}Q${L(w*.7)} ${b+6} ${L(w*.5)} ${b-10}Q${L(w*.3)} ${b+8} 200 ${b-6}Q${R(w*.3)} ${b+8} ${R(w*.5)} ${b-10}Q${R(w*.7)} ${b+6} ${R(w)} ${b}`};
const BU=[[],[],[]];let HALO='';
const garland=(a,b,w,i)=>{const y0=a+(b-a)*.6,x0=200-w*.58,x1=200+w*.58,sag=(b-a)*.3;for(let q=1;q<7;q++){const t=q/7,x=(1-t)*(1-t)*x0+2*t*(1-t)*200+t*t*x1,y=(1-t)*(1-t)*y0+2*t*(1-t)*(y0+sag)+t*t*y0,c=COL[(i+q)%8];BU[(i+q)%3].push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5.5" fill="${c}" opacity=".3"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.4" fill="${c}"/><circle cx="${(x-.7).toFixed(1)}" cy="${(y-.7).toFixed(1)}" r=".9" fill="#fff"/>`)}return `<path d="M${x0} ${y0}Q200 ${y0+sag} ${x1} ${y0}" fill="none" stroke="#ffe7a0" stroke-opacity=".8" stroke-width="1.6"/>`};
const box=(x,y,w,h,c1,c2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c1}" stroke="rgba(0,0,0,.35)"/><rect x="${x+w/2-3}" y="${y}" width="6" height="${h}" fill="${c2}"/><rect x="${x}" y="${y+h/3}" width="${w}" height="5" fill="${c2}" opacity=".9"/><path d="M${x+w/2} ${y}q-9-10-12-2 4 4 12 2 8 2 12-2-3-8-12 2z" fill="${c2}"/>`;
function treeSVG(){
  BU.forEach(b=>b.length=0);let s=`<svg class="tree" ${NS} viewBox="0 0 ${VW} ${VH}"><defs><linearGradient id="tg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#43d476"/><stop offset="1" stop-color="#0f5f38"/></linearGradient><linearGradient id="tl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#001a0c" stop-opacity=".5"/><stop offset=".42" stop-color="#001a0c" stop-opacity="0"/><stop offset=".58" stop-color="#b9ffd0" stop-opacity=".1"/><stop offset="1" stop-color="#001a0c" stop-opacity=".55"/></linearGradient><linearGradient id="tk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4f3118"/><stop offset=".5" stop-color="#a06f38"/><stop offset="1" stop-color="#4f3118"/></linearGradient><linearGradient id="st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbd0"/><stop offset="1" stop-color="#ffc42e"/></linearGradient><radialGradient id="hg"><stop offset="0" stop-color="#fff0a0" stop-opacity=".95"/><stop offset="1" stop-color="#ffe98a" stop-opacity="0"/></radialGradient><linearGradient id="sn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#cfdcff"/></linearGradient></defs><g transform="translate(0 ${OY})"><ellipse cx="200" cy="554" rx="198" ry="26" fill="url(#sn)" opacity=".92"/><ellipse cx="200" cy="548" rx="150" ry="13" fill="#fff" opacity=".75"/><path d="M178 488L170 552Q200 563 230 552L222 488z" fill="url(#tk)" stroke="#3b2410" stroke-width="3"/><path d="M190 500l-3 44M206 496l2 48" stroke="#3b2410" stroke-opacity=".4" stroke-width="2"/>`;
  [[292,508,194],[228,420,168],[165,330,138],[108,240,104],[62,150,68]].forEach(([a,b,w],i)=>{s+=`<path d="${tier(a,b,w)}" fill="url(#tg)" stroke="#0a4423" stroke-width="3" stroke-linejoin="round"/><path d="${tier(a+10,b-16,w*.78)}" fill="#7dffa8" opacity=".2"/><path d="${tier(a,b,w)}" fill="url(#tl)"/><path d="${rim(b,w)}" fill="none" stroke="#0a4423" stroke-opacity=".5" stroke-width="7" stroke-linecap="round" transform="translate(0 -6)"/><path d="${rim(b,w)}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="14 5 22 6 9 7" opacity=".92" transform="translate(0 -3)"/>${garland(a,b,w,i)}`});
  s+=box(104,522,36,30,'#d11d37','#ffd86b')+box(262,527,30,24,'#2b7de0','#ffe9a0')+box(296,535,22,16,'#8f3bd6','#ffd86b');
  let rays='';for(let i=0;i<8;i++){const a=i*Math.PI/4;rays+=`<path d="M${200+Math.cos(a-.09)*20} ${48+Math.sin(a-.09)*20}L${200+Math.cos(a)*(i%2?42:56)} ${48+Math.sin(a)*(i%2?42:56)}L${200+Math.cos(a+.09)*20} ${48+Math.sin(a+.09)*20}z" fill="#fff4a8"/>`}
  HALO=`<circle cx="200" cy="50" r="58" fill="url(#hg)"/>${rays}`;
  return s+`<path d="${starP(200,48,26,11)}" fill="url(#st)" stroke="#e59a00" stroke-width="3" stroke-linejoin="round"/><path d="M200 30l5 13-5 3z" fill="#fff" opacity=".6"/></g></svg>`;
}
const stage=$('stage');let k=1,idx=0,busy=false,dir=1,P=[],hearts=[],g,gimg,gw=0,gh=0,AR=.8;
const pct=(x,y)=>[x/VW*100+'%',(y+OY)/VH*100+'%'];
function build(){
  stage.innerHTML=treeSVG();
  const lay=(c,inner,st='')=>`<svg class="lay ${c}" ${NS} viewBox="0 0 ${VW} ${VH}" style="${st}"><g transform="translate(0 ${OY})">${inner}</g></svg>`;
  stage.insertAdjacentHTML('beforeend',BU.map((b,i)=>lay('bl',b.join(''),'animation-delay:-'+i*.65+'s')).join('')+lay('halo',HALO));
  DECOR.forEach(([x,y],i)=>{const d=document.createElement('div'),c=COL[(i*3+1)%8];d.className='h d'+(i%3?' st':'');const[p,q]=pct(x,y);Object.assign(d.style,{left:p,top:q});d.style.setProperty('--c',c);d.style.setProperty('--d',(i*.37)%2.6+'s');d.innerHTML=heart(c,.3);stage.appendChild(d)});
  hearts=STEPS.map(([x,y],i)=>{const d=document.createElement('div');d.className='h s';const[p,q]=pct(x,y);Object.assign(d.style,{left:p,top:q});d.style.setProperty('--c',COL[i]);d.style.setProperty('--d',i*.3+'s');d.innerHTML=heart(COL[i],.3);stage.appendChild(d);return d});
  g=document.createElement('div');g.id='grinch';gimg=document.createElement('img');gimg.alt='Grinch';gimg.src=GR;gimg.onload=()=>{AR=gimg.naturalWidth/gimg.naturalHeight;layout()};g.appendChild(gimg);stage.appendChild(g);
  P=[[60,528],...STEPS.map(([x,y])=>[x,y-14]),[STAR[0],STAR[1]]];
  $('dots').innerHTML=STEPS.map((_,i)=>`<span style="--c:${COL[i]}">${heart(COL[i],.7)}</span>`).join('')+`<span style="--c:#ffe14d"><svg ${NS} viewBox="0 0 40 40"><path d="${starP(20,21,19,8)}" fill="#ffe14d"/></svg></span>`;
  layout();
}
function layout(){k=stage.clientWidth/VW;gh=GH*k;gw=gh*AR;g.style.height=gh+'px';g.style.width=gw+'px';put(P[idx]);hearts.forEach((h,i)=>h.classList.toggle('next',i===idx))}
const tf=(x,y,r,d)=>`translate(${x*k-gw/2}px,${(y+OY)*k-gh}px) rotate(${r}deg) scaleX(${d})`;
const put=p=>{g.style.transform=tf(p[0],p[1],0,dir)};
async function jump(){
  if(busy||idx>=P.length-1)return;busy=true;$('jump').disabled=true;g.classList.add('go');
  const a=P[idx],b=P[idx+1];if(b[0]!==a[0])dir=b[0]>a[0]?1:-1;
  const hh=Math.max(34,Math.abs(a[1]-b[1])*.5+34),fr=[];
  hearts.forEach(h=>h.classList.remove('next'));
  for(let i=0;i<=12;i++){const t=i/12;fr.push({transform:tf(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-4*hh*t*(1-t),Math.sin(t*Math.PI)*-9*dir,dir)})}
  const r0=stage.getBoundingClientRect();burst(r0.left+a[0]*k,r0.top+(a[1]+OY)*k,6,2.5,true);
  await g.animate(fr,{duration:700,easing:'cubic-bezier(.4,0,.6,1)'}).finished;
  idx++;put(P[idx]);g.classList.remove('go');
  gimg.animate([{transform:'scaleY(.8) scaleX(1.1)'},{transform:'none'}],{duration:240,easing:'ease-out'});
  const r=stage.getBoundingClientRect(),px=r.left+P[idx][0]*k,py=r.top+(P[idx][1]+OY)*k;
  $('dots').children[idx-1].classList.add('on');
  if(idx<=STEPS.length){hearts[idx-1].classList.add('lit');if(idx<STEPS.length)hearts[idx].classList.add('next');burst(px,py,14,3.8,true)}
  if(idx===P.length-1)finale();else{busy=false;$('jump').disabled=false}
}
$('jump').onclick=jump;
addEventListener('keydown',e=>{if(e.key===' '&&!$('gift').classList.contains('on')){e.preventDefault();jump()}});
/* ---- background ---- */
const bg=$('bg'),bx=bg.getContext('2d'),fx=$('fx'),fc=fx.getContext('2d');let W,H,D;
const hy=(x,b,a,f,ph)=>H-b-Math.sin(x*f*3+ph)*a-Math.sin(x*f*7+ph)*a*.15;
function size(){
  D=Math.min(devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;bg.width=W*D;bg.height=H*D;fx.width=W;fx.height=H;bx.setTransform(D,0,0,D,0,0);
  let gr=bx.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#03051a');gr.addColorStop(.45,'#0f1a4a');gr.addColorStop(.8,'#34287a');gr.addColorStop(1,'#7a3a8a');bx.fillStyle=gr;bx.fillRect(0,0,W,H);
  for(let i=0;i<Math.min(170,W*H/5500);i++){bx.fillStyle='rgba(255,248,230,'+(.25+rnd()*.75)+')';const r=rnd()*1.5+.4;bx.fillRect(rnd()*W,rnd()*H*.78,r,r)}
  const mx=W*.16,my=104,mr=Math.min(W,H)*.05+15;let rg=bx.createRadialGradient(mx,my,mr*.5,mx,my,mr*5);rg.addColorStop(0,'rgba(255,240,200,.45)');rg.addColorStop(1,'rgba(255,240,200,0)');bx.fillStyle=rg;bx.fillRect(mx-mr*5,my-mr*5,mr*10,mr*10);
  rg=bx.createRadialGradient(mx-mr*.3,my-mr*.3,mr*.1,mx,my,mr);rg.addColorStop(0,'#fffbee');rg.addColorStop(1,'#f0dcb0');bx.fillStyle=rg;bx.beginPath();bx.arc(mx,my,mr,0,7);bx.fill();
  bx.fillStyle='rgba(200,175,130,.4)';[[-.35,-.2,.2],[.3,.15,.24],[-.1,.45,.13]].forEach(c=>{bx.beginPath();bx.arc(mx+c[0]*mr,my+c[1]*mr,c[2]*mr,0,7);bx.fill()});
  for(let i=0;i<16;i++){const x=rnd()*W,y=H*(.5+rnd()*.5),r=16+rnd()*42,c=COL[i%8];rg=bx.createRadialGradient(x,y,0,x,y,r);rg.addColorStop(0,c+'33');rg.addColorStop(1,c+'00');bx.fillStyle=rg;bx.fillRect(x-r,y-r,r*2,r*2)}
  const L=[['#27307f',118,30,.006,0],['#171e63',74,20,.008,2]];
  L.forEach(([c,b,a,f,ph],j)=>{bx.fillStyle=c;bx.beginPath();bx.moveTo(0,H);for(let x=0;x<=W;x+=8)bx.lineTo(x,hy(x,b,a,f,ph));bx.lineTo(W,H);bx.fill();
    if(j){for(let x=8;x<W;x+=22+rnd()*26){const y=hy(x,b,a,f,ph)+5,hh=20+rnd()*26;bx.fillStyle='#0b1440';bx.beginPath();bx.moveTo(x,y-hh);bx.lineTo(x+hh*.34,y);bx.lineTo(x-hh*.34,y);bx.fill();bx.fillStyle='rgba(255,255,255,.55)';bx.beginPath();bx.moveTo(x,y-hh);bx.lineTo(x+hh*.14,y-hh*.62);bx.lineTo(x-hh*.14,y-hh*.62);bx.fill()}
      const cx=W>600?W*.84:W*.86,cy=hy(cx,b,a,f,ph)+3;bx.fillStyle='#10163f';bx.fillRect(cx-22,cy-26,44,26);bx.beginPath();bx.moveTo(cx-28,cy-26);bx.lineTo(cx,cy-46);bx.lineTo(cx+28,cy-26);bx.fill();bx.fillRect(cx+10,cy-50,7,14);bx.fillStyle='#fff';bx.beginPath();bx.moveTo(cx-28,cy-26);bx.lineTo(cx,cy-46);bx.lineTo(cx+28,cy-26);bx.lineTo(cx+22,cy-26);bx.lineTo(cx,cy-40);bx.lineTo(cx-22,cy-26);bx.fill();
      bx.shadowColor='#ffb347';bx.shadowBlur=14;bx.fillStyle='#ffd36b';bx.fillRect(cx-14,cy-19,9,9);bx.fillRect(cx+4,cy-19,9,9);bx.shadowBlur=0}});
  gr=bx.createLinearGradient(0,H-60,0,H);gr.addColorStop(0,'#f4f8ff');gr.addColorStop(1,'#a9b9ea');bx.fillStyle=gr;bx.beginPath();bx.moveTo(0,H);for(let x=0;x<=W;x+=8)bx.lineTo(x,hy(x,38,10,.009,1));bx.lineTo(W,H);bx.fill();
  fc.setTransform(1,0,0,1,0,0);flakes=Array.from({length:Math.min(45,W/9)},()=>({x:rnd()*W,y:rnd()*H,r:rnd()*2+1,vy:rnd()*.7+.3,p:rnd()*6}));
  const tw=$('twinkles');tw.innerHTML='';for(let i=0;i<10;i++){const e=document.createElement('i');e.className='tw';Object.assign(e.style,{left:rnd()*100+'%',top:rnd()*55+'%',animationDelay:rnd()*3+'s',width:6+rnd()*8+'px',height:6+rnd()*8+'px'});tw.appendChild(e)}
  if(g)layout();
}
const bake=(src,w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const i=new Image();i.onload=()=>c.getContext('2d').drawImage(i,0,0,w,h);i.src=src;return c};
const mk=(w,f)=>{const c=document.createElement('canvas');c.width=c.height=w;f(c.getContext('2d'),w);return c};
const SP=[...COL.map(c=>bake(U(heart(c,.95)),36,36)),bake(U(`<svg ${NS} viewBox="0 0 40 40"><path d="${starP(20,21,19,8)}" fill="#ffe46b"/></svg>`),36,36),bake(U(`<svg ${NS} viewBox="0 0 40 40"><g stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M20 3v34M5 11l30 18M35 11L5 29"/></g></svg>`),36,36)];
const CF=COL.map(c=>mk(24,(x)=>{x.fillStyle=c;x.fillRect(8,1,8,22)}));
const DOTS=COL.map(c=>mk(32,(x,w)=>{const r=x.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,'#fff');r.addColorStop(.25,c);r.addColorStop(1,c+'00');x.fillStyle=r;x.fillRect(0,0,w,w)}));
const DOT=mk(16,(x)=>{const r=x.createRadialGradient(8,8,0,8,8,8);r.addColorStop(0,'#fff');r.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=r;x.fillRect(0,0,16,16)});
let parts=[],flakes=[],rain=false;
const pick=a=>a[Math.floor(rnd()*a.length)];
function burst(x,y,n,s0,small){for(let i=0;i<n;i++){const a=rnd()*6.283,s=rnd()*s0+2,cf=!small&&rnd()<.4;parts.push({s:cf?pick(CF):pick(SP),x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-2,g:.1,dr:1,r:rnd()*6,vr:(rnd()-.5)*(cf?.3:.16),z:small?13:cf?18:20+rnd()*16,l:1,d:small?.03:.008+rnd()*.005})}}
function firework(x,y){const ci=Math.floor(rnd()*8);for(let i=0;i<30;i++){const a=i/30*6.283,s=rnd()*3+3.2;parts.push({s:DOTS[(ci+(i%3))%8],t:1,x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,g:.045,dr:.97,r:0,vr:0,z:20,l:1,d:.012})}}
function frame(){
  fc.setTransform(1,0,0,1,0,0);fc.clearRect(0,0,W,H);fc.globalAlpha=.8;
  for(const f of flakes){f.y+=f.vy;f.x+=Math.sin(f.p+f.y/60)*.4;if(f.y>H+5){f.y=-5;f.x=rnd()*W}fc.drawImage(DOT,f.x,f.y,f.r*2.5,f.r*2.5)}
  if(rain&&parts.length<36&&rnd()<.14)parts.push({s:pick(rnd()<.3?CF:SP),x:rnd()*W,y:-30,vx:(rnd()-.5)*.8,vy:rnd()*1.1+.9,g:0,dr:1,r:0,vr:(rnd()-.5)*.05,z:22,l:1,d:0});
  let n=0;for(const p of parts){p.vy+=p.g;p.vx*=p.dr;if(p.dr<1)p.vy*=p.dr;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;p.l-=p.d;if(p.l<=0||p.y>H+40)continue;parts[n++]=p;
    const c=Math.cos(p.r),s=Math.sin(p.r);fc.setTransform(c,s,-s,c,p.x,p.y);fc.globalAlpha=Math.min(1,p.l);
    if(p.t){fc.globalCompositeOperation='lighter';fc.drawImage(p.s,-p.z/2,-p.z/2,p.z,p.z);fc.globalCompositeOperation='source-over'}
    else fc.drawImage(p.s,-p.z/2,-p.z/2,p.z,p.z)}
  parts.length=n;fc.globalAlpha=1;requestAnimationFrame(frame)
}
/* ---- finale ---- */
async function finale(){
  $('jump').style.display='none';stage.classList.add('on');
  const r=stage.getBoundingClientRect();$('flash').classList.add('on');burst(r.left+STAR[0]*k,r.top+(STAR[1]+OY)*k,60,10);
  [0,1,2,3,4,5].forEach(i=>setTimeout(()=>firework(W*(.15+rnd()*.7),H*(.12+rnd()*.4)),250+i*300));
  setTimeout(()=>burst(W/2,H*.45,50,12),900);rain=true;
  $('banner').classList.add('show');await wait(2700);
  $('gift').classList.add('on');
}
$('gbox').onclick=()=>{const gf=$('gift');if(gf.classList.contains('opened'))return;gf.classList.add('opened');$('flash').classList.remove('on');void $('flash').offsetWidth;$('flash').classList.add('on');burst(W/2,H*.45,60,11);firework(W*.3,H*.3);firework(W*.7,H*.3)};
$('bLetter').onclick=()=>$('letter').classList.add('on');
$('close').onclick=()=>$('letter').classList.remove('on');
const msgs=['Ainda está trancada. Um dia a chave aparece.','Calma, coração. Ainda não é hora.','Está bloqueada por enquanto, mas vale a espera.'];let mi=0;
$('bRing').onclick=()=>{const b=$('bRing');b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');$('toast').textContent=msgs[mi++%msgs.length]};
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(size,150)});
size();build();requestAnimationFrame(frame);
