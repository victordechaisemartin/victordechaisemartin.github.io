/* Portfolio interactions. No libraries.
   1. Project illustrations (any element with data-art)
   2. Home hero: dots that settle from noise into a pattern
   3. Home timeline built from the #entries list
   4. Certification badges and about page titles that arrive on scroll
   5. Home hero: the letters of the name
   6. Home introduction: words that light up, flip and jump */
(function(){
var d=document,root=d.documentElement;root.classList.add('js');
var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function rng(s){return function(){s=(s*16807)%2147483647;return s/2147483647}}
function bump(x,c,w){return Math.exp(-Math.pow((x-c)/w,2))}
function day(h){return .07+.8*bump(h,8.6,1.7)+.5*bump(h,13,2.6)+.98*bump(h,18.2,2.3)+.3*bump(h,22,1.8)}
function glu(h){return .4+.36*bump(h,8.8,1.3)-.2*bump(h,11.6,1.2)+.44*bump(h,14,1.4)-.26*bump(h,17.3,1.5)+.3*bump(h,20.6,1.4)-.12*bump(h,3.5,2)}

/* ---------- project artwork ---------- */
function grad(id,a,b,x2,y2){return '<linearGradient id="'+id+'" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="'+x2+'" y2="'+y2+'"><stop offset="0" stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>'}
var art={
 bars:function(){var o='',n=12;for(var i=0;i<n;i++){var v=Math.min(1,day(i*2+1)),h=34+v*286;o+='<rect class="g bar" style="--i:'+i+'" x="'+(i*34)+'" y="'+(330-h).toFixed(1)+'" width="27" height="'+h.toFixed(1)+'" rx="13.5" fill="url(#ga)"/>'}
  return grad('ga','#7df9ff','#1f7bff',120,360)+o},
 curve:function(){var p=[];for(var h=0;h<=24;h+=.15)p.push((14+h*15.6).toFixed(1)+' '+(312-glu(h)*320).toFixed(1));
  return grad('gb','#ff8709','#fec5fb',0,300)+'<path d="M0 128H402M0 246H402" stroke="#7c7c6f" stroke-width="1.5"/><path class="draw" pathLength="1" d="M'+p.join('L')+'" fill="none" stroke="url(#gb)" stroke-width="36" stroke-linecap="round" stroke-linejoin="round"/>'},
 cells:function(){var r=rng(11),o='',k=0;for(var y=0;y<7;y++)for(var x=0;x<8;x++){var cx=26+x*50+(y%2?24:0),cy=24+y*47,q=Math.hypot(cx-262,cy-150),t=q<104;if(cx>410)continue;
   o+='<circle class="g cell" style="--i:'+(k++%14)+'" cx="'+cx+'" cy="'+cy+'" r="'+(t?24+r()*5:6+r()*6).toFixed(1)+'" fill="'+(t?'url(#gc)':'#4b4878')+'"/>'}
  return grad('gc','#fec5fb','#6c5cff',380,330)+o},
 talk:function(){return grad('gd','#e6ffd6','#3fdc6a',400,330)+
  '<g class="g bub" style="--i:0"><path d="M26 0H258a26 26 0 0 1 26 26V62a26 26 0 0 1-26 26H60L26 116V88A26 26 0 0 1 0 62V26A26 26 0 0 1 26 0Z" fill="#3a4a33"/><path d="M34 44H118M140 44H238" stroke="#0e100f" stroke-width="14" stroke-linecap="round"/></g>'+
  '<g class="g bub" style="--i:8"><path d="M120 108H376a28 28 0 0 1 28 28V190a28 28 0 0 1-28 28V250L338 218H120a28 28 0 0 1-28-28V136a28 28 0 0 1 28-28Z" fill="url(#gd)"/><path d="M128 163H170M308 163H366" stroke="#0e100f" stroke-width="16" stroke-linecap="round"/><rect x="190" y="140" width="98" height="46" rx="6" fill="#0e100f"/></g>'+
  '<g class="g bub" style="--i:16"><path d="M26 236H196a26 26 0 0 1 26 26V290a26 26 0 0 1-26 26H60L26 342V316A26 26 0 0 1 0 290V262A26 26 0 0 1 26 236Z" fill="#3a4a33"/><path d="M34 276H88M110 276H180" stroke="#0e100f" stroke-width="14" stroke-linecap="round"/></g>'}
};
var arts=[].slice.call(d.querySelectorAll('.art'));
arts.forEach(function(a){a.innerHTML='<svg viewBox="0 0 410 346" aria-hidden="true">'+art[a.dataset.art]()+'</svg>'});
if(still||!('IntersectionObserver' in window))arts.forEach(function(a){a.classList.add('on')});
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{threshold:.3});arts.forEach(function(a){io.observe(a)})}

