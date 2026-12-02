"""Generate self-contained SVGs from the campaign's source photos and typefaces."""
import base64
import io
from functools import lru_cache
from pathlib import Path
from xml.sax.saxutils import escape

from PIL import Image
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / 'public'
CREAM, ORANGE, TERRA, SAND, INK, LIGHT, PINK = '#F8EFDF','#E87938','#B95338','#EFC178','#382923','#FFFCF6','#E8B4A3'

@lru_cache
def font(style, alphabet):
    prefix = ROOT / 'node_modules'
    if style == 'hand':
        return TTFont(prefix / f'@fontsource/bad-script/files/bad-script-{alphabet}-400-normal.woff2')
    file = prefix / f'@fontsource-variable/jost/files/jost-{alphabet}-wght-normal.woff2'
    return instantiateVariableFont(TTFont(file), {'wght': 730 if style == 'bold' else 500})

def text(value, x, y, size, color=INK, style='bold'):
    paths = []
    position = x
    for char in value:
        alphabet = 'cyrillic' if 'А' <= char <= 'я' or char in 'Ёё' else 'latin'
        face = font(style, alphabet)
        if char == ' ':
            position += size * .26
            continue
        name = face.getBestCmap().get(ord(char))
        if not name:
            face = font('bold', alphabet)
            name = face.getBestCmap().get(ord(char))
        if not name:
            position += size * .4
            continue
        glyphs = face.getGlyphSet()
        pen = SVGPathPen(glyphs)
        glyphs[name].draw(pen)
        scale = size / face['head'].unitsPerEm
        if pen.getCommands():
            paths.append(f'<path transform="translate({position:.2f} {y}) scale({scale:.6f} {-scale:.6f})" d="{pen.getCommands()}"/>')
        position += glyphs[name].width * scale
    return f'<g fill="{color}" aria-label="{escape(value)}">' + ''.join(paths) + '</g>'

def lines(values, x, y, size, color=INK, gap=None, style='bold'):
    return ''.join(text(value, x, y+i*(gap or size), size, color, style) for i,value in enumerate(values))

def rect(x,y,w,h,fill,rx=0):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}"/>'

def svg(w,h,body, title='', units=''):
    size = units or f'width="{w}" height="{h}"'
    return f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" {size} viewBox="0 0 {w} {h}"><title>{escape(title)}</title>{body}</svg>'

def save(category,name,w,h,body,title='',units=''):
    (PUBLIC/category/f'{name}.svg').write_text(svg(w,h,body,title,units))

def group(body,x=0,y=0,scale=1,angle=0):
    return f'<g transform="translate({x} {y}) rotate({angle}) scale({scale})">{body}</g>'

def mark(color=None):
    parts = []
    for angle,fill in [(-142,TERRA),(-64,ORANGE),(11,SAND),(132,PINK)]:
        parts.append(f'<g transform="rotate({angle} 60 60)" fill="{color or fill}"><circle cx="60" cy="12" r="8"/><path d="M37 31Q43 26 49 32Q60 40 71 32Q78 26 83 31Q86 37 73 43L68 46L67 53Q59 58 53 53L52 46Q36 39 37 31Z"/></g>')
    return ''.join(parts)

def star(x,y,scale,color=TERRA):
    return group(f'<path d="M0 -34V34M-29 -17L29 17M-29 17L29 -17" stroke="{color}" stroke-width="8" stroke-linecap="round"/>',x,y,scale)

def wordmark(color=INK):
    return lines(['место для','каждого.'],0,43,47,color,43)

def pattern(name,dark=False):
    bg,fg=(INK,SAND) if dark else (CREAM,TERRA)
    parts=[rect(0,0,600,260,bg)]
    for j in range(3):
        for i in range(7):
            x,y=i*104+(j%2)*52-30,j*92-18
            if name=='people': parts.append(group(mark(fg if (i+j)%2 else None),x,y,.66,9*i))
            elif name=='organic':
                parts.append(group(f'<path fill="{PINK if i%2 else fg}" d="M0 50Q1 8 44 12Q92 20 103 58Q67 96 36 83Q5 78 0 50Z"/><circle fill="{bg}" cx="43" cy="48" r="19"/>',x,y,1,(-1)**j*15))
            else:
                parts.append(group(f'<path d="M0 45Q28 0 63 44T109 56" fill="none" stroke="{fg}" stroke-width="4"/>',x,y)+star(x+55,y+20,.42,ORANGE))
    return ''.join(parts)

