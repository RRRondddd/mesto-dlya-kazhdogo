import {useId, useRef, useState} from 'react';
import type {FormEvent} from 'react';
import {flushSync} from 'react-dom';
import {ArrowUpRight, Download, Maximize, Minimize, Play, RotateCcw, X} from 'lucide-react';
import {AppLink} from './AppLink';
import {SportIcon} from './Sport';
import {asset, design, scenes} from '../data/campaign';
import type {Material} from '../data/campaign';
import {distances, roles, values} from '../data/race';
import type {Distance, Role} from '../data/race';

export function Team() {
  const [picked, setPicked] = useState<string[]>([]);
  const complete = picked.length === values.length;
  return <div className="team">
    <div className="team-choices"><p>Выбери качества, с которыми хочешь выйти на старт.</p><div className="value-choices">
      {values.map(value => <button key={value} type="button" aria-pressed={picked.includes(value)} onClick={() => setPicked(current => current.includes(value) ? current.filter(item => item !== value) : [...current, value])}>{value}</button>)}
    </div></div>
    <div className="team-course">
      <div className="team-runners" aria-hidden="true">{values.map((value, i) => <SportIcon key={value} name={i % 3 === 1 ? 'racer' : 'runner'} className={picked.includes(value) ? 'picked' : ''}/>)}</div>
      <div className="team-result" aria-live="polite">{complete ? <span className="finish-result">Вместе мы сильнее</span> : <span>В команде {picked.length} из {values.length}</span>}</div>
    </div>
  </div>;
}

interface RegistrationProps {
  role: Role;
  distance: Distance | '';
  onRole: (role: Role) => void;
  onDistance: (distance: Distance | '') => void;
}
export function Registration({role, distance, onRole, onDistance}: RegistrationProps) {
  const [bibName, setBibName] = useState('');
  const confirmation = useRef<HTMLHeadingElement>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = event.currentTarget.elements.namedItem('name') as HTMLInputElement;
    const value = name.value.trim();
    if (!value) {
      name.setCustomValidity('Введи имя.');
      name.reportValidity();
      return;
    }
    setBibName(value);
    requestAnimationFrame(() => confirmation.current?.focus());
  }

  if (bibName) {
    const activeDistance = distances.find(item => item.id === distance);
    return <div className="registration-form confirmation">
      <h3 ref={confirmation} tabIndex={-1}>Твой демонстрационный номер</h3>
      <div className="personal-bib"><span>БЕЖИМ ВМЕСТЕ · НОВОСИБИРСК</span><strong>008</strong><b>{bibName}</b><small>{roles.find(item => item.id === role)?.title}{role === 'runner' && activeDistance ? ' · ' + activeDistance.id + ' ' + activeDistance.unit : ''}</small></div>
      <p>Это пример стартового номера. Реальная регистрация не состоялась, данные не отправлены.</p>
      <button type="button" className="under" onClick={() => setBibName('')}>Заполнить снова <RotateCcw size={17}/></button>
    </div>;
  }
  return <form className="registration-form" onSubmit={submit}>
    <p>Учебная форма. Имя и почта используются только в этом окне и никуда не отправляются.</p>
    <label>Имя<input name="name" required maxLength={70} onInput={event => event.currentTarget.setCustomValidity('')}/></label>
    <label>Электронная почта (необязательно)<input name="email" type="email" autoComplete="email"/></label>
    <label>Роль<select value={role} onChange={event => onRole(event.target.value as Role)}>{roles.map(item => <option value={item.id} key={item.id}>{item.title}</option>)}</select></label>
    {role === 'runner' && <label>Дистанция<select required value={distance} onChange={event => onDistance(event.target.value as Distance | '')}><option value="">Выбери дистанцию</option>{distances.map(item => <option key={item.id} value={item.id}>{item.id} {item.unit} — {item.title}</option>)}</select></label>}
    <button className="button">Выйти на старт <ArrowUpRight size={20}/></button>
  </form>;
}

