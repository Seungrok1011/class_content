"""Install the HTML course in an existing class_content checkout (Python 3)."""
import argparse, json, shutil, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
PREFIX = 'HTML/HTML_Study/'
MARKER = 'window.SR_STUDY_DATA = '

def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('repo', type=Path, help='class_content repository folder')
    root = ap.parse_args().repo.resolve()
    dash = root/'HTML/dashboard'
    data = dash/'data/study-data.js'
    builder = dash/'tools/build_study.py'
    if not data.is_file() or not builder.is_file():
        sys.exit('SR Studio Study & Review files not found. Check the class_content folder.')
    raw = data.read_text(encoding='utf-8-sig')
    if MARKER not in raw: sys.exit('Unrecognized study-data.js format; no files changed.')
    old = json.loads(raw.split(MARKER,1)[1].strip().removesuffix(';'))
    new = json.loads((HERE/'html-study-payload.json').read_text(encoding='utf-8'))
    old_ids = {d['id'] for d in old['docs'] if d['path'].startswith(PREFIX)}
    docs = [d for d in old['docs'] if d['id'] not in old_ids] + new['docs']
    questions = [q for q in old['questions'] if q['doc'] not in old_ids] + new['questions']
    assert len({d['id'] for d in docs}) == len(docs)
    assert len({q['id'] for q in questions}) == len(questions)
    assert all(q['doc'] in {d['id'] for d in docs} for q in questions)
    b = builder.read_text(encoding='utf-8-sig')
    line = '    if PurePosixPath(path).parts[:2] == (\'HTML\', \'HTML_Study\'): return \'HTML\'\n'
    anchor = 'def subject_for(path):\n'
    if line not in b:
        if anchor not in b: sys.exit('Unrecognized build_study.py; no files changed.')
        b = b.replace(anchor, anchor+line, 1)
    dest = root/'HTML/HTML_Study'
    sources = list((HERE/'HTML/HTML_Study').glob('*.md'))
    if len(sources)!=10: sys.exit('HTML notes missing; no files changed.')
    # Keep user-edited lessons intact rather than silently overwriting them.
    for src in sources:
        target=dest/src.name
        if target.exists() and target.read_bytes()!=src.read_bytes():
            sys.exit(f'Existing edited lesson: {target}. No files changed.')
    dest.mkdir(parents=True, exist_ok=True)
    for src in sources:
        target = dest / src.name

        if src.resolve() == target.resolve():
            continue

        shutil.copyfile(src, target)
    builder.write_text(b,encoding='utf-8')
    old.update(docs=docs,questions=questions)
    data.write_text('/* Generated from Markdown by tools/build_study.py. Do not edit. */\n'+MARKER+json.dumps(old,ensure_ascii=False,separators=(',',':')).replace('\u2028','\\u2028').replace('\u2029','\\u2029')+';\n',encoding='utf-8')
    print(f'HTML installed: 10 lessons, 30 questions. Total: {len(docs)} documents, {len(questions)} questions.')
if __name__=='__main__': main()
