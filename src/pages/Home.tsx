import {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, MapPin} from 'lucide-react';
import {AppLink} from '../components/AppLink';
import {Photo, RaceTape, SportIcon} from '../components/Sport';
import {Banner, Film, Gallery, Registration, Team, Transcript} from '../components/Interactive';
import {design, img, materials, sources} from '../data/campaign';
import {accessGroups, distances, roles, schedule} from '../data/race';
import type {Distance, Role} from '../data/race';

const promotion = materials.slice(0,6);
const merchandise = materials.slice(6);

export function Home() {
  const [role, setRole] = useState<Role>('runner');
  const [distance, setDistance] = useState<Distance | ''>('');
  const [selection, setSelection] = useState(0);
  const navigate = useNavigate();

  function choose(nextRole: Role, nextDistance: Distance | '' = '') {
    setRole(nextRole);
    if (nextDistance) setDistance(nextDistance);
    setSelection(previous => previous + 1);
    void navigate('/#registration');
  }

  return <>
    <section className="hero wrap" aria-labelledby="race-title">
      <div className="hero-copy">
        <p className="hero-location"><MapPin size={16}/> Новосибирск <span>Инклюзивный городской забег</span></p>
        <h1 id="race-title">Бежим<span>вместе<span className="hero-period">.</span></span></h1>
        <p className="hero-slogan">Разные возможности.<br/>Общий финиш.</p>
        <p className="hero-description">Инклюзивный городской забег в Новосибирске, где каждый может двигаться в своём темпе. Неважно, сколько километров ты преодолеешь. Главное — мы сделаем это вместе.</p>
        <div className="hero-actions"><AppLink className="button" to="/#registration">Выйти на старт <ArrowUpRight size={19}/></AppLink><AppLink className="under" to="/#distances">Выбрать дистанцию <ArrowDown size={17}/></AppLink></div>
      </div>
      <div className="hero-art">
        <div className="hero-orange" aria-hidden="true"/>
        <div className="hero-photo">
          <img src={img('hero')} srcSet={`${img('hero-640')} 640w, ${img('hero-960')} 960w, ${img('hero')} 1536w`} sizes="(max-width: 760px) 90vw, 55vw" width={1536} height={1024} fetchPriority="high" alt="Разные участники городского забега движутся рядом, в том числе спортсменка на коляске"/>
        </div>
        <svg className="hero-lanes" viewBox="0 0 760 590" fill="none" aria-hidden="true">
          {[0,1,2,3,4].map(i => <path key={i} d={`M${-110 + i*25} 602C${100 + i*16} 350 430 630 790 ${210 + i*26}`} stroke="currentColor" strokeWidth="2.8"/>)}
        </svg>
        <div className="hero-checker checker" aria-hidden="true"/>
        <Photo className="hero-cutout" name="finish" alt="Участники поднимают руки на финише"/>
        <div className="hero-bib" aria-hidden="true"><span>БЕЖИМ ВМЕСТЕ</span><strong>008</strong><small>НОВОСИБИРСК</small></div>
        <div className="hero-note hand">Твой темп —<br/>твои правила!</div>
        <SportIcon name="spark" className="hero-spark"/>
        <SportIcon name="speed" className="hero-speed"/>
      </div>
    </section>
    <RaceTape/>

    <section className="section wrap about-layout" id="race" tabIndex={-1}>
      <div className="about-collage reveal">
        <Photo name="finish" alt="Участники радуются общему финишу"/>
        <Photo name="portrait-3" alt="Участник у беговой дорожки"/>
        <SportIcon name="medal"/><span className="hand">Каждый финиш важен</span>
      </div>
      <div className="section-copy">
        <p className="eyebrow">О забеге</p><h2>Здесь не нужно быть самым быстрым.</h2>
        <p>«Бежим вместе» — это идея городского спортивного события, в котором важны не рекорды, а участие и поддержка. Мы объединяем людей с разным опытом, возрастом и физическими возможностями, чтобы показать: движение может быть доступным каждому.</p>
        <p>Каждый выбирает подходящую дистанцию, удобный темп и способ участия. Потому что настоящий результат — не только пересечь финишную линию, но и сделать это вместе.</p>
      </div>
    </section>

    <section className="barriers section">
      <div className="wrap">
        <div className="barrier-copy"><p className="eyebrow">Почему это важно</p><h2>Участие начинается до старта.</h2><p>Неровное покрытие, неподходящие форматы дистанций и нехватка информации о доступности могут остановить ещё до старта. Стереотипы и страх, что от тебя ждут определённой скорости, тоже мешают. Предварительное описание маршрута, возможность сопровождения и понятная навигация снижают эти барьеры.</p></div>
        <div className="barrier-stat reveal">
          <Photo name="accessible" alt="Два участника с разными способами мобильности движутся рядом"/>
          <div className="stat"><strong>1 из 6</strong><p>Около 16% населения мира живут со значимой инвалидностью. Это глобальная оценка, а не показатель участия в забегах.</p><a className="under" href={sources.who}>ВОЗ · 7 марта 2023 <ArrowUpRight size={16}/></a></div>
        </div>
      </div>
    </section>

    <section className="section wrap" id="distances" tabIndex={-1}>
      <div className="section-heading"><div><p className="eyebrow">Четыре дистанции</p><h2>У каждого свой путь.</h2></div><p>Схемы условные. Маршруты и условия прохождения находятся на стадии разработки.</p></div>
      <div className="distance-track">
        {distances.map((item, index) => <article key={item.id} className={'distance distance-' + index + ' reveal'}>
          <div className="distance-image"><Photo name={item.photo} alt={item.alt}/></div>
          <div className="distance-main">
            <div className="distance-number">{item.number}<small>{item.unit}</small><SportIcon name={index % 2 ? 'route' : 'lanes'}/></div>
            <h3>{item.title}</h3><p>{item.text}</p>
            <button type="button" className="under" onClick={() => choose('runner', item.id)} aria-label={`Выбрать дистанцию: ${item.id} ${item.unit}`}>Выбрать дистанцию <ArrowDownRight size={19}/></button>
          </div>
        </article>)}
      </div>
    </section>

    <section className="section roles-section" id="roles" tabIndex={-1}>
      <div className="wrap">
        <p className="eyebrow">Форматы участия</p><h2>У каждого своя роль.</h2>
        <div className="role-layout">
          {roles.map(item => <article className="role reveal" key={item.id}>
            <div className="role-photo"><Photo name={item.photo} alt={item.alt}/><SportIcon name={item.icon}/></div>
            <h3>{item.title}</h3><p>{item.text}</p>
            <button type="button" className="under" onClick={() => choose(item.id)}>{item.id === 'runner' ? 'Стать участником' : item.action} <ArrowRight size={17}/></button>
          </article>)}
        </div>
      </div>
    </section>

    <section className="section wrap program" id="program" tabIndex={-1}>
      <div className="program-head"><p className="eyebrow">Проектное расписание</p><h2>Программа забега.</h2><p>Пример порядка событий. Дата, место и время пока не утверждены.</p><Photo name="start" alt="Участник завязывает кроссовки перед стартом"/><SportIcon name="watch"/></div>
      <ol className="timeline">
        {schedule.map(([time, text]) => <li key={time}><time dateTime={time}>{time}</time><span>{text}</span></li>)}
      </ol>
    </section>

    <section className="section access" id="access" tabIndex={-1}>
      <div className="wrap">
        <div className="section-heading"><div><p className="eyebrow">Планируемые условия</p><h2>Спорт начинается с доступности.</h2></div><p>Это проектные условия. Их предстоит проверить до утверждения маршрутов.</p></div>
        <div className="access-layout">
          <div className="access-map reveal"><Photo name="accessible" alt="Участники выбирают комфортный темп на маршруте"/><SportIcon name="lanes"/><SportIcon name="flags"/></div>
          <ul>{accessGroups.map(([icon, title, copy]) => <li key={icon}><SportIcon name={icon}/><div><h3>{title}</h3><p>{copy}</p></div></li>)}</ul>
        </div>
      </div>
    </section>

    <section className="section wrap team-section"><h2>Собери свою команду.</h2><Team/></section>

    <section className="section materials-section" id="materials" tabIndex={-1}>
      <div className="wrap"><p className="eyebrow">Рекламная кампания</p><h2>Город выходит на старт.</h2><Gallery items={promotion}/><Banner/></div>
    </section>

    <section className="section wrap" id="merch" tabIndex={-1}>
      <p className="eyebrow">Мерч</p><h2>Форма, которая объединяет.</h2>
      <Gallery items={[...merchandise, materials[3]]} variant="merch"/>
    </section>

    <section className="section film-section" id="film" tabIndex={-1}>
      <div className="wrap film-layout"><div><p className="eyebrow">Рекламный ролик · 20 секунд</p><h2>Почувствуй атмосферу.</h2><Transcript/></div><div className="film-frame"><Film/><img className="film-ribbon" src={design('bib')} alt="" loading="lazy"/></div></div>
    </section>

    <section className="section registration" id="registration" tabIndex={-1}>
      <div className="wrap registration-layout">
        <div className="registration-intro"><p className="eyebrow">Демонстрационная регистрация</p><h2>Твоё место — на старте.</h2><p>Выбирай свой темп, свою дистанцию и свою роль. Остальное сделаем вместе.</p><div className="registration-art"><img src={design('bib')} alt="Пример фирменного стартового номера 008" loading="lazy"/><SportIcon name="arrow"/><SportIcon name="runner"/></div></div>
        <Registration key={selection} role={role} distance={distance} onRole={setRole} onDistance={setDistance}/>
      </div>
    </section>
  </>;
}
