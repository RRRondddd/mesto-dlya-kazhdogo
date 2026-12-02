import {ArrowUpRight, Download, Printer} from 'lucide-react';
import {AppLink} from '../components/AppLink';
import {Photo, SportIcon} from '../components/Sport';
import {asset, brand, colors, design, logoVersions, patterns} from '../data/campaign';

export function Guide() {
  return <div className="guide wrap">
    <div className="guide-toolbar"><AppLink className="under" to="/campaign#guide">К кампании <ArrowUpRight size={16}/></AppLink><a className="download" href={asset('downloads/brand-guide.pdf')} download><Download size={17}/> Скачать PDF</a><button type="button" className="button" onClick={() => window.print()}><Printer size={17}/> Печать</button></div>
    <article className="guide-sheet">
      <header className="guide-cover"><div><p className="eyebrow">01 / Фирменный стиль</p><h1>Бежим вместе.</h1><p>Разные возможности. Общий финиш.</p></div><img src={brand('mark')} alt="Графический знак кампании"/></header>
      <h2>Логотип и версии</h2>
      <div className="guide-logos">{logoVersions.map(([key,title]) => <figure key={key}><div className={'version-logo version-'+key}><img src={brand(key)} alt=""/></div><figcaption>{title}</figcaption></figure>)}</div>
      <div className="guide-row"><img src={brand('construction')} alt="Сетка построения и охранное поле"/><div><h3>Охранное поле и размер</h3><p>Отступ X равен диаметру головы бегуна. Полный логотип — от 32 мм или 120 px. От 24 px используйте отдельный знак.</p></div></div>
      <h2>Палитра</h2><div className="guide-colors">{colors.map(([title,code]) => <div key={code}><div style={{background:code}}/><b>{title}</b><br/>{code}</div>)}</div>
      <h2>Типографика</h2><div className="guide-row"><div><strong>500 м / 1 км / 3 км / 5 км</strong><p>Futura и техническая альтернатива Jost для кириллицы.</p></div><div><span className="hand">Твой темп!</span><p>Comic Sans и Bad Script для рукописных акцентов.</p></div></div>
    </article>
    <article className="guide-sheet">
      <header className="guide-cover"><div><p className="eyebrow">02 / Визуальный язык</p><h2>В движении.</h2><p>Фотография, паттерны и рекламные носители.</p></div><SportIcon name="flags"/></header>
      <div className="guide-patterns">{patterns.map(([key,title]) => <figure key={key}><img src={brand(key)} alt=""/><figcaption>{title}</figcaption></figure>)}</div>
      <div className="guide-symbols">{['watch','medal','bib','arrow','racer','whistle'].map(name => <SportIcon name={name} key={name}/>)}</div>
      <div className="guide-row"><Photo name="guide-race" alt="Бегуны на городской дистанции, вид со спины"/><div><h3>Фотография и композиция</h3><p>Дневной свет, живые эмоции и разные ракурсы. Чередуйте общий план, портрет и детали экипировки. Оставляйте свободное поле для заголовка и сохраняйте лица открытыми.</p></div></div>
      <div className="guide-comparison"><figure><img src={brand('horizontal')} alt="Логотип в исходных пропорциях"/><figcaption>Верно · свободное поле и исходные пропорции</figcaption></figure><figure><img className="incorrect-logo" src={brand('horizontal')} alt="Искажённые пропорции логотипа"/><figcaption>Ошибка · сжатие знака</figcaption></figure></div>
      <div className="guide-examples">{[['post','Пост'],['poster','Афиша'],['shirt-mock','Футболка'],['medal-mock','Медаль']].map(([key,title]) => <figure key={key}><img src={design(key)} alt=""/><figcaption>{title}</figcaption></figure>)}</div>
      <h3>Tone of voice</h3><p>Говорите коротко, уважительно и прямо. Дайте понятный следующий шаг: «Выбери дистанцию», «Двигайся в своём темпе».</p>
    </article>
  </div>;
}
