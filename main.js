(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t;

/* things that play when they come into view */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');io.unobserve(e.target);e.target.dispatchEvent(new Event('seen'))}),{threshold:.22,rootMargin:'0px 0px -6%'});
$$('[data-in],.up').forEach(e=>calm?e.classList.add('in'):io.observe(e));

/* numbers count up; the final value is in the HTML */
const count=el=>{const full=el.textContent,m=full.match(/[\d.]+/);if(!m||calm)return;const n=+m[0],d=(m[0].split('.')[1]||'').length,t0=performance.now();
 const f=t=>{const k=clamp((t-t0)/1300),v=n*(1-(1-k)**4);el.textContent=k<1?full.replace(m[0],v.toFixed(d)):full;if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
$$('[data-in]').forEach(e=>e.addEventListener('seen',()=>$$('[data-n]',e).forEach(count)));

/* headline letters start out of line, then settle */
const brk=$('.brk');if(brk&&!calm){const mess=()=>{$$('b',brk).forEach(b=>{b.style.setProperty('--x',(Math.random()*8-4)+'px');b.style.setProperty('--y',(Math.random()*.34-.17)+'em');b.style.setProperty('--r',(Math.random()*44-22)+'deg')});brk.classList.add('off')};
 mess();setTimeout(()=>brk.classList.remove('off'),1100);brk.addEventListener('pointerenter',()=>{mess();setTimeout(()=>brk.classList.remove('off'),520)})}

/* moving sky (WebGL, falls back to the CSS gradient) */
const cv=$('.sky canvas');let sky=null;
if(cv&&!calm){const gl=cv.getContext('webgl',{antialias:false,powerPreference:'low-power'});if(gl){
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},pr=gl.createProgram();
 gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
 gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`precision mediump float;uniform vec2 r,m;uniform float t,k;
 void main(){vec2 u=gl_FragCoord.xy/r;vec2 p=vec2(u.x*r.x/r.y,u.y)*1.15;
 for(int i=1;i<4;i++){float f=float(i);p+=.42/f*sin(f*1.6*p.yx+t*.22*vec2(1.,.8)+vec2(.3,1.7)*f+m*.55);}
 float a=.5+.5*sin(p.x*1.7+p.y),b=.5+.5*cos(p.y*1.8-p.x*.8);
 vec3 cream=vec3(1.,.965,.915),lilac=vec3(.815,.765,.985),peach=vec3(1.,.80,.68),blue=vec3(.755,.855,1.);
 vec3 c=mix(cream,lilac,a);c=mix(c,blue,smoothstep(.25,1.,u.y)*b*.85);c=mix(c,peach,smoothstep(.75,.0,u.y)*(1.-a)*.95);
 c=mix(c,cream,.12+.16*k);gl_FragColor=vec4(c,1.);}`));
 gl.linkProgram(pr);if(gl.getProgramParameter(pr,gl.LINK_STATUS)){gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'a');const l=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 const U=n=>gl.getUniformLocation(pr,n),ur=U('r'),um=U('m'),ut=U('t'),uk=U('k');
 sky={size(){cv.width=Math.max(2,cv.clientWidth*.35);cv.height=Math.max(2,cv.clientHeight*.35);gl.viewport(0,0,cv.width,cv.height)},draw(t){gl.uniform2f(ur,cv.width,cv.height);gl.uniform2f(um,mx,my);gl.uniform1f(ut,t/1000);gl.uniform1f(uk,P);gl.drawArrays(gl.TRIANGLES,0,3)}}}}}

