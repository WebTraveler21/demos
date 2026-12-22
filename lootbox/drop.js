/* LootBox · "New drop" spotlight. Shared by index / anime / neon.
   Needs globals ITEMS, L (classic script) and SHOP. Mount: <section id="newdrop" data-theme="std|manga|neon"></section> */
(()=>{
const DROP={
  img:'doom-mask', date:'22.12',
  post:'https://www.instagram.com/lootboxgr/p/DhQFTWuDdrm/',
  shots:[['doom-mask',{el:'Η μάσκα',en:'The mask'}],['doom-mask-2',{el:'Από το πλάι',en:'Side angle'}],['doom-mask-3',{el:'Τρία τέταρτα',en:'Three-quarter'}]],
  t:{
    el:{eye:'Νέο στο LootBox',title:'Dr. Doom <span>Mask</span>',lead:'A new creation has entered the LootBox!',
        p:'Μάσκα με ανάγλυφα σχέδια, ξεχωριστό design και πράσινη κουκούλα. Από την ιδέα στην πραγματικότητα, μέσα από την 3D εκτύπωση.',
        go:'Θέλω μία',ig:'Δες το στο Instagram ↗',stamp:'NEW',note:'Έχεις κι εσύ μια ιδέα; Στείλε μας και την τυπώνουμε.',gw:'Κάνουμε <b>giveaways</b> κάθε τόσο. Κάνε follow για να μη χάσεις το επόμενο.',fol:'Follow @lootboxgr'},
    en:{eye:'New in the LootBox',title:'Dr. Doom <span>Mask</span>',lead:'A new creation has entered the LootBox!',
        p:'A mask with carved patterns, a one-off design and a green hood. From idea to reality, through 3D printing.',
        go:'I want one',ig:'See it on Instagram ↗',stamp:'NEW',note:'Got an idea of your own? Send it and we’ll print it.',gw:'We run <b>giveaways</b> now and then. Follow us so you’re tuned in for the next one.',fol:'Follow @lootboxgr'}
  }
};
const sec=document.getElementById('newdrop'); if(!sec) return;
const idx=ITEMS.findIndex(x=>x.img===DROP.img);
const lang=()=>{try{return L}catch(e){return 'el'}};

const css=`
.nd{--g:#2be07a;--g-d:#0d6b3a;position:relative;padding:96px 0;overflow:hidden;isolation:isolate}
.nd::before{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(60% 70% at 28% 50%,rgba(43,224,122,.16),transparent 70%)}
.nd-in{max-width:1180px;margin:0 auto;padding:0 24px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:64px;align-items:center}
.nd-stage{position:relative;aspect-ratio:408/716;max-height:640px;margin:0 auto;width:100%;max-width:380px}
.nd-frame{position:absolute;inset:0;border-radius:24px;overflow:hidden;border:1.5px solid rgba(43,224,122,.45);box-shadow:0 30px 80px rgba(13,107,58,.45),0 0 0 6px rgba(43,224,122,.06);background:#070b09}
.nd-frame img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity .35s cubic-bezier(.23,1,.32,1)}
.nd-frame img.out{opacity:0}
.nd-print{clip-path:inset(100% 0 0 0);transition:clip-path 1.6s cubic-bezier(.77,0,.175,1)}
.nd.on .nd-print{clip-path:inset(0 0 0 0)}
.nd-scan{position:absolute;left:-4%;right:-4%;height:3px;top:0;background:var(--g);box-shadow:0 0 18px 4px rgba(43,224,122,.75);transform:translateY(var(--sy,100cqh));opacity:0;pointer-events:none}
.nd-stage{container-type:size}
.nd.on .nd-scan{animation:ndScan 1.6s cubic-bezier(.77,0,.175,1) forwards}
@keyframes ndScan{0%{transform:translateY(100cqh);opacity:1}92%{opacity:1}100%{transform:translateY(0);opacity:0}}
.nd-stamp{position:absolute;top:18px;right:-14px;z-index:2;font:900 1.05rem/1 var(--disp);letter-spacing:.12em;padding:8px 14px;background:var(--g);color:#04140b;border-radius:999px;transform:rotate(8deg) scale(.6);opacity:0;transition:transform .5s cubic-bezier(.23,1,.32,1) 1.5s,opacity .3s 1.5s;box-shadow:0 10px 30px rgba(43,224,122,.45)}
.nd.on .nd-stamp{transform:rotate(8deg) scale(1);opacity:1}
.nd-eye{display:inline-flex;align-items:center;gap:10px;font-weight:800;font-size:.82rem;letter-spacing:.14em;text-transform:uppercase;color:var(--g)}
.nd-eye i{width:9px;height:9px;border-radius:50%;background:var(--g);box-shadow:0 0 0 0 rgba(43,224,122,.6);animation:ndPulse 1.8s infinite}
.nd-eye em{font-style:normal;color:var(--mut,rgba(255,255,255,.6));letter-spacing:.08em}
@keyframes ndPulse{0%{box-shadow:0 0 0 0 rgba(43,224,122,.55)}70%{box-shadow:0 0 0 10px rgba(43,224,122,0)}100%{box-shadow:0 0 0 0 rgba(43,224,122,0)}}
.nd h2{font-family:var(--disp);font-weight:900;font-style:italic;text-transform:uppercase;font-size:clamp(2.6rem,6vw,4.6rem);line-height:.95;letter-spacing:-.02em;margin:14px 0 6px;text-wrap:balance}
.nd h2 span{color:var(--g);text-shadow:0 0 28px rgba(43,224,122,.45)}
.nd-lead{font-weight:700;color:var(--txt,#fff);opacity:.9;margin:0 0 12px}
.nd-p{color:var(--mut,rgba(255,255,255,.7));max-width:52ch;line-height:1.65;margin:0 0 24px;text-wrap:pretty}
.nd-th{display:flex;gap:10px;list-style:none;padding:0;margin:0 0 28px;flex-wrap:wrap}
.nd-th button{width:64px;height:64px;border-radius:12px;overflow:hidden;padding:0;border:1.5px solid rgba(255,255,255,.14);background:#000;cursor:pointer;transition:transform .15s cubic-bezier(.23,1,.32,1),border-color .2s}
.nd-th button img{width:100%;height:100%;object-fit:cover;display:block}
.nd-th button[aria-pressed=true]{border-color:var(--g);box-shadow:0 0 0 3px rgba(43,224,122,.25)}
.nd-th button:active{transform:scale(.95)}
.nd-act{display:flex;gap:14px;align-items:center;flex-wrap:wrap}
.nd-go{min-height:52px;padding:0 28px;border-radius:999px;border:0;background:var(--g);color:#04140b;font:900 1.05rem var(--disp);letter-spacing:.06em;text-transform:uppercase;cursor:pointer;box-shadow:0 12px 34px rgba(43,224,122,.35);transition:transform .15s cubic-bezier(.23,1,.32,1)}
.nd-go:active{transform:scale(.97)}
.nd-ig{color:var(--txt,#fff);font-weight:700;text-decoration:none;border-bottom:1.5px solid rgba(43,224,122,.5);padding-bottom:2px}
.nd-note{display:block;margin-top:22px;font-size:.88rem;color:var(--mut,rgba(255,255,255,.6))}
.nd-gw{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-top:18px;padding:14px 18px;border-radius:12px;border:1.5px dashed rgba(43,224,122,.4);background:rgba(43,224,122,.06);font-size:.95rem;color:var(--txt,#fff)}
.nd-gw b{color:var(--g)}
.nd-gw a{margin-left:auto;white-space:nowrap;font-weight:800;color:#04140b;background:var(--g);padding:8px 14px;border-radius:999px;text-decoration:none;font-size:.85rem}
.nd[data-theme=manga] .nd-gw{border:2.5px solid #0a0a0c;box-shadow:4px 4px 0 #0a0a0c;background:#10261a}
@media (max-width:860px){.nd-gw a{margin-left:0}}
@media (hover:hover){.nd-go:hover{transform:translateY(-2px)}.nd-th button:hover{border-color:rgba(43,224,122,.6)}.nd-ig:hover{border-color:var(--g)}}
/* manga theme */
.nd[data-theme=manga] .nd-frame{border:3px solid #0a0a0c;border-radius:14px;box-shadow:8px 8px 0 #0a0a0c,0 0 60px rgba(43,224,122,.25)}
.nd[data-theme=manga] .nd-stamp{font-family:"Bangers",Impact,sans-serif;font-size:1.4rem;letter-spacing:.06em;border:3px solid #0a0a0c;border-radius:8px;box-shadow:4px 4px 0 #0a0a0c}
.nd[data-theme=manga] .nd-go{border:3px solid #0a0a0c;border-radius:12px;box-shadow:5px 5px 0 #0a0a0c}
.nd[data-theme=manga] .nd-th button{border:2.5px solid #0a0a0c}
.nd[data-theme=manga] .nd-th button[aria-pressed=true]{border-color:var(--g);box-shadow:3px 3px 0 #0a0a0c}
/* neon theme */
.nd[data-theme=neon]::after{content:"";position:absolute;inset:0;z-index:-1;background:repeating-linear-gradient(0deg,rgba(255,255,255,.025) 0 1px,transparent 1px 3px);pointer-events:none}
.nd[data-theme=neon] .nd-frame{box-shadow:0 0 0 1px rgba(43,224,122,.5),0 0 40px rgba(43,224,122,.35),0 30px 90px rgba(0,0,0,.6)}
.nd[data-theme=neon] h2 span{text-shadow:0 0 8px var(--g),0 0 30px rgba(43,224,122,.6)}
@media (max-width:860px){
  .nd{padding:64px 0}
  .nd-in{grid-template-columns:1fr;gap:36px;padding:0 16px}
  .nd-stage{max-width:300px}
  .nd-stamp{right:-8px}
  .nd-th button{width:56px;height:56px}
}
@media (prefers-reduced-motion:reduce){.nd-print{clip-path:none;transition:none}.nd.on .nd-scan{animation:none}.nd-eye i{animation:none}.nd-stamp{transition:none}}
`;
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:css}));

