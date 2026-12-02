export const asset = (path: string) => import.meta.env.BASE_URL + path;
export const img = (name: string) => asset('images/' + name + '.webp');
export const brand = (name: string) => asset('brand/' + name + '.svg');
export const design = (name: string) => asset('campaign/' + name + '.svg');
export const colors = [
 ['Стартовый оранжевый','#F47721'],['Терракотовый','#B94D32'],['Тёплый кремовый','#F6ECDD'],
 ['Золотисто-песочный','#F3C46B'],['Графитовый','#242424'],['Молочно-белый','#FFFDF8'],['Кирпичный','#873C2A'],
] as const;

export const sources = {
 who: 'https://www.who.int/news-room/fact-sheets/detail/disability-and-health',
 report: 'https://www.who.int/publications/i/item/9789240063600',
 wings: 'https://www.wingsforlifeworldrun.com/en',
 parkrun: 'https://www.parkrun.com/',
 unified: 'https://www.specialolympics.org/what-we-do/sports/unified-sports',
};

export const brandIcons = [
 ['lanes','Линии дорожек'],['ribbon','Финишная лента'],['checkers','Шахматный финиш'],['bib','Стартовый номер'],['watch','Секундомер'],
 ['flags','Спортивные флажки'],['footsteps','Следы кроссовок'],['runner','Бегущий силуэт'],['medal','Медаль'],['arrow','Рукописная стрелка'],
 ['speed','Линии скорости'],['confetti','Конфетти'],['marks','Стартовые отметки'],['spark','Вспышка старта'],['whistle','Свисток'],
 ['route','Указатель'],['star','Звезда'],['paper','Бумажный край'],['sticker','Спортивная наклейка'],['waves','Волнообразные линии'],
];
export const logoVersions = [['primary','Основной'],['horizontal','Горизонтальный'],['vertical','Вертикальный'],['mono','Монохромный'],['inverse','Инверсный'],['mark','Знак'],['favicon','Favicon']];
export const patterns = [['pattern-lanes','Дорожки'],['pattern-checkers','Шахматный финиш'],['pattern-sport','Спортивные символы']];

export type Material = {id:string;title:string;format:string;channel:string;audience:string;task:string;mockup?:string;files:string[]};
export const materials: Material[] = [
 {id:'post',title:'Пост ВКонтакте',format:'1080 × 1350',channel:'ВКонтакте',audience:'Молодые горожане и любители спорта',task:'Представить идею забега и предложить выбрать дистанцию.',mockup:'post-mock',files:['campaign/post.svg','downloads/post.png']},
 {id:'story',title:'Сторис',format:'1080 × 1920',channel:'ВКонтакте',audience:'Мобильная аудитория и семьи',task:'Показать четыре дистанции и мотивировать перейти на лендинг.',mockup:'story-mock',files:['campaign/story.svg','downloads/story.png']},
 {id:'poster',title:'Городская афиша',format:'А3 · 297 × 420 мм',channel:'Городские стенды',audience:'Жители Новосибирска',task:'Привлечь внимание на улице и направить на сайт через QR.',mockup:'poster-mock',files:['campaign/poster.svg','downloads/poster-a3.pdf']},
 {id:'stickers',title:'Стикерпак',format:'8 наклеек · SVG',channel:'Печать и соцсети',audience:'Участники, друзья и зрители',task:'Дать кампании узнаваемые короткие фразы и символы.',mockup:'stickers-mock',files:['campaign/stickers.svg']},
 {id:'banner',title:'Веб-баннер',format:'1200 × 628',channel:'Сайты и сообщества',audience:'Посетители городских медиа',task:'Направить к демонстрационной форме.',mockup:'banner-mock',files:['campaign/banner.svg','downloads/banner.png']},
 {id:'video',title:'Рекламный ролик',format:'9:16 · 20 с',channel:'Соцсети и лендинг',audience:'Участники, волонтёры и зрители',task:'Передать атмосферу общего финиша.',mockup:'video-mock',files:['downloads/campaign.mp4']},
 {id:'shirt',title:'Футболка участника',format:'Две стороны · SVG',channel:'Спортивный мерч',audience:'Участники',task:'Сделать участника узнаваемой частью команды.',mockup:'shirt-mock',files:['campaign/shirt.svg','campaign/shirt-back.svg']},
 {id:'volunteer',title:'Футболка волонтёра',format:'Две стороны · SVG',channel:'Форма команды',audience:'Волонтёры и участники',task:'Помочь найти команду поддержки.',mockup:'volunteer-mock',files:['campaign/volunteer.svg','campaign/volunteer-back.svg']},
 {id:'tote',title:'Хлопковый шоппер',format:'Векторный принт · SVG',channel:'Мерч',audience:'Участники и зрители',task:'Перенести слоган в повседневную среду.',mockup:'tote-mock',files:['campaign/tote.svg']},
 {id:'bib',title:'Стартовый номер',format:'220 × 150 мм',channel:'Экипировка',audience:'Участники',task:'Дать каждому видимое место в команде.',mockup:'bib-mock',files:['campaign/bib.svg','downloads/bib.pdf']},
 {id:'medal',title:'Медаль финишёра',format:'Лицевая и обратная стороны · SVG',channel:'Финишный мерч',audience:'Участники всех дистанций',task:'Отметить факт финиша.',mockup:'medal-mock',files:['campaign/medal.svg']},
];
export const stickers=['Бежим вместе','Мой темп','Вместе к финишу','Каждый финиш важен','Двигайся как хочешь','008','Медаль','Финишная лента'];
export const scenes = [
 ['0–3 с','У каждого свой старт','Кроссовки у стартовой линии и крупный план номера.'],
 ['3–6 с','Свой темп','Участники разного возраста появляются в кадре.'],
 ['6–10 с','Свой путь','Бегуны и участники с разными способами мобильности движутся по маршруту.'],
 ['10–14 с','Но одна команда','Кадры дружбы, поддержки и движения соединяются в коллаж.'],
 ['14–17 с','Разные возможности. Общий финиш','Участница радуется финишу.'],
 ['17–20 с','Бежим вместе. Выйди на старт','Знак кампании и приглашение.'],
];
