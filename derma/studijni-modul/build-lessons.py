from pathlib import Path
import json,re
base=Path(__file__).resolve().parent
maps={}
for line in (base/'answer-map.txt').read_text().splitlines():
 n,vals=line.split(':'); maps[int(n)]=vals.split(',')
labels=['Základ a mechanismus','Klinický obraz a znaky','Vyšetření a rozlišení','Princip léčby a význam','Zkoušková past']
lessons={}
for line in (base/'lessons.txt').read_text().splitlines():
 n,*rest=line.split('|');n=int(n)
 assert len(rest)==8 and len(maps[n])==3
 fields=rest[:5]; qs=rest[5:]
 # First two concise sentences per section, plus the deliberately written distinction.
 summary=[{'label':labels[i],'text': ' '.join(re.split(r'(?<=[.!?])\s+(?=[A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ])',v)[:(2 if i in (0,1,2) else 1)])} for i,v in enumerate(fields)]
 quiz=[]
 for j,(q,indices) in enumerate(zip(qs,maps[n])):
  answer='\n\n'.join(labels[int(i)]+'\n'+fields[int(i)] for i in indices)
  quiz.append({'question':q,'answer':answer})
 lessons[str(n)]={'content':dict(zip(labels,fields)),'summary':summary,'quiz':quiz}
assert len(lessons)==83
(base/'lessons.js').write_text('window.DERMA_LESSONS = '+json.dumps(lessons,ensure_ascii=False,separators=(',',':'))+';\n')
