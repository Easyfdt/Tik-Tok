import json,sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
F="/usr/share/fonts/opentype/inter/"
out=sys.argv[1]; cards=json.loads(sys.argv[2]); S=2; W,H=980,330
for num,kick,lines in cards:
    im=Image.new("RGBA",((W+80)*S,(H+80)*S),(0,0,0,0))
    sh=Image.new("RGBA",im.size,(0,0,0,0)); ImageDraw.Draw(sh).rounded_rectangle((40*S,52*S,(40+W)*S,(52+H)*S),radius=56*S,fill=(0,30,50,110))
    im=Image.alpha_composite(im,sh.filter(ImageFilter.GaussianBlur(22*S))); d=ImageDraw.Draw(im)
    d.rounded_rectangle((40*S,40*S,(40+W)*S,(40+H)*S),radius=56*S,fill=(255,255,255,250))
    cx,cy=(40+120)*S,(40+H//2)*S; r=78*S
    d.ellipse((cx-r,cy-r,cx+r,cy+r),fill=(255,79,163,255))
    d.text((cx,cy+4*S),num,font=ImageFont.truetype(F+"InterDisplay-Bold.otf",100*S),fill="white",anchor="mm")
    tx=(40+240)*S; maxw=(W-240-40)*S
    d.text((tx,(40+70)*S),kick,font=ImageFont.truetype(F+"InterDisplay-Bold.otf",36*S),fill=(255,79,163),anchor="lm")
    fs=62
    while fs>40 and max(d.textlength(l,font=ImageFont.truetype(F+"InterDisplay-Bold.otf",fs*S)) for l in lines)>maxw: fs-=2
    ft=ImageFont.truetype(F+"InterDisplay-Bold.otf",fs*S)
    for i,l in enumerate(lines): d.text((tx,(40+150+i*(fs+16))*S),l,font=ft,fill=(26,34,51),anchor="lm")
    im.resize((W+80,H+80),Image.LANCZOS).save(f"{out}/tip{num}.png")