@lru_cache
def photo_data(name):
    with Image.open(PUBLIC/'images'/f'{name}.webp') as photo:
        photo.thumbnail((1100,800))
        data=io.BytesIO()
        photo.convert('RGB').save(data,format='JPEG',quality=84,optimize=True)
    return base64.b64encode(data.getvalue()).decode()

def photo(name,x,y,w,h):
    return f'<image x="{x}" y="{y}" width="{w}" height="{h}" preserveAspectRatio="xMidYMid slice" xlink:href="data:image/jpeg;base64,{photo_data(name)}"/>'

def printed_photo(name,x,y,w,h,angle=0):
    return group(rect(-10,-10,w+20,h+30,LIGHT)+photo(name,0,0,w,h),x,y,1,angle)

def output_brand():
    horizontal=group(mark(),3,4,.9)+group(wordmark(),116,12)
    vertical=group(mark(),64,0,1.1)+group(wordmark(),24,140)
    save('brand','mark',120,120,mark(),'Знак открытого круга')
    save('brand','favicon',120,120,mark(),'Иконка кампании')
    save('brand','primary',352,120,horizontal,'Основной логотип')
    save('brand','horizontal',360,126,group(horizontal,5,3),'Горизонтальный логотип')
    save('brand','vertical',260,245,vertical,'Вертикальный логотип')
    save('brand','mono',352,120,group(mark(INK),3,4,.9)+group(wordmark(),116,12),'Монохромный логотип')
    save('brand','light',352,120,group(mark(LIGHT),3,4,.9)+group(wordmark(LIGHT),116,12),'Светлый логотип')
    save('brand','sketch-circle',120,120,mark(INK)+'<circle cx="60" cy="60" r="42" stroke="#B95338" fill="none" stroke-dasharray="4 4"/>','Эскиз открытого круга')
    save('brand','sketch-support',120,120,f'<path fill="none" stroke="{TERRA}" stroke-width="18" stroke-linecap="round" d="M19 69C18 27 53 24 68 56S89 94 105 59"/><path fill="none" stroke="{ORANGE}" stroke-width="14" stroke-linecap="round" d="M22 68C32 100 59 91 69 59S100 28 104 57"/>','Эскиз поддержки')
    save('brand','sketch-type',140,120,text('МД',12,80,65)+f'<path fill="none" stroke="{TERRA}" stroke-width="5" stroke-linecap="round" d="M16 93Q58 114 115 83"/>','Типографический эскиз')
    grid='<path d="M22 12H178V168H22ZM100 10V170M20 90H180" fill="none" stroke="#B95338" stroke-width="1" stroke-dasharray="4 4"/><circle cx="100" cy="90" r="52" fill="none" stroke="#B95338" stroke-dasharray="4 4"/>'
    save('brand','construction',200,180,rect(0,0,200,180,CREAM)+group(mark(),40,30)+grid+text('X',24,28,12,TERRA),'Построение и охранное поле')
    for name in ['people','organic','lines']:
        for dark in [False,True]:
            save('brand','pattern-'+name+('-dark' if dark else ''),600,260,pattern(name,dark),'Фирменный паттерн')

def poster():
    return (rect(0,0,990,1400,TERRA)+star(846,109,1.2,SAND)
        +text('МЕСТО ДЛЯ КАЖДОГО',62,95,31,LIGHT)+lines(['Вместе мы','сильнее.'],52,255,158,LIGHT,142)
        +group(rect(0,0,864,663,ORANGE),70,477,1,-3)
        +printed_photo('hero',58,521,865,580,2)
        +star(820,1040,1.5,SAND)+text('Наши различия — наша сила',62,1247,56,LIGHT)
        +group(mark(LIGHT),60,1270,.7)+text('Разные люди. Равные возможности.',163,1320,32,LIGHT))

