// A chart describes one relationship. Both the drawing and the worked values
// use the same function, so the line stays in sync with the selected point.
const num = value => String(+value.toFixed(4)).replace('-', '−');
const pair = ([a,b]) => '(' + num(a) + ', ' + num(b) + ')';
const money = value => '$' + value.toFixed(2);
const series = (eq, fn, lo, hi, extra={}) => ({eq, fn, lo, hi, ...extra});
const points = (dots, extra={}) => ({dots, ...extra});
const line = (a,b,lo=0,hi=5,extra={}) => series(
  'y = '+(a===0 ? num(b) : (a===1?'':a===-1?'−':num(a))+'x'+
    (b===0?'':b<0?' − '+num(-b):' + '+num(b))), t=>a*t+b,lo,hi,{a,b,...extra});
const square = (b=0) => series('y = x²'+(b?' − '+num(-b):''),t=>t*t+b,-4,4);
const ball = series('H(t) = −t² + 4t', t=>4*t-t*t,0,4,{xl:'Time',yl:'Height'});
const growth = (factor,start=100) => series('y = '+start+' × '+factor+'ˣ',t=>start*factor**t,0,6);
const logistic = (cap=100) => series('P(t) = '+cap+' ÷ (1 + 9 × 0.5ᵗ)',t=>cap/(1+9*.5**t),0,12,
  {ceiling:cap,xl:'Time',yl:'Population'});
const plans = line(5,10,0,10,{eq:'A = 5x + 10',second:line(3,20,0,10,{eq:'B = 3x + 20'}),yl:'Cost ($)'});
const compareGrowth = line(10,100,0,8,{eq:'A = 100 + 10x',second:{...growth(1.1),eq:'B = 100 × 1.1ˣ'}});
const tow = line(1.8,32,0,50,{eq:'P(m) = 1.8m + 32',xl:'Miles (0–50)',yl:'Price ($)'});
const change = line(-1,20,0,20,{eq:'C(p) = 20 − p',xl:'Price ($)',yl:'Change ($)',step:.5});
const water = line(5.88,0,0,15,{xl:'Thousands of gallons',yl:'Bill ($)'});
const savings = series('S(t) = 400 × 1.025ᵗ',t=>400*1.025**t,0,10,{xl:'Years',yl:'Savings ($)',ymin:390});
const cups = points([[0,0],[1,3],[2,6],[3,9],[4,12]],{xl:'Cups sold',yl:'Revenue ($)',eq:'y = 3x'});
const processors = points([[1,5.6],[2,4.3],[3,3.8],[4,3.6]],{xl:'Processors',yl:'Minutes'});
const homes = points([[2016,367],[2018,434]],{xl:'Year',yl:'Value ($ thousands)',xmin:2015,xmax:2019,ymin:300});
const temp = line(1.8,32,0,100,{eq:'F(C) = 1.8C + 32',xl:'Celsius (°C)',yl:'Fahrenheit (°F)'});
const tableOne = points([[0,2],[1,5],[2,8]],{table:true});
const tableTwo = points([[1,4],[2,7],[3,10]],{table:true});

function tableFor(c,rows,selected) {
  return '<table><thead><tr><th>x · '+esc(c.xl||'Input')+'</th><th>y · '+esc(c.yl||'Output')+'</th></tr></thead><tbody>'+
    rows.map(([a,b])=>'<tr'+(a===selected?' class="currentRow"':'')+'><td>'+num(a)+'</td><td>'+num(b)+'</td></tr>').join('')+'</tbody></table>';
}

function scale(low,high,divisions) {
  const raw=(high-low)/divisions || 1, base=10**Math.floor(Math.log10(raw));
  const gap=[1,2,2.5,5,10].find(n=>n*base>=raw-1e-10)*base;
  const start=Math.floor(low/gap+1e-8)*gap,end=Math.ceil(high/gap-1e-8)*gap;
  const ticks=Array.from({length:Math.round((end-start)/gap)+1},(_,i)=>start+i*gap);
  return {start,end,ticks};
}