/* ---------- hero: noise settles into a pattern ---------- */
var cv=d.getElementById('dots');if(cv)(function(){
var cx=cv.getContext('2d'),hero=cv.parentNode,band=d.getElementById('band');
var caps=['The shape of a day of traffic.','A day of glucose, highs and lows in orange.','Tumour cells among healthy ones.','Toxic words picked out of a thread.'];
var C={cyan:[125,249,255],blue:[47,140,255],pink:[254,197,251],orange:[255,135,9],lilac:[157,149,255],dim:[88,87,104],lime:[171,255,132],grey:[84,92,78]};
var P=[],cur=0,W=0,H=0,dpr=1,raf=0,ptr=null,vis=true;
function mix(a,b,t){return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]}
function box(){var h=hero.getBoundingClientRect(),b=band.getBoundingClientRect(),p=parseFloat(getComputedStyle(hero).paddingLeft);return{x:p,y:b.top-h.top,w:h.width-2*p,h:b.height}}
function pattern(k){var b=box(),s=b.w>900?b.w/96:b.w/44,r=rng(7+k),o=[],cols=Math.floor(b.w/s),rows=Math.floor(b.h/s),i,j;
 if(k===0){for(i=0;i<cols;i++){var n=Math.max(1,Math.round(Math.min(1,day(i/cols*24))*rows));for(j=0;j<n;j++)o.push([b.x+(i+.5)*s,b.y+b.h-(j+.5)*s,s*.39,mix(C.blue,C.cyan,Math.min(1,j/rows*1.5))])}}
 if(k===1){for(i=0;i<cols;i++){var g=glu(i/cols*24);for(j=0;j<7;j++){var v=g+(r()+r()+r()-1.5)*.2*(j?1:0);v=Math.max(.02,Math.min(.98,v));var out=v>.66||v<.24;o.push([b.x+(i+.5)*s,b.y+b.h*(1-v),s*(j?.27:.45),out?C.orange:C.pink])}}}
 if(k===2){for(j=0;j<rows;j++)for(i=0;i<cols;i++){var u=(i+(j%2?.5:0))/cols,w=j/rows,
   t=Math.hypot((u-.2)*b.w/b.h,w-.45)<.36||Math.hypot((u-.58)*b.w/b.h,w-.6)<.46||Math.hypot((u-.7)*b.w/b.h,w-.25)<.3||Math.hypot((u-.93)*b.w/b.h,w-.7)<.2;
   if(u>.995)continue;o.push([b.x+(i+(j%2?1:.5))*s,b.y+(j+.5)*s,s*(t?.46:.13+r()*.1),t?C.lilac:C.dim])}}
 if(k===3){for(j=0;j<rows;j+=2){i=0;var stop=cols*(.62+r()*.38);while(i<stop){var L=2+Math.floor(r()*7),bad=r()<.17;for(var q=0;q<L&&i<stop;q++,i++){o.push([b.x+(i+.5)*s,b.y+(j+.5)*s,s*(bad?.5:.36),bad?C.lime:C.grey]);if(bad)o.push([b.x+(i+.5)*s,b.y+(j+.5)*s+s*.55,s*.5,C.lime])}i+=1}}}
 return o}
function size(){dpr=Math.min(2,devicePixelRatio||1);W=hero.clientWidth;H=hero.clientHeight;cv.width=W*dpr;cv.height=H*dpr}
function aim(k,first){var o=pattern(k),r=rng(31+k),N=Math.max(P.length,o.length);
 while(P.length<N)P.push({x:r()*W,y:r()*H,vx:0,vy:0,r:1.5+r()*2,c:C.dim.slice(),e:.016+r()*.034});
 var idx=o.map(function(_,i){return i});for(var i=idx.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=idx[i];idx[i]=idx[j];idx[j]=t}
 P.forEach(function(p,i){var q=o[idx[i%o.length]];p.tx=q[0];p.ty=q[1];p.tr=i<o.length?q[2]:0;p.tc=q[3];
  if(first===2){p.x=p.tx;p.y=p.ty;p.r=p.tr;p.c=p.tc.slice()}});go()}
function frame(){raf=0;var move=0;cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,H);
 for(var i=0;i<P.length;i++){var p=P[i],ax=(p.tx-p.x)*p.e,ay=(p.ty-p.y)*p.e;
  if(ptr){var dx=p.x-ptr[0],dy=p.y-ptr[1],q=dx*dx+dy*dy;if(q<8100&&q>.1){var f=(1-Math.sqrt(q)/90)*3.4;q=Math.sqrt(q);ax+=dx/q*f;ay+=dy/q*f}}
  p.vx=(p.vx+ax)*.72;p.vy=(p.vy+ay)*.72;p.x+=p.vx;p.y+=p.vy;p.r+=(p.tr-p.r)*.08;
  for(var z=0;z<3;z++)p.c[z]+=(p.tc[z]-p.c[z])*.08;
  move=Math.max(move,Math.abs(p.vx)+Math.abs(p.vy),Math.abs(p.tr-p.r));
  if(p.r<.15)continue;cx.fillStyle='rgb('+(p.c[0]|0)+','+(p.c[1]|0)+','+(p.c[2]|0)+')';cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.2832);cx.fill()}
 if(move>.03&&vis)go()}
