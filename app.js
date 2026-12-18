document.documentElement.classList.add('js');
// Zuri Clinics preview — lineup selector + WhatsApp booking bar.
const WA = '2348128331967';
let selected = {code:'Z-02', name:'Botox and fillers', price:'from ₦190,000'};
let location_ = 'Dawaki, Abuja';

function waLink(code, name, price, loc){
  const msg = `Hello Zuri Clinics, I would like to book ${code} ${name} (${price}) in ${loc}. Please confirm availability.`;
  return `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
}
function renderBar(){
  document.querySelectorAll('[data-book-title]').forEach(el=>el.textContent=`Selected: ${selected.code} ${selected.name}`);
  document.querySelectorAll('[data-book-sub]').forEach(el=>el.textContent=`${selected.price} · ${location_} · consultation ₦30,000 first`);
  document.querySelectorAll('[data-book-btn]').forEach(el=>{el.href=waLink(selected.code,selected.name,selected.price,location_);el.textContent=`Book ${selected.code} on WhatsApp`;});
}
document.querySelectorAll('.lineup button').forEach(btn=>{
  btn.addEventListener('click',()=>{
    document.querySelectorAll('.lineup button').forEach(b=>{b.classList.remove('sel');b.setAttribute('aria-pressed','false');});
    btn.classList.add('sel'); btn.setAttribute('aria-pressed','true');
    selected={code:btn.dataset.code,name:btn.dataset.name,price:btn.dataset.price};
    renderBar();
  });
});
document.querySelectorAll('.loc button').forEach(btn=>{
  btn.addEventListener('click',()=>{
    document.querySelectorAll('.loc button').forEach(b=>b.classList.remove('sel'));
    btn.classList.add('sel'); location_=btn.dataset.loc; renderBar();
  });
});
renderBar();

// Conversational booking form (prices page)
const form=document.getElementById('hey-form');
if(form){
  const update=()=>{
    const name=document.getElementById('hey-name').value.trim();
    const t=document.getElementById('hey-treatment');
    const loc=document.getElementById('hey-loc').value;
    const day=document.getElementById('hey-day').value.trim();
    const [code,tname,price]=t.value.split('|');
    const msg=`Hello Zuri Clinics, my name is ${name||'___'} and I would like to book ${code} ${tname} (${price}) in ${loc}${day?` on ${day}`:''}. Please confirm availability.`;
    document.getElementById('hey-send').href=`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
  };
  form.addEventListener('input',update); update();
}

// One quiet reveal, respects reduced motion via CSS.
if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
}else{
  document.querySelectorAll('.reveal').forEach(el=>el.classList.add('in'));
}
