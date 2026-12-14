document.documentElement.classList.add('js');
document.getElementById('y').textContent=new Date().getFullYear();
const links=document.getElementById('links'),menuBtn=document.getElementById('menuBtn');
const setMenu=open=>{links.classList.toggle('open',open);menuBtn.setAttribute('aria-expanded',open?'true':'false')};
menuBtn.addEventListener('click',()=>setMenu(!links.classList.contains('open')));
document.querySelectorAll('.links a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
const items=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target)}}),{threshold:.05,rootMargin:'0px 0px -5% 0px'});
  items.forEach(el=>{const r=el.getBoundingClientRect();if(r.top<innerHeight)el.classList.add('show');else io.observe(el)});
}else{items.forEach(el=>el.classList.add('show'))}