/* hero: the window opens until the sky fills the screen */
const stage=$('.stage'),pin=$('.pin');let P=0,mx=0,my=0,tx=0,ty=0,done=false;
const skyEl=$('.sky'),frame=$('.frame'),city=$('.city'),ht=$('.hero-t'),st=$('.stats'),floats=$$('.float');
function hero(){if(!stage||calm)return;const vw=pin.clientWidth,vh=pin.clientHeight,r=stage.getBoundingClientRect();P=clamp(-r.top/(r.height-vh));
 const e=clamp(P/.62),s=e*e*(3-2*e),room=(vh-ht.offsetTop-ht.offsetHeight-26)*780/796,W=Math.max(190,Math.min(room,vw<900?Math.min(vw*.96,vh*.5):Math.min(560,vh*.555))),H=W*796/780,L=(vw-W)/2,g=1+s*2.4;
 frame.style.cssText=`--fw:${W}px;--fl:${L}px;transform:scale(${g});opacity:${1-clamp((s-.35)/.4)}`;
 const l=mix(L+W*66/780,0,s),rr=mix(vw-(L+W*732/780),0,s),t=mix(vh-H+W*54/780,0,s),rad=mix(W*333/780,0,s**3);
 for(const[k,v]of[['--l',l],['--r',rr],['--t',t],['--rad',rad]])skyEl.style.setProperty(k,v+'px');
 const cw=mix(W*666/780,Math.max(vw,760),s);city.style.setProperty('--cw',cw+'px');city.style.setProperty('--cl',mix(L+W*66/780,(vw-Math.max(vw,760))/2,s)+'px');city.style.transform=`translateY(${s*Math.max(cw*.13,st.offsetHeight+22-vh+cw*.45)}px)`;
 $$('.lit',city).forEach((x,i)=>x.style.opacity=clamp(P*9-i*.35+.0));
 const h=clamp(P*6);ht.style.opacity=1-h;ht.style.transform=`translateY(${-h*70}px)`;ht.style.visibility=h>=1?'hidden':'';
 floats.forEach((f,i)=>{const d=i<2?-1:1;f.style.transform=`translateX(${d*s*vw*.55}px)`;f.style.opacity=1-clamp((s-.5)*3)});
 const q=clamp((P-.5)/.14);st.style.opacity=q;st.style.transform=`translateY(${(1-q)*50}px)`;st.style.visibility=q?'':'hidden';
 if(q>.4&&!done){done=true;$$('[data-n]',st).forEach(count)}}

/* project cards: the one underneath steps back */
const slots=$$('.slot');
function cards(){if(!slots.length||calm||innerWidth<=900||innerHeight<=640){slots.forEach(s=>s.firstElementChild.style.transform='');return}
 const rs=slots.map(s=>s.getBoundingClientRect());slots.forEach((s,i)=>{if(i===slots.length-1)return;const k=clamp((rs[i].bottom-rs[i+1].top)/rs[i].height);s.firstElementChild.style.transform=k?`scale(${1-k*.07})`:''})}

/* keyboard focus brings its own card to the front */
slots.forEach((s,i)=>s.addEventListener('focusin',e=>{if(!e.target.matches(':focus-visible')||getComputedStyle(s).position!=='sticky')return;const st=getComputedStyle(s),y=s.parentElement.getBoundingClientRect().top+scrollY+i*(s.offsetHeight+parseFloat(st.marginBottom));scrollTo({top:y-parseFloat(st.top),behavior:'instant'})}));

/* page colour follows the project on screen */
const tinted=$$('[data-bg]');if(tinted.length){const to=new IntersectionObserver(()=>{const mid=innerHeight*.55;let c='';for(const e of tinted){const r=e.getBoundingClientRect();if(r.top<mid&&r.bottom>innerHeight*.2)c=e.dataset.bg}document.body.style.backgroundColor=c},{threshold:[0,.2,.4,.6,.8,1]});tinted.forEach(e=>to.observe(e))}

let ticking=false;const onScroll=()=>{if(!ticking){ticking=true;requestAnimationFrame(()=>{ticking=false;hero();cards()})}};
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',()=>{sky&&sky.size();onScroll()});document.fonts&&document.fonts.ready.then(onScroll);
sky&&sky.size();hero();cards();

