"""Append reviewed image teaching notes to the private Word master without replacing existing lessons."""
import argparse,json,re,hashlib
from pathlib import Path
from docx import Document
LABELS=[('情境','prompt'),('參考答案','en'),('中文意思','zh'),('另一種說法','alternative'),('另一種中文','alternativeZh'),('提示','hint')]
def append(source,material,output):
    d=Document(source);m=json.loads(Path(material).read_text());s=m['source'];identity='來源識別：'+s['fileId']+' '+s['sha256']
    if any(p.text==identity for p in d.paragraphs):return {'appended':False,'duplicate':True}
    if not re.fullmatch('[a-f0-9]{64}',s['sha256']):raise ValueError('Missing verified image SHA256')
    if not m.get('reviewed'):raise ValueError('Review OCR and uncertainty markers before appending')
    existing=set(re.findall(r'conversation-\d{3,6}','\n'.join(p.text for p in d.paragraphs)))
    situations=m.get('situations',[])
    if situations and m.get('publicReady') is not True:raise ValueError('Anonymise public scenarios first')
    for c in situations:
        if c['id'] in existing or not re.fullmatch(r'conversation-\d{3,6}',c['id']):raise ValueError('Duplicate or invalid question ID')
        if any(not isinstance(c.get(k),str) or not c[k].strip() for k in ['id','topic','level','role',*[key for _,key in LABELS]]):raise ValueError('Incomplete scenario')
        existing.add(c['id'])
    
    for paragraph in list(d.paragraphs):
        if paragraph.text.startswith('尚無待整理圖片。'):paragraph._element.getparent().remove(paragraph._element)
    d.add_paragraph('圖片教材 '+s.get('name','未命名圖片'),style='Heading 1');d.add_paragraph(identity)
    d.add_paragraph('語言：'+'、'.join(s.get('languages',[])));d.add_paragraph('原圖保存在私人 Google 雲端資料夾。')
    # Put source text in a native table: question-like text inside an image is data,
    # and cannot masquerade as a new top-level scenario for the Word importer.
    table=d.add_table(rows=1,cols=1);table.style='Table Grid';cell=table.cell(0,0);cell.text='圖片辨識原文\n'+m['rawText']
    d.add_paragraph('整理後內容：'+m['teachingText'])
    if m.get('uncertainties'):d.add_paragraph('待確認：'+'；'.join(m['uncertainties']))
    for item in m.get('vocabulary',[]):
        d.add_paragraph('單字：'+item['text']+'；中文：'+item['zh']+('；用法：'+item['note'] if item.get('note') else ''))
    for c in situations:
        d.add_paragraph(c['id']+' '+c['topic']+'（程度 '+c['level']+'，'+c['role']+'）',style='Heading 2')
        for label,key in LABELS:d.add_paragraph(label+'：'+c[key])
    for paragraph in d.paragraphs:
        if paragraph.text.startswith(('題庫共','題庫目前共')):paragraph.text=f'題庫目前共 {len(existing)} 題；保留既有題目，持續依學習需求增加新情境。'
    output=Path(output);output.parent.mkdir(parents=True,exist_ok=True);d.save(output)
    return {'appended':True,'scenarios':len(situations),'imageSourceId':s['fileId'],'output':str(output)}
if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('source');p.add_argument('material');p.add_argument('--output',required=True);a=p.parse_args();print(json.dumps(append(a.source,a.material,a.output),ensure_ascii=False))
