/* Overview integrated into the original dashboard. No existing scripts changed. */
(() => {
  'use strict';
  const cards = document.getElementById('studyHomeCards'), list = document.getElementById('studyHomeNotes');
  if (!cards || !list) return;
  const data = window.SR_STUDY_DATA;
  const status = document.getElementById('studyHomeStatus');
  if (!data || !Array.isArray(data.docs)) { status.textContent = '학습 목록을 불러올 수 없습니다. data/study-data.js 파일을 확인하세요.'; return; }
  const docs = data.docs, questions = data.questions;
  let state = {};
  try { state = JSON.parse(localStorage.getItem('sr-study-v1') || '{}') || {}; } catch (_) {}
  const completed = state.completed || {};
  const el = (tag, cls, txt) => {const e = document.createElement(tag); if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;};
  const subjects = [...new Set(docs.map(d=>d.subject))];
  const marks={Java:'JAVA',Linux:'$ _',Database:'SQL',Python:'PY',Web:'HTML',AI:'AI',Network:'NET'};
  for(const subject of subjects){
    const relevant=docs.filter(d=>d.subject===subject), chapters=relevant.filter(d=>d.kind==='단원');
    const done=chapters.filter(d=>completed[d.id]).length;
    const a=el('a','study-subject'); a.href='review.html?subject='+encodeURIComponent(subject);
    a.append(el('span','study-mark',marks[subject]||subject),el('strong','',subject),el('span','study-muted',`${relevant.length}개 문서 · ${questions.filter(q=>q.subject===subject).length}문제`));
    const progress=el('div','study-progress'), fill=el('i');fill.style.width=`${chapters.length?100*done/chapters.length:0}%`;progress.append(fill);
    a.append(progress,el('span','study-muted',`단원 완료 ${done}/${chapters.length}`));cards.append(a);
  }
  function render(){
    const term=document.getElementById('studyHomeSearch').value.trim().toLocaleLowerCase();
    const filtered=docs.filter(d=>!term||[d.title,d.subject,d.path,d.text].some(v=>v.toLocaleLowerCase().includes(term)));
    list.replaceChildren();
    const subset=term?filtered:filtered.filter(d=>d.kind==='단원').slice(0,8);
    for(const d of subset){ const a=el('a','study-note-link');a.href='review.html?doc='+encodeURIComponent(d.id);a.append(el('span','study-muted',d.subject+' · '+d.kind),el('strong','',d.title));list.append(a); }
    status.textContent=term?`${filtered.length}개 검색 결과`:`전체 ${docs.length}개 문서 · 학습 공간에서 전체 목차를 볼 수 있어요.`;
  }
  document.getElementById('studyHomeSearch').addEventListener('input',render);render();
})();
