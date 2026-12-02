import {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {Outlet, useLocation} from 'react-router-dom';
import {ArrowUpRight, Menu, X} from 'lucide-react';
import {brand} from '../data/campaign';
import {AppLink, reducedMotion} from './AppLink';
import {RaceTape, SportIcon} from './Sport';

const sections = [['race','О забеге'],['distances','Дистанции'],['program','Программа'],['access','Доступность'],['merch','Мерч']];
const compactHeader = '(max-width: 1000px)';

function Logo() {
  return <AppLink to="/" className="logo" aria-label="Бежим вместе — главная"><img src={brand('horizontal')} alt="" width={174} height={59}/></AppLink>;
}

export function Layout() {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(() => matchMedia(compactHeader).matches);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const main = useRef<HTMLElement>(null);
  const location = useLocation();
  const previous = useRef<typeof location | null>(null);

  useEffect(() => {
    const query = matchMedia(compactHeader);
    function resize() {
      setCompact(query.matches);
      setOpen(false);
    }
    query.addEventListener('change', resize);
    return () => query.removeEventListener('change', resize);
  }, []);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      setOpen(false);
      toggle.current?.focus();
    }
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  useLayoutEffect(() => {
    const from = previous.current;
    if (from === location) return;
    previous.current = location;
    setOpen(false);

    const samePage = from?.pathname === location.pathname;
    const behavior = samePage && !matchMedia(reducedMotion).matches ? 'smooth' : 'instant';
    const target = location.hash ? document.getElementById(location.hash.slice(1)) : null;
    if (target) {
      target.focus({preventScroll: true});
      target.scrollIntoView({behavior});
    } else {
      if (from && !samePage) main.current?.focus({preventScroll: true});
      window.scrollTo({top: 0, behavior});
    }
  }, [location]);

  useEffect(() => {
    if (!main.current || !('IntersectionObserver' in window) || matchMedia(reducedMotion).matches) return;
    const nodes = [...main.current.querySelectorAll(
      '.reveal, .section h2, .section h2 + p, .moodboard, .case-audience article, .logo-sketches article, .timeline li'
    )].filter(node => node.getBoundingClientRect().top > window.innerHeight);
    const observer = new IntersectionObserver(entries => {
      for (const {target, isIntersecting} of entries) {
        if (!isIntersecting) continue;
        target.classList.remove('reveal-pending');
        observer.unobserve(target);
      }
    });
    for (const node of nodes) {
      node.classList.add('reveal-pending');
      observer.observe(node);
    }
    return () => {
      observer.disconnect();
      for (const node of nodes) node.classList.remove('reveal-pending');
    };
  }, [location.pathname]);

  return <>
    <a className="skip" href="#main" onClick={event => {
      event.preventDefault();
      main.current?.focus();
    }}>Перейти к содержанию</a>
    <header className="site-header" ref={header}>
      <div className="wrap header-inner">
        <Logo/>
        <button ref={toggle} type="button" className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="site-nav" aria-label={open ? 'Закрыть меню' : 'Открыть меню'}>
          {open ? <X/> : <Menu/>}
        </button>
        <nav id="site-nav" className={open ? 'open' : ''} inert={compact && !open} aria-label="Основная навигация">
          {sections.map(([id,label]) => <AppLink key={id} onClick={() => setOpen(false)} to={'/#'+id}>{label}</AppLink>)}
          <AppLink className="case-link" onClick={() => setOpen(false)} to="/campaign">О кампании <ArrowUpRight size={14}/></AppLink>
        </nav>
        <AppLink className="button header-cta" to="/#registration">Выйти на старт <ArrowUpRight size={17}/></AppLink>
      </div>
    </header>
    <main key={location.pathname} id="main" tabIndex={-1} ref={main}><Outlet/></main>
    <footer className="site-footer">
      <RaceTape/>
      <div className="wrap footer-grid">
        <div className="footer-title"><strong>Увидимся<br/>на старте!</strong><SportIcon name="confetti"/></div>
        <div className="footer-links"><Logo/><nav aria-label="Навигация в подвале"><AppLink to="/#distances">Дистанции</AppLink><AppLink to="/#registration">Выйти на старт</AppLink><AppLink to="/campaign">О кампании</AppLink><AppLink to="/guide">Гайдлайн</AppLink></nav></div>
        <small>Учебный проект социальной коммуникационной кампании · Новосибирск</small>
      </div>
    </footer>
  </>;
}
