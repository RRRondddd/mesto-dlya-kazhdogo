import {useState} from 'react';
import type {FormEvent} from 'react';
import {materials} from '../data/campaign';
const questions=['Насколько понятна основная идея кампании?','Вызывает ли визуальный стиль положительные эмоции?','Насколько привлекательным кажется дизайн?','Насколько вероятно, что ты захочешь узнать больше о сообществе?'];
const storageKey='mesto-feedback-v1';
type Answer={scores:number[]; material:string; suggestion:string};
function load():Answer[]{
 try{
  const data:unknown=JSON.parse(localStorage.getItem(storageKey)??'[]');
  if(!Array.isArray(data))return [];
  return data.filter((row):row is Answer=>Array.isArray(row?.scores)&&row.scores.length===4&&row.scores.every((n:unknown)=>typeof n==='number'&&Number.isInteger(n)&&n>=1&&n<=5)&&materials.some(item=>item[1]===row.material)&&typeof row.suggestion==='string');
 }catch{return [];}
}
function csvCell(value:string|number){
 const text=String(value);
 return '"'+(/^[\s\uFEFF]*[=+@-]/.test(text)||/^[\t\r\n]/.test(text)?"'":'')+text.replaceAll('"','""')+'"';
}
export function Feedback(){
 const [answers,setAnswers]=useState(load);
 const [message,setMessage]=useState('');
 function submit(event:FormEvent<HTMLFormElement>){
  event.preventDefault();
  const data=new FormData(event.currentTarget);
  const next=[...load(),{scores:questions.map((_,i)=>Number(data.get('score'+i))),material:String(data.get('material')),suggestion:String(data.get('suggestion')).trim()}];
  try{localStorage.setItem(storageKey,JSON.stringify(next));}
  catch{setMessage('Сохранить ответ не удалось. Проверь настройки хранилища браузера.');return;}
  setAnswers(next);
  setMessage('Ответ сохранён в этом браузере.');
  event.currentTarget.reset();
 }
 function download(){
  const rows=[['Понятность','Эмоции','Привлекательность','Интерес','Макет','Предложение'],...answers.map(answer=>[...answer.scores,answer.material,answer.suggestion])];
  const url=URL.createObjectURL(new Blob(['\uFEFF'+rows.map(row=>row.map(csvCell).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));
  const link=document.createElement('a');link.href=url;link.download='mesto-feedback.csv';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
 }
 function scale(index:number){
  return <fieldset key={questions[index]}><legend>{questions[index]}</legend><div className="ratings">{[1,2,3,4,5].map(n=><label key={n}><input type="radio" name={'score'+index} value={n} required/>{n}</label>)}</div></fieldset>;
 }
 return <div className="feedback split"><form onSubmit={submit}><p>Шкала от 1 (низкая оценка) до 5 (высокая). Ответы хранятся в текущем браузере и не объединяются между устройствами. Не указывай имена и контакты.</p>{[0,1,2].map(scale)}<label>Какой рекламный материал запомнился больше всего?<select name="material" defaultValue="" required><option value="" disabled>Выбери материал</option>{materials.map(item=><option key={item[0]}>{item[1]}</option>)}</select></label>{scale(3)}<label>Что стоит изменить или улучшить? (необязательно)<textarea name="suggestion" rows={3} maxLength={500}/></label><button className="button">Сохранить ответ</button><p role="status">{message}</p></form><aside><h3>Результаты в этом браузере</h3>{answers.length===0?<p>Ответы пока не собраны.</p>:<><p>Сохранено ответов: {answers.length}</p>{questions.map((question,i)=><div className="result" key={question}><b>{question}</b><p>Средняя оценка: {(answers.reduce((sum,row)=>sum+row.scores[i],0)/answers.length).toLocaleString('ru',{maximumFractionDigits:2})}</p><div className="distribution">{[1,2,3,4,5].map(n=><span key={n}>{n}: {answers.filter(row=>row.scores[i]===n).length}</span>)}</div></div>)}<h4>Запомнившиеся материалы</h4><ul>{materials.map(item=>[item[1],answers.filter(row=>row.material===item[1]).length] as const).filter(([,n])=>n>0).map(([label,n])=><li key={label}>{label}: {n}</li>)}</ul><h4>Предложения пользователей</h4>{answers.some(row=>row.suggestion)?<ul>{answers.filter(row=>row.suggestion).map((row,i)=><li key={i}>{row.suggestion}</li>)}</ul>:<p>Предложений пока нет.</p>}<button type="button" className="button" onClick={download}>Выгрузить CSV</button></>}</aside></div>;
}
