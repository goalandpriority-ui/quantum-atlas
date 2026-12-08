import os,re,html,sys,csv,collections
root=".next/server/app"; rows=[]
for dp,_,fs in os.walk(root):
    for f in fs:
        if not f.endswith(".html"): continue
        p=os.path.join(dp,f); s=open(p,encoding="utf-8").read()
        m=re.search(r"<main[^>]*>(.*)</main>",s,re.S)
        body=m.group(1) if m else s
        body=re.sub(r"<(script|style)[^>]*>.*?</\1>"," ",body,flags=re.S)
        txt=html.unescape(re.sub(r"<[^>]+>"," ",body))
        words=len(re.findall(r"[A-Za-z0-9][\w'’.-]*",txt))
        url="/"+os.path.relpath(p,root)[:-5]
        if url=="/index": url="/"
        rows.append((url,words))
rows.sort(key=lambda r:r[1])
with open(sys.argv[1],"w",newline="") as fh:
    w=csv.writer(fh); w.writerow(["url","words"]); w.writerows(rows)
def sec(u): return "/"+u.split("/")[1] if u!="/" else "/"
b=collections.defaultdict(lambda:[0,0,0,0,0])
for u,n in rows:
    s=b[sec(u)]; s[0]+=1
    if n<1000: s[1]+=1
    elif n<1500: s[2]+=1
    elif n<5000: s[3]+=1
    else: s[4]+=1
tot=[sum(v[i] for v in b.values()) for i in range(5)]
print("TOTAL pages=%d  <1000=%d  1000-1499=%d  1500-4999=%d  5000+=%d"%tuple(tot))
print("%-34s %5s %6s %6s %6s %6s"%("section","pages","<1000","<1500","<5000","5000+"))
for k,v in sorted(b.items(),key=lambda kv:-kv[1][1]):
    print("%-34s %5d %6d %6d %6d %6d"%(k,*v))
