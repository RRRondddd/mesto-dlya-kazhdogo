import {useState} from 'react';
import type {ChangeEvent, FormEvent} from 'react';
import Papa from 'papaparse';
import {Download, Upload} from 'lucide-react';
import {materials} from '../data/campaign';
const questions = [
  'Насколько понятна идея проекта?', 'Вызывает ли дизайн ощущение спортивного мероприятия?',
  'Понятно ли, что мероприятие является инклюзивным?', 'Насколько привлекательна визуальная стилистика?',
  'Насколько удобно пользоваться сайтом?', 'Возникло ли желание принять участие?',
];
const header = ['id','понятность','спортивный формат','инклюзивность','визуальный стиль','удобство','желание участвовать','материал','предложение'];
const storageKey = 'bezhim-feedback-v1';
const options = [1,2,3,4,5];
const spreadsheetPrefix = /^(?:'|[\s\uFEFF]*[=+\-@]|[\t\r\n])/u;
type Answer = {id:string; scores:number[]; material:string; suggestion:string};

function valid(row: unknown): row is Answer {
  if (typeof row !== 'object' || row === null) return false;
  const item = row as Answer;
  return typeof item.id === 'string' && /^[a-f0-9-]{36}$/i.test(item.id) &&
    Array.isArray(item.scores) && item.scores.length === questions.length && item.scores.every(n => options.includes(n)) &&
    materials.some(material => material.id === item.material) && typeof item.suggestion === 'string' && item.suggestion.length <= 500;
}
function load(): Answer[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
    return Array.isArray(data) ? data.filter(valid) : [];
  } catch {
    return [];
  }
}

function unescapeSuggestion(value: string) {
  return value.startsWith("'") && spreadsheetPrefix.test(value.slice(1)) ? value.slice(1) : value;
}

export function Feedback() {
  const [answers, setAnswers] = useState(load);
  const [message, setMessage] = useState('');

  function save(next: Answer[], success: string) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setAnswers(next);
      setMessage(success);
      return true;
    } catch {
      setMessage('Сохранить ответы не удалось. Проверь настройки хранилища браузера.');
      return false;
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const response = {
      id: crypto.randomUUID(),
      scores: questions.map((_, i) => Number(data.get('score'+i))),
      material: String(data.get('material')),
      suggestion: String(data.get('suggestion')).trim(),
    };
    if (valid(response) && save([...load(), response], 'Ответ сохранён в этом браузере.')) event.currentTarget.reset();
  }

  function exportFile() {
    const rows = answers.map(row => [
      row.id, ...row.scores, row.material,
      spreadsheetPrefix.test(row.suggestion) ? "'" + row.suggestion : row.suggestion,
    ]);
    const csv = Papa.unparse([header, ...rows], {quotes: true});
    const url = URL.createObjectURL(new Blob(['\uFEFF',csv], {type:'text/csv;charset=utf-8'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'bezhim-feedback.csv';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function importFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = '';
    if (!file) return;
    if (file.size > 1_000_000) {
      setMessage('Файл слишком большой. Выбери CSV объёмом до 1 МБ.');
      return;
    }
    try {
      const parsed = Papa.parse<string[]>(await file.text(), {skipEmptyLines:'greedy', delimiter:','});
      const [columns, ...rows] = parsed.data;
      if (parsed.errors.length || JSON.stringify(columns) !== JSON.stringify(header) || rows.some(row => row.length !== header.length)) throw new Error('schema');
      const imported = rows.map(([id, ...cells]) => ({
        id,
        scores: cells.slice(0,questions.length).map(Number),
        material: cells[questions.length],
        suggestion: unescapeSuggestion(cells[questions.length + 1]),
      }));
      if (!imported.every(valid)) throw new Error('invalid row');
      const current = load();
      const next = new Map(current.map(row => [row.id,row]));
      for (const row of imported) if (!next.has(row.id)) next.set(row.id,row);
      save([...next.values()], 'Добавлено ответов: ' + (next.size - current.length) + '. Дубликаты пропущены.');
    } catch {
      setMessage('Импорт не выполнен. Выбери CSV, ранее экспортированный из опроса этого сайта.');
    }
  }

  function scale(index: number) {
    return <fieldset key={questions[index]}><legend>{questions[index]}</legend><div className="ratings">{options.map(n => <label key={n}><input type="radio" name={'score'+index} value={n} required/>{n}</label>)}</div></fieldset>;
  }

  const favourites = materials.map(item => ({title:item.title,count:answers.filter(row => row.material === item.id).length})).filter(item => item.count > 0).sort((a,b) => b.count - a.count);
  return <div className="feedback split">
    <form onSubmit={submit}>
      <p>Оцени от 1 (низкая оценка) до 5 (высокая). Хранение локальное, автоматической синхронизации между устройствами нет. Не указывай имена и контакты.</p>
      {[0,1,2,3].map(scale)}
      <label>Какой рекламный материал запомнился больше всего?<select name="material" defaultValue="" required><option value="" disabled>Выбери материал</option>{materials.map(item => <option value={item.id} key={item.id}>{item.title}</option>)}</select></label>
      {[4,5].map(scale)}
      <label>Что необходимо улучшить? (необязательно)<textarea name="suggestion" rows={3} maxLength={500}/></label>
      <button className="button">Сохранить ответ</button>
    </form>
    <aside>
      <h3>Результаты в этом браузере</h3>
      {answers.length === 0 ? <p>Ответы пока не собраны.</p> : <>
        <p>Сохранено ответов: {answers.length}</p>
        {questions.map((question,i) => {
          const average = answers.reduce((sum,row) => sum + row.scores[i], 0)/answers.length;
          return <div className="result" key={question}><b>{question}</b><meter min={0} max={5} value={average} aria-label={question}/><p>Средняя оценка: {average.toLocaleString('ru',{maximumFractionDigits:2})} / 5</p></div>;
        })}
        <h4>Популярные материалы</h4>
        <ol>{favourites.map(item => <li key={item.title}>{item.title} — {item.count}</li>)}</ol>
        <h4>Предложения</h4>
        {answers.some(row => row.suggestion) ? <ul>{answers.filter(row => row.suggestion).map(row => <li key={row.id}>{row.suggestion}</li>)}</ul> : <p>Предложений пока нет.</p>}
        <button type="button" className="under" onClick={exportFile}><Download size={17}/> Экспорт CSV</button>
      </>}
      <label className="import-file"><span><Upload size={17}/> Импорт CSV</span><input type="file" accept=".csv,text/csv" onChange={event => void importFile(event)}/></label>
      <p role="status">{message}</p>
    </aside>
  </div>;
}
