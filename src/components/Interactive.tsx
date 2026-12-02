import {useRef,useState} from 'react';
import type {FormEvent} from 'react';
import {ArrowUpRight, Download, X} from 'lucide-react';
import {Link} from 'react-router-dom';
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
 return <video controls playsInline preload="metadata" poster={design('frame-4')} aria-label="Социальный ролик «Место для каждого»"><source src={asset('downloads/campaign.mp4')} type="video/mp4"/><track kind="captions" src={asset('downloads/campaign.vtt')} srcLang="ru" label="Русский"/></video>;
}
const exportsByMaterial: Record<string,[string,string]> = {
 post:['vk-post.png','PNG'],story:['vk-story.png','PNG'],poster:['poster-a3.pdf','PDF'],banner:['web-banner.png','PNG']
};
export function Gallery({details=false}:{details?:boolean}){
 const dialog=useRef<HTMLDialogElement>(null);
 const [active,setActive]=useState<string[]>();
 function open(item:string[]){setActive(item);dialog.current?.showModal();}
 return <><div className="gallery">{materials.map(item=><article key={item[0]}><button className="gallery-open" onClick={()=>open(item)} aria-label={'Открыть макет: '+item[1]}><img src={design(item[0]==='video'?'frame-4':item[0])} alt="" loading="lazy"/><span>{item[1]} <ArrowUpRight size={18}/></span></button>{details&&<p>{item[2]} · {item[3]}<br/>{item[4]}</p>}<a className="download" href={item[0]==='video'?asset('downloads/campaign.mp4'):design(item[0])} download><Download size={15}/> Скачать {item[0]==='video'?'MP4':'SVG'}</a>{exportsByMaterial[item[0]]&&<a className="download export" href={asset('downloads/'+exportsByMaterial[item[0]][0])} download><Download size={15}/> Скачать {exportsByMaterial[item[0]][1]}</a>}</article>)}</div>
 <dialog ref={dialog} onClose={()=>setActive(undefined)} onClick={event=>{if(event.target===event.currentTarget) dialog.current?.close();}} aria-labelledby="modal-title"><div className="modal-content"><button className="close" aria-label="Закрыть макет" onClick={()=>dialog.current?.close()}><X/></button>{active&&<><h3 id="modal-title">{active[1]}</h3>{active[0]==='video'?<Film/>:<img src={design(active[0])} alt={active[1]}/>}<p>{active[2]} · {active[3]}</p><a className="download" href={active[0]==='video'?asset('downloads/campaign.mp4'):design(active[0])} download><Download size={15}/> Скачать макет</a></>}</div></dialog></>;
}
export function Banner(){return <div className="interactive-banner"><img src={design('banner-live')} alt="Сильнее, когда вместе. Найди своё место." loading="lazy"/><Link to="/#join" className="button">Присоединиться <ArrowUpRight size={18}/></Link></div>}
export function Transcript(){return <details><summary>Текстовое описание ролика</summary><ol>{scenes.map(([time,copy,action])=><li key={time}><b>{time} · {copy}</b> {action}</li>)}</ol><p>Ролик без звука.</p></details>}
