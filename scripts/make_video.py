"""Render and animate the six SVG storyboard scenes into a 20-second MP4."""
from pathlib import Path
from subprocess import DEVNULL, Popen, run
from tempfile import TemporaryDirectory
from xml.etree import ElementTree as ET

from PIL import Image, ImageDraw

PUBLIC = Path(__file__).resolve().parents[1] / 'public'
SIZE, FPS = (540, 960), 30
ET.register_namespace('', 'http://www.w3.org/2000/svg')
ET.register_namespace('xlink', 'http://www.w3.org/1999/xlink')

def render(root, directory, name):
    svg = directory / (name + '.svg')
    png = directory / (name + '.png')
    ET.ElementTree(root).write(svg, encoding='utf-8')
    run(['inkscape',str(svg),'--export-filename='+str(png)],check=True,stdout=DEVNULL,stderr=DEVNULL)
    with Image.open(png) as bitmap:
        return bitmap.convert('RGBA')

def layers(index,directory):
    root=ET.parse(PUBLIC/'campaign'/f'frame-{index}.svg').getroot()
    stack = next(node for node in root if node.get('id') == 'motion-layers')
    foreground = list(stack)
    root.remove(stack)
    base=render(root,directory,f'{index}-base')
    images=[]
    for n,node in enumerate(foreground):
        overlay=ET.Element(root.tag,root.attrib)
        overlay.append(node)
        images.append(render(overlay,directory,f'{index}-{n}'))
    return base,images

def main():
    with TemporaryDirectory() as temporary:
        compositions=[layers(i,Path(temporary)) for i in range(1,7)]
    command=['ffmpeg','-hide_banner','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24',
             '-s','540x960','-r',str(FPS),'-i','-','-an','-c:v','libx264','-preset','fast',
             '-threads','4','-crf','21','-pix_fmt','yuv420p','-movflags','+faststart',
             str(PUBLIC/'downloads'/'campaign.mp4')]
    with Popen(command,stdin=-1) as encoder:
        for index,(seconds,(base,images)) in enumerate(zip([3,3,4,4,3,3],compositions)):
            for frame in range(seconds*FPS):
                bitmap=base.copy()
                for n,image in enumerate(images):
                    elapsed=(frame-n*(9 if index<3 else 5))/14
                    if elapsed<=0:
                        continue
                    progress=1-(1-min(elapsed,1))**3
                    bitmap.alpha_composite(image,(int((1-progress)*(27 if n%2 else -27)),int((1-progress)*31)))
                if index and frame<9:
                    edge=int((frame/9)*1020)
                    ImageDraw.Draw(bitmap).polygon([(0,edge),(160,edge+19),(355,edge+5),(540,edge+22),
                                                   (540,edge+115),(320,edge+97),(0,edge+110)],fill='#F47721')
                encoder.stdin.write(bitmap.convert('RGB').tobytes())
        encoder.stdin.close()
        if encoder.wait():
            raise SystemExit('Video encoding failed')

if __name__=='__main__':
    main()