function go(){if(!raf)raf=requestAnimationFrame(frame)}
size();aim(0,still?2:1);
var bt=[].slice.call(d.querySelectorAll('.tag'));
bt.forEach(function(b){b.addEventListener('click',function(){cur=+b.dataset.p;bt.forEach(function(x){x.setAttribute('aria-pressed',x===b)});d.getElementById('cap').textContent=caps[cur];d.getElementById('cap-link').href='./projects/Project '+(cur+1)+'/index.html';aim(cur,still?2:0)})});
hero.addEventListener('pointermove',function(e){if(still||e.pointerType==='touch')return;var h=hero.getBoundingClientRect();ptr=[e.clientX-h.left,e.clientY-h.top];go()});
hero.addEventListener('pointerleave',function(){ptr=null;go()});
var lw=innerWidth,tm;addEventListener('resize',function(){clearTimeout(tm);tm=setTimeout(function(){if(innerWidth===lw&&hero.clientHeight===H)return;lw=innerWidth;size();P=[];aim(cur,2)},120)});
if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis)go()}).observe(hero);
if(d.fonts&&d.fonts.ready)d.fonts.ready.then(function(){size();aim(cur,still?2:0)});
})();

/* ---------- timeline ---------- */
if(d.getElementById('gantt'))(function(){
var g=d.getElementById('gantt'),li=[].slice.call(d.getElementById('entries').children),A=2020+8/12,Z=2027;
function yr(s,end){if(s==='now'){var n=new Date();return Math.min(Z,n.getFullYear()+(n.getMonth()+1)/12)}var a=s.split('-');return +a[0]+(+a[1]-(end?0:1))/12}
function pc(v){return((v-A)/(Z-A)*100).toFixed(3)+'%'}
for(var y=2021;y<Z;y++){var t=d.createElement('span');t.className='yr';t.style.left=pc(y);t.textContent=y;t.setAttribute('aria-hidden','true');g.appendChild(t)}
li.slice().reverse().forEach(function(l){var b=d.createElement('button'),s=yr(l.dataset.s),e=yr(l.dataset.e,1);b.type='button';
 b.className='blk '+l.dataset.k+(e-s<.6?' tight':'');b.style.left=pc(s);b.style.width='calc('+((e-s)/(Z-A)*100).toFixed(3)+'% - 5px)';b.style.top=(46+l.dataset.lane*86)+'px';b.textContent=l.dataset.n;
 b.setAttribute('aria-pressed',l===li[0]);b.addEventListener('click',function(){[].forEach.call(g.querySelectorAll('.blk'),function(x){x.setAttribute('aria-pressed',x===b)});li.forEach(function(x){x.classList.toggle('on',x===l)})});g.appendChild(b)});
li[0].classList.add('on');
})();