def story():
    body=rect(0,0,1080,1920,CREAM)+star(958,154,1.4,TERRA)+lines(['Здесь есть','место тебе.'],66,246,150,INK,145)
    body+=group(rect(0,0,930,1060,PINK),66,490,1,-3)
    for name,x,y,angle in [('portrait-1',106,525,-9),('portrait-2',543,525,9),('portrait-3',121,985,4),('portrait-4',537,1002,-6)]:
        body+=printed_photo(name,x,y,405,430,angle)
    body+=text('Сделай первый шаг',140,1603,79,TERRA,'hand')
    body+='<path d="M775 1510q140 66 66 180l-17-55m17 55 54-22" fill="none" stroke="#B95338" stroke-width="8" stroke-linecap="round"/>'
    return body+rect(132,1680,803,155,ORANGE,10)+text('Присоединяйся',267,1782,75)+group(mark(),452,1839,.6)

def sticker(index):
    labels=['Каждый важен','Вместе','Будь собой','Ты не один','Разные = сильные','Есть место каждому','Фирменный знак','Фотоколлаж']
    fill=[SAND,ORANGE,PINK,CREAM,SAND,PINK,CREAM,ORANGE][index]
    shapes=[
        'M27 89Q18 19 96 20L376 16Q445 18 452 86Q451 173 362 186L104 184Q25 169 27 89Z',
        'M33 95Q25 53 68 56Q68 21 112 32Q158 3 197 32Q235 4 269 33Q339 2 372 38Q439 24 455 78Q481 116 425 133Q414 182 352 176Q275 203 237 177Q181 199 141 174Q71 192 55 144Q16 135 33 95Z',
        'M33 98Q123 19 235 12Q381 13 451 91Q426 165 258 190Q104 181 33 98Z',
        'M33 108L103 27 372 23 456 92 384 177 102 178Z',
        'M25 102Q40 19 128 24L362 24Q434 36 455 102Q411 178 338 179L120 177Q34 166 25 102Z',
        'M30 80Q58 19 109 22L362 24Q454 31 450 90L420 147 461 181 355 167 110 182Q34 168 30 80Z',
        'M95 101Q106 16 237 10Q371 16 388 99Q373 191 235 191Q115 184 95 101Z',
        'M34 22L455 12 446 170 39 189Z']
    path=shapes[index]
    art=f'<path d="{path}" fill="{fill}" stroke="{INK}" stroke-width="5"/>'
    if index<6:
        sizes=[46,79,63,61,40,37]
        art+=text(labels[index],[58,110,66,79,46,43][index],122,sizes[index],INK,'hand' if index in [1,2] else 'bold')
    elif index==6:
        art+=group(mark(),158,20,1.3)
    else:
        art+=f'<clipPath id="sticker-photo"><path d="{path}"/></clipPath><g clip-path="url(#sticker-photo)">'+photo('hero',38,18,410,165)+'</g>'+star(425,50,.72,SAND)
    return labels[index],art

