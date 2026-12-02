import {useState} from 'react';
import {Pause, Play} from 'lucide-react';
import {brand, img} from '../data/campaign';

export function SportIcon({name, className = ''}: {name: string; className?: string}) {
  return <img className={'sport-icon ' + className} src={brand('icon-' + name)} alt="" aria-hidden="true"/>;
}

export function Photo({name, alt, className = ''}: {name: string; alt: string; className?: string}) {
  return <img className={className} src={img(name)} alt={alt} loading="lazy" decoding="async" width={380} height={337}/>;
}

export function RaceTape() {
  const [paused, setPaused] = useState(false);
  const text = 'Вместе мы сильнее — твой темп — общий финиш';
  return <div className="race-tape" data-paused={paused}>
    <div className="race-tape-runner">{Array.from({length:6}, (_, i) =>
      <span key={i} aria-hidden={i > 0}><SportIcon name="star"/> {text}</span>
    )}</div>
    <button type="button" className="tape-control" aria-label={paused ? 'Продолжить движение ленты' : 'Остановить движение ленты'} onClick={() => setPaused(!paused)}>
      {paused ? <Play size={17}/> : <Pause size={17}/>}
    </button>
  </div>;
}
