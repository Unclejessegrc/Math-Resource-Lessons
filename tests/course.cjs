const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const html=fs.readFileSync('site/index.html','utf8');
const src=[...html.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g)].map(([,file,s])=>file?fs.readFileSync('site/'+file,'utf8'):s).join('\n')
const app={querySelectorAll:()=>[]},store=new Map();
const ctx={assert,console,document:{getElementById:id=>id==='app'?app:null}, localStorage:{setItem:(k,v)=>store.set(k,v),getItem:k=>store.get(k)},location:{hash:""},window:{addEventListener(){},matchMedia:()=>({matches:false,addEventListener(){}})}};
vm.runInNewContext(src+`
let visits=0,drawings=0;
function validate(){
 assert.doesNotMatch(root.innerHTML,/NaN|undefined|Infinity/);
 assert.ok((root.innerHTML.match(/id="x"/g)||[]).length<=1)
}
for(const [i,m] of M.entries()){
  assert.equal(S.level,i); validate();
  if(lessons[i])for(const [idx,{c}] of lessons[i].entries()){
    resetStory(idx);for(stage of [0,1]){
      for(x of [currentStory().start,...boundaries(c)]){render();validate();assert.ok(root.innerHTML.includes('plotBox'))}
    }
  }
  resetStory();stage=1;render();validate();
  for(let j=0;j<2;j++){
    begin();if(!j)hint();
    while(!S.round.done){
      let q=m.qs[S.round.ids[S.round.pos]];
      assert.ok(q[1][q[2]]!==undefined);
      answer(q[2]);validate();next();visits++;
    }
  }
  assert.ok(S.stats[i].mastered);assert.ok(saved().stats[i].mastered);
  for(const q of m.qs){
    const draw=practicePictures.get(q[0]);
    if([11,12,13,15,16,17,18,21,22,28,29,30,31].includes(i))assert.ok(draw,q[0]);
    if(draw){const diagram=draw(q,q[1].map((_,i)=>i));assert.doesNotMatch(diagram,/NaN|undefined|Infinity/);drawings++}
  }
  advance();
}
for(const size of [5,20,0,-1]){
 const prev=JSON.stringify(S.round);
 startExtra(size);assert.equal(new Set(S.extra.ids).size,size>0?size:5);
 while(!S.extra.done){hint();answer(1);validate();next()}
 assert.equal(JSON.stringify(S.round),prev);
}
const snapshot=JSON.stringify(saved());
location.hash='#ride';openLocation();
assert.match(root.innerHTML,/C.M?4. = 2 × 4 . 5 = 13/);
updateAxis('x',6);assert.match(root.innerHTML,/When x = 6, y = 17/);
assert.equal(JSON.stringify(saved()),snapshot);
location.hash='';openLocation();
assert.equal(S.level,50);
console.log('OK',visits,'answers',drawings,'visuals',practicePictures.size,'unique prompts')
`,ctx,{timeout:15000})
