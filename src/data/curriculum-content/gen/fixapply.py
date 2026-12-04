import sys,json
f=sys.argv[1]; m=json.load(open(sys.argv[2])); t=open(f).read()
for k,(en,ar) in m.items():
    old_en,old_ar=k.split('|')
    o='"%s","%s"'%(old_en,old_ar); assert o in t,o
    t=t.replace(o,'"%s","%s"'%(en,ar))
open(f,'w').write(t)