let cur=0;
function render(){
  const l=lang()==='en'?'en':'el', t=DROP.t[l];
  sec.className='nd'+(sec.classList.contains('on')?' on':'');
  sec.setAttribute('aria-label',t.eye);
  sec.innerHTML=`<div class="nd-in">
    <div class="nd-stage"><div class="nd-frame nd-print"><img id="ndMain" src="img/${DROP.shots[cur][0]}.webp" alt="${DROP.shots[cur][1][l]}"></div><div class="nd-scan" aria-hidden="true"></div><span class="nd-stamp">${t.stamp}</span></div>
    <div class="nd-txt">
      <div class="nd-eye"><i></i>${t.eye} <em>· ${DROP.date}</em></div>
      <h2>${t.title}</h2>
      <p class="nd-lead">${t.lead}</p>
      <p class="nd-p">${t.p}</p>
      <ul class="nd-th">${DROP.shots.map(([s,c],k)=>`<li><button type="button" data-s="${k}" aria-pressed="${k===cur}" aria-label="${c[l]}"><img src="img/${s}.webp" alt="" loading="lazy"></button></li>`).join('')}</ul>
      <div class="nd-act">${idx>=0?`<button class="nd-go" type="button">${t.go}</button>`:''}<a class="nd-ig" href="${DROP.post}" target="_blank" rel="noopener">${t.ig}</a></div>
      <small class="nd-note">${t.note}</small>
      <div class="nd-gw"><span>${t.gw}</span><a href="https://www.instagram.com/lootboxgr/" target="_blank" rel="noopener">${t.fol}</a></div>
    </div></div>`;
}
render();
sec.addEventListener('click',e=>{
  const b=e.target.closest('[data-s]');
  if(b){const k=+b.dataset.s;if(k===cur)return;cur=k;const im=sec.querySelector('#ndMain'),l=lang()==='en'?'en':'el';
    sec.querySelectorAll('[data-s]').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.s===k));
    im.classList.add('out');setTimeout(()=>{im.src=`img/${DROP.shots[k][0]}.webp`;im.alt=DROP.shots[k][1][l];im.onload=()=>im.classList.remove('out')},180);return}
  if(e.target.closest('.nd-go')&&window.SHOP)SHOP.open(idx);
});
document.addEventListener('click',e=>{if(e.target.closest('.lang button'))setTimeout(render,0)});
new IntersectionObserver((en,o)=>{if(en[0].isIntersecting){sec.classList.add('on');o.disconnect()}},{threshold:.15}).observe(sec);
})();
