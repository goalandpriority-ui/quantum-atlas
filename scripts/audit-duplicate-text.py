import os,re,html,collections,sys
root=".next/server/app"; pages={}
for dp,_,fs in os.walk(root):
  for f in fs:
    if not f.endswith(".html"): continue
    p=os.path.join(dp,f); s=open(p,encoding="utf-8").read()
    if "<title>Page not found" in s: continue
    m=re.search(r"<main[^>]*>(.*)</main>",s,re.S); b=m.group(1) if m else ""
    b=re.sub(r"<(script|style)[^>]*>.*?</\1>"," ",b,flags=re.S)
    w=re.findall(r"[a-z0-9']+",html.unescape(re.sub(r"<[^>]+>"," ",b)).lower())
    pages["/"+os.path.relpath(p,root)[:-5]]=w
K=10; cnt=collections.Counter(); sh={}
for u,w in pages.items():
  s={" ".join(w[i:i+K]) for i in range(len(w)-K+1)}; sh[u]=s; cnt.update(s)
res=[]
for u,s in sh.items():
  if len(s)<50: continue
  d=sum(1 for x in s if cnt[x]>1)/len(s); res.append((d,u,len(s)))
res.sort(reverse=True)
b=collections.Counter("/"+u.split("/")[1] for d,u,n in res if d>0.3)
print("pages with >30% of 10-word phrases shared with other pages:",sum(b.values()))
for k,v in b.most_common(20): print(" ",k,v)
for d,u,n in res[:15]: print("%.0f%% %s"%(d*100,u))
