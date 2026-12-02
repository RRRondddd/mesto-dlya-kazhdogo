"""Generate self-contained SVGs from the campaign's source photos and typefaces."""
import base64
import io
from functools import lru_cache
from pathlib import Path
from xml.sax.saxutils import escape

from PIL import Image
import qrcode
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / 'public'
ORANGE,TERRA,CREAM,SAND,INK,LIGHT,BRICK = '#F47721','#B94D32','#F6ECDD','#F3C46B','#242424','#FFFDF8','#873C2A'
SITE = 'https://rrrondddd.github.io/mesto-dlya-kazhdogo/'

@lru_cache
def font(style, alphabet):
    prefix = ROOT / 'node_modules'
    if style == 'hand':
        return TTFont(prefix / f'@fontsource/bad-script/files/bad-script-{alphabet}-400-normal.woff2')
    file = prefix / f'@fontsource-variable/jost/files/jost-{alphabet}-wght-normal.woff2'
    return instantiateVariableFont(TTFont(file), {'wght': 830 if style == 'bold' else 500})

def text(value, x, y, size, color=INK, style='bold', width=None):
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
    transform = f' transform="translate({x} 0) scale({width/(position-x):.6f} 1) translate({-x} 0)"' if width and position-x > width else ''
    return f'<g{transform} fill="{color}" aria-label="{escape(value)}">' + ''.join(paths) + '</g>'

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

def stroke(path,color=INK,width=7):
    return f'<path d="{path}" fill="none" stroke="{color}" stroke-width="{width}" stroke-linecap="round" stroke-linejoin="round"/>'

def circle(x,y,r,fill):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}"/>'

def poly(path,fill):
    return f'<path d="{path}" fill="{fill}"/>'

def lanes(color=ORANGE,width=2):
    return ''.join(stroke(f'M-20 {92+i*9}C23 {86+i*8} 44 {75+i*5} 65 {48+i*4}S89 {16+i*7} 116 {12+i*7}',color,width) for i in range(5))

