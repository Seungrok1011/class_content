#!/usr/bin/env python3
"""Build the study catalog from Markdown. No original Markdown files are changed."""
import argparse, hashlib, html, json, os, re, subprocess, zipfile
from pathlib import Path, PurePosixPath
from markdown_it import MarkdownIt
import bleach

ROOT = Path(__file__).resolve().parents[3]
OUTPUT = Path(__file__).resolve().parents[1] / 'data' / 'study-data.js'
PARSER = MarkdownIt('commonmark', {'html': True}).enable('table').enable('strikethrough')
TAGS = ['p','br','hr','h1','h2','h3','h4','h5','h6','ul','ol','li','strong','em','s','del','blockquote','pre','code','table','thead','tbody','tr','th','td','a','details','summary','img']
ATTRS = {'a':['href','title'], 'img':['src','alt','title'], 'code':['class'], 'ol':['start'], 'th':['style'], 'td':['style']}
# No inline styles: remove even the markdown-it alignment styles.
ATTRS.pop('th'); ATTRS.pop('td')
SKIP = {'.git','.venv','venv','node_modules','__pycache__','site-packages','dashboard','vendor','dist','build'}
SUBJECTS={'java':'Java','linux':'Linux','db':'Database','database':'Database','sql':'Database','python':'Python','network':'Network','ai':'AI','html':'Web'}
HEAD = re.compile(r'^#{2,6}\s+Q(\d+)\.?\s+(.+)$', re.M|re.I)
DETAIL = re.compile(r'<details\b[^>]*>\s*<summary\b[^>]*>.*?</summary>\s*(.*?)\s*</details>',re.S|re.I)
OPTION = re.compile(r'^\s*[-*]\s+([A-D]|[①②③④])(?:[.)]\s*|\s+)(.+)$',re.M)
# Exact-answer aliases are curated for the supplied notes. The question and answer
# text are checked too, so edits cannot silently retain an old answer key.
ALIASES = {
 'Java/01_연산자.md': {1:['22'],2:['아니다','아니요','false','x','실행되지 않는다','평가하지 않는다'],3:['평가한다','실행한다','평가됨','실행됨','o'],},
 'Java/02_제어문과_반복문.md': {1:['B'],2:['3','3회','3번'],3:['do-while','do while','do-while문'],4:['메소드','메서드','method']},
 'Java/03_클래스와_객체_메모리.md': {1:['참조 변수','참조변수','reference variable'],2:['2개','두 개','서로 다른 객체 2개','서로 다른 객체 두 개'],3:['PascalCase','Pascal Case']},
 'Java/04_메소드와_오버로딩.md': {1:['불가능','불가능하다','아니다','x','아니요'],2:['인자','인수','argument'],3:['현재 클래스 내부','클래스 내부','같은 클래스'],4:['그렇다','가능','가능하다','o','예']},
 'Java/05_생성자.md': {1:['불가능','불가능하다','x','아니요'],2:['아니다','아니요','x','리턴형 없음','반환형 없음'],3:['불가능','불가능하다','x','아니요']},
 'Java/06_static.md': {1:['3'],2:['아니다','아니요','x','필요 없다','필수 아님'],3:['불가능','불가능하다','x','아니요'],4:['아니다','아니요','x','공유하지 않는다']},
 'Java/07_String.md': {1:['false'],2:['true'],3:['아니다','아니요','x','수정되지 않는다'],4:['StringBuilder']},
 'Java/08_this와_생성자_위임.md': {1:['현재 객체의 멤버 변수','멤버 변수','필드','인스턴스 변수'],3:['없다','불가능','x','아니요'],4:['아니다','아니요','x','생성되지 않는다']},
 'Java/10_확인문제.md': {2:['7'],3:['0'],5:['2 4 6','2,4,6'],12:['6\n3.5','6 3.5','6,3.5'],13:['컴파일 오류','컴파일 에러','compile error'],15:['3'],17:['false\ntrue','false true','false,true'],18:['AB'],20:['10'],21:['this.name = name;'],22:['컴파일 오류','컴파일 에러','compile error']},
 'Linux/01_리눅스_구조와_배포판.md': {3:['아니다','아니요','x']},
 'Linux/02_패키지와_APT.md': {3:['sudo apt purge 패키지명','apt purge 패키지명','apt purge','sudo apt purge']},
 'Linux/03_저장소와_PPA.md': {1:['아니다','아니요','x'],2:['아니다','아니요','x'],3:['/etc/apt/sources.list','/etc/apt/sources.list.d/','/etc/apt/sources.list.d']},
 'Linux/04_웹의_구조와_렌더링.md': {3:['브라우저','웹 브라우저','browser']},
 'Linux/05_Apache와_HTML_실습.md': {3:['아니다','아니요','x']},
 'Linux/06_TCP_IP_HTTP.md': {1:['TCP'],2:['SYN → SYN + ACK → ACK','SYN SYN+ACK ACK','SYN, SYN+ACK, ACK']},
 'Linux/07_SSH와_암호화.md': {1:['22 80 443','22,80,443','22/80/443'],3:['대칭 암호','대칭키','대칭 키 암호화','대칭키 암호화']},
 'Linux/08_오류와_명령어_복습.md': {1:['아니다','아니요','x','확정할 수 없다'],3:['batcat']},
 'Linux/10_확인문제.md': {13:['sudo apt update\nsudo apt install apache2','apt update\napt install apache2'],14:['apt show apache2'],15:['sudo tee /var/www/html/a.html'],16:['SYN → SYN + ACK → ACK','SYN SYN+ACK ACK','SYN, SYN+ACK, ACK'],18:['systemctl status apache2','sudo systemctl status apache2']},
 'Database/01_SQL_기초.md': {1:['WHERE comm IS NULL','comm IS NULL','IS NULL'],2:['ORDER BY deptno ASC, sal DESC','ORDER BY deptno, sal DESC'],3:['정확히 한 문자','한 문자','1개 문자','문자 한 개','한 글자']},
 'Database/02_단일행_함수.md': {1:['RAC'],2:['12.9'],3:['ADD_MONTHS(SYSDATE, 1)','ADD_MONTHS','ADD_MONTHS()']},
 'Database/03_데이터_변환.md': {1:['TO_CHAR','TO_CHAR()'],2:['20'],3:['DECODE','DECODE()']},
 'Database/04_그룹_함수.md': {2:['HAVING AVG(sal) >= 3000','HAVING AVG(sal)>=3000']},
 'Database/05_JOIN.md': {1:['LEFT OUTER JOIN','LEFT JOIN'],2:['12','12행'],3:['SELF JOIN']},
 'Database/06_서브쿼리.md': {1:['IN']},
 'Database/07_DML.md': {3:['아니요','아니다','x']},
 'Database/08_트랜잭션.md': {1:['아니요','아니다','x','불가능'],2:['Undo','Undo 데이터','UNDO DATA']},
 'Database/09_DDL.md': {1:['TRUNCATE TABLE','TRUNCATE'],2:['MODIFY','ALTER TABLE MODIFY','ALTER TABLE ... MODIFY (...)']},
 'Database/10_제약조건.md': {2:['MODIFY','ALTER TABLE MODIFY','ALTER TABLE ... MODIFY'],3:['ON DELETE CASCADE']},
 'Database/12_VIEW.md': {1:['아니요','아니다','x'],2:['WITH READ ONLY'],3:['삭제되지 않는다','유지된다','유지','삭제 안 됨']},
}