if(!calm){addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1;if(!raf)loop()},{passive:true});
 let raf=0,last=0;const loop=t=>{raf=requestAnimationFrame(loop);mx+=(tx-mx)*.07;my+=(ty-my)*.07;
  const live=sky&&stage.getBoundingClientRect().bottom>0&&!document.hidden;
  if(Math.abs(tx-mx)+Math.abs(ty-my)>.002){root.style.setProperty('--mx',mx.toFixed(3));root.style.setProperty('--my',my.toFixed(3))}
  if(live&&t-last>33){last=t;sky.draw(t)}
  if(!live&&Math.abs(tx-mx)+Math.abs(ty-my)<.002){cancelAnimationFrame(raf);raf=0}};
 raf=requestAnimationFrame(loop);addEventListener('scroll',()=>{if(!raf&&sky&&stage.getBoundingClientRect().bottom>0)raf=requestAnimationFrame(loop)},{passive:true})}

/* the welcome screen opens the form, as in the app */
$$('.scr[data-demo]').forEach(s=>{const b=$('.welcome',s);b.onclick=()=>{const o=s.classList.toggle('open');b.setAttribute('aria-expanded',o);if(o)setTimeout(()=>s.classList.remove('open'),3200)}});

/* pull the paper: it rolls down, then becomes the map */
$$('.tilt').forEach(t=>{const s=$('.hello',t),b=$('.pullb',t.parentElement),m=$('.map',s);let on=false,used=false,tm;
 const set=v=>{on=v;clearTimeout(tm);b.textContent=v?'Roll it up':'Pull the paper';m.setAttribute('aria-hidden',!v);const a=()=>{s.classList.toggle(v?'open':'pull',v);if(v)t.classList.add('on')};
  s.classList.toggle(v?'pull':'open',v);if(!v)t.classList.remove('on');calm?a():tm=setTimeout(a,v?820:620)};
 b.onclick=s.onclick=()=>{used=true;set(!on)};t.addEventListener('seen',()=>setTimeout(()=>used||set(true),2600))});

/* ingredient swaps */
$$('.swap').forEach(s=>{const bs=$$('.seg button',s),set=v=>{s.classList.toggle('on',v);bs.forEach((b,i)=>b.setAttribute('aria-pressed',i==v));$$('.flip',s).forEach(f=>[...f.children].forEach((c,i)=>c.setAttribute('aria-hidden',i!=v)))};
 bs.forEach((b,i)=>b.onclick=()=>set(i));set(0);s.addEventListener('seen',()=>setTimeout(()=>set(1),1100))});

/* sign on the glass */
$$('.ink').forEach(svg=>{const hit=$('.hit',svg),auto=$('.auto',svg);let p=null,d='';const at=e=>{const q=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());return q.x.toFixed(1)+' '+q.y.toFixed(1)};
 hit.addEventListener('pointerdown',e=>{e.preventDefault();hit.setPointerCapture(e.pointerId);auto.style.display='none';p=document.createElementNS('http://www.w3.org/2000/svg','path');p.classList.add('mine');d='M'+at(e);p.setAttribute('d',d+'l.1 .1');svg.append(p)});
 hit.addEventListener('pointermove',e=>{if(p){d+='L'+at(e);p.setAttribute('d',d)}});['pointerup','pointercancel'].forEach(n=>hit.addEventListener(n,()=>p=null));
 const c=svg.closest('.vis,.signwrap').querySelector('button.hint');if(c)c.onclick=()=>{$$('.mine',svg).forEach(x=>x.remove());auto.style.display='none'}});

/* messages travel through the system, one at a time */
$$('.trace').forEach(t=>{const ms=$$('.msg',t);let tm;const play=()=>{clearTimeout(tm);t.classList.add('play');ms.forEach(m=>m.classList.remove('on','now'));let i=0;const next=()=>{ms.forEach(m=>m.classList.remove('now'));if(i>=ms.length)return t.classList.remove('play');ms[i++].classList.add('on','now');tm=setTimeout(next,1050)};tm=setTimeout(next,250)};
 const b=$('button',t);if(calm){b.remove();return}b.onclick=play;t.addEventListener('seen',play)});