/* ---------- badges and titles arrive on scroll ---------- */
var late=[].slice.call(d.querySelectorAll('.cert-grid,.label'));
if(still||!('IntersectionObserver' in window))late.forEach(function(e){e.classList.add('on')});
else{var lo=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');lo.unobserve(e.target)}})},{rootMargin:'0px 0px -12% 0px',threshold:.2});late.forEach(function(e){lo.observe(e)})}

/* ---------- the letters of the name ---------- */
var h1=d.querySelector('.hero h1');
if(h1)(function(){
if(still||!h1.animate){h1.classList.add('ready');return}
var SPRING='cubic-bezier(.3,1.6,.5,1)',OUT='cubic-bezier(.2,.9,.25,1)',IN='cubic-bezier(.6,0,.9,.4)';
var all=[];
function split(line){
 var node=line.firstChild,txt=node.data,r=d.createRange(),x=[],i;
 for(i=0;i<txt.length;i++){r.setStart(node,i);r.setEnd(node,i+1);x.push(r.getBoundingClientRect().left)}
 var em=parseFloat(getComputedStyle(line).fontSize),x0=x[0];line.textContent='';line.setAttribute('aria-hidden','true');
 var made=[];
 for(i=0;i<txt.length;i++){if(txt[i]===' '){line.appendChild(d.createTextNode(' '));continue}
  var c=d.createElement('span'),g=d.createElement('span');c.className='ch';g.className='gl';g.textContent=txt[i];c.appendChild(g);line.appendChild(c);made.push([c,x[i]-x0])}
 /* single letters lose their kerning: put each one back where it was */
 var base=made[0][0].getBoundingClientRect().left,off=0;
 made.map(function(m){return m[0].getBoundingClientRect().left-base}).forEach(function(now,k){var want=made[k][1]-now-off;if(Math.abs(want)>.05){made[k][0].style.marginLeft=(want/em).toFixed(4)+'em';off+=want}});
 made.forEach(function(m){all.push(m[0])})}
function run(el,k,o){o.fill=o.fill||'none';return el.animate(k,o).finished}
var MOVES={
 /* i: flips over into a "!" and back */
 i:function(c,g){return run(g,[{transform:'perspective(3em) rotateX(0)',easing:'cubic-bezier(.5,0,.2,1)'},{transform:'perspective(3em) rotateX(180deg)',offset:.36},{transform:'perspective(3em) rotateX(180deg)',offset:.62,easing:'cubic-bezier(.5,0,.2,1)'},{transform:'perspective(3em) rotateX(360deg)'}],{duration:2100})},
 /* t: drops out of sight, and pops back up a second later */
 t:function(c,g){c.classList.add('slot');
  return run(g,[{transform:'none'},{transform:'translateY(115%)'}],{duration:300,easing:IN,fill:'forwards'})
  .then(function(){return run(g,[{transform:'translateY(115%)'},{transform:'none'}],{duration:560,delay:1000,easing:SPRING,fill:'both'})})
  .then(function(){g.getAnimations().forEach(function(a){a.cancel()});c.classList.remove('slot')})},
 /* o: squashes, jumps and lands */
 o:function(c,g){g.style.transformOrigin='50% 92%';return run(g,[{transform:'none',easing:'ease-out'},{transform:'scale(1.14,.72)',offset:.2,easing:OUT},{transform:'translateY(-.34em) scale(.94,1.08)',offset:.5,easing:IN},{transform:'scale(1.12,.8)',offset:.76,easing:'ease-out'},{transform:'none'}],{duration:950})},
 /* s: spins on its axis */
 s:function(c,g){return run(g,[{transform:'perspective(3em) rotateY(0)'},{transform:'perspective(3em) rotateY(360deg)'}],{duration:1100,easing:'cubic-bezier(.5,0,.2,1)'})},
 /* e: rolls over once */
 e:function(c,g){g.style.transformOrigin='48% 60%';return run(g,[{transform:'rotate(0)'},{transform:'rotate(360deg)'}],{duration:1000,easing:'cubic-bezier(.6,-.2,.3,1.2)'})}};
var busy=new Set(),seen=true;
function play(c){var m=MOVES[c.textContent.charAt(0)];if(!m||busy.has(c))return;busy.add(c);m(c,c.firstChild).then(function(){busy.delete(c)},function(){busy.delete(c)})}
function start(){
 if(h1.classList.contains('ready'))return;
 var name=h1.textContent.replace(/\s+/g,' ').trim();
 [].forEach.call(h1.querySelectorAll('.l1,.l2'),split);
 var sr=d.createElement('span');sr.className='sr';sr.textContent=name;h1.insertBefore(sr,h1.firstChild);
 all.forEach(function(c,i){c.classList.add('slot');run(c.firstChild,[{transform:'translateY(105%)'},{transform:'none'}],{duration:750,delay:i*50,easing:OUT,fill:'backwards'}).then(function(){c.classList.remove('slot')})});
 h1.classList.add('ready');
 all.forEach(function(c){if(MOVES[c.textContent.charAt(0)])c.addEventListener('pointerenter',function(e){if(e.pointerType!=='touch')play(c)})});
 /* one letter at a time, lively at first, then only now and then */
 var order=[1,17,4,18,12,3,11,13].map(function(i){return all[i]}),n=0;
 function tick(){if(seen&&!d.hidden){play(order[n%order.length]);n++}setTimeout(tick,n<order.length?1900:4500)}
 setTimeout(tick,all.length*50+1000)}
if('IntersectionObserver' in window)new IntersectionObserver(function(e){seen=e[0].isIntersecting}).observe(h1);
if(d.fonts&&d.fonts.ready)d.fonts.ready.then(start);else start();
})();

/* ---------- the introduction lights up ---------- */
var it=d.querySelector('.intro p');
if(it&&!still&&it.animate&&'IntersectionObserver' in window)(function(){
var LIT='#abff84',CREAM='#fffce1',words={},full=it.textContent.replace(/\s+/g,' ').trim();
/* split only the marked words into letters; each word stays whole when lines wrap */
[].forEach.call(it.querySelectorAll('[data-fx]'),function(m){var list=[];
 m.textContent.split(' ').forEach(function(w,i){if(i)list.push(null);list.push(w)});
 m.textContent='';var ls=[];
 list.forEach(function(w){if(w===null){m.appendChild(d.createTextNode(' '));return}
  var s=d.createElement('span');s.className='word';w.split('').forEach(function(ch){var l=d.createElement('span');l.className='lt';l.textContent=ch;s.appendChild(l);ls.push(l)});m.appendChild(s)});
 words[m.dataset.fx]=ls;m.addEventListener('pointerenter',function(e){if(e.pointerType!=='touch')fx(m.dataset.fx)})});
var shown=d.createElement('span'),sr=d.createElement('span');shown.setAttribute('aria-hidden','true');
while(it.firstChild)shown.appendChild(it.firstChild);sr.className='sr';sr.textContent=full;it.appendChild(sr);it.appendChild(shown);
var busy={};
function glow(ls,step){ls.forEach(function(l,i){l.animate([{color:CREAM},{color:LIT,offset:.3},{color:LIT,offset:.55},{color:CREAM}],{duration:900,delay:i*step,easing:'ease-in-out'})})}
function each(ls,step,k,o){ls.forEach(function(l,i){o.delay=i*step;l.animate(k,o)})}
var FX={
 line:function(ls){glow(ls,45);burst(ls)},
 glow:function(ls){glow(ls,40)},
 flip:function(ls){glow(ls,55);each(ls,55,[{transform:'perspective(4em) rotateX(0)'},{transform:'perspective(4em) rotateX(360deg)'}],{duration:900,easing:'cubic-bezier(.5,0,.2,1)'})},
 jump:function(ls){glow(ls,50);each(ls,50,[{transform:'none',easing:'cubic-bezier(.2,.8,.4,1)'},{transform:'translateY(-.28em) rotate(-5deg)',offset:.38,easing:'cubic-bezier(.6,0,.8,.4)'},{transform:'none',offset:.74,easing:'ease-out'},{transform:'translateY(-.07em)',offset:.87,easing:'ease-in'},{transform:'none'}],{duration:800})}};
function fx(n){if(busy[n])return;busy[n]=1;FX[n](words[n]);setTimeout(function(){busy[n]=0},n==='line'?3400:2000)}
/* a looping line leaves the last marked word of the first text line, and ends in a burst of dots */
function burst(ls){
 var em=parseFloat(getComputedStyle(it).fontSize),o=it.getBoundingClientRect(),first=null,from=null;
 ls.forEach(function(l){var r=l.getBoundingClientRect();if(r.top-o.top<em*.6)from=r});
 var x=from?from.right-o.left:o.width*.72,w=em*3,lim=innerWidth-o.left-w-8;x=Math.min(x-em*1.15,lim);
 var NS='http://www.w3.org/2000/svg',s=d.createElementNS(NS,'svg'),c=['#7df9ff','#fec5fb','#9d95ff','#abff84'],h='';
 for(var i=0;i<8;i++)h+='<circle r="8.5" fill="'+c[i%4]+'"/>';
 s.setAttribute('viewBox','0 0 200 170');s.setAttribute('class','burst');s.setAttribute('aria-hidden','true');
 s.innerHTML='<path pathLength="1" d="M18 160C22 92 92 84 92 124C92 156 44 154 50 112C56 70 96 50 138 48" fill="none" stroke="#9d95ff" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 1.1"/><g transform="translate(150 46)"><g>'+h+'</g></g>';
 s.style.left=x+'px';s.style.top=(-em*1.62)+'px';s.style.width=w+'px';it.appendChild(s);
 var p=s.querySelector('path'),ring=s.querySelector('g g'),dots=[].slice.call(s.querySelectorAll('circle'));
 p.animate([{strokeDashoffset:1.05},{strokeDashoffset:0,offset:.36},{strokeDashoffset:0,offset:.6},{strokeDashoffset:-1.05}],{duration:2100,easing:'ease-in-out',fill:'both'});
 dots.forEach(function(q,i){var a=i*Math.PI/4,X=(Math.cos(a)*31).toFixed(1),Y=(Math.sin(a)*31).toFixed(1);
  q.animate([{transform:'scale(0)',easing:'cubic-bezier(.3,1.7,.5,1)'},{transform:'translate('+X+'px,'+Y+'px) scale(1)',offset:.3},{transform:'translate('+X+'px,'+Y+'px) scale(1)',offset:.78,easing:'ease-in'},{transform:'translate('+X*1.7+'px,'+Y*1.7+'px) scale(0)'}],{duration:2300,delay:680+i*18,fill:'both'})});
 ring.animate([{transform:'rotate(-50deg)'},{transform:'rotate(130deg)'}],{duration:2600,delay:680,easing:'cubic-bezier(.2,.7,.4,1)',fill:'both'});
 setTimeout(function(){s.remove()},3300)}
var io2=new IntersectionObserver(function(e){if(!e[0].isIntersecting)return;io2.disconnect();[['line',250],['glow',1500],['flip',2500],['jump',3700]].forEach(function(q){setTimeout(function(){fx(q[0])},q[1])})},{threshold:.55});
io2.observe(it);
})();
})();
