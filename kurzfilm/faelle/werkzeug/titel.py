import sys
from PIL import Image,ImageDraw,ImageFont,ImageFilter
src,out,a,b,font=sys.argv[1:6]
im=Image.open(src).convert('RGB').resize((1080,1920),Image.LANCZOS)
# weicher Verlauf unter dem Titel
g=Image.new('L',(1,1920)); g.putdata([int(170*max(0,1-abs(y-430)/520)) for y in range(1920)]); im=Image.composite(Image.new('RGB',im.size,(0,0,0)),im,g.resize(im.size))
def fs(t,w=940,mx=250):
    s=mx
    while ImageFont.truetype(font,s).getlength(t)>w: s-=2
    return ImageFont.truetype(font,s)
y=250; sh=Image.new('RGBA',im.size,(0,0,0,0)); tx=Image.new('RGBA',im.size,(0,0,0,0))
for t,c in ((a,(255,255,255,255)),(b,(255,207,51,255))):
    f=fs(t); bb=f.getbbox(t); x=(1080-(bb[2]-bb[0]))/2-bb[0]
    ImageDraw.Draw(sh).text((x,y-bb[1]+8),t,font=f,fill=(0,0,0,255),stroke_width=12,stroke_fill=(0,0,0,255)); ImageDraw.Draw(tx).text((x,y-bb[1]),t,font=f,fill=c,stroke_width=4,stroke_fill=(0,0,0,255)); y+=bb[3]-bb[1]+38
im=im.convert('RGBA'); im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(14))); im.alpha_composite(tx); im.convert('RGB').save(out,quality=93)
