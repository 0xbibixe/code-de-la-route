import sys
from PIL import Image
d=sys.argv[1]; ims=[Image.open(f"{d}/still_{i}.png").convert("RGB") for i in range(1,5)]
w,h=ims[0].size; s=0.6
ims=[i.resize((int(w*s),int(h*s))) for i in ims]
m=Image.new("RGB",(sum(i.width for i in ims),ims[0].height))
x=0
for i in ims: m.paste(i,(x,0)); x+=i.width
m.save(f"{d}/montage.png")
