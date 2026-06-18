const texts = ["Finance Professional","CMA Finalist","MBA at XIMB","Equity Research Analyst","McKinsey Forward Alumni"];
let count=0,index=0,isDeleting=false;
const el=document.getElementById("typewriter");
function type(){
  const cur=texts[count%texts.length];
  el.textContent=isDeleting?cur.slice(0,--index):cur.slice(0,++index);
  let speed=isDeleting?50:100;
  if(!isDeleting&&index===cur.length){speed=2000;isDeleting=true;}
  else if(isDeleting&&index===0){isDeleting=false;count++;speed=400;}
  setTimeout(type,speed);
}
setTimeout(type,800);

window.addEventListener('scroll',()=>{
  document.getElementById('navbar').classList.toggle('scrolled',scrollY>50);
});

const obs=new IntersectionObserver((entries)=>entries.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target);}
}),{threshold:0.1,rootMargin:'0px 0px -60px 0px'});
document.querySelectorAll('.fade-in').forEach(el=>obs.observe(el));
