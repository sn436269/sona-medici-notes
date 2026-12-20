"""Import the editable cloud Word bank. The DOCX paragraphs, not a hidden JSON attachment, are authoritative."""
import argparse,hashlib,json,re,zipfile,datetime,xml.etree.ElementTree as ET
from pathlib import Path
NS={'w':'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
LABELS={'程度':'level','題型':'role','情境':'prompt','參考答案':'answer','中文意思':'zh','另一種說法':'alternative','另一種中文':'alternativeZh','提示':'hint'}
def parse(source):
    with zipfile.ZipFile(source) as z:
        info=z.getinfo('word/document.xml')
        if info.file_size>20*1024*1024:raise ValueError('Word text is unexpectedly large')
        root=ET.fromstring(z.read(info))
    cards=[];current=None
    def finish():
        if current is None:return
        missing=set(LABELS.values())-set(current)
        if missing:raise ValueError('Incomplete question '+current['id']+': '+str(sorted(missing)))
        c={k:current[k] for k in ['id','topic','level','role','prompt','hint']}
        c['answers']=[{'en':current['answer'],'zh':current['zh']},{'en':current['alternative'],'zh':current['alternativeZh']}]
        cards.append(c)
    for p in root.findall('.//w:body/w:p',NS):
        text=''.join(t.text or '' for t in p.findall('.//w:t',NS))
        match=re.fullmatch(r'(conversation-\d{3,6})\s+(.+)',text.strip())
        if match:
            finish();topic=match[2].strip();meta=re.fullmatch(r'(.+)（程度 (.+)，(.+)）',topic)
            current={'id':match[1],'topic':meta[1] if meta else topic}
            if meta:current.update(level=meta[2],role=meta[3])
            continue
        style=p.find('w:pPr/w:pStyle',NS)
        if style is not None and style.get('{'+NS['w']+'}val')=='Heading1':finish();current=None
        if current is None:continue
        label,sep,value=text.partition('：')
        if label in LABELS and sep:
            key=LABELS[label]
            if key in current:raise ValueError('Duplicate field '+current['id']+' '+label)
            if not value.strip():raise ValueError('Empty '+label)
            current[key]=value.strip()
    finish()
    if len(cards)<10 or len({c['id'] for c in cards})!=len(cards):raise ValueError('Question bank too small or duplicate IDs')
    if len({c['prompt'] for c in cards})!=len(cards):raise ValueError('Duplicate situations')
    return {'version':2,'title':'情境練習','sourceType':'cloud-word','sourceSha256':hashlib.sha256(Path(source).read_bytes()).hexdigest(),'batchSize':10,'intervalDays':2,'cards':cards}
if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('source',type=Path);p.add_argument('--output',type=Path,required=True);a=p.parse_args();data=parse(a.source)
    content=json.dumps(data,ensure_ascii=False,indent=2)+'\n'
    changed=not a.output.exists() or a.output.read_text()!=content
    if changed:
        a.output.parent.mkdir(parents=True,exist_ok=True);tmp=a.output.with_suffix(a.output.suffix+'.tmp');tmp.write_text(content);tmp.replace(a.output)
    print(json.dumps({'imported':len(data['cards']),'sourceSha256':data['sourceSha256'],'changed':changed,'output':str(a.output)},ensure_ascii=False))
