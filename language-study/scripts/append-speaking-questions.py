"""Append complete reviewed scenarios before the private image-materials section."""
import argparse,importlib.util,json,re
from pathlib import Path
from docx import Document

def append(source,questions,output):
 spec=importlib.util.spec_from_file_location('word_bank',Path(__file__).with_name('import-speaking-word.py'));module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module)
 current=module.parse(source);new=json.loads(Path(questions).read_text());cards=new['cards'] if isinstance(new,dict) else new
 ids={c['id'] for c in current['cards']};prompts={c['prompt'] for c in current['cards']}
 for c in cards:
  if not re.fullmatch(r'conversation-\d{3,6}',c['id']) or c['id'] in ids or c['prompt'] in prompts:raise ValueError('Duplicate question ID or situation')
  if len(c['answers'])!=2 or not all(c.get(k) for k in ['topic','level','role','prompt','hint']) or not all(a.get('en') and a.get('zh') for a in c['answers']):raise ValueError('Incomplete scenario')
  ids.add(c['id']);prompts.add(c['prompt'])
 d=Document(source);anchor=next((p._element for p in d.paragraphs if p.text=='新增圖片教材'),None)
 def paragraph(text,style=None):
  p=d.add_paragraph(text,style=style)
  if anchor is not None:anchor.addprevious(p._element)
  return p
 for c in cards:
  paragraph(c['id']+' '+c['topic']+'（程度 '+c['level']+'，'+c['role']+'）','Heading 2')
  for label,text in [('情境',c['prompt']),('參考答案',c['answers'][0]['en']),('中文意思',c['answers'][0]['zh']),('另一種說法',c['answers'][1]['en']),('另一種中文',c['answers'][1]['zh']),('提示',c['hint'])]:paragraph(label+'：'+text)
 for p in d.paragraphs:
  if p.text.startswith(('題庫共','題庫目前共')):p.text=f'題庫目前共 {len(ids)} 題；保留既有題目，持續依學習需求增加新情境。'
 d.save(output);parsed=module.parse(output)
 if len(parsed['cards'])!=len(current['cards'])+len(cards):raise ValueError('Append verification failed')
 return {'questions':len(parsed['cards']),'added':len(cards),'output':str(output)}
if __name__=='__main__':
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('source');p.add_argument('questions');p.add_argument('--output',required=True);a=p.parse_args();print(json.dumps(append(a.source,a.questions,a.output),ensure_ascii=False))
