import {useEffect,useState} from 'react';
import {Link,Outlet,useLocation} from 'react-router-dom';
import {ArrowUpRight, Menu, X} from 'lucide-react';
import {brand} from '../data/campaign';
const sections = [['project','О проекте'],['values','Наши ценности'],['activities','Возможности'],['materials','Кампания']];
function Logo(){return <Link to="/" className="logo" aria-label="Место для каждого — главная"><img src={brand('mark')} alt=""/><span>место для<br/>каждого<span className="logo-dot">.</span></span></Link>}
export function Layout(){
 const [open,setOpen]=useState(false);
 const location=useLocation();
 useEffect(()=>{
   setOpen(false);
   if(location.hash) {
     const node=document.getElementById(location.hash.slice(1));
     node?.focus({preventScroll:true});
     node?.scrollIntoView();
   } else window.scrollTo(0,0);
 },[location]);
 useEffect(()=>{
   const elements=Array.from(document.querySelectorAll('.reveal'));
   if(!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
   const observer=new IntersectionObserver(entries=>{
      for(const entry of entries) if(entry.isIntersecting){
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
   },{threshold:.12});
   elements.forEach(element=>observer.observe(element));
   return ()=>observer.disconnect();
 },[location.pathname]);
 return <>
 <a className="skip" href="#main" onClick={event=>{event.preventDefault();document.getElementById('main')?.focus();}}>Перейти к содержанию</a>
 <header className="site-header"><div className="wrap header-inner"><Logo/><button className="menu-toggle" onClick={()=>setOpen(!open)} aria-expanded={open} aria-controls="site-nav" aria-label={open?'Закрыть меню':'Открыть меню'}>{open?<X/>:<Menu/>}</button><nav id="site-nav" className={open?'open':''} aria-label="Основная навигация">{sections.map(([id,label])=><Link key={id} onClick={()=>setOpen(false)} to={'/#'+id}>{label}</Link>)}<Link className="case-link" to="/campaign">О кампании <ArrowUpRight size={14}/></Link></nav><Link className="button header-cta" to="/#join">Присоединиться <ArrowUpRight size={17}/></Link></div></header>
 <main key={location.pathname} id="main" tabIndex={-1}><Outlet/></main>
 <footer className="site-footer"><div className="wrap footer-grid"><div><Logo/><p>Разные люди. Равные возможности.</p></div><nav aria-label="Навигация в подвале"><Link to="/#activities">Возможности</Link><Link to="/campaign">Исследование и дизайн</Link><Link to="/guide">Гайдлайн</Link></nav><small>Учебный проект социальной коммуникационной кампании</small></div></footer>
 </>;
}
