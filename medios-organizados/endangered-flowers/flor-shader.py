import numpy as np, sys
from PIL import Image
W,H=1600,1200
def render(t=0.0, W=W, H=H):
    y,x=np.mgrid[0:H,0:W].astype(np.float32)
    x=(x-W*0.5)/(H*0.5); y=-(y-H*0.52)/(H*0.5)
    rng=np.random.default_rng(7)
    def noise(px,py,f,seed):
        r=np.random.default_rng(seed); a=r.uniform(0,6.28,6)
        return sum(np.sin(px*f*(1+i*.37)+a[i]+t*(i%2))*np.cos(py*f*(1.3+i*.29)-a[i]) for i in range(6))/6
    def petal(ang,L,Wd,ruf,seed,off=0.0,pw=0.75,rf=9):
        c,s=np.cos(ang),np.sin(ang)
        u= x*c+y*s - off; v=-x*s+y*c
        r=np.sqrt(x*x+y*y)+1e-6
        # teardrop: width grows then tapers
        tt=np.clip(u/L,0,1)
        wid=Wd*np.sin(np.pi*tt**pw)**(0.5 if pw<0.7 else 1.0)
        edge=wid*(1+ruf*noise(u,v,rf,seed)*tt)
        d=np.abs(v)-edge
        d=np.where((u<0)|(u>L), np.maximum(np.abs(v),np.abs(u-np.clip(u,0,L)))+0.02, d)
        return d,u/L
    parts=[]
    # sepals (narrow, 3) and petals (broad, 2): Cattleya trianae
    sep=[(np.pi/2,0.86,0.13),(np.pi/2+2.2,0.80,0.12),(np.pi/2-2.2,0.80,0.12)]
    pet=[(np.pi/2+1.12,0.90,0.29),(np.pi/2-1.12,0.90,0.29)]
    D=np.full((H,W),9.0,np.float32); T=np.zeros((H,W),np.float32); K=np.zeros((H,W),np.int8)
    for i,(a,L,w) in enumerate(sep):
        d,u=petal(a,L,w,0.05,10+i); m=d<D; D=np.where(m,d,D); T=np.where(m,u,T); K=np.where(m,1,K)
    for i,(a,L,w) in enumerate(pet):
        d,u=petal(a,L,w,0.22,20+i,pw=0.55,rf=14); m=d<D; D=np.where(m,d,D); T=np.where(m,u,T); K=np.where(m,2,K)
    # labellum: ruffled trumpet pointing down
    d,u=petal(-np.pi/2,0.80,0.40,0.35,33,pw=0.5,rf=18); m=d<D; D=np.where(m,d,D); T=np.where(m,u,T); K=np.where(m,3,K)
    inside=D<0
    # palette
    bg=np.array([12,10,18],np.float32)
    lilac=np.array([214,172,226],np.float32); white=np.array([250,240,248],np.float32)
    mag=np.array([168,24,96],np.float32); deep=np.array([90,8,52],np.float32); yel=np.array([245,196,48],np.float32)
    img=np.zeros((H,W,3),np.float32)+bg
    # background: faint isolines of radial field (páramo strata)
    r=np.sqrt(x*x+y*y)
    bgl=0.5+0.5*np.sin(40*(r+0.08*noise(x,y,3,99))-t*2)
    img+= (bgl[...,None]**18)*np.array([60,40,70],np.float32)*0.35
    tt=np.clip(T,0,1)[...,None]
    petcol=lilac*(1-tt*0.4)+white*(tt*0.4)
    labcol=deep*(1-tt)+mag*tt
    throat=np.exp(-((x/0.10)**2+((y+0.18)/0.22)**2))[...,None]
    labcol=labcol*(1-throat)+yel*throat
    col=np.where((K==3)[...,None],labcol,petcol)
    # veins + isolines of the distance field (data contours)
    iso=0.5+0.5*np.cos(-D*140+t*3)
    veins=0.5+0.5*np.cos(np.arctan2(y,x)*70+noise(x,y,6,5)*2)
    shade=np.clip(-D*7,0,1)[...,None]
    col=col*(0.55+0.45*shade)
    col=col*(1-0.22*(iso[...,None]**14))+white*0.10*(veins[...,None]**30)
    # rim light
    rim=np.exp(-(D/0.006)**2)[...,None]
    img=np.where(inside[...,None],col,img)+rim*np.array([255,230,255],np.float32)*0.6
    # column (center)
    col_c=np.exp(-((x/0.05)**2+((y+0.02)/0.12)**2))[...,None]
    img=img*(1-col_c)+white*col_c
    # grain + ordered dither feel
    g=np.random.default_rng(int(t*100)+1).normal(0,9,(H,W,1))
    img=np.clip(img+g,0,255)
    return Image.fromarray(img.astype(np.uint8))
if __name__=='__main__':
    mode=sys.argv[1]
    if mode=='still': render(0.0).save(sys.argv[2],quality=92)
    else:
        import os; os.makedirs(sys.argv[2],exist_ok=True)
        n=int(sys.argv[3])
        for i in range(n):
            render(i/n*2*np.pi/1.0, 960, 720).save(f'{sys.argv[2]}/f{i:04d}.png')
