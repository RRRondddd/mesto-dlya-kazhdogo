import {useRef,useState} from 'react';
import type {FormEvent} from 'react';
import {flushSync} from 'react-dom';
import {ArrowUpRight, Download, Maximize, Minimize, X} from 'lucide-react';
import {AppLink} from './AppLink';
import {asset, design, materials, scenes} from '../data/campaign';

export function Mosaic(){
 const options=['уважение','дружба','равенство','забота','доверие','принятие','поддержка','открытость'];
 const [selected,setSelected]=useState<string[]>([]);
 return <div className="mosaic"><div className="pieces">{options.map(option=><button type="button" aria-pressed={selected.includes(option)} key={option} onClick={()=>setSelected(current=>current.includes(option)?current.filter(item=>item!==option):[...current,option])}>{option}</button>)}</div><div className="mosaic-result" aria-live="polite">{selected.length>0?<p>Сильное сообщество начинается с каждого из нас.</p>:<p>Выбери слова, которые важны тебе.</p>}</div></div>;
}
export function Join(){
 const [done,setDone]=useState(false);
 const confirmation=useRef<HTMLHeadingElement>(null);
 function submit(event:FormEvent<HTMLFormElement>){
   event.preventDefault();
   const field=event.currentTarget.elements.namedItem('name') as HTMLInputElement;
   if(!field.value.trim()){field.setCustomValidity('Введи имя.');field.reportValidity();return;}
   event.currentTarget.reset();
   setDone(true);
   requestAnimationFrame(()=>confirmation.current?.focus());
 }
 return <section className="join" id="join" tabIndex={-1}><div className="wrap split"><div><small className="eyebrow">ПРИСОЕДИНЯЙСЯ</small><h2>Первый шаг начинается с тебя.</h2><p>Неважно, кто ты и откуда. Если тебе близка идея открытого сообщества — здесь есть место для тебя.</p></div>{done?<div className="join-form"><h3 tabIndex={-1} ref={confirmation}>Спасибо за первый шаг!</h3><p>Это учебный прототип. Реальная заявка не отправлена, данные не сохранены.</p><button className="button" onClick={()=>setDone(false)}>Заполнить снова</button></div>:<form className="join-form" onSubmit={submit}><p>Демонстрационная форма. Введённые данные не отправляются и не сохраняются.</p><label>Имя<input name="name" required maxLength={100} onInput={event=>event.currentTarget.setCustomValidity('')}/></label><label>Электронная почта (необязательно)<input name="email" type="email"/></label><label>Чем хочется заниматься<select name="activity" required defaultValue=""><option value="" disabled>Выбери направление</option>{['Общение','Творчество','Волонтёрство','Другое'].map(item=><option key={item}>{item}</option>)}</select></label><button className="button">Присоединиться <ArrowUpRight size={18}/></button></form>}</div></section>;
}
export function Film(){
 return <video controls playsInline preload="none" poster={design('frame-4')} aria-label="Социальный ролик «Место для каждого»"><source src={asset('downloads/campaign.mp4')} type="video/mp4"/><track kind="captions" src={asset('downloads/campaign.vtt')} srcLang="ru" label="Русский"/></video>;
}
const exportsByMaterial: Record<string,[string,string]> = {
 post:['vk-post.png','PNG'],story:['vk-story.png','PNG'],poster:['poster-a3.pdf','PDF'],banner:['web-banner.png','PNG']
};
export function Gallery({details = false}: {details?: boolean}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<(typeof materials)[number]>();
  const [expanded, setExpanded] = useState(false);

  function open(item: (typeof materials)[number]) {
    flushSync(() => {
      setActive(item);
      setExpanded(false);
    });
    dialog.current?.showModal();
  }

  return <>
    <div className="gallery">{materials.map(item => {
      const [key, title, size, channel, task] = item;
      const isVideo = key === 'video';
      const alternative = exportsByMaterial[key];
      return <article key={key}>
        <button type="button" className="gallery-open" onClick={() => open(item)} aria-label={'Открыть макет: ' + title} aria-haspopup="dialog">
          <img src={design(isVideo ? 'frame-4' : key)} alt="" loading="lazy" decoding="async"/>
          <span>{title} <ArrowUpRight size={18}/></span>
        </button>
        {details && <p>{size} · {channel}<br/>{task}</p>}
        <div className="gallery-downloads">
          <a className="download" href={materialFile(key)} download><Download size={15}/> Скачать {isVideo ? 'MP4' : 'SVG'}</a>
          {alternative && <a className="download export" href={asset('downloads/' + alternative[0])} download><Download size={15}/> Скачать {alternative[1]}</a>}
        </div>
      </article>;
    })}</div>
    <dialog
      ref={dialog}
      className="asset-dialog"
      data-expanded={expanded}
      aria-labelledby="modal-title"
      onClose={event => event.currentTarget.querySelector('video')?.pause()}
      onClick={event => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      {active && <div className="modal-content">
        <header className="modal-header">
          <h3 id="modal-title">{active[1]}</h3>
          <div className="modal-controls">
            <button type="button" aria-label="На весь экран" aria-pressed={expanded} onClick={() => setExpanded(!expanded)}>
              {expanded ? <Minimize size={21}/> : <Maximize size={21}/>}
            </button>
            <button type="button" aria-label="Закрыть макет" autoFocus onClick={() => dialog.current?.close()}><X size={23}/></button>
          </div>
        </header>
        <div className="modal-preview">
          {active[0] === 'video' ? <Film/> : <img src={design(active[0])} alt={active[1]}/>}
        </div>
        <footer className="modal-footer">
          <p>{active[2]} · {active[3]}</p>
          <a className="download" href={materialFile(active[0])} download><Download size={15}/> Скачать макет</a>
        </footer>
      </div>}
    </dialog>
  </>;
}

function materialFile(key: string) {
  return key === 'video' ? asset('downloads/campaign.mp4') : design(key);
}
export function Banner(){return <div className="interactive-banner"><img src={design('banner-live')} alt="Сильнее, когда вместе. Найди своё место." loading="lazy"/><AppLink to="/#join" className="button">Присоединиться <ArrowUpRight size={18}/></AppLink></div>}
export function Transcript(){return <details className="transcript"><summary>Текстовое описание ролика</summary><div className="transcript-body"><ol>{scenes.map(([time,copy,action])=><li key={time}><b>{time} · {copy}</b> {action}</li>)}</ol><p>Ролик без звука.</p></div></details>}