def checks(w,h,step,color=INK,alt=CREAM):
    return rect(0,0,w,h,alt)+''.join(rect(x,y,min(step,w-x),min(step,h-y),color) for y in range(0,h,step) for x in range(0,w,step) if (x//step+y//step)%2==0)

def runner(color=INK):
    return circle(71,23,10,color)+stroke('M24 87L45 80 63 58 57 42 39 52 24 48M61 40L74 57 91 49M60 60L77 74 68 94',color,9)

def racer(color=INK):
    return circle(69,26,10,color)+stroke('M73 40L62 55 73 70 88 71 96 87M69 42L88 49 102 45',color,8)+f'<circle cx="49" cy="72" r="20" fill="none" stroke="{color}" stroke-width="7"/>'

def mark(color=INK,accent=ORANGE):
    return group(runner(color),-2,0,.92)+group(racer(color),60,15,.68)+poly('M5 88L151 58 140 71 0 101Z',accent)

def logo(color=INK,accent=ORANGE):
    return group(mark(color,accent),0,1,.8)+lines(['БЕЖИМ','ВМЕСТЕ'],129,36,45,color,40)

def icon(name,color=INK):
    if name=='lanes': return lanes(color,3)
    if name=='ribbon': return poly('M3 52Q26 24 52 43T102 38L96 66Q74 88 47 67T1 79Z',color)
    if name=='checkers': return group(checks(84,56,14,color,SAND),11,23)
    if name=='bib': return poly('M5 24H95L103 65 93 79H5Z',ORANGE)+text('008',12,66,43,color,width=83)
    if name=='watch': return f'<circle cx="51" cy="59" r="30" fill="none" stroke="{color}" stroke-width="7"/>'+stroke('M42 13H60M51 13V27M74 32L82 26M51 43V58L65 67',color)
    if name=='flags': return stroke('M22 93V16M60 93V37',color,5)+poly('M25 14L83 26 25 43ZM63 38L101 46 63 63Z',ORANGE)
    if name=='footsteps': return group(poly('M20 6Q35 6 36 21L33 59Q14 67 11 47L13 19Q13 7 20 6ZM14 66H30V81Q22 91 15 81Z',color),8,2,.77,15)+group(poly('M20 6Q35 6 36 21L33 59Q14 67 11 47L13 19Q13 7 20 6ZM14 66H30V81Q22 91 15 81Z',ORANGE),63,12,.9,-12)
    if name=='runner': return runner(color)
    if name=='racer': return racer(color)
    if name=='medal': return poly('M27 8H77L64 48H39Z',ORANGE)+circle(52,65,28,SAND)+stroke('M35 72Q55 72 69 57M36 65Q52 66 64 54M41 78Q59 77 70 63',color,4)
    if name=='arrow': return stroke('M8 77Q35 32 91 43M67 25L93 42 73 65',color,6)
    if name=='speed': return stroke('M9 34H94M22 51H71M5 68H54',color,6)
    if name=='confetti': return ''.join(group(rect(-4,-9,8,18,c),x,y,1,a) for x,y,a,c in [(17,18,35,color),(57,10,-22,ORANGE),(83,27,45,color),(20,69,-22,ORANGE),(55,79,20,color),(92,77,50,ORANGE),(49,47,63,color)])
    if name=='marks': return stroke('M14 80H89M14 62H89M23 20V89M78 20V89',color,5)
    if name in ('spark','star'): return poly('M52 0L60 35 89 13 74 44 105 53 73 62 91 94 61 74 51 108 43 74 14 92 31 63 0 53 31 44 14 14 42 34Z', ORANGE if name=='spark' else color)
    if name=='whistle': return poly('M9 48H50Q55 30 75 29Q98 31 98 56Q98 81 74 83Q52 83 48 69L9 65Z',color)+circle(74,55,9,SAND)+stroke('M35 29L21 15M6 38L0 33',ORANGE,5)
    if name=='route': return stroke('M47 13V92',color,7)+poly('M12 24H78L93 38 78 52H12ZM86 60H20L6 73 20 86H86Z',ORANGE)
    if name=='paper': return poly('M9 22L37 19 54 26 71 20 97 24 91 84 73 77 57 85 43 76 25 83 10 77Z',color)
    if name=='sticker': return poly('M12 51Q1 17 42 16Q91 0 99 37Q116 76 72 90Q23 106 12 51Z',color)+stroke('M29 61L46 72 82 39',SAND,6)
    if name=='waves': return stroke('M0 33Q26 6 52 33T105 33M0 56Q26 29 52 56T105 56M0 79Q26 52 52 79T105 79',color,5)
    raise ValueError(name)

ICONS='lanes ribbon checkers bib watch flags footsteps runner racer medal arrow speed confetti marks spark whistle route star paper sticker waves'.split()

@lru_cache
def photo_data(name):
    with Image.open(PUBLIC/'images'/f'{name}.webp') as source:
        source.thumbnail((1250,850))
        data=io.BytesIO()
        source.convert('RGB').save(data,format='JPEG',quality=84,optimize=True)
    return base64.b64encode(data.getvalue()).decode()

def photo(name,x,y,w,h,align="xMidYMid"):
    return f'<image x="{x}" y="{y}" width="{w}" height="{h}" preserveAspectRatio="{align} slice" xlink:href="data:image/jpeg;base64,{photo_data(name)}"/>'

def frame(name,x,y,w,h,angle=0,align="xMidYMid"):
    return group(rect(-7,-7,w+14,h+14,LIGHT)+photo(name,0,0,w,h,align),x,y,1,angle)

def output_brand():
    for name in ICONS:
        save('brand','icon-'+name,108,108,icon(name),name)
    save('brand','mark',151,108,mark(),'Знак «Бежим вместе»')
    save('brand','favicon',115,115,rect(0,0,115,115,ORANGE,14)+group(mark(INK,LIGHT),6,20,.68),'Бежим вместе')
    save('brand','horizontal',320,100,group(logo(),5,8,1),'Бежим вместе')
    save('brand','primary',320,100,group(logo(),5,8,1),'Основная версия')
    save('brand','vertical',230,230,group(mark(),29,8,1.1)+lines(['БЕЖИМ','ВМЕСТЕ'],18,154,51,INK,48),'Вертикальная версия')
    save('brand','mono',320,100,group(logo(INK,INK),5,8),'Монохромная версия')
    save('brand','inverse',320,100,group(logo(LIGHT,ORANGE),5,8),'Инверсная версия')
    save('brand','sketch-finish',340,200,group(runner(TERRA),26,14,1.37)+group(racer(INK),155,55,1.1)+stroke('M6 173Q141 138 329 126',ORANGE,14),'Общий финиш')
    save('brand','sketch-track',340,200,group(lanes(INK,3),37,3,2.4,-5)+group(icon('star',TERRA),231,46,.45),'Одна дорожка')
    save('brand','sketch-type',340,200, group(lines(['БЕЖИМ','ВМЕСТЕ'],65,65,59,INK,56),17,23,1,-7)+stroke('M18 146H159M16 161H112',TERRA,7),'Движение вместе')
    rules=rect(0,0,550,230,CREAM)+f'<path d="M37 18H512V184H37ZM68 43H476V157H68Z" fill="none" stroke="{TERRA}" stroke-width="2" stroke-dasharray="6 4"/>'
    save('brand','construction',550,230,rules+group(logo(),86,58,1.27)+text('X',44,38,20,TERRA)+text('32 мм / 120 px',39,216,24),'Охранное поле и минимальный размер')
    save('brand','pattern-lanes',620,240,rect(0,0,620,240,INK)+group(lanes(SAND,.8),-25,-100,6),'Паттерн: дорожки')
    save('brand','pattern-checkers',620,240,checks(620,240,40,INK,ORANGE),'Паттерн: финиш')
    pattern=rect(0,0,620,240,CREAM)
    for i,name in enumerate(['bib','medal','arrow','watch','confetti','whistle','spark','footsteps','waves','runner']):
        pattern+=group(icon(name),20+(i%5)*123,15+(i//5)*116,.73,(-1)**i*9)
    save('brand','pattern-sport',620,240,pattern,'Паттерн: спортивные знаки')

def bib():
    return rect(0,0,660,450,LIGHT)+rect(0,0,660,125,ORANGE)+group(logo(),28,15,.75)+text('НОВОСИБИРСК',428,77,22,INK,width=201)+text('008',87,350,291,INK,width=486)+rect(0,389,660,61,INK)+text('РАЗНЫЕ ВОЗМОЖНОСТИ. ОБЩИЙ ФИНИШ.',25,429,25,LIGHT,width=610)

def qr(x,y,size):
    source=qrcode.QRCode(border=4, error_correction=qrcode.constants.ERROR_CORRECT_M)
    source.add_data(SITE)
    source.make(fit=True)
    matrix=source.get_matrix()
    step=size/len(matrix)
    return rect(x,y,size,size,LIGHT)+''.join(rect(round(x+i*step,3),round(y+j*step,3),round(step+.02,3),round(step+.02,3),INK) for j,row in enumerate(matrix) for i,cell in enumerate(row) if cell)

def social_art():
    post=rect(0,0,1080,1350,CREAM)+rect(0,0,1080,122,INK)+group(logo(LIGHT),55,12,.97)
    post+=text('НОВОСИБИРСК',729,78,33,LIGHT,width=300)
    post+=text('Разные возможности.',50,255,90,INK,width=980)+text('Общий финиш.',48,368,122,BRICK,width=981)
    post+=poly('M0 511L1080 395V1043L0 1100Z',ORANGE)+frame('post-pack',65,484,877,535,-3)+group(lanes(LIGHT,1.4),634,716,4)+frame('post-friends',699,776,325,296,7)+group(bib(),72,931,.31,-8)
    post+=text('Городской забег для всех',54,1199,50,INK,width=970)+text('Выйди на старт',57,1295,74,INK)+group(icon('arrow'),879,1205,1.11)
    save('campaign','post',1080,1350,post,'Разные возможности. Общий финиш')

    story=rect(0,0,1080,1920,INK)+rect(0,0,1080,187,ORANGE)+group(logo(),51,40,1.15)
    story+=text('А ты готов',52,339,119,LIGHT)+text('выйти на старт?',50,486,131,LIGHT,width=980)
    story+=frame('story-prep',92,681,451,550,-10,'xMaxYMid')+frame('story-runners',535,647,414,502,9)+frame('story-wheel',339,965,548,408,-4)
    story+=group(icon('arrow',SAND),109,1186,1.51,-9)+group(checks(1080,44,22,INK,ORANGE),0,1456)
    story+=text('500 м / 1 км / 3 км / 5 км',56,1612,86,LIGHT,width=960)+text('Выбери свою',56,1744,80,SAND)+text('дистанцию',56,1840,102,SAND)
    save('campaign','story',1080,1920,story,'А ты готов выйти на старт?')

    poster=rect(0,0,990,1400,ORANGE)+text('НОВОСИБИРСК',56,73,32)+group(icon('star'),821,77,1.1)+text('БЕЖИМ',47,238,167)+text('ВМЕСТЕ',45,405,180)+poly('M0 474L990 400V1002L0 1031Z',INK)+frame('poster-action',27,476,919,471,-2,'xMidYMin')+frame('poster-finish',742,752,213,220,8)
    poster+=rect(0,984,990,416,CREAM)+group(checks(990,38,19,INK,CREAM),0,984)
    poster+=text('Разные возможности.',49,1110,61)+text('Общий финиш.',49,1169,61)+text('500 м / 1 км / 3 км / 5 км',50,1252,40,BRICK)
    poster+=group(logo(),48,1296,.83)+qr(800,1169,147)+text('Подробности',797,1352,23)
    save('campaign','poster',990,1400,poster,'Афиша А3','width="297mm" height="420mm"')
    return post,story,poster

def sticker(i):
    labels=['Бежим вместе','Мой темп','Вместе к финишу','Каждый финиш важен','Двигайся как хочешь','008','Медаль','Финишная лента']
    shapes=['M11 45L61 10 414 10 468 55 460 154 427 181 35 182 11 140Z','M12 91Q15 12 204 13Q426 0 466 70Q493 178 273 184Q29 188 12 91Z','M25 36L466 17 432 154 7 183Z','M24 111L15 51 84 13 145 33 269 11 329 36 423 17 469 63 451 153 369 177 61 184Z','M11 33Q115 3 218 35T469 25L441 165Q355 197 257 167T23 174Z','M37 23H445V177H37Z','M109 97Q105 9 228 8Q374 12 373 104Q363 189 231 188Q102 190 109 97Z','M8 62Q97 16 214 48T470 41L459 141Q347 188 209 149T14 163Z']
    fill=[ORANGE,SAND,CREAM,SAND,ORANGE,LIGHT,TERRA,CREAM][i]
    body=f'<path d="{shapes[i]}" fill="{fill}" stroke="{INK}" stroke-width="6"/>'
    if i<5:
        sizes=[60,80,54,46,48]
        body+=text(labels[i],43,111,sizes[i],INK,'hand' if i in (1,3) else 'bold',387)
    elif i==5: body+=group(bib(),111,18,.37)
    elif i==6: body+=group(icon('medal'),161,19,1.47)
    else: body+=group(checks(356,39,19,INK,ORANGE),57,82,1,-3)
    return labels[i],body

def banner(animated=False):
    base=rect(0,0,1200,628,INK)+poly('M514 0H1200V628H444Z',ORANGE)
    base+=f'<g class="track">{group(lanes(SAND,1.5),567,10,6)}</g>'
    base+=text('Твой темп.',44,212,105,LIGHT,width=500)+text('Общий финиш.',42,329,119,LIGHT,width=519)
    base+=f'<g class="people">{frame("banner-pace",615,98,532,354,-6)}</g><g class="people late">{frame("banner-medals",877,353,270,205,8)}</g>'
    base+=f'<g class="ribbon">{group(checks(310,36,18,INK,CREAM),766,12,1,5)}</g><g class="brand">{group(logo(LIGHT),44,390,1.08)}</g>'
    if not animated:
        return base+rect(47,508,310,64,ORANGE,3)+text('Выйти на старт',71,552,32,INK)
    return '<style>.track,.ribbon{animation:drift 2s ease-in-out 2 alternate}.late{animation-delay:.45s}.people,.brand{animation:arrive .7s both}.late,.brand{animation-delay:.25s}@keyframes drift{to{transform:translate(24px,6px)}}@keyframes arrive{from{opacity:0;transform:translateY(12px)}}@media(prefers-reduced-motion:reduce){.track,.ribbon,.people,.brand{animation:none}}</style>'+base

def product_art():
    shirt=group(logo(),26,28,2.1)+group(lanes(TERRA,1.3),138,127,3.8)
    shirt_back=lines(['Разные возможности.','Общий финиш.'],36,95,51,INK,72)+group(icon('ribbon'),360,176,1.8)
    volunteer=group(logo(LIGHT,SAND),25,35,2.0)+group(lanes(SAND,1.1),155,123,3.6)
    volunteer_back=lines(['КОМАНДА','ПОДДЕРЖКИ'],33,102,81,LIGHT,84)+group(icon('flags',LIGHT),390,194,1.75)
    tote=lines(['Вместе мы','сильнее.'],42,106,82,INK,86)+group(mark(),331,187,1.43)+group(lanes(TERRA,1.3),40,130,4.7)
    for name,body in [('shirt',shirt),('shirt-back',shirt_back),('volunteer',volunteer),('volunteer-back',volunteer_back),('tote',tote)]:
        save('campaign',name,660,420,body,'Векторный принт')
    save('campaign','bib',660,450,bib(),'Стартовый номер 008','width="220mm" height="150mm"')
    medal_shape='M44 21Q139 -19 221 24L252 139Q208 229 111 251L26 192 11 91Z'
    face=poly(medal_shape,SAND)+group(mark(),38,62,1.15)+group(lanes(BRICK,1.35),35,79,1.74)
    back=poly(medal_shape,SAND)+lines(['Каждый','финиш','важен'],48,95,42,INK,45)+group(icon('spark'),158,148,.48)
    ribbons=group(checks(550,31,15,ORANGE,INK),38,258)
    save('campaign','medal',640,310,group(face,15,1)+group(back,350,1)+ribbons,'Лицевая и обратная стороны медали')
    for name, front, rear in [('shirt',shirt,shirt_back),('volunteer',volunteer,volunteer_back)]:
        body=photo(name+'-base',0,0,600,600)+group(front,80,218,.19)+group(rear,374,223,.22)
        save('campaign',name+'-mock',600,600,body,'Форма: передняя и задняя стороны')
    save('campaign','tote-mock',600,600,photo('tote-base',0,0,600,600)+group(tote,151,284,.4,-2),'Шоппер на фото')
    save('campaign','bib-mock',600,600,photo('bib-base',0,0,600,600)+group(bib(),193,232,.392,0),'Номер 008 на форме')
    save('campaign','medal-mock',600,600,photo('medal-base',0,0,600,600)+'<clipPath id="medal-face"><ellipse cx="160" cy="351" rx="121" ry="126"/></clipPath><g clip-path="url(#medal-face)">'+group(mark(BRICK,BRICK),85,311,1.14)+group(lanes(BRICK,2),84,352,1.62)+'</g>'+lines(['Каждый','финиш','важен'],344,327,37,BRICK,45)+group(checks(105,20,10,INK,ORANGE),85,116,1,-10)+group(checks(112,20,10,INK,ORANGE),367,116,1,7),'Медали и ленты')

def moodboard(post,poster):
    # Fifteen reference tiles with varied sizes and overlaps.
    body=rect(0,0,1300,810,CREAM)+rect(0,0,1300,79,INK)+text('БЕЖИМ ВМЕСТЕ / MOODBOARD',29,54,39,LIGHT)
    body+=frame('mood-group',36,120,680,345,-2,'xMidYMin')+frame('mood-fatigue',765,109,263,236,4)+frame('mood-speed',1042,112,210,210,-3)
    body+=group(bib(),66,506,.29,-8)+frame('mood-kit',262,493,227,233,5)+frame('mood-tape',520,535,230,215,-6)
    body+=group(post,767,385,.19,4)+group(poster,995,387,.24,-3)
    body+=frame('shirt-base',1134,573,131,116,7)
    body+=group(checks(252,60,30,INK,ORANGE),398,426,1,-5)+group(icon('arrow'),922,677,.91,9)
    body+=text('Твой темп!',772,741,65,BRICK,'hand')+text('008',44,777,58)+group(lanes(BRICK,1.5),1095,687,1.65)
    body+=''.join(rect(1010+i*39,347,34,32,col) for i,col in enumerate([ORANGE,TERRA,SAND,CREAM,INK,BRICK]))
    save('campaign','moodboard',1300,810,body,'Доска визуальных ориентиров')

def output_campaign():
    post,story,poster=social_art()
    sheet=rect(0,0,1080,1050,CREAM)+text('НАКЛЕЙКИ ДЛЯ СТАРТА',45,88,68)
    for i in range(8):
        title,body=sticker(i)
        save('campaign','sticker-'+str(i+1),480,199,body,title)
        sheet+=group(body,44+(i%2)*506,144+(i//2)*216,.94,(-1)**i*3)
    save('campaign','stickers',1080,1050,sheet,'Восемь спортивных стикеров')
    save('campaign','stickers-mock',600,600,photo('stickers-base',0,0,600,600)+group(sticker(0)[1],63,349,.48,-12)+group(sticker(4)[1],362,116,.43,11)+group(sticker(6)[1],325,421,.46,-12),'Стикеры на спортивных предметах')
    save('campaign','banner',1200,628,banner(),'Твой темп. Общий финиш')
    save('campaign','banner-live',1200,628,banner(True),'Твой темп. Общий финиш')
    product_art()
    moodboard(post,poster)

def output_mockups():
    post,story,poster=social_art()
    for name,body,canvas_w,canvas_h,detail in [
        ('post',post,1080,1350,'Публикация на смартфоне'),
        ('story',story,1080,1920,'Сторис на смартфоне'),
        ('video',(PUBLIC/'campaign'/'frame-5.svg').read_text().split('</title>',1)[1].removesuffix('</svg>'),540,960,'Ролик на смартфоне'),
    ]:
        zoom=min(220/canvas_w,460/canvas_h)
        x=299-canvas_w*zoom/2
        y=310-canvas_h*zoom/2
        base=photo('phone-base',0,0,600,600)
        feed=text('Бежим вместе',193,121,22,INK) if name=='post' else ''
        product=base+group(body,x,y,zoom)+feed
        if name=='post':
            save('campaign','post-mock',1000,460,rect(0,0,1000,460,SAND)+group(lanes(TERRA,1.5),-45,112,4.1)+group(checks(500,35,18,INK,CREAM),17,385,1,-7)+group(rect(-7,-7,1094,1364,LIGHT)+post,133,36,.285,-4)+group(product,530,0,460/600),detail)
        else:
            save('campaign',name+'-mock',600,600,product,detail)
    panel=f'<svg x="181" y="109" width="257" height="397" viewBox="0 0 990 1400" preserveAspectRatio="none">{poster}</svg>'
    save('campaign','poster-mock',600,600,photo('outdoor-base',0,0,600,600)+panel,'Афиша на городском стенде')
    save('campaign','banner-mock',600,600,photo('computer-base',0,0,600,600)+'<svg x="83" y="158" width="428" height="224" viewBox="0 0 1200 628" overflow="hidden">'+banner()+'</svg>','Веб-баннер на экране')

def frames():
    specs=[
        (['У каждого','свой старт'],CREAM,['film-shoes','film-bib']),
        (['Свой темп'],ORANGE,['film-focus','film-fatigue','film-pride']),
        (['Свой путь'],INK,['film-support','photo-style']),
        (['Но одна','команда'],SAND,['film-friends','film-team','film-motion']),
        (['Разные возможности.','Общий финиш'],BRICK,['film-finish']),
        (['Бежим','вместе'],CREAM,[]),
    ]
    for i,(captions,bg,pictures) in enumerate(specs,1):
        fg=LIGHT if bg in (INK,BRICK) else INK
        base=rect(0,0,540,960,bg)+group(logo(fg),32,24,.57)+group(icon('star',fg),447,36,.4)
        base+=''.join(text(caption,30,167+j*63,64,fg,width=477) for j,caption in enumerate(captions))
        if i==6:
            layers=[group(mark(),58,296,2.8),group(checks(540,36,18,INK,ORANGE),0,679),rect(58,759,424,119,ORANGE,4)+text('Выйди на старт',88,836,51,INK,width=370)]
        elif len(pictures)==1:
            layers=[frame(pictures[0],26,298,485,532,-2),group(icon('ribbon',SAND),326,695,1.75)]
        elif i==3:
            layers=[frame(pictures[0],42,263,392,330,6),
                    frame(pictures[1],145,470,337,337,-6),
                    group(lanes(ORANGE,1.1),38,697,2.4)]
        else:
            width=392 if i!=2 else 298
            height=330 if i!=2 else 282
            layers=[frame(name,42+j%2*(488-width),263+j*(190 if i!=1 else 235),width,height,(-1)**j*6) for j,name in enumerate(pictures)]
            layers.append(group(lanes(ORANGE if bg==INK else BRICK,1.1),105,462,4.5))
        body=base+'<g id="motion-layers">'+''.join(f'<g>{layer}</g>' for layer in layers)+'</g>'
        save('campaign','frame-'+str(i),540,960,body,'Кадр '+str(i)+'. '+' '.join(captions))

if __name__ == '__main__':
    output_brand()
    output_campaign()
    frames()
    if all((PUBLIC/'images'/f'{name}-base.webp').is_file() for name in ('phone','outdoor','computer')):
        output_mockups()
