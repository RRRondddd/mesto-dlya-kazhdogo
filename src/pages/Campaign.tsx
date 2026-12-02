import {useState} from 'react';
import {ArrowUpRight, Copy, Download} from 'lucide-react';
import {AppLink} from '../components/AppLink';
import {Feedback} from '../components/Feedback';
import {Banner, Gallery, Transcript} from '../components/Interactive';
import {Photo, SportIcon} from '../components/Sport';
import {asset, brand, brandIcons, colors, design, logoVersions, materials, patterns, scenes, sources, stickers} from '../data/campaign';
import {concept, initiatives, journey, metrics, portraits, segments, stages} from '../data/research';

const chapters = [
 ['research','Исследование'],['mood','Moodboard'],['concept','Концепция'],['logo','Логотип'],
 ['identity','Айдентика'],['artifacts','Материалы'],['feedback','Тестирование'],['guide','Гайдлайн'],
];
const sketches = [
 ['sketch-finish','Общий финиш','Бегун и спортсмен на коляске, объединённые одной лентой. Этот эскиз стал основой финального знака.'],
 ['sketch-track','Одна дорожка','Параллельные дуги сходятся в одном направлении. Знак хорошо работает как графический паттерн.'],
 ['sketch-type','Движение вместе','Наклон и линии скорости превращают буквы в самостоятельную спортивную эмблему.'],
];
const comparison = [
 ['Формат','format'],['Аудитория','audience'],['Основная идея','idea'],['Механика','mechanic'],
 ['Визуальный стиль','style'],['Сильные стороны','strength'],['Что применяем','lesson'],['Чем мы отличаемся','difference'],
] as const;
const mood = [{id:'moodboard',title:'Moodboard',channel:'Визуальное исследование',format:'1300 × 810',audience:'Команда кампании',task:'Собрать визуальные ориентиры.',files:['campaign/moodboard.svg']}];

function ChapterHeading({index, title}: {index: number; title: string}) {
  return <div className="chapter-heading"><span aria-hidden="true">{String(index).padStart(2,'0')}</span><h2>{title}</h2></div>;
}