export function Film() {
  const player = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  return <div className="film-player">
    <video ref={player} controls playsInline preload="none" poster={design('frame-5')} aria-label="Рекламный ролик «Бежим вместе»" onPlay={() => setStarted(true)} onEnded={() => setStarted(false)}>
      <source src={asset('downloads/campaign.mp4')} type="video/mp4"/>
      <track kind="captions" src={asset('downloads/campaign.vtt')} srcLang="ru" label="Русский"/>
    </video>
    {!started && <button className="film-play" type="button" aria-label="Воспроизвести ролик" onClick={() => void player.current?.play().catch(() => undefined)}><Play size={27} fill="currentColor"/></button>}
    {started && <button className="film-replay" type="button" onClick={() => {
      if (!player.current) return;
      player.current.currentTime = 0;
      void player.current.play().catch(() => undefined);
    }}>С начала <RotateCcw size={15}/></button>}
  </div>;
}

export function Gallery({items, variant = 'promotion'}: {items: Material[]; variant?: 'promotion' | 'merch' | 'case'}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [active, setActive] = useState<Material>();
  const [expanded, setExpanded] = useState(false);
  const [showMockup, setShowMockup] = useState(true);
  function open(item: Material) {
    flushSync(() => {
      setActive(item);
      setExpanded(false);
      setShowMockup(Boolean(item.mockup));
    });
    dialog.current?.showModal();
  }
  return <>
    <div className={'gallery gallery-' + variant}>{items.map((item, index) => <article key={item.id} className="reveal">
      <button type="button" className="gallery-open" onClick={() => open(item)} aria-haspopup="dialog">
        <img src={design(item.mockup ?? item.id)} alt="" loading="lazy" decoding="async"/>
        <span><span>{item.title}<small>{' '}{item.channel} · {item.format}</small></span><ArrowUpRight size={20}/></span>
      </button>
      {variant === 'case' && <div className="asset-details"><p><b>Аудитория</b> {item.audience}</p><p><b>Задача</b> {item.task}</p>{index === 0 && <p><b>Текст публикации</b> У каждого свой путь. Выбери одну из четырёх дистанций и двигайся в своём темпе. «Бежим вместе» — концепция городского забега в Новосибирске.</p>}</div>}
      <div className="gallery-downloads">{item.files.map(file => <a key={file} className="download" href={asset(file)} download><Download size={15}/> {file.includes('-back.') ? 'Принт спины' : 'Скачать ' + file.split('.').at(-1)?.toUpperCase()}</a>)}</div>
    </article>)}</div>
    <dialog ref={dialog} className="asset-dialog" data-expanded={expanded} aria-labelledby={titleId}
      onClose={event => event.currentTarget.querySelector('video')?.pause()}
      onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
      {active && <div className="modal-content">
        <header className="modal-header"><h3 id={titleId}>{active.title}</h3><div className="modal-controls">
          <button type="button" aria-label="На весь экран" aria-pressed={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? <Minimize size={20}/> : <Maximize size={20}/>}</button>
          <button type="button" aria-label="Закрыть" autoFocus onClick={() => dialog.current?.close()}><X size={23}/></button>
        </div></header>
        <div className="modal-preview">
          {active.id === 'video' && !showMockup ? <Film/> : <img key={showMockup ? 'mock' : 'clean'} src={design(showMockup ? active.mockup! : active.id)} alt={active.title + (showMockup ? ' · мокап' : ' · чистый макет')}/>}
        </div>
        <footer className="modal-footer">
          {active.mockup && <button type="button" className="under" onClick={() => setShowMockup(!showMockup)}>{showMockup ? active.id === 'video' ? 'Смотреть ролик' : 'Чистый макет' : 'Показать мокап'}</button>}
          <a className="download" href={asset(active.files[0])} download><Download size={16}/> Скачать</a>
        </footer>
      </div>}
    </dialog>
  </>;
}

export function Banner() {
  return <div className="interactive-banner">
    <img src={design('banner-live')} alt="Твой темп. Общий финиш." loading="lazy" decoding="async"/>
    <AppLink to="/#registration" className="button">Выйти на старт <ArrowUpRight size={18}/></AppLink>
  </div>;
}
export function Transcript() {
  return <details className="transcript"><summary>Текстовое описание ролика</summary><div className="transcript-body"><ol>{scenes.map(([time, copy, action]) => <li key={time}><b>{time} · {copy}</b> {action}</li>)}</ol><p>Ролик без звука.</p></div></details>;
}
