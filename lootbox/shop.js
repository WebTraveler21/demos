/* LootBox demo shop: product sheet + order cart that ends in an Instagram DM (no online payment).
   Pages set CSS vars (--s-bg, --s-fg, --s-mut, --s-acc, --s-acc-fg, --s-line, --s-card, --s-rad, --s-shadow, --s-font)
   and call SHOP.init({items, opt, lang:()=>L, cat:(c)=>name}). */
(function(){
const S={
el:{cart:"Καλάθι",empty:"Το καλάθι σου είναι άδειο. Διάλεξε κάτι από τα προϊόντα ή στείλε μας μια custom ιδέα.",add:"＋ Στο καλάθι",added:"Μπήκε στο καλάθι ✓",ask:"Τιμή: ρώτα μας",size:"Μέγεθος",fin:"Φινίρισμα",col:"Χρώμα",qty:"Ποσότητα",notes:"Σημειώσεις (π.χ. όνομα πάνω στο κομμάτι, ημερομηνία που το θες)",name:"Το όνομά σου",send:"Στείλε την παραγγελία στο Instagram",copy:"Αντιγραφή μηνύματος",how:"Δεν πληρώνεις τώρα. Πατάς «Στείλε», το μήνυμα αντιγράφεται και ανοίγει το DM μας. Κάνεις επικόλληση και σου απαντάμε με τιμή, χρόνο και τρόπο πληρωμής.",copied:"Το μήνυμα αντιγράφηκε ✓ Κάνε επικόλληση στο DM μας.",hi:"Γεια σας! Θέλω να παραγγείλω:",nm:"Όνομα",nt:"Σημειώσεις",remove:"Αφαίρεση",close:"Κλείσιμο",any:"Όπως στη φωτογραφία",items:"προϊόντα",cont:"Συνέχισε τις αγορές",custom:"Θέλω κάτι custom"},
en:{cart:"Cart",empty:"Your cart is empty. Pick something from the products or send us a custom idea.",add:"＋ Add to cart",added:"Added to cart ✓",ask:"Price: ask us",size:"Size",fin:"Finish",col:"Colour",qty:"Quantity",notes:"Notes (e.g. a name on the piece, when you need it)",name:"Your name",send:"Send the order on Instagram",copy:"Copy message",how:"You don't pay now. Tap “Send”, the message is copied and our DMs open. Paste it and we'll reply with the price, timing and how to pay.",copied:"Message copied ✓ Paste it in our DMs.",hi:"Hi! I'd like to order:",nm:"Name",nt:"Notes",remove:"Remove",close:"Close",any:"As in the photo",items:"items",cont:"Keep shopping",custom:"I want something custom"}
};
let C={},cart=[];
try{cart=JSON.parse(localStorage.getItem('lb-cart')||'[]')}catch(e){cart=[]}
const save=()=>localStorage.setItem('lb-cart',JSON.stringify(cart));
const t=()=>S[C.lang()]||S.el;
const L=()=>C.lang();
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const optName=(k,v)=>{const f=(C.opt[k]||[]).find(o=>o[0]===v);return f?f[1][L()]:''};
const css=`
.s-ov{position:fixed;inset:0;z-index:85;background:rgba(5,6,12,.66);opacity:0;pointer-events:none;transition:opacity .25s cubic-bezier(.23,1,.32,1)}
.s-ov.on{opacity:1;pointer-events:auto}
.s-sheet{position:fixed;z-index:86;left:50%;top:50%;width:min(920px,calc(100vw - 32px));max-height:calc(100svh - 32px);overflow:auto;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);background:var(--s-card);color:var(--s-fg);border:var(--s-line);border-radius:var(--s-rad);box-shadow:var(--s-shadow);transform:translate(-50%,-46%) scale(.97);opacity:0;pointer-events:none;transition:transform .35s cubic-bezier(.23,1,.32,1),opacity .25s}
.s-sheet.on{transform:translate(-50%,-50%);opacity:1;pointer-events:auto}
.s-sheet .s-im{position:relative;min-height:360px;background:#000;overflow:hidden}
.s-sheet .s-im img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;z-index:1}.s-sheet .s-im::before{content:'';position:absolute;inset:-30px;background:var(--bg) center/cover;filter:blur(24px) brightness(.45);transform:scale(1.1)}
.s-th{position:absolute;z-index:2;left:12px;right:12px;bottom:12px;display:flex;gap:8px;justify-content:center}.s-th button{width:52px;height:52px;border-radius:10px;border:2px solid rgba(255,255,255,.35);background:center/cover;cursor:pointer;opacity:.75;transition:opacity .15s,transform .15s}.s-th button[aria-pressed=true]{border-color:#fff;opacity:1}.s-th button:active{transform:scale(.95)}
.s-sheet .s-b{padding:28px;display:flex;flex-direction:column;gap:16px}
.s-sheet .s-cat{font-size:.78rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--s-mut)}
.s-sheet h3{font-family:var(--s-font);font-size:2rem;line-height:1;text-transform:uppercase}
.s-sheet p{color:var(--s-mut);font-size:.95rem}
.s-price{font-weight:800;font-size:.95rem}
.s-row{display:grid;gap:8px}
.s-row>span{font-size:.75rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--s-mut)}
.s-ch{display:flex;flex-wrap:wrap;gap:6px}
.s-ch button{min-height:40px;padding:0 12px;border-radius:10px;border:var(--s-bd);font-size:.85rem;font-weight:700;background:transparent;color:inherit}
.s-ch button[aria-pressed=true]{background:var(--s-acc);color:var(--s-acc-fg);border-color:var(--s-acc)}
.s-ch .s-sw{width:40px;padding:0;position:relative}
.s-ch .s-sw[aria-pressed=true]{outline:3px solid var(--s-acc);outline-offset:2px}
.s-q{display:inline-flex;align-items:center;border:var(--s-bd);border-radius:10px;overflow:hidden;width:max-content}
.s-q button{width:44px;height:44px;font-size:1.2rem;font-weight:800;background:transparent;color:inherit}
.s-q b{min-width:36px;text-align:center;font-variant-numeric:tabular-nums}
.s-go{display:flex;align-items:center;justify-content:center;gap:8px;min-height:52px;padding:0 20px;border-radius:12px;background:var(--s-acc);color:var(--s-acc-fg);font-weight:800;font-size:1rem;border:0;cursor:pointer;width:100%;text-decoration:none;transition:transform .14s}
.s-go:active{transform:scale(.97)}
.s-go.s-ghost{background:transparent;color:inherit;border:var(--s-bd)}
.s-x{position:absolute;right:12px;top:12px;z-index:2;width:44px;height:44px;border-radius:50%;background:rgba(0,0,0,.55);color:#fff;font-size:1.1rem;border:0;cursor:pointer}
.s-dr{position:fixed;z-index:86;right:0;top:0;bottom:0;width:min(440px,100vw);background:var(--s-card);color:var(--s-fg);border-left:var(--s-line);display:flex;flex-direction:column;transform:translateX(102%);transition:transform .38s cubic-bezier(.23,1,.32,1)}
.s-dr.on{transform:none}
.s-dh{display:flex;align-items:center;justify-content:space-between;padding:18px 20px;border-bottom:var(--s-bd)}
.s-dh h3{font-family:var(--s-font);font-size:1.6rem;text-transform:uppercase}
.s-dh button{width:44px;height:44px;border-radius:50%;border:var(--s-bd);background:transparent;color:inherit;font-size:1rem;cursor:pointer}
.s-list{flex:1;overflow:auto;padding:8px 20px}
.s-it{display:grid;grid-template-columns:64px 1fr auto;gap:12px;align-items:center;padding:14px 0;border-bottom:var(--s-bd)}
.s-it img{width:64px;height:64px;object-fit:cover;border-radius:10px}
.s-it b{display:block;font-size:.95rem;line-height:1.2}
.s-it small{display:block;color:var(--s-mut);font-size:.78rem;margin-top:2px}
.s-it .s-q button{width:34px;height:34px;font-size:1rem}
.s-it .s-q b{min-width:26px}
.s-rm{background:none;border:0;color:var(--s-mut);font-size:.75rem;text-decoration:underline;cursor:pointer;padding:4px 0;margin-top:4px}
.s-emp{padding:32px 0;color:var(--s-mut);text-align:center}
.s-ft{padding:16px 20px calc(16px + env(safe-area-inset-bottom));border-top:var(--s-bd);display:grid;gap:10px}
.s-ft input,.s-ft textarea{width:100%;background:transparent;color:inherit;border:var(--s-bd);border-radius:10px;padding:12px 14px;font:inherit;font-size:16px}
.s-ft textarea{min-height:64px;resize:vertical}
.s-ft small{color:var(--s-mut);font-size:.76rem;line-height:1.45}
.cartbtn{position:relative;display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:12px;cursor:pointer}
.cartbtn svg{width:22px;height:22px}
.cartbtn i{position:absolute;right:-4px;top:-4px;min-width:20px;height:20px;padding:0 5px;border-radius:999px;background:var(--s-acc);color:var(--s-acc-fg);font-style:normal;font-size:.7rem;font-weight:800;display:grid;place-items:center;transform:scale(0);transition:transform .25s cubic-bezier(.23,1,.32,1)}
.cartbtn i.on{transform:scale(1)}
.cartbtn.bump{animation:sbump .4s cubic-bezier(.23,1,.32,1)}
@keyframes sbump{40%{transform:scale(1.18)}}
.s-toast{position:fixed;left:50%;bottom:90px;z-index:95;transform:translate(-50%,30px);opacity:0;background:var(--s-acc);color:var(--s-acc-fg);padding:12px 18px;border-radius:12px;font-weight:800;font-size:.9rem;transition:transform .3s cubic-bezier(.23,1,.32,1),opacity .3s;pointer-events:none;white-space:nowrap}
.s-toast.on{transform:translate(-50%,0);opacity:1}
@media (max-width:760px){
 .s-sheet{left:0;right:0;top:auto;bottom:0;width:100%;max-height:92svh;grid-template-columns:1fr;border-radius:var(--s-rad) var(--s-rad) 0 0;transform:translateY(100%);opacity:1}
 .s-sheet.on{transform:none}
 .s-sheet .s-im{min-height:0;aspect-ratio:4/3}
 .s-sheet .s-b{padding:20px 18px calc(20px + env(safe-area-inset-bottom))}
 .s-sheet h3{font-size:1.6rem}
}
@media (prefers-reduced-motion:reduce){.s-sheet,.s-dr,.s-ov,.s-toast{transition:none}}`;
function el(h){const d=document.createElement('div');d.innerHTML=h.trim();return d.firstChild}
let sheet,ov,dr,toastEl,cur=null,sel={};
function init(cfg){C=cfg;
  document.head.appendChild(Object.assign(document.createElement('style'),{textContent:css}));
  ov=el('<div class="s-ov"></div>');document.body.appendChild(ov);
  sheet=el('<div class="s-sheet" role="dialog" aria-modal="true"></div>');document.body.appendChild(sheet);
  dr=el('<aside class="s-dr" aria-label="Cart"></aside>');document.body.appendChild(dr);
  toastEl=el('<div class="s-toast" role="status"></div>');document.body.appendChild(toastEl);
  ov.addEventListener('click',closeAll);addEventListener('keydown',e=>{if(e.key==='Escape')closeAll()});
  document.querySelectorAll('[data-cart]').forEach(b=>b.addEventListener('click',openCart));
  badge();
}
function closeAll(){sheet.classList.remove('on');dr.classList.remove('on');ov.classList.remove('on')}
function toast(m){toastEl.textContent=m;toastEl.classList.add('on');clearTimeout(toast._t);toast._t=setTimeout(()=>toastEl.classList.remove('on'),2200)}
function badge(){const n=cart.reduce((a,b)=>a+b.q,0);document.querySelectorAll('[data-cart] i').forEach(i=>{i.textContent=n;i.classList.toggle('on',n>0)})}
function bump(){document.querySelectorAll('[data-cart]').forEach(b=>{b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')})}
function chips(k,cur){return (C.opt[k]||[]).map(([v,n])=>k==='col'?`<button type="button" class="s-sw" data-k="${k}" data-v="${v}" style="background:${v}" aria-pressed="${cur===v}" aria-label="${esc(n[L()])}" title="${esc(n[L()])}"></button>`:`<button type="button" data-k="${k}" data-v="${v}" aria-pressed="${cur===v}">${esc(n[L()])}</button>`).join('')}
function open(i){cur=i;const it=C.items[i],s=t();sel={size:null,fin:null,col:null,q:1};
  const sizes=(C.opt.size||[]).filter(o=>o[0]!=='x');
  sheet.innerHTML=`<button class="s-x" type="button" aria-label="${s.close}">✕</button><div class="s-im" style="--bg:url(img/${it.img}.webp)"><img src="img/${it.img}.webp" alt="${esc(it.n[L()])}">${it.g?`<div class="s-th">${it.g.map((g,k)=>`<button type="button" data-g="${g}" aria-pressed="${k===0}" style="background-image:url(img/${g}.webp)" aria-label="${k+1}"></button>`).join('')}</div>`:''}</div>
  <div class="s-b"><span class="s-cat">${esc(C.cat(it.c))}</span><h3>${esc(it.n[L()])}</h3><p>${esc(it.d[L()])}</p><span class="s-price">${s.ask}</span>
  <div class="s-row"><span>${s.size}</span><div class="s-ch">${sizes.map(([v,n])=>`<button type="button" data-k="size" data-v="${v}" aria-pressed="false">${esc(n[L()])}</button>`).join('')}</div></div>
  <div class="s-row"><span>${s.fin}</span><div class="s-ch">${chips('fin')}</div></div>
  <div class="s-row"><span>${s.col}</span><div class="s-ch">${chips('col')}</div></div>
  <div class="s-row"><span>${s.qty}</span><div class="s-q"><button type="button" data-q="-1" aria-label="-">−</button><b id="sQ">1</b><button type="button" data-q="1" aria-label="+">+</button></div></div>
  <button class="s-go" type="button" id="sAdd">${s.add}</button></div>`;
  sheet.querySelector('.s-x').onclick=closeAll;
  sheet.querySelectorAll('.s-ch button').forEach(b=>b.onclick=()=>{const k=b.dataset.k;sel[k]=sel[k]===b.dataset.v?null:b.dataset.v;b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',sel[k]===x.dataset.v))});
  sheet.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{sel.q=Math.max(1,Math.min(20,sel.q+ +b.dataset.q));sheet.querySelector('#sQ').textContent=sel.q});
  sheet.querySelector('#sAdd').onclick=()=>{add(cur,sel);closeAll();toast(s.added);bump()};
  ov.classList.add('on');requestAnimationFrame(()=>sheet.classList.add('on'));sheet.querySelector('.s-x').focus({preventScroll:true});
}
function add(i,o){const key=[i,o.size,o.fin,o.col].join('|');const f=cart.find(c=>c.key===key);if(f)f.q+=o.q;else cart.push({key,i,size:o.size,fin:o.fin,col:o.col,q:o.q});save();badge();if(dr.classList.contains('on'))renderCart()}
function line(c){const it=C.items[c.i],bits=[c.size&&optName('size',c.size),c.fin&&optName('fin',c.fin),c.col&&optName('col',c.col)].filter(Boolean);return {it,opts:bits.length?bits.join(' · '):t().any}}
function msg(){const s=t(),l=[s.hi];cart.forEach(c=>{const {it,opts}=line(c);l.push(`• ${c.q}× ${it.n[L()]} (${opts})`)});const n=(dr.querySelector('#sNote')||{}).value;if(n&&n.trim())l.push(`${s.nt}: ${n.trim()}`);const nm=(dr.querySelector('#sName')||{}).value;if(nm&&nm.trim())l.push(`${s.nm}: ${nm.trim()}`);return l.join('\n')}
async function copy(){const m=msg();try{await navigator.clipboard.writeText(m)}catch(e){const ta=document.createElement('textarea');ta.value=m;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove()}toast(t().copied)}
function renderCart(){const s=t(),n=cart.reduce((a,b)=>a+b.q,0);const keepN=(dr.querySelector('#sNote')||{}).value||'',keepM=(dr.querySelector('#sName')||{}).value||'';
  dr.innerHTML=`<div class="s-dh"><h3>${s.cart}${n?` · ${n}`:''}</h3><button type="button" aria-label="${s.close}">✕</button></div>
  <div class="s-list">${cart.length?cart.map((c,k)=>{const {it,opts}=line(c);return `<div class="s-it"><img src="img/${it.img}.webp" alt=""><div><b>${esc(it.n[L()])}</b><small>${esc(opts)}</small><button class="s-rm" type="button" data-rm="${k}">${s.remove}</button></div><div class="s-q"><button type="button" data-d="${k}" data-q="-1" aria-label="-">−</button><b>${c.q}</b><button type="button" data-d="${k}" data-q="1" aria-label="+">+</button></div></div>`}).join(''):`<p class="s-emp">${s.empty}</p>`}</div>
  <div class="s-ft">${cart.length?`<input id="sName" type="text" autocomplete="given-name" placeholder="${s.name}"><textarea id="sNote" placeholder="${s.notes}"></textarea><a class="s-go" id="sSend" href="https://ig.me/m/lootboxgr" target="_blank" rel="noopener">${s.send}</a><button class="s-go s-ghost" type="button" id="sCopy">${s.copy}</button><small>${s.how}</small>`:`<a class="s-go" href="#order" id="sCustom">${s.custom}</a><button class="s-go s-ghost" type="button" id="sCont">${s.cont}</button>`}</div>`;
  if(dr.querySelector('#sNote')){dr.querySelector('#sNote').value=keepN;dr.querySelector('#sName').value=keepM}
  dr.querySelector('.s-dh button').onclick=closeAll;
  dr.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{cart.splice(+b.dataset.rm,1);save();badge();renderCart()});
  dr.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const c=cart[+b.dataset.d];c.q=Math.max(1,Math.min(20,c.q+ +b.dataset.q));save();badge();renderCart()});
  const sd=dr.querySelector('#sSend');if(sd)sd.onclick=copy;const cp=dr.querySelector('#sCopy');if(cp)cp.onclick=copy;
  const cu=dr.querySelector('#sCustom');if(cu)cu.onclick=closeAll;const co=dr.querySelector('#sCont');if(co)co.onclick=()=>{closeAll();const p=document.querySelector('#loot');if(p)p.scrollIntoView({behavior:'smooth'})};
}
function openCart(){renderCart();ov.classList.add('on');dr.classList.add('on')}
function quickAdd(i){add(i,{size:null,fin:null,col:null,q:1});toast(t().added);bump()}
window.SHOP={init,open,openCart,quickAdd,refresh:()=>{badge();if(dr&&dr.classList.contains('on'))renderCart()}};
})();
document.addEventListener('click',e=>{const b=e.target.closest('.s-th button');if(!b)return;const w=b.closest('.s-im');w.querySelector('img').src=`img/${b.dataset.g}.webp`;w.style.setProperty('--bg',`url(img/${b.dataset.g}.webp)`);w.querySelectorAll('.s-th button').forEach(x=>x.setAttribute('aria-pressed',x===b))});