export function Campaign() {
  const [copied, setCopied] = useState('');
  async function copy(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopied('Скопировано: ' + code);
    } catch {
      setCopied('Код для копирования: ' + code);
    }
  }

  return <>
    <section className="case-hero">
      <div className="wrap">
        <div><p className="eyebrow"><AppLink to="/">На главную <ArrowUpRight size={15}/></AppLink> / Вариант № 8</p><h1>Бежим вместе.<br/><em>Коммуникационная кампания.</em></h1><p>От исследования социальной проблемы до визуальной системы городского спортивного события.</p></div>
        <div className="case-cover"><img src={design('poster')} alt="Городская афиша кампании «Бежим вместе»"/><Photo name="finish" alt="Участники пересекают финишную ленту"/><SportIcon name="spark"/></div>
      </div>
    </section>
    <div className="case-index"><nav className="wrap" aria-label="Оглавление кейса">{chapters.map(([key,title],i) => <AppLink key={key} to={'/campaign#'+key}><small>{i+1}.</small> {title}</AppLink>)}</nav></div>

    <section className="section wrap case-chapter" id="research" tabIndex={-1}>
      <ChapterHeading index={1} title="Исследование"/>
      <div className="split research-problem">
        <div><h3>Анализ проблемы</h3><p>Доступность массового спорта складывается из инфраструктуры, организации и коммуникации. Покрытие, наклоны и санитарные зоны влияют на возможность пройти дистанцию. Непонятные правила, отсутствие сведений о сопровождении и стереотипы о том, кто считается «спортсменом», могут исключить человека ещё на этапе решения.</p><p>Кампания может снизить информационный барьер: заранее показать условия, объяснить роли и рассказать, как выбрать подходящий темп. Физические условия требуют проверки на месте.</p><a className="under" href={sources.report}>Глобальный доклад ВОЗ о справедливости в отношении здоровья, 2022 <ArrowUpRight size={16}/></a></div>
        <div className="stat"><strong>1,3 млрд</strong><p>Оценка числа людей со значимой инвалидностью в мире — 16%, или примерно один из шести. Источник описывает глобальную распространённость, а не посещаемость спортивных событий.</p><a className="under" href={sources.who}>Информационный бюллетень ВОЗ · 07.03.2023 <ArrowUpRight size={16}/></a></div>
      </div>
      <h3>Анализ аналогов</h3><p>Сравниваем спортивные инициативы по механике и коммуникации. Они помогают понять, какие решения применимы в Новосибирске.</p>
      <p className="table-hint">На узком экране таблицу можно прокрутить вправо.</p>
      <div className="table-scroll comparison" tabIndex={0} role="region" aria-label="Сравнение спортивных инициатив">
        <table><thead><tr><th scope="col">Критерий</th>{initiatives.map(item => <th scope="col" key={item.name}><a href={item.url}>{item.name} ↗</a></th>)}</tr></thead><tbody>
          {comparison.map(([label,field]) => <tr key={field}><th scope="row">{label}</th>{initiatives.map(item => <td key={item.name}>{item[field]}</td>)}</tr>)}
        </tbody></table>
      </div>
      <h3>Анализ целевой аудитории</h3>
      <div className="table-scroll audience-table" tabIndex={0} role="region" aria-label="Потребности и каналы для сегментов аудитории"><table>
        <thead><tr>{['Сегмент','Потребность','Мотивация','Барьер','Каналы','Призыв'].map(label => <th scope="col" key={label}>{label}</th>)}</tr></thead>
        <tbody>{segments.map(([label,...cells]) => <tr key={label}><th scope="row">{label}</th>{cells.map(cell => <td key={cell}>{cell}</td>)}</tr>)}</tbody>
      </table></div>
      <h4>Три портрета · исследовательские гипотезы</h4>
      <div className="case-audience">{portraits.map(([title,text],i) => <article key={title}><Photo name={i===1 ? 'family' : 'portrait-'+(i+1)} alt=""/><h4>{title}</h4><p>{text}</p></article>)}</div>
      <h4>Путь участника</h4><ol className="journey">{journey.map(step => <li key={step}>{step}</li>)}</ol>
    </section>

    <section className="section mood-section" id="mood" tabIndex={-1}>
      <div className="wrap case-chapter"><ChapterHeading index={2} title="Moodboard"/>
        <div className="mood-wrap"><Gallery items={mood}/><div><h3>Асфальт, бумага, движение</h3><p>Пятнадцать визуальных элементов, от стартового номера и тёплой палитры до эмоционального финиша. Внешние ориентиры для принципов спортивного репортажа — официальные сайты <a href={sources.wings}>Wings for Life World Run</a> и <a href={sources.parkrun}>parkrun</a>. Фотографии на доске сгенерированы для проекта. Афиши, графика и набор цветов — собственные разработки.</p></div></div>
      </div>
    </section>

    <section className="section wrap case-chapter" id="concept" tabIndex={-1}>
      <ChapterHeading index={3} title="Концепция"/>
      <div className="concept-quote"><SportIcon name="lanes"/><strong>Разные возможности.<br/>Общий финиш.</strong><SportIcon name="racer"/></div>
      <dl className="positioning">{concept.map(([label, title, copy]) => <div key={label}><dt>{label}</dt><dd><strong>{title}</strong><p>{copy}</p></dd></div>)}</dl>
    </section>

    <section className="section logo-section" id="logo" tabIndex={-1}>
      <div className="wrap case-chapter"><ChapterHeading index={4} title="Разработка логотипа"/>
        <h3>Три эскиза</h3><div className="logo-sketches">{sketches.map(([key,title,text]) => <article key={key}><img src={brand(key)} alt={title} loading="lazy"/><h4>{title}</h4><p>{text}</p><a className="download" href={brand(key)} download><Download size={15}/> Скачать SVG</a></article>)}</div>
        <div className="split logo-construction"><img src={brand('construction')} alt="Логотип на сетке с охранным полем и минимальным размером" loading="lazy"/><div><h3>От эскиза к знаку</h3><p>Сократили детали фигур, сблизили их и заменили дугу общей диагональю. У финального логотипа устойчивый контур, который читается на номере и в маленьком размере.</p><p>Охранное поле X равно диаметру головы бегуна. Полный логотип — от 32 мм в печати или 120 px на экране. Ниже используем знак, от 24 px.</p></div></div>
        <h3>Версии и носители</h3>
        <div className="versions">{logoVersions.map(([key,title]) => <a key={key} href={brand(key)} download><div className={'version-logo version-'+key}><img src={brand(key)} alt="" loading="lazy"/></div><span>{title} <Download size={15}/></span></a>)}</div>
        <div className="logo-context">{['shirt-mock','bib-mock'].map((key,i) => <img src={design(key)} alt={i===0 ? 'Знак на футболке' : 'Знак на стартовом номере'} loading="lazy" key={key}/>)}</div>
      </div>
    </section>

    <section className="section wrap case-chapter" id="identity" tabIndex={-1}>
      <ChapterHeading index={5} title="Айдентика"/>
      <h3>Цветовая палитра</h3>
      <div className="swatches">{colors.map(([label,code]) => <button key={code} type="button" onClick={() => void copy(code)} aria-label={label+' '+code+' · Копировать HEX'}><span style={{background:code}}/><b>{label}</b><small>{' '}{code} <Copy size={12}/></small></button>)}</div>
      <p className="copy-status" role="status">{copied}</p>
      <h3>Типографика</h3><div className="type-spec split"><div><strong>500 м / 1 км / 3 км / 5 км</strong><p>Futura и кириллический Jost для крупных дистанций, навигации и основного текста.</p></div><div><span className="hand">Твой темп!</span><p>Comic Sans и Bad Script для коротких рукописных акцентов.</p></div></div>
      <h3>Паттерны</h3><div className="patterns">{patterns.map(([key,title]) => <figure key={key}><img src={brand(key)} alt={title} loading="lazy"/><figcaption><a className="download" href={brand(key)} download>{title} <Download size={15}/></a></figcaption></figure>)}</div>
      <h3>Фирменная графика</h3><div className="icon-library">{brandIcons.map(([key,title]) => <a key={key} href={brand('icon-'+key)} download><SportIcon name={key}/><span>{title}</span></a>)}</div>
      <h3>Фотостиль</h3><div className="split identity-copy"><Photo name="accessible" alt="Спортсмены с разными способами мобильности проходят маршрут рядом"/><p>Тёплый дневной свет, участники в движении, кадр на уровне человека. Каждый действует самостоятельно или рядом с командой. Коллаж соединяет общий план, крупную деталь и бумажную рамку, сохраняя лица читаемыми. Изображения показывают концепцию будущего забега.</p></div>
      <h3>Композиционные правила</h3><div className="split identity-copy"><img src={design('banner')} alt="Композиция баннера: текст на контрастном поле, фотографии и беговые линии справа" loading="lazy"/><p>Короткий заголовок занимает свободное поле, диагональ направляет взгляд к действию. Оранжевый — сигнал старта, графитовый — опора для контраста. Линии и шахматная лента указывают направление, не перекрывая лица, текст и важные детали.</p></div>
    </section>

    <section className="section materials-section" id="artifacts" tabIndex={-1}>
      <div className="wrap case-chapter"><ChapterHeading index={6} title="Рекламные материалы"/>
        <Gallery items={materials} variant="case"/>
        <h3>Отдельные стикеры</h3><div className="sticker-links">{stickers.map((title,i) => <a key={title} href={design('sticker-'+(i+1))} download aria-label={'Скачать стикер: '+title}><img src={design('sticker-'+(i+1))} alt={title} loading="lazy"/></a>)}</div>
        <h3>Интерактивный баннер</h3><Banner/>
        <h3>Раскадровка</h3><ol className="storyboard">{scenes.map(([time,copy,action],i) => <li key={time}><a href={design('frame-'+(i+1))} download><img src={design('frame-'+(i+1))} alt="" loading="lazy"/>{time} · SVG</a><p><b>{copy}</b><br/>{action}</p></li>)}</ol><Transcript/>
        <h3>Коммуникационная стратегия</h3><p>ВКонтакте знакомит с проектом. Сторис вовлекают, афиши привлекают внимание горожан, стикеры распространяют слоганы, мерч укрепляет принадлежность к команде. Баннер ведёт на лендинг, ролик передаёт эмоции, лендинг информирует и предлагает регистрацию.</p>
        <div className="table-scroll strategy-table" tabIndex={0} role="region" aria-label="Двухнедельный план"><table><thead><tr><th>Период</th><th>Каналы</th><th>Что делаем</th></tr></thead><tbody>{stages.map(([time,channel,text]) => <tr key={time}><th scope="row">{time}</th><td>{channel}</td><td>{text}</td></tr>)}</tbody></table></div>
        <h4>Планируемые показатели</h4><ul className="metrics">{metrics.map(metric => <li key={metric}>{metric}</li>)}</ul>
      </div>
    </section>

    <section className="section wrap case-chapter" id="feedback" tabIndex={-1}>
      <ChapterHeading index={7} title="Тестирование"/>
      <p>План — пригласить 5–10 представителей аудитории из разных сегментов. Попросить найти подходящую роль, выбрать дистанцию и заполнить демонстрационную форму, затем оценить коммуникацию.</p>
      <Feedback/>
      <h3>Корректировка дизайна</h3><p>Подтверждённых пользовательских замечаний пока нет. После тестирования заполните журнал и приложите исходный и обновлённый макеты.</p>
      <dl className="revision-log"><div><dt>До</dt><dd><a href={design('poster')} download>Исходная афиша · SVG</a></dd></div><div><dt>Проблема и обратная связь</dt><dd>Ожидают пользовательского тестирования.</dd></div><div><dt>Изменение и после</dt><dd>Будут добавлены после проверки гипотез.</dd></div></dl><h4>Техническая проверка</h4><a className="download" href={asset('downloads/technical-checks.txt')} download><Download size={16}/> Отчёт о проверке и исправлениях</a>
    </section>
    <section className="section guide-call" id="guide" tabIndex={-1}><div className="wrap case-chapter"><ChapterHeading index={8} title="Гайдлайн"/><p>Две страницы A4: основные и дополнительные версии знака, палитра и типографика, фотография, паттерны, рекламные носители и мерч.</p><div className="hero-actions"><AppLink className="button" to="/guide">Открыть гайдлайн <ArrowUpRight size={18}/></AppLink><a className="download" href={asset('downloads/brand-guide.pdf')} download><Download size={17}/> Скачать PDF</a></div></div></section>
  </>;
}
