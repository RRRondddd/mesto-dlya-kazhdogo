import {ArrowDown, ArrowUpRight, Asterisk, HeartHandshake, Sparkles, UsersRound} from 'lucide-react';
import {AppLink} from '../components/AppLink';
import {img,sources,design} from '../data/campaign';
import {Banner,Film,Gallery,Join,Mosaic,Transcript} from '../components/Interactive';
const values=[
 ['Равенство','У каждого человека есть право быть услышанным и участвовать в жизни общества.'],
 ['Принятие','Нам не нужно быть одинаковыми, чтобы понимать друг друга.'],
 ['Поддержка','Даже небольшое действие может помочь человеку почувствовать себя частью сообщества.'],
 ['Открытость','Мы создаём пространство, где различия не становятся препятствием для общения.']
];
const activities=[
 ['community','Встречаемся','Открытые встречи, знакомство и общение.',UsersRound,'Люди работают за общим столом'],
 ['creativity','Создаём','Совместные мастер-классы и творческие проекты.',Sparkles,'Участники творческой мастерской'],
 ['volunteering','Помогаем','Волонтёрские инициативы и общественные мероприятия.',HeartHandshake,'Волонтёры благоустраивают общее пространство']
] as const;
export function Home(){
 return <>
 <section className="hero wrap">
 <div className="hero-copy"><div className="eyebrow"><span className="pin"/> СОЦИАЛЬНАЯ КАМПАНИЯ</div><h1>Здесь есть<br/>место <em>тебе.</em></h1><p>Мы разные, но именно это делает нас сильнее. Создаём пространство, где каждый может быть собой, находить поддержку и становиться частью чего-то большего.</p><div className="hero-actions"><AppLink className="button" to="/#join">Стать частью сообщества <ArrowUpRight size={19}/></AppLink><AppLink className="under" to="/#project">Узнать больше <ArrowDown size={16}/></AppLink></div></div>
 <div className="hero-art" aria-label="Фотоколлаж о сообществе"><div className="paper backing"/><div className="paper gingham"/><div className="portrait-card portrait-left"><img src={img('portrait-2')} alt="Молодой человек улыбается"/></div><div className="hero-photo"><img fetchPriority="high" width={1536} height={1024} srcSet={`${img('hero-640')} 640w, ${img('hero-960')} 960w, ${img('hero')} 1536w`} sizes="(max-width: 840px) min(86vw, 570px), (max-width: 1440px) 44vw, 700px" src={img('hero')} alt="Друзья смеются вместе, один из них сидит в инвалидной коляске"/></div><div className="portrait-card portrait-right"><img src={img('portrait-1')} alt="Улыбающаяся девушка с кудрявыми волосами"/></div><span className="tape" aria-hidden="true"/><span className="hand together">Вместе!</span><span className="hand yourself">Будь собой</span><span className="hand important">Каждый важен</span><Asterisk className="hero-star" aria-hidden="true"/><svg className="hero-arrow" viewBox="0 0 110 64" aria-hidden="true"><path d="M5 10c17 39 61 49 96 24M77 28l25 5-11 20" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg></div>
 </section>
 <div className="ticker"><div className="ticker-track">{[0,1,2,3,4,5].map(i=><span key={i} aria-hidden={i>0}>РАЗНЫЕ ЛЮДИ <i>✳</i> РАВНЫЕ ВОЗМОЖНОСТИ <i>✳</i> ВМЕСТЕ МЫ СИЛЬНЕЕ <i>✳</i></span>)}</div></div>
 <section className="section wrap split why" id="project" tabIndex={-1}><div><small className="eyebrow">01 / О ПРОЕКТЕ</small><h2>Никто не должен чувствовать себя лишним.</h2><p>Одиночество — ощущение нехватки близких связей. Социальная изоляция — объективно ограниченное число контактов. Доступность социальных связей важна для благополучия в обоих случаях.</p><a className="under" href={sources.news}>Источник · ВОЗ, 2025 <ArrowUpRight size={16}/></a></div><div className="stat"><strong>1 из 6</strong><p>Примерно каждый шестой человек в мире испытывает одиночество, согласно данным Всемирной организации здравоохранения за 2025 год.</p></div></section>
 <section className="values section" id="values" tabIndex={-1}><div className="wrap"><small className="eyebrow">02 / НАШИ ЦЕННОСТИ</small><h2>Разные люди.<br/>Равные возможности.</h2><div className="values-grid">{values.map(([title,copy],i)=><article className={'value value-'+i} key={title}><Asterisk aria-hidden="true"/><h3>{title}</h3><p>{copy}</p></article>)}<img className="value-photo reveal" src={img('friendship')} alt="Друзья смеются во время прогулки" loading="lazy" decoding="async"/><img className="value-support reveal" src={img('support')} alt="Два человека помогают друг другу собрать плакат" loading="lazy" decoding="async"/></div></div></section>
 <section className="section wrap" id="activities" tabIndex={-1}><small className="eyebrow">03 / ВОЗМОЖНОСТИ</small><h2>Что нас объединяет</h2><p>Три формата будущего сообщества.</p><div className="activities">{activities.map(([source,title,copy,Icon,alt])=><article className="reveal" key={title}><img src={img(source)} alt={alt} loading="lazy" decoding="async"/><h3><Icon size={24}/> {title}</h3><p>{copy}</p></article>)}</div></section>
 <section className="mosaic-section section"><div className="wrap split"><div><h2>Из чего складывается сильное сообщество?</h2></div><Mosaic/></div></section>
 <section className="section wrap" id="materials" tabIndex={-1}><small className="eyebrow">04 / КАМПАНИЯ</small><h2>Идея, которая выходит за рамки экрана.</h2><Gallery/><Banner/></section>
 <section className="section film-section"><div className="wrap split"><div><small className="eyebrow">СОЦИАЛЬНЫЙ РОЛИК · 15 СЕК</small><h2>Вместе мы можем больше.</h2><Transcript/></div><Film/></div></section>
 <section className="section wrap"><h2>Носи то, во что веришь.</h2><div className="merch">{[['shirt','Кремовая и терракотовая футболки'],['tote','Хлопковый шоппер'],['stickers','Лист стикеров']].map(([key,title])=><figure key={key}><img src={design(key)} alt={title} loading="lazy" decoding="async"/><figcaption>{title}</figcaption></figure>)}</div></section>
 <Join/>
 </>;
}