function chart(c,marks=[],interactive=false) {
  const compact=window.matchMedia('(max-width: 560px)').matches;
  const w=compact?340:660,h=compact?305:322,L=compact?58:74,R=w-30,T=31,B=h-56;
  const samples=fn=>Array.from({length:161},(_,i)=>{
    const t=c.lo+(c.hi-c.lo)*i/160;
    return [t,fn(t)];
  });
  const first=c.fn?samples(c.fn):[], second=c.second?samples(c.second.fn):[];
  const all=[...first,...second,...(c.dots||[]),...marks];
  const xs=all.map(p=>p[0]),ys=all.map(p=>p[1]);
  const span=(c.xmax??Math.max(1,...xs))-(c.xmin??Math.min(0,...xs));
  const divisions=Math.max(...xs)>1000?4:compact&&span<6?Math.ceil(span):10;
  const sx=scale(c.xmin??Math.min(0,...xs),c.xmax??Math.max(1,...xs),divisions);
  const sy=scale(c.ymin??Math.min(0,...ys),c.ymax??Math.max(1,...ys,c.ceiling||0),c.free?10:7);
  const X=t=>L+(t-sx.start)*(R-L)/(sx.end-sx.start);
  const Y=t=>B-(t-sy.start)*(B-T)/(sy.end-sy.start);
  const zeroX=X(Math.max(sx.start,Math.min(sx.end,0))),zeroY=Y(Math.max(sy.start,Math.min(sy.end,0)));
  const path=(d,color,width=1,dash='')=>`<path d="${d}" stroke="${color}" stroke-width="${width}" stroke-dasharray="${dash}" fill="none"/>`;
  const label=(a,b,str,anchor='middle',color='#445769',weight=500)=>`<text x="${a}" y="${b}" text-anchor="${anchor}" fill="${color}" font-weight="${weight}">${esc(str)}</text>`;
  const dot=([a,b],r,col)=>`<circle cx="${X(a)}" cy="${Y(b)}" r="${r}" fill="${col}" stroke="white" stroke-width="2"/>`;
  const curve=(rows,col,dash)=>path(rows.map(([a,b],i)=>(i?'L':'M')+X(a).toFixed(2)+' '+Y(b).toFixed(2)).join(''),col,3.3,dash);
  let grid='',ink='';
  const [selectedX,selectedY]=interactive&&marks.length===1?marks[0]:[];
  const numberLabel=t=>Math.abs(t)>=10000?num(t/1000)+'k':num(t);
  const xGap=selectedX>1000?45:Number.isInteger(selectedX)?17:29;
  const nearbyX=t=>Math.abs(X(t)-X(selectedX))<xGap;
  const nearbyY=t=>Math.abs(Y(t)-Y(selectedY))<18;
  for(const t of sx.ticks) {
    grid+=path('M'+X(t)+' '+T+'V'+B,'#dbe5ee')+(nearbyX(t)?'':label(X(t),B+21,numberLabel(t)));
    if(zeroY!==B) ink+=path('M'+X(t)+' '+(zeroY-4)+'v8','#607484');
  }
  for(const t of sy.ticks) {
    grid+=path('M'+L+' '+Y(t)+'H'+R,'#dbe5ee')+(nearbyY(t)?'':label(L-10,Y(t)+5,numberLabel(t),'end'));
    if(zeroX!==L) ink+=path('M'+(zeroX-4)+' '+Y(t)+'h8','#607484');
  }
  ink+=path('M'+L+' '+zeroY+'H'+R+' M'+zeroX+' '+T+'V'+B,'#51677a',1.8);
  if(c.ceiling) ink+=path('M'+L+' '+Y(c.ceiling)+'H'+R,'#98510b',2,'6 4');
  if(first.length) ink+=curve(first,'#2361bb','');
  if(second.length) ink+=curve(second,'#8645a2','9 5');
  for(const p of c.dots||[]) ink+=dot(p,5.8,'#205cae');
  for(const [a,b] of marks){
    ink+=path('M'+X(a)+' '+zeroY+'V'+Y(b),'#087b6a',2.6,'6 4')+
      path('M'+X(a)+' '+Y(b)+'H'+zeroX,'#af5408',2.6,'6 4');
    ink+=dot([a,b],7.5,'#cc520a');
  }
  if(selectedX!==undefined){
    ink+=label(X(selectedX),B+21,num(selectedX),'middle','#046758',800);
    ink+=label(L-9,Y(selectedY)+5,num(+selectedY.toFixed(2)),'end','#9d4000',800);
  }
  const xl=c.xl||'Input',yl=c.yl||'Output';
  const desc=[c.eq,c.second?.eq,'Horizontal x: '+xl,'Vertical y: '+yl,
    c.dots?.length?'Points '+c.dots.map(pair).join(', '):'',marks.length?'Selected '+marks.map(pair).join(' and '):''].filter(Boolean).join('. ');
  const attrs=interactive?`data-plot data-left="${L}" data-right="${R}" data-top="${T}" data-bottom="${B}" data-xlo="${sx.start}" data-xhi="${sx.end}" data-ylo="${sy.start}" data-yhi="${sy.end}"`:'';
  const eq=c.eq?`<div class="rule">${esc(c.eq)}${c.second?`<span>${esc(c.second.eq)}</span>`:''}</div>`:'';
  return `<div class="plotBox"><svg ${attrs} viewBox="0 0 ${w} ${h}" font-size="${compact?14:16}" role="img" aria-label="${esc(desc)}">
    ${grid+ink}${label(L,18,'y · '+yl,'start','#944204',700)}${label((L+R)/2,h-6,'x · '+xl,'middle','#096657',700)}
    </svg>${eq}</div>`+(c.table?tableFor(c,c.dots):'');
}
