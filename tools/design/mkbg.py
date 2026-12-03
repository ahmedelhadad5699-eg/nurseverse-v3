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