def render(s):
    return bleach.clean(PARSER.render(s),tags=TAGS,attributes=ATTRS,protocols=['http','https','mailto'],strip=True)

def plain(s):
    return html.unescape(re.sub(r'<[^>]+>',' ',render(s)))

def subject_for(path):
    if PurePosixPath(path).parts[:2] == ('HTML', 'HTML_Study'): return 'HTML'
    parts=PurePosixPath(path).parts[:-1]
    known=next((SUBJECTS[x.lower()] for x in parts if x.lower() in SUBJECTS), None)
    if known:return known
    return next((x for x in parts if x.lower()!='class_content'), 'General')

def allowed(path):
    p=PurePosixPath(path)
    return p.suffix.lower()=='.md' and not any(x.startswith('.') or x.lower() in SKIP for x in p.parts)

def stable(s): return hashlib.sha256(s.encode()).hexdigest()[:20]

def git(*args):return subprocess.check_output(['git','-C',str(ROOT),*args])

def inputs(args):
    if args.archive:
        with zipfile.ZipFile(args.archive) as z:
            for n in z.namelist():
                path=n.removeprefix('class_content/')
                if allowed(path): yield path,z.read(n).decode('utf-8-sig')
    elif args.staged:
        for raw in git('ls-files','-z').split(b'\0'):
            path=raw.decode('utf-8')
            if allowed(path):yield path,git('show',':'+path).decode('utf-8-sig')
    else:
        if (ROOT/'.git').exists():
            seen=set()
            for raw in git('ls-files','-z','--cached','--others','--exclude-standard').split(b'\0'):
                if not raw:continue
                path=raw.decode('utf-8');p=ROOT/path
                if path not in seen and allowed(path) and p.is_file() and not p.is_symlink():
                    seen.add(path);yield path,p.read_text(encoding='utf-8-sig')
            return
        for base, dirs, files in os.walk(ROOT):
            dirs[:]=[d for d in dirs if not d.startswith('.') and d.lower() not in SKIP]
            for file in files:
                p=Path(base)/file; path=p.relative_to(ROOT).as_posix()
                if allowed(path) and not p.is_symlink():yield path,p.read_text(encoding='utf-8-sig')

