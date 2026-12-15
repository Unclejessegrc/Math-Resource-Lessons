const example = (c,start,title='',note='')=>({c,start,title,note});
const linearStories=linearCases.map((item,i)=>{
  const {rate,base,max,unit,out,rule,story,title,meaning}=item;
  return example(line(rate,base,0,max,{xl:unit,yl:out,eq:rule,story,meaning}),[3,4,3,20,14,2][i],title.split(' · ')[1]);
});
const coordinatePlane=points([],{xmin:-5,xmax:5,ymin:-5,ymax:5,xl:'Left or right',yl:'Up or down',free:true});
const fnModel=b=>line(2,b,-5,10,{eq:'f(x) = 2x + '+b});
const polynomial=series('f(x) = x² + 3x + 1',t=>t*t+3*t+1,-5,2);
const lessons={
  5:[example(cups,3)],
  6:[example(fnModel(4),3)],7:[example(fnModel(3),4)],
  8:[example({...fnModel(3),reverse:true},5)],
  9:linearStories,
  10:[example(line(4,5,0,6,{eq:'C(n) = 4n + 5',xl:'Items',yl:'Cost ($)'}),3)],
  11:[example(coordinatePlane,-2)],
  12:[example(line(2,1),3,'Plot a point'),example(change,12.5,'Change from $20'),example(water,10,'Water bill'),example(tow,25,'Towing')],
  13:[example(line(3,0,-2,6),2,'Match a point','Compare (2, 6) with (6, 2). Swapping the numbers moves the point.'),
      example(cups,4,'Coffee sales','Count whole cups. Each one brings in $3.'),
      example(savings,3,'Savings','Start with $400. Multiply by 1.025 each year to include 2.5% interest.')],
  14:[example(cups,2,'Coffee sales','Plot whole cups as separate dots. A row gives one point.'),
    example(processors,3,'Processor tests','More processors reduced the search time in these tests. Read the vertical scale in minutes.')],
  16:[example(line(-1,4,-1,6),2,'Falling line'),example(line(1,-5,0,6),2,'Rising line'),example(line(0,3),2,'Flat line')],
  17:[example(square(),2,'Read a curve'),example(homes,2016,'Home values','The vertical scale counts thousands of dollars. The 2018 point is the May estimate.'),
      example(temp,25,'Temperature','Multiply degrees Celsius by 1.8, then add 32 to convert to Fahrenheit.')],
  18:[example({...square(),both:true},2)],19:[example(line(3,0),2)],
  20:[example(points(M[20].viz[1]),3)],
  21:[example({...tableOne,eq:'y = 3x + 2'},1)],
  22:[example({...tableTwo,eq:'y = 3x + 1'},2)],
  23:[example(points(M[23].viz[1],{eq:'y = 2x + 3',table:true}),2)],
  24:[example(line(5,12,0,6,{eq:'C(h) = 5h + 12',xl:'Hours',yl:'Cost ($)'}),2)],
  25:[example({...cups,eq:'C(n) = 3n',xl:'Items',yl:'Cost ($)'},2)],
  26:[example({...fnModel(3),reverse:true},4)],
  27:[example(line(20,100,0,6,{eq:'P(t) = 100 + 20t',xl:'Periods',yl:'Population'}),3)],
  28:[example(line(3,1,0,5,{dots:[[1,4],[3,10]]}),3)],
  29:[example(line(2,-4,-1,5,{dots:[[0,-4],[2,0]]}),2)],
  30:[example(line(2,3,0,5,{dots:[[2,7],[4,11]]}),2)],31:[example(plans,5)],
  33:[example(polynomial,-2)],34:[example(square(-4),0)],35:[example(ball,2)],
  36:[example({...growth(1.2),dots:M[36].viz[1],table:true},2)],
  37:[example(growth(1.1),2)],38:[example(growth(.8),2)],39:[example(compareGrowth,2)],
  40:[example(logistic(),3)],41:[example(logistic(),0)],42:[example({...logistic(),step:.01},3.17)],
  45:[example(points(M[45].viz[1]),4)]
};
let storyIndex=0;
const currentStory=()=>lessons[S.level]?.[storyIndex];
function resetStory(i=0) {
  storyIndex=i;
  x=currentStory()?.start??2;
  pointY=3;
  part=-1;
}
function boundaries(c){
  return c.free?[-5,5]:c.fn?[c.lo,c.hi]:[c.dots[0][0],c.dots.at(-1)[0]];
}
function moveTo(c,t){
  const [lo,hi]=boundaries(c),step=c.step||1;
  if(c.dots&&!c.fn&&!c.free) return c.dots.reduce((a,b)=>Math.abs(a[0]-t)<Math.abs(b[0]-t)?a:b)[0];
  return Math.max(lo,Math.min(hi,+(Math.round(t/step)*step).toFixed(4)));
}
function reading(c){
  const y=c.free?pointY:c.fn?+c.fn(x).toFixed(2):c.dots.find(p=>p[0]===x)[1];
  return {y,marks:c.both&&x!==0?[[-Math.abs(x),y],[Math.abs(x),y]]:[[x,y]]};
}
function valueControl(id,name,v,lo,hi,step=1) {
  return `<div class="valueControl"><label for="${id}">${esc(name)} <strong>${num(v)}</strong></label>
    <button data-bump="-1" data-for="${id}" aria-label="Decrease ${esc(name)}" ${v<=lo?'disabled':''}>−</button>
    <input type="range" id="${id}" min="${lo}" max="${hi}" step="${step}" value="${v}">
    <button data-bump="1" data-for="${id}" aria-label="Increase ${esc(name)}" ${v>=hi?'disabled':''}>+</button></div>`;
}
function walk(steps) {
  return '<ol class="walk">'+steps.map(([a,b])=>`<li><strong>${esc(a)}</strong><div>${esc(b)}</div></li>`).join('')+'</ol>';
}
function linearSteps(c,y){
  const {a,b}=c,subtotal=+(Math.abs(a)*x).toFixed(3);
  const labels=['hours worked','miles traveled','hours passed','purchase price in dollars','weight in ounces','weeks of saving'];
  const letter=['h','m','h','x','z','w'][storyIndex];
  const total=storyIndex===2?num(y)+' gallons':money(y);
  return walk([
    ['Find the input',letter+' means '+labels[storyIndex]+'. Replace '+letter+' with '+num(x)+'.'],
    ['Multiply by the rate',num(Math.abs(a))+' × '+num(x)+' = '+num(subtotal)+'. '+c.meaning],
    [b===0?'Read the result':a<0?'Subtract what was lost':'Add the starting amount',
      (b===0?'You start at zero. ':num(b)+(a<0?' − ':' + ')+num(subtotal)+' = ')+total+'. The point is '+pair([x,y])+'.']
  ])+(storyIndex===1?`<aside class="reverse"><strong>What if you only know the fare is ${money(y)}?</strong>
  ${walk([['Take off the one-time fee',money(y)+' − $5.00 = '+money(subtotal)+' for mileage.'],
    ['Find the distance',money(subtotal)+' ÷ $2 per mile = '+x+' '+(x===1?'mile.':'miles.')]])}</aside>`:'');
}
function mathSteps(c,y,m){
  if(S.level===9)return linearSteps(c,y);
  if(c.free)return walk([['Begin at the origin','Find (0, 0) where the two axes cross.'],
    ['Move across first',x===0?'Stay on the y-axis.':'Move '+Math.abs(x)+(x<0?' left.':' right.')],
    ['Move vertically',(y===0?'Stay on the x-axis.':'Move '+Math.abs(y)+(y<0?' down.':' up.'))+' The point is '+pair([x,y])+'.']]);
  if(c.reverse)return walk([['Start with the output','Find '+num(y)+' on the y-axis. Move across to the line.'],
    ['Undo the addition',num(y)+' − 3 = '+num(y-3)+'. Subtract 3 because it was added last.'],
    ['Undo the doubling',num(y-3)+' ÷ 2 = '+num(x)+'. Read down or up to the x-axis to check.']]);
  if(c.both)return walk([['Start on y','Find '+num(y)+' on the vertical axis.'],
    ['Look across',x===0?'The curve touches y = 0 at x = 0 only.':'The horizontal guide meets the curve twice. Both '+num(-Math.abs(x))+' and '+num(Math.abs(x))+' square to '+num(y)+'.']]);
  if(c.second)return walk([['Use the same input','Find x = '+num(x)+' and look at both graphs.'],
    ['Compare the heights','The solid line gives '+num(y)+'. The dashed graph gives '+num(c.second.fn(x))+'. '+(y===+c.second.fn(x).toFixed(4)?'They meet here.':'The higher graph has the larger output.')]]);
  if([6,7].includes(S.level))return walk([
    ['Start with '+num(x),'The x in f(x) is a place for your input. Write f('+num(x)+') when you choose '+num(x)+'.'],
    ['Double the input','2x means 2 times x. So 2 × ('+num(x)+') = '+num(2*x)+'.'],
    ['Add '+c.b,num(2*x)+' + '+c.b+' = '+num(y)+'. This is the height of the dot. You can call it y or f('+num(x)+').']
  ]);
  if(c.a!==undefined) {
    const ax=+(c.a*x).toFixed(4);
    return walk([['Find x = '+num(x),'Start on the horizontal axis. '+(c.xl?'Here it measures '+c.xl.toLowerCase()+'.':'The first number is the input.')],
      ['Replace the input',num(c.a)+' × ('+num(x)+') = '+num(ax)+'.'+(c.b?' Then '+num(ax)+(c.b<0?' − ':' + ')+num(Math.abs(c.b))+' = '+num(y)+'.':'')],
      ['Check the point','Follow the dashed path to the vertical axis. Read y = '+num(y)+'. The pair is '+pair([x,y])+'.']]);
  }
  return walk([['Read the first number','Locate '+num(x)+' on x. Follow the vertical guide to the dot.'],
    ['Read the second number','Trace across to y = '+num(y)+'. '+(c===homes?'Multiply by 1,000 for dollars.':m.steps.at(-1))]]);
}
function storySelector(){
  const list=lessons[S.level];
  if(list.length===1)return '';
  return `<label class="storyPick">Example ${storyIndex+1} of ${list.length}
    <select id="story">${list.map((s,i)=>`<option value="${i}" ${i===storyIndex?'selected':''}>${esc(s.title)}</option>`).join('')}</select></label>`;
}
function graphLesson(m){
  const {c,note}=currentStory(),{y,marks}=reading(c),[lo,hi]=boundaries(c);
  const description=c.story||note||m.teach;
  const reverse=c.reverse, multi=c.both&&x!==0;
  const controls=valueControl('x',reverse?'Output y':c.free?'Move x':'Input x',reverse?y:x,
    reverse?c.fn(lo):lo,reverse?c.fn(hi):hi,reverse?2:c===homes?2:c.step||1)+
    (c.free?valueControl('pointY','Move y',pointY,-5,5):'');
  const label=multi?marks.map(pair).join(' and '):pair([x,y]);
  const short=c.free?'Read x first, then y.':reverse?'An output of '+num(y)+' came from '+num(x)+'.':
    multi?'Two inputs give the same output.':c.second?'Solid: '+num(y)+' · Dashed: '+num(+c.second.fn(x).toFixed(2)):
    'When x = '+num(x)+', y '+(c.fn&&Math.abs(y-c.fn(x))>1e-8?'≈':'=')+' '+num(y)+'.';
  const explanation= S.level===9 ? description+' The line is straight because the rate stays the same.' :
    S.level===7?'Read f(x) as “f of x.” The letter f names the rule. The number inside the parentheses is the input. The result is y.':
    S.level===11?'The first number moves you sideways. Negative means left. The second moves you vertically. Negative means down.':description;
  const fixedExample=[12,13,14,16,17].includes(S.level)?'':m.example;
  const showFixed=stage===1&&fixedExample&&S.level!==9&&x===currentStory().start&&(!c.free||pointY===3);
  const fixedSteps=[28,29,30,31,33,34,35,36,37,38,39,40,41,42].includes(S.level);
  const substitution=S.level===9?'<div class="substitution">'+esc(c.eq.split('(')[0])+'('+num(x)+') = '+
    (c.a<0?num(c.b)+' − '+num(-c.a)+' × '+num(x):num(c.a)+' × '+num(x)+(c.b?' + '+num(c.b):''))+' = '+num(y)+'</div>':
    [6,7,8,26].includes(S.level)?'<div class="substitution">f('+num(x)+') = 2 × ('+num(x)+') + '+c.b+' = '+num(y)+'</div>':'';
  return storySelector()+chart(c,marks,true)+substitution+
    `<div class="readPoint" aria-live="polite"><strong>${label}</strong><span>${short}</span></div>
     <p class="caption">${esc(explanation)}</p>`+controls+
    '<p class="sub">Tap the graph or use the controls to move the point.</p>'+
    (showFixed?'<p class="worked">'+esc(fixedExample)+'</p>':'')+
    (stage===1||S.level===9||c.free||reverse||[6,7].includes(S.level)?mathSteps(c,y,m):'')+
    (showFixed&&fixedSteps?'<ol class="steps">'+m.steps.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ol>':'')+
    ([6,7,8,26].includes(S.level)?functionLab(S.level)+equationInspector(m):equationInspector(m))+
    (S.level===9?linearExtras(c,y):'')+
    (stage===1?'<details><summary>Common mistake</summary><p>'+esc(m.trap)+'</p></details>':'');
}
function linearExtras(c,y){
  const parts=[['Rate',num(c.a),c.meaning],['Input',num(x),'The amount you choose on the horizontal axis.'],
    ['Start',num(c.b),'The output when x is zero. Find it where the line meets the vertical axis.']];
  const rows=[...new Set([0,1,2,3,x])].sort((a,b)=>a-b).map(t=>[t,c.fn(t)]);
  return `<details><summary>Explore the parts of this rule</summary><div class="track">${parts.map(([name,v],i)=>
    `<button data-part="${i}" class="${i===part?'active':''}">${name} · ${v}</button>`).join('')}</div>
    <p aria-live="polite">${parts[part]?.[2]||'Choose a part to learn what it means.'}</p></details>
    <details><summary>See the same values in a table</summary>${tableFor(c,rows,x)}</details>`;
}

function storyKeys(c){
  const t=x<0?'('+num(x)+')':num(x);
  if(c.reverse)return '('+num(c.fn(x))+'−3)÷2';
  if(c.a!==undefined)return num(c.a)+'×'+t+(c.b>0?'+'+num(c.b):c.b<0?'−'+num(-c.b):'');
  if(c===savings)return '400×1.025^'+t;
  if(c===homes)return num(reading(c).y)+'×1000';
  if(c===cups||S.level===25)return '3×'+t;
  if(c.ceiling)return '100÷(1+9×0.5^'+t+')';
  return ({17:t+'²',18:t+'²',21:'3×'+t+'+2',22:'3×'+t+'+1',23:'2×'+t+'+3',
    33:t+'²+3×'+t+'+1',34:t+'²−4',35:'−('+t+'²)+4×'+t,36:'100×1.2^'+t,
    37:'100×1.1^'+t,38:'100×0.8^'+t})[S.level];
}
