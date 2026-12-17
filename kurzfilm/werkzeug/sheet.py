import sys,glob
from PIL import Image, ImageDraw
d0,out=sys.argv[1],sys.argv[2]; pat=sys.argv[3] if len(sys.argv)>3 else 'prev_*_0.85.jpg'
fs=sorted(glob.glob(d0+'/'+pat))
w,h=216,384; cols=10; rows=(len(fs)+cols-1)//cols
S=Image.new('RGB',(cols*w,rows*(h+18)),'black'); d=ImageDraw.Draw(S)
for i,f in enumerate(fs):
    im=Image.open(f).resize((w,h)); x=(i%cols)*w; y=(i//cols)*(h+18); S.paste(im,(x,y+18)); d.text((x+3,y+3),f.split('/')[-1][5:27],fill='yellow')
S.save(out,quality=85)