def main():
    ap=argparse.ArgumentParser();ap.add_argument('--archive',type=Path);ap.add_argument('--staged',action='store_true');ap.add_argument('--init-aliases',action='store_true',help=argparse.SUPPRESS);args=ap.parse_args()
    alias_path=Path(__file__).with_name('study-answer-keys.json')
    verified=json.loads(alias_path.read_text(encoding='utf-8')) if alias_path.exists() else {}
    docs=[]; questions=[]; new_aliases={}
    for path, source in sorted(inputs(args)):
        subject=subject_for(path); filename=PurePosixPath(path).name
        title=next((l[2:].strip() for l in source.splitlines() if l.startswith('# ')),filename)
        doc={'id':stable(path),'path':path,'subject':subject,'title':title,'group':str(PurePosixPath(path).parent),'kind':'목차' if filename.lower()=='readme.md' else '요약' if '핵심요약' in filename else '종합 문제' if '확인문제' in filename else '단원','html':render(source),'text':plain(source)}
        docs.append(doc)
        heads=list(HEAD.finditer(source))
        for i,h in enumerate(heads):
            chunk=source[h.end():heads[i+1].start() if i+1<len(heads) else len(source)]
            d=DETAIL.search(chunk)
            if not d:continue
            prompt=h.group(2).strip(); body=chunk[:d.start()].strip(); answer=d.group(1).strip(); num=int(h.group(1))
            options=OPTION.findall(body); key=re.match(r'^([A-D]|[①②③④])(?:[.)]\s*|\s+)',answer)
            signature=stable(prompt+'\n'+body+'\n'+answer); qid=stable(path+':'+str(num)+':'+signature)
            # A few original questions refer back to the chapter rather than carrying a
            # standalone stem. Include the relevant source example for random practice.
            context=''
            if subject=='Java' and filename in ('02_제어문과_반복문.md','06_static.md') and num==1:
                first_code=re.search(r'```java\n[\s\S]*?```',source)
                if first_code:context=first_code.group(0)
            if subject=='Java' and filename=='07_String.md' and num==2 and '위 두 객체' in prompt:
                context='앞 문제의 조건: `new String("A")`로 각각 생성한 두 객체.'
            q={'id':qid,'doc':doc['id'],'subject':subject,'number':num,'prompt':prompt,'html':render(prompt+'\n\n'+context+'\n\n'+body),'answer':render(answer),'type':'manual','aliases':[]}
            if len(options)>=2 and key and key.group(1) in [x[0] for x in options]:
                q.update(type='choice',options=[{'key':a,'html':render(b)} for a,b in options],correct=key.group(1),html=render(prompt))
            else:
                if args.init_aliases:
                    values=ALIASES.get(subject+'/'+filename,{}).get(num,[])
                    if values:new_aliases[signature]=values
                else:values=verified.get(signature,[])
                if values:q.update(type='text',aliases=values)
                # A single inline-code answer is safe for literal matching; broader
                # commands/SQL and prose can still be self-assessed against the model answer.
                if not values and re.fullmatch(r'`[^`\n]+`',answer):q.update(type='text',aliases=[answer[1:-1]])
            questions.append(q)
    if args.init_aliases:alias_path.write_text(json.dumps(new_aliases,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    data={'docs':docs,'questions':questions}
    OUTPUT.parent.mkdir(parents=True,exist_ok=True)
    OUTPUT.write_text('/* Generated from Markdown by tools/build_study.py. Do not edit. */\nwindow.SR_STUDY_DATA = '+json.dumps(data,ensure_ascii=False,separators=(',',':')).replace('\u2028','\\u2028').replace('\u2029','\\u2029')+';\n',encoding='utf-8')
    from collections import Counter
    print(f'{len(docs)} documents, {len(questions)} questions: {dict(Counter(q["type"] for q in questions))}')
if __name__=='__main__': main()
