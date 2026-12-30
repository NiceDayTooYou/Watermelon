/* Preview only: liquid glass + starship warp. Original layout/content preserved. */
(()=>{
const css=`
html{background:#020617;scroll-behavior:smooth}
body{background:radial-gradient(1100px 700px at 20% -10%,rgba(56,189,248,.34),transparent 60%),radial-gradient(900px 650px at 90% 10%,rgba(167,139,250,.30),transparent 60%),radial-gradient(800px 600px at 50% 110%,rgba(45,212,191,.22),transparent 60%),linear-gradient(160deg,#020617,#07142e 55%,#0b1026)!important;color:#eef6ff!important;overflow-x:hidden;min-height:100vh}
#warp-canvas{position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none}
body>*:not(#warp-canvas){position:relative;z-index:1}
header,nav{backdrop-filter:blur(22px) saturate(180%);-webkit-backdrop-filter:blur(22px) saturate(180%);background:linear-gradient(135deg,rgba(255,255,255,.16),rgba(255,255,255,.05))!important;border-bottom:1px solid rgba(255,255,255,.28)!important;box-shadow:0 12px 40px rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.55)}
.liquid-glass{position:relative;isolation:isolate;background:linear-gradient(145deg,rgba(255,255,255,.22),rgba(255,255,255,.07) 42%,rgba(125,211,252,.10))!important;border:1px solid rgba(255,255,255,.42)!important;border-radius:28px!important;backdrop-filter:blur(24px) saturate(190%) brightness(1.08);-webkit-backdrop-filter:blur(24px) saturate(190%) brightness(1.08);box-shadow:0 24px 60px rgba(0,0,0,.38),0 4px 18px rgba(56,189,248,.18),inset 0 1px 0 rgba(255,255,255,.75),inset 0 -18px 34px rgba(255,255,255,.08),inset 18px 0 34px rgba(255,255,255,.05);transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s;transform-style:preserve-3d;will-change:transform}
.liquid-glass::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:0;background:radial-gradient(420px 180px at var(--mx,18%) var(--my,0%),rgba(255,255,255,.42),transparent 62%),linear-gradient(115deg,transparent 30%,rgba(255,255,255,.20) 46%,transparent 62%);opacity:.85}
.liquid-glass>*{position:relative;z-index:1}
.liquid-glass:hover{box-shadow:0 34px 80px rgba(0,0,0,.46),0 8px 28px rgba(56,189,248,.30),inset 0 1px 0 rgba(255,255,255,.9),inset 0 -18px 34px rgba(255,255,255,.10)}
main h1,main h2,main h3,main h4,main p,main li,main span,footer p,footer span{color:#eef6ff!important;text-shadow:0 1px 14px rgba(2,6,23,.45)}
main a{color:#bae6fd}
img{border-radius:20px;box-shadow:0 18px 44px rgba(0,0,0,.36)}
button,a[class*="bg-"]{backdrop-filter:blur(16px) saturate(180%);box-shadow:0 10px 28px rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.55)}
@media(max-width:640px){body{font-size:16px}main,section{max-width:100%!important}h1{font-size:clamp(2rem,11vw,3.2rem)!important;line-height:1.08!important}h2{font-size:clamp(1.55rem,8vw,2.2rem)!important}.liquid-glass{border-radius:22px!important;margin-left:12px!important;margin-right:12px!important;padding:20px!important}nav,header{padding-left:12px!important;padding-right:12px!important}nav ul,header ul{flex-wrap:wrap!important;gap:10px!important}img{max-width:100%!important;height:auto!important}[class*="grid-cols-"]{grid-template-columns:1fr!important}}
@media(prefers-reduced-motion:reduce){.liquid-glass{transition:none}}
`;
const style=document.createElement('style');style.textContent=css;document.head.appendChild(style);
const canvas=document.createElement('canvas');canvas.id='warp-canvas';canvas.setAttribute('aria-hidden','true');document.body.prepend(canvas);
const ctx=canvas.getContext('2d');let W,H,cx,cy,stars=[],mx=0,my=0;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function resize(){const d=Math.min(devicePixelRatio||1,1.6);W=innerWidth;H=innerHeight;canvas.width=W*d;canvas.height=H*d;ctx.setTransform(d,0,0,d,0,0);cx=W/2;cy=H/2;const n=W<640?150:280;stars=Array.from({length:n},()=>spawn(true));}
function spawn(init){const a=Math.random()*Math.PI*2;return{a,r:init?Math.random()*Math.max(W,H)*.72:Math.random()*40+4,s:.7+Math.random()*2.6,w:Math.random()*1.8+.4,hue:190+Math.random()*80};}
function frame(){ctx.clearRect(0,0,W,H);const ox=cx+mx*26,oy=cy+my*26;const g=ctx.createRadialGradient(ox,oy,0,ox,oy,Math.max(W,H)*.72);g.addColorStop(0,'rgba(186,230,253,.20)');g.addColorStop(.28,'rgba(56,189,248,.07)');g.addColorStop(1,'rgba(2,6,23,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.lineCap='round';for(let i=0;i<stars.length;i++){const st=stars[i];const pr=st.r;st.r+=st.s*(1+st.r/110);const x1=ox+Math.cos(st.a)*pr,y1=oy+Math.sin(st.a)*pr,x2=ox+Math.cos(st.a)*st.r,y2=oy+Math.sin(st.a)*st.r;const alpha=Math.min(.95,.12+st.r/420);ctx.strokeStyle='hsla('+st.hue+',100%,86%,'+alpha+')';ctx.lineWidth=st.w*(0.5+st.r/520);ctx.shadowColor='rgba(125,211,252,.8)';ctx.shadowBlur=st.r>260?7:0;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();if(x2<-80||x2>W+80||y2<-80||y2>H+80)stars[i]=spawn(false);}ctx.shadowBlur=0;if(!reduced)requestAnimationFrame(frame);}
addEventListener('resize',resize);addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;},{passive:true});
resize();frame();
const candidates=document.querySelectorAll('main section,main article,main>div,section>div,article,div[class*="rounded"],div[class*="shadow"],div[class*="bg-white"],div[class*="bg-gray"]');
candidates.forEach(el=>{const r=el.getBoundingClientRect();if(r.width<220||r.height<90)return;let p=el.parentElement;while(p){if(p.classList&&p.classList.contains('liquid-glass')&&p.getBoundingClientRect().width>r.width*1.25)return;p=p.parentElement;}el.classList.add('liquid-glass');el.addEventListener('pointermove',e=>{const b=el.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;el.style.setProperty('--mx',(x*100)+'%');el.style.setProperty('--my',(y*100)+'%');if(innerWidth>640&&!reduced)el.style.transform='perspective(1100px) rotateX('+((.5-y)*5)+'deg) rotateY('+((x-.5)*7)+'deg) translateY(-4px)';});el.addEventListener('pointerleave',()=>{el.style.transform='';});});
})();