def output_campaign():
    post=(rect(0,0,1080,1350,CREAM)+text('МЕСТО ДЛЯ КАЖДОГО',64,99,36,TERRA)
        +lines(['Разные люди.','Равные','возможности.'],59,245,126,INK,116)
        +group(rect(0,0,920,592,ORANGE),95,548,1,-4)+printed_photo('hero',73,549,914,566,2)
        +star(929,551,1.3,TERRA)+text('Стань частью сообщества',143,1264,59)+group(mark(),44,1190,.78))
    save('campaign','post',1080,1350,post,'Пост ВКонтакте')
    story_art=story()
    save('campaign','story',1080,1920,story_art,'Сторис ВКонтакте')
    poster_art=poster()
    save('campaign','poster',990,1400,poster_art,'Печатный постер А3','width="297mm" height="420mm"')
    save('campaign','outdoor',760,676,photo('outdoor-base',0,0,760,676)+group(poster_art,241,85,.309),'Постер на городской остановке')
    phone=rect(0,0,760,780,PINK)+rect(208,33,344,714,INK,45)+rect(222,47,316,684,SAND,35)
    phone+=group(story_art,234,107,.27)+rect(325,62,108,20,INK,10)+rect(329,691,100,6,INK,3)
    save('campaign','phone',760,780,phone,'Сторис на смартфоне')
    sheet=rect(0,0,1080,1060,CREAM)+text('Стикеры для своих',65,111,75)
    for i in range(8):
        title,body=sticker(i)
        save('campaign',f'sticker-{i+1}',480,200,body,title)
        sheet+=group(body,44+(i%2)*505,150+i//2*222,.97,(-1)**i*2)
    save('campaign','stickers',1080,1060,sheet,'Лист стикеров')
    banner=rect(0,0,1200,628,SAND)+group(rect(0,0,550,480,TERRA),655,112,1,-4)+printed_photo('hero',646,139,521,381,5)
    banner+=lines(['Сильнее,','когда вместе.'],59,165,86,INK,86)+text('Найди своё место.',68,351,55,INK,'hand')+star(1123,81,1.1,INK)
    save('campaign','banner',1200,628,banner,'Сильнее, когда вместе')
    motion = '<style>image{animation:drift 5s ease-in-out infinite alternate;transform-origin:center;transform-box:fill-box}@keyframes drift{to{transform:translate(1px,-5px) scale(1.025)}}@media(prefers-reduced-motion:reduce){image{animation:none}}</style>'
    save('campaign','banner-live',1200,628,motion+banner,'Сильнее, когда вместе')
    cream_print=group(mark(),127,9,2.8)+text('место для каждого',35,410,58)
    rust_print=lines(['Вместе мы','сильнее'],42,153,96,LIGHT,101)+star(300,326,1.2,SAND)
    tote_print=group(rect(0,0,472,325,PINK),66,45,1,-4)+printed_photo('hero',40,50,487,300,3)+lines(['Здесь есть место','каждому.'],40,427,65,INK,66)
    for key,body in [('cream',cream_print),('rust',rust_print),('tote',tote_print)]:
        save('campaign','print-'+key,600,520,body,'Фирменный принт')
    save('campaign','shirt',760,674,photo('shirt-base',0,0,760,674)+group(cream_print,121,227,.31)+group(rust_print,454,224,.31),'Футболки с фирменными принтами')
    save('campaign','tote',760,674,photo('tote-base',0,0,760,674)+group(tote_print,229,321,.51),'Хлопковый шоппер')

def frames():
    for index,(captions,bg) in enumerate([
        (['Мы разные.'],CREAM),(['У каждого','своя история.'],PINK),(['Но вместе мы','можем больше.'],SAND),
        (['Разные люди.','Равные возможности.'],TERRA),(['Место для','каждого.'],CREAM)],1):
        fg=LIGHT if index==4 else INK
        body=rect(0,0,540,960,bg)+text('МЕСТО ДЛЯ КАЖДОГО',34,59,18,fg)+star(481,54,.56,SAND if index==4 else TERRA)
        body+=lines(captions,30,147,42 if index==4 else 49,fg,57)
        if index in [1,2]:
            for i,angle in enumerate([-8,6,6,-6]):
                x=(52 if i%2==0 else 278)+(22 if index==2 and i%2==0 else 0)
                body+=printed_photo(f'portrait-{i+1}',x,262+i//2*275,211,247,angle)
        elif index==3:
            for i,name in enumerate(['community','creativity','volunteering']):
                body+=printed_photo(name,57+i%2*109,255+i*184,319,233,(-1)**i*5)
        elif index==4:
            body+=group(rect(0,0,459,504,ORANGE),52,317,1,-5)+printed_photo('hero',23,375,493,383,3)+star(428,798,1.1,SAND)
        else:
            body+=group(mark(),100,288,2.8)+rect(63,720,411,109,ORANGE,8)+text('Присоединяйся',106,790,48)
        save('campaign','frame-'+str(index),540,960,body,'Кадр '+str(index)+'. '+' '.join(captions))

if __name__ == '__main__':
    output_brand()
    output_campaign()
    frames()
