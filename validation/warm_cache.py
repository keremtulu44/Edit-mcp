import os, time, concurrent.futures
root='/home/user/editor_app/node_modules'
files=[]
for dp, dn, fn in os.walk(root):
    for f in fn:
        p=os.path.join(dp,f)
        try:
            if os.path.isfile(p) and not os.path.islink(p): files.append(p)
        except Exception: pass
def rd(p):
    try:
        with open(p,'rb') as fh:
            while fh.read(1<<20): pass
    except Exception: pass
t=time.time()
with concurrent.futures.ThreadPoolExecutor(max_workers=24) as ex:
    for i,_ in enumerate(ex.map(rd, files), 1):
        if i%5000==0: print(i,'/',len(files), round(time.time()-t,1),'s', flush=True)
print('DONE', len(files), 'files in', round(time.time()-t,1),'s')