/* a day in the courtyard: two pictures blend into the time between them */
$$('.day').forEach(d=>{const im=$$('img',d),r=$('input',d),lit=JSON.parse(d.dataset.lit);let used=false;
 const set=m=>{const k=(m-390)/40,i=Math.min(im.length-1,Math.floor(k)),f=k-i;im.forEach((x,n)=>x.style.opacity=n===i?1:n===i+1?f:0);const c=`${Math.floor(m/60)}:${String(Math.round(m)%60).padStart(2,'0')}`,n=lit[Math.round(m/10)*10],s=n.length?'Sun in '+(n.length>1?n.slice(0,-1).join(', ')+' and '+n[n.length-1]:n[0]):'The lamps are on';
  $('label span',d).textContent=c;$('output',d).textContent=s;r.setAttribute('aria-valuetext',c+'. '+s)};
 r.addEventListener('input',()=>{used=true;set(+r.value)});set(+r.value);
 if(!calm){const go=()=>{const a=520,t0=performance.now();const f=t=>{if(used)return;const k=Math.min(1,(t-t0)/5200),m=a+(1030-a)*(k<.5?2*k*k:1-(2-2*k)**2/2);r.value=m;set(m);if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();Promise.all(im.map(x=>x.decode().catch(()=>{}))).then(()=>setTimeout(go,700))}},{threshold:.5}).observe(d)}});

/* the layout grid, for anyone who wants to check it */
const gb=$('.gridb'),grid=()=>{const v=document.body.classList.toggle('show-grid');gb.setAttribute('aria-pressed',v);gb.textContent=v?'Hide the grid':'Show the grid'};
if(gb){gb.onclick=grid;addEventListener('keydown',e=>{if(e.key==='g'&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.target.matches('input'))grid()})}

/* before and after */
$$('.cmp input').forEach(r=>{const s=()=>r.parentElement.style.setProperty('--p',r.value+'%');r.oninput=s;s();if(!calm)r.parentElement.addEventListener('seen',()=>{let t0=performance.now();const f=t=>{const k=(t-t0)/1500;if(k<1&&document.activeElement!==r){r.value=50+Math.sin(k*Math.PI*2)*30;s();requestAnimationFrame(f)}else if(k>=1){r.value=50;s()}};requestAnimationFrame(f)})});

/* curved row of screens */
$$('.flow').forEach(f=>{const it=$$('.phone',f),up=()=>{const c=f.getBoundingClientRect();it.forEach(x=>{const mid=x.offsetLeft+x.offsetWidth/2-f.scrollLeft,k=clamp((mid-c.width/2)/(x.offsetWidth*2.2),-1,1);x.style.setProperty('--k',calm?0:k.toFixed(3));x.style.setProperty('--a',calm?0:Math.abs(k).toFixed(3))})};
 f.addEventListener('scroll',()=>requestAnimationFrame(up),{passive:true});addEventListener('resize',up);f.style.scrollBehavior='auto';f.scrollLeft=it[Math.floor(it.length/2)-1].offsetLeft-(f.clientWidth-it[0].offsetWidth)/2;f.style.scrollBehavior='';up()});

/* a project's picture carries over to its page and back */
const nameFor=u=>{try{const f=new URL(u).pathname.split('/').pop();return f&&document.querySelector(`.slot[data-to="${f}"] .card`)}catch{return null}};
addEventListener('pageswap',e=>{if(!e.viewTransition||!e.activation?.entry)return;const c=nameFor(e.activation.entry.url);if(c){c.style.viewTransitionName='case';e.viewTransition.finished.finally(()=>c.style.viewTransitionName='')}});
addEventListener('pagereveal',e=>{if(!e.viewTransition||!window.navigation?.activation?.from)return;const c=nameFor(navigation.activation.from.url);if(c){c.style.viewTransitionName='case';e.viewTransition.finished.finally(()=>c.style.viewTransitionName='')}});
})();
