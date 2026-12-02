document.querySelectorAll('[data-pick]').forEach(a=>a.addEventListener('click',()=>{const r=document.getElementById('c-'+a.dataset.pick);if(r)r.checked=true}));
document.getElementById('f').addEventListener('submit',e=>{e.preventDefault();
const g=id=>document.getElementById(id).value.trim();
const ph=g('phone').replace(/[\s-]/g,'');
const err=document.getElementById('phone-err');
if(!/^(\+?20)?0?1[0125][0-9]{8}$/.test(ph)){err.style.display='block';document.getElementById('phone').focus();return}
err.style.display='none';
const c=document.querySelector('input[name=c]:checked').value;
let t='السلام عليكم كابتن حمدي، عايز أحجز في منصتك التعليمية.\nالاسم: '+g('name')+'\nالواتساب: '+g('phone')+'\nالكورس: '+c+'\nالمتابعة: '+document.getElementById('mode').selectedOptions[0].text;
if(g('note'))t+='\nملاحظات: '+g('note');
window.location.href='https://wa.me/201003893620?text='+encodeURIComponent(t)});
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)x.target.classList.add('in')}),{threshold:.1});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));

const bar=document.getElementById('bar');addEventListener('scroll',()=>{const h=document.documentElement;bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'});
const tot=document.getElementById('tot');
function upd(){const c=document.querySelector('input[name=c]:checked').id,m=document.getElementById('mode'),comp=c==='c-comprehensive';m.disabled=comp;tot.textContent=comp?'1200 جنيه (عربون 200)':(m.value==='both'?'600 جنيه':'300 جنيه')}document.getElementById('mode').addEventListener('change',()=>upd());
document.querySelectorAll('input[name=c]').forEach(r=>r.addEventListener('change',upd));
document.querySelectorAll('[data-pick]').forEach(a=>a.addEventListener('click',()=>setTimeout(upd,0)));upd();
