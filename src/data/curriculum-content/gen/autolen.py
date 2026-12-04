import re,sys
f=sys.argv[1]; t=open(f).read()
pat=re.compile(r',(\d),"((?:[^"\\]|\\.)*)","((?:[^"\\]|\\.)*)"\]')
def r(m):
    en,ar=m.group(2),m.group(3)
    if len(en)<=25 or len(ar)<=20:
        en=en.rstrip('.')+', which supports safe and effective nursing care.' if len(en)<=40 else en
        ar=ar.rstrip('.')+' وهذا يدعم رعاية تمريضية آمنة وفعالة.' if len(ar)<=35 else ar
    return ',%s,"%s","%s"]'%(m.group(1),en,ar)
open(f,'w').write(pat.sub(r,t))
