const activeRound=()=>mode==='extra'?S.extra:S.round;
let previousMode='learn';
// A shared example is a read-only view of the lesson. Keep the saved course
// position and any in-progress round intact, including on a first visit.
let sharedExample=false;
function openLocation(){
  sharedExample=location.hash==='#ride';
  S=sharedExample?{...fresh(),level:9}:saved()||fresh();
  mode='learn';stage=0;navOpen=false;foundationOpen=false;
  resetStory(sharedExample?1:0);
  render();
}
function sharedView(){
  return '<button class="quiet" data-action="home">← Back to my course</button>'+
    '<section class="lessoncard" tabindex="-1"><p class="lessonhead">Lesson 3 · Worked example</p>'+
    '<h2>Linear functions in the real world</h2>'+graphLesson(M[9])+calculatorHelp(M[9],null)+
    '<button class="primary wide" data-action="home">Return to my course</button></section>';
}
function lessonMenu(){
  const mastered=S.stats.filter(s=>s.mastered).length;
  return `<div class="simpletop">
    <button data-action="menu" aria-expanded="${navOpen}">${navOpen?'Close menu':'Lessons & progress'}</button>
    <button data-action="foundation" aria-expanded="${foundationOpen}">+ / − Numbers</button>
    <button data-action="extras">${mode==='extra'?'My lesson':S.extra&&!S.extra.done?'Resume quiz':'Extra practice'}</button>
  </div>
  <div class="progressline" role="progressbar" aria-label="Skills mastered" aria-valuenow="${mastered}" aria-valuemin="0" aria-valuemax="${M.length}"><span style="width:${100*mastered/M.length}%"></span></div>`+
  (navOpen?`<div class="panel"><h3>Your learning path</h3>
    <p>${mastered} of ${M.length} skills mastered. Score at least 90% twice in a row, the second time without hints. Move on when you feel ready.</p>
    ${sections.map((n,i)=>`<details ${i===M[S.level].sec?'open':''}><summary>${esc(n)}</summary>
      ${M.map((m,j)=>m.sec===i?`<button class="choice" data-jump="${j}" ${j>S.unlocked?'disabled':''}>
       ${S.stats[j].mastered?'✓ ':j>S.unlocked?'Locked · ':''}${esc(m.title)}</button>`:'').join('')}</details>`).join('')}</div>`:'')+
    (foundationOpen?numberLab():'');
}
function courseView(m){
  const r=S.round,st=S.stats[S.level],graph=!!currentStory();
  let h=`<p class="lessonhead">${esc(sections[m.sec])} <span> / </span> ${esc(m.label)}</p><h2>${esc(m.title)}</h2>`;
  if(mode==='learn'){
    if(graph)h+=graphLesson(m);
    else if(!stage)h+='<p class="bigtext">'+esc(m.teach)+'</p>'+equationInspector(m)+(equationParts[S.level]&&m.viz[0]==='parts'?'':visual(m));
    else h+=(['interval','bars'].includes(m.viz[0])?visual(m):'')+'<p class="worked">'+esc(m.example)+'</p><ol class="steps">'+
      m.steps.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ol><details><summary>Common mistake</summary><p>'+esc(m.trap)+'</p></details>';
    h+=calculatorHelp(m,r);
    if(!stage&&!([6,7,8,9,11,26].includes(S.level)))h+='<button class="primary wide" data-action="example">Show me an example</button>';
    else {
      if(!stage)h+='<details><summary>Common mistake</summary><p>'+esc(m.trap)+'</p></details>';
      h+='<button class="primary wide" data-action="practice">'+(r&&!r.done?'Resume my questions':'Try a few questions')+'</button>';
      if(stage)h+='<button class="quiet" data-action="definition">Back to explanation</button>';
    }
  }else if(!r||r.level!==S.level){
    h+='<button class="primary wide" data-action="begin">Start practice</button>';
  }else if(r.done){
    const pct=Math.round(r.score/r.ids.length*100);
    h+='<h3>'+r.score+' out of '+r.ids.length+' correct</h3><p>'+(st.mastered?'You have mastered this skill. Move on when you feel ready.':pct>=90?'You got it! Try one more qualifying round without hints.':'Review the explanation, then try again. There is no rush.')+'</p>'+reviewList(r,m.qs);
    if(st.mastered&&S.level<M.length-1)h+='<button class="primary wide" data-action="advance">I’m ready for the next lesson</button>';
    h+='<button class="'+(st.mastered?'':'primary')+' wide" data-action="begin">Practice again</button><button class="quiet" data-action="definition">Review the explanation</button>';
  }else h+=roundView(r,m.qs)+calculatorHelp(m,r);
  return h;
}
function render(){
  const opened=[...root.querySelectorAll('details[open]')].filter(d=>!d.matches('.calcguide')).map(d=>d.querySelector('summary').textContent);
  const focus=document.activeElement;
  const focusId=focus?.id;
  const key=focus?.closest?.('button')?.outerHTML;
  root.innerHTML=sharedExample?sharedView():lessonMenu()+'<section class="lessoncard" tabindex="-1">'+(mode==='extra'?extraView():courseView(M[S.level]))+'</section>';
  root.querySelectorAll('details').forEach(d=>{if(opened.includes(d.querySelector('summary').textContent))d.open=true});
  const restore=focusId?document.getElementById(focusId):[...root.querySelectorAll('button')].find(b=>b.outerHTML===key);
  if(restore&&restore!==document.body)restore.focus({preventScroll:true});
}
function topOfLesson(){
  const card=root.querySelector('.lessoncard');
  card.focus({preventScroll:true});
  if(card.getBoundingClientRect().top<0)card.scrollIntoView({block:'start'});
}
function leaveExtra(){mode=previousMode;render()}
const actions={
  home:()=>{history.replaceState(null,'',location.pathname+location.search);openLocation()},
  begin,hint,next,advance,
  foundation:()=>{foundationOpen=!foundationOpen;navOpen=false;render()},
  menu:()=>{navOpen=!navOpen;foundationOpen=false;render()},
  extras:()=>{if(mode==='extra')return leaveExtra();previousMode=mode;mode='extra';navOpen=false;foundationOpen=false;render()},
  switchQuiz:()=>{S.extra=null;persist();render()},
  returnLesson:leaveExtra,
  example:()=>{stage=1;resetStory(storyIndex);render()},
  definition:()=>{mode='learn';stage=0;render()},
  practice:()=>{if(!S.round||S.round.done&&!S.stats[S.level].mastered)begin();else{mode='practice';render()}}
};
function updateAxis(id,n){
  const c=currentStory()?.c;
  if(id==='pointY')pointY=Math.max(-5,Math.min(5,Math.round(n)));
  else x=c?moveTo(c,c.reverse?(n-c.b)/c.a:n):n;
  render();
}
root.onchange=e=>{
  if(e.target.id==='story'){resetStory(+e.target.value);render()}
  if(['x','pointY'].includes(e.target.id))updateAxis(e.target.id,+e.target.value);
};
root.onclick=e=>{
  const graph=e.target.closest('[data-plot]');
  if(graph){
    const d=graph.dataset,c=currentStory().c;
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(graph.getScreenCTM().inverse());
    x=moveTo(c,+d.xlo+(p.x-d.left)*(d.xhi-d.xlo)/(d.right-d.left));
    if(c.free)pointY=Math.max(-5,Math.min(5,Math.round(+d.ylo+(d.bottom-p.y)*(d.yhi-d.ylo)/(d.bottom-d.top))));
    render();return;
  }
  const b=e.target.closest('button');
  if(!b||b.disabled)return;
  const d=b.dataset;
  if('bump' in d){
    const v=document.getElementById(d.for);
    updateAxis(d.for,+v.value+d.bump*Number(v.step));
    root.querySelector('[data-for="'+d.for+'"][data-bump="'+d.bump+'"]').focus({preventScroll:true});
  }else if('part' in d){part=+d.part;render();root.querySelector('[data-part="'+part+'"]').focus({preventScroll:true})}
  else if('number' in d){numberChoice=+d.number;render()}
  else if('answer' in d){
    answer(+d.answer);
    root.querySelector('[data-action="next"]').focus({preventScroll:true});
    root.querySelector('[data-action="next"]').scrollIntoView({block:'nearest'});
  }else if('jump' in d){choose(+d.jump);topOfLesson()}
  else if('extra' in d){startExtra(+d.extra);topOfLesson()}
  else if(d.action){
    actions[d.action]();
    if(!['hint','foundation','menu'].includes(d.action))topOfLesson();
  }
};
window.addEventListener('hashchange',openLocation);
openLocation();
window.matchMedia('(max-width: 560px)').addEventListener('change',render);
