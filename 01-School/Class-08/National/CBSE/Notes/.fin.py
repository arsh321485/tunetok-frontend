import sys,re
p=sys.argv[1]
t=open(p,encoding='utf-8').read()
t=t.replace('\n<<MASTER>>\n','\n@@M@@\n')
body=t.split('@@M@@')[0]
lines=body.split('\n');rows=[];i=0
while i<len(lines):
    if lines[i].startswith('>') and '🧠' in lines[i]:
        blk=[]
        while i<len(lines) and lines[i].startswith('>'):
            blk.append(re.sub(r'^>\s?','',lines[i]).strip());i+=1
        enc=re.sub(r'\*','',blk[0].split('—',1)[1]).strip() if '—' in blk[0] else ''
        trig=blk[1].replace('**','').strip() if len(blk)>1 else ''
        exp='; '.join(b for b in blk[2:] if not b.startswith('*Why'))
        rows.append((enc,trig,exp))
    else:i+=1
n=len(rows)
tab='| # | Encodes | Trigger | Expansion |\n|---|---|---|---|\n'
for k,(a,b,c) in enumerate(rows,1):
    f=lambda s:s.replace('|','/').replace('*','')
    tab+=f'| {k} | {f(a)} | {f(b)} | {f(c)} |\n'
rest=t.split('@@M@@',1)[1] if '@@M@@' in t else ''
out=body.rstrip('\n')+'\n\n## § Mnemonics Master List\n\n'+tab+rest
out=re.sub(r'mnemonic_count: \S+','mnemonic_count: %d'%n,out,1)
open(p,'w',encoding='utf-8').write(out)
print(p,n)
