import sys,re,datetime
f,sources=sys.argv[1],sys.argv[2]
t=open(f,encoding='utf-8').read()
lines=t.split('\n');rows=[];i=0
while i<len(lines):
    m=re.match(r'> \*\*🧠 Mnemonic — (.*?)\*\*\s*$',lines[i])
    if m:
        enc=m.group(1);trig='';exp=[];i+=1
        while i<len(lines) and lines[i].startswith('>'):
            s=lines[i][1:].strip()
            if s.startswith('*Why'): pass
            elif not trig and s.startswith('**'): trig=s.strip('*')
            elif s: exp.append(s)
            i+=1
        rows.append((enc,trig,'; '.join(exp)));continue
    i+=1
n=len(rows)
t=t.replace('mnemonic_count: MNC','mnemonic_count: %d'%n)
t+='\n---\n\n## § Mnemonics Master List\n\n| # | Encodes | Trigger | Expansion |\n|---|---|---|---|\n'
for k,(a,b,c) in enumerate(rows,1):
    t+='| %d | %s | %s | %s |\n'%(k,a.replace('|','/'),b.replace('|','/'),c.replace('|','/'))
t+='\n---\n\n## Sources\n\n'+sources+'\n- Parent syllabus: `../KA_Class-07.md`\n'
open(f,'w',encoding='utf-8').write(t)
print(n)
