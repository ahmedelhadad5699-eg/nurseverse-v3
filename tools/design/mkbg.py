import cv2, numpy as np, glob, sys
def build(n, rects, out, blur=14):
    src=cv2.imread((glob.glob(f'/downloads/design_{n}-*.jpg') or glob.glob(f'tools/design/src/design_{n}-*.jpg'))[0])
    h,w=src.shape[:2]
    mask=np.zeros((h,w),np.uint8)
    for x0,y0,x1,y1 in rects: mask[y0:y1,x0:x1]=255
    mask=cv2.dilate(mask,np.ones((9,9),np.uint8))
    small=cv2.resize(src,(w//2,h//2),interpolation=cv2.INTER_AREA)
    ms=cv2.resize(mask,(w//2,h//2),interpolation=cv2.INTER_NEAREST)
    fill=cv2.inpaint(small,ms,9,cv2.INPAINT_TELEA)
    fill=cv2.resize(fill,(w,h),interpolation=cv2.INTER_CUBIC)
    fill=cv2.GaussianBlur(fill,(0,0),blur)
    m=cv2.GaussianBlur(mask,(0,0),2).astype(float)[...,None]/255
    o=(src*(1-m)+fill*m).astype(np.uint8)
    cv2.imwrite(out,o,[cv2.IMWRITE_JPEG_QUALITY,92])
if __name__=='__main__':
    build('21',[(40,278,318,505),(58,640,672,1412),(205,1445,515,1496)],'assets/design/bg-signin.jpg')

def build_crop(n, rects, out, crop, blur=14):
    """Erase rects (absolute design px) then crop (x0,y0,x1,y1) to out."""
    import tempfile, os
    from PIL import Image
    t = tempfile.mktemp(suffix='.jpg')
    build(n, rects, t, blur)
    Image.open(t).crop(crop).save(out, quality=92)
    os.remove(t)

def flat(n, rects, out, crop, band=3):
    """Coons-patch fill of each rect from the pixels just outside it (best for plain panels)."""
    import glob, numpy as np
    from PIL import Image
    src=np.array(Image.open((glob.glob(f'/downloads/design_{n}-*') or glob.glob(f'tools/design/src/design_{n}-*'))[0]).convert('RGB')).astype(float)
    o=src.copy()
    for x0,y0,x1,y1 in rects:
        w,h=x1-x0,y1-y0
        T=np.median(src[y0-band:y0,x0:x1],axis=0)          # w x3
        B=np.median(src[y1:y1+band,x0:x1],axis=0)
        L=np.median(src[y0:y1,x0-band:x0],axis=1)          # h x3
        Rr=np.median(src[y0:y1,x1:x1+band],axis=1)
        tx=np.linspace(0,1,w)[None,:,None]; ty=np.linspace(0,1,h)[:,None,None]
        c=(1-ty)*T[None]+ty*B[None]+(1-tx)*L[:,None]+tx*Rr[:,None]
        corner=((1-ty)*(1-tx)*T[0]+(1-ty)*tx*T[-1]+ty*(1-tx)*B[0]+ty*tx*B[-1])
        f=c-corner
        o[y0:y1,x0:x1]=np.clip(f,0,255)
    Image.fromarray(o.astype('uint8')).crop(crop).save(out,quality=92)

def flat2(n, rects, out, crop, sig=5):
    """Row-wise fill from the pixels just left/right of each rect (outliers dropped), smoothed along y.
    A rect may carry a 5th item 'L' or 'R' to use only that side."""
    import glob, numpy as np, cv2
    from PIL import Image
    src=np.array(Image.open((glob.glob(f'/downloads/design_{n}-*') or glob.glob(f'tools/design/src/design_{n}-*'))[0]).convert('RGB')).astype(np.float32)
    o=src.copy()
    for r in rects:
        x0,y0,x1,y1=r[:4]; side=r[4] if len(r)>4 else 'LR'
        def band(a,b):
            s=src[y0:y1,a:b]; return np.median(s,axis=1)
        L=band(x0-8,x0-2); Rr=band(x1+2,x1+8)
        if side=='L': Rr=L
        if side=='R': L=Rr
        L=cv2.GaussianBlur(L.reshape(-1,1,3),(1,0),sig).reshape(-1,3) if (y1-y0)>3 else L
        Rr=cv2.GaussianBlur(Rr.reshape(-1,1,3),(1,0),sig).reshape(-1,3) if (y1-y0)>3 else Rr
        tx=np.linspace(0,1,x1-x0)[None,:,None]
        o[y0:y1,x0:x1]=(1-tx)*L[:,None]+tx*Rr[:,None]
    Image.fromarray(np.clip(o,0,255).astype('uint8')).crop(crop).save(out,quality=92)
