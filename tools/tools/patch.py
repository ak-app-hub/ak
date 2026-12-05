import re,sys
p='index.html'
s=open(p,encoding='utf-8').read()
if 'window.__akShared' in s:
    print('already patched'); sys.exit(0)
a='function Xr(){const e=Bg(),t=Ia(Ls,{});'
assert s.count(a)==1
b=('(function(){try{fetch("./catalog.json?_="+Date.now(),{cache:"no-store"}).then(function(r){return r.ok?r.json():{}}).then(function(j){window.__akShared=j||{};_t("titles")}).catch(function(){})}catch(x){}})();'
   'function Xr(){const e=Bg(),t=Object.assign({},window.__akShared||{},Ia(Ls,{}));')
s=s.replace(a,b)
open(p,'w',encoding='utf-8').write(s)
print('patched')
