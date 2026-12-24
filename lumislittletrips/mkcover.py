import sys
from PIL import Image, ImageDraw, ImageFont
W,H=1080,1920; F="/usr/share/fonts/opentype/inter/"
img,l1,l2,l3,out=sys.argv[1:6]
here=__file__.rsplit('/',1)[0] if '/' in __file__ else '.'
im=Image.open(img).convert("RGB")
r=max(W/im.width,H/im.height); im=im.resize((round(im.width*r),round(im.height*r)),Image.LANCZOS)
im=im.crop(((im.width-W)//2,(im.height-H)//2,(im.width-W)//2+W,(im.height-H)//2+H))
g=Image.new("L",(1,H))
for y in range(H): g.putpixel((0,y), int(200*max(0,1-y/900)))
im=Image.composite(Image.new("RGB",(W,H)),im,g.resize((W,H))); d=ImageDraw.Draw(im)
def ct(y,t,f,fill,stroke=0,sc=(0,0,0)):
    w=d.textlength(t,font=f); d.text(((W-w)/2,y),t,font=f,fill=fill,stroke_width=stroke,stroke_fill=sc)
ct(140,"LUMIS REISE-TIPP",ImageFont.truetype(F+"InterDisplay-Bold.otf",46),(255,105,180),4,(255,255,255))
for i,t in enumerate([l1,l2]):
    sz=104; f=ImageFont.truetype(F+"InterDisplay-Bold.otf",sz)
    while d.textlength(t,font=f)>1000: sz-=4; f=ImageFont.truetype(F+"InterDisplay-Bold.otf",sz)
    ct(230+i*125,t,f,(255,255,255),6)
ct(500,l3,ImageFont.truetype(F+"InterDisplay-Bold.otf",62),(255,105,180),5,(255,255,255))
j=Image.open(f"{here}/stickers/jubel.png").convert("RGBA"); s=460/j.width; j=j.resize((460,round(j.height*s)),Image.LANCZOS)
im.paste(j,(40,H-j.height-260),j); im.save(out,quality=92)
