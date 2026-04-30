window.addEventListener('load',()=>{setTimeout(()=>loader.style.display='none',1200);});
const text='Software Engineering Student | Fullstack Developer';
let i=0; function type(){if(i<text.length){typing.innerHTML+=text.charAt(i);i++;setTimeout(type,60)}} type();
function scrollToSection(id){document.getElementById(id).scrollIntoView({behavior:'smooth'})}
const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('active')})});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
window.onscroll=()=>{topBtn.style.display=window.scrollY>300?'block':'none'};