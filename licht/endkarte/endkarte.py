import sys, random
from PIL import Image, ImageFilter, ImageDraw, ImageFont, ImageEnhance
S=sys.argv[1]; W,H=1080,1920; FPS=30; N=int(4.5*FPS)
bg=Image.open(f'{S}/bg.png').convert('RGB')
LIGHT='/usr/share/fonts/opentype/inter/InterDisplay-Light.otf'
MED='/usr/share/fonts/opentype/inter/Inter-Medium.otf'
fT=ImageFont.truetype(LIGHT,96); fS=ImageFont.truetype(MED,27); fC=ImageFont.truetype(LIGHT,44); fC2=ImageFont.truetype(LIGHT,30)
def ease(x): x=max(0,min(1,x)); return x*x*(3-2*x)
def tracked(draw, text, font, cx, y, track, alpha):
    ws=[draw.textlength(c,font=font) for c in text]; total=sum(ws)+track*(len(text)-1)
    x=cx-total/2
    for c,w in zip(text,ws):
        draw.text((x,y),c,font=font,fill=(236,238,242,int(255*alpha))); x+=w+track
random.seed(1)
grain=[Image.effect_noise((W//2,H//2),40).resize((W,H)).convert('L') for _ in range(6)]
for i in range(N):
    t=i/FPS
    z=1+0.04*(i/N)
    b=bg.resize((int(W*z),int(H*z)),Image.LANCZOS); ox=(b.width-W)//2; oy=(b.height-H)//2
    b=b.crop((ox,oy,ox+W,oy+H))
    k=ease(t/1.2)
    b=b.filter(ImageFilter.GaussianBlur(14*k))
    b=ImageEnhance.Brightness(b).enhance(1-0.5*k)
    # kalter Nebelschleier
    fog=Image.new('RGB',(W,H),(40,52,70)); b=Image.blend(b,fog,0.18*k)
    im=b.convert('RGBA'); ov=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(ov)
    a1=ease((t-0.4)/1.0); tr=lerp=0.32*96*(1-ease((t-0.4)/2.2))+0.16*96*ease((t-0.4)/2.2)
    tracked(d,'WENN DAS',fT,W/2,720,tr,a1*0.92)
    tracked(d,'LICHT STIRBT',fT,W/2,830,tr,a1*0.92)
    a2=ease((t-1.3)/0.8); lw=130*a2
    d.line([(W/2-lw/2,975),(W/2+lw/2,975)],fill=(255,255,255,int(80*a2)),width=2)
    tracked(d,'FOLGE 1  ·  DIE STRASSE OHNE ENDE',fS,W/2,1005,0.3*27,ease((t-1.6)/0.8)*0.62)
    a3=ease((t-2.4)/0.9)
    tracked(d,'Folge 2 – morgen.',fC,W/2,1400,1,a3*0.88)
    tracked(d,'Folgen, um es nicht zu verpassen.',fC2,W/2,1462,1,a3*0.6)
    im=Image.alpha_composite(im,ov).convert('RGB')
    g=grain[i%6]; im=Image.blend(im,Image.merge('RGB',(g,g,g)),0.035)
    im.save(f'{S}/fr/{i:04d}.png')
