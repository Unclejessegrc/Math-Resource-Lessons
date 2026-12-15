// Match by prompt so the same exercise also works in mixed and cumulative rounds.
const practicePictures = new Map();
function picture(prompts,c,targets=[]) {
  const marks=targets.map(t=>Array.isArray(t)?t:[t,c.fn?+c.fn(t).toFixed(4):c.dots.find(p=>p[0]===t)[1]]);
  for(const prompt of prompts) practicePictures.set(prompt,()=>chart(c,marks));
}
function interval(a,b,left,right){
  return ()=>visual({viz:['interval',a,b,left,right]}).split('<p>')[0];
}
function relations(q,order){
  return '<div class="relations">'+order.map((id,i)=>{
    const values=q[1][id].match(/\d+/g).map(Number);
    return '<div><strong>'+String.fromCharCode(65+i)+'</strong>'+chart(points([[values[0],values[1]],[values[2],values[3]]],{xmax:4,ymax:7}))+'</div>';
  }).join('')+'</div>';
}
function bars(){return visual({viz:['bars']}).split('<p')[0]}
for(const prompt of ["Which relation is NOT a function?", "Which is a function?", "Which relation is not a function?", "Which pairs violate the function rule?"]) practicePictures.set(prompt,relations);
picture(["Can two different inputs have the same function output?", "Can a function give the same output twice?", "Can a function have two inputs with the same output?"], square(),[-2,2]);
picture(["If f(x) = 2x + 1, what is f(3)?"], line(2,1),[3]);
picture(["If g(x) = x − 4, find g(10)."], line(1,-4,0,12),[10]);
picture(["If h(x) = 3x, find h(−2)."], line(3,0,-4,4),[-2]);
picture(["If f(x) = x² + 1, what is f(4)?"], series('y = x² + 1',t=>t*t+1,-4,4),[4]);
picture(["If f(x) = 5x − 2, what is f(0)?"], line(5,-2,-1,4),[0]);
picture(["If g(x) = x/2 + 3, what is g(8)?"], line(.5,3,0,10,{eq:'g(x) = x ÷ 2 + 3'}),[8]);
picture(["If f(x) = x², what is f(−3)?", "On y=x², what is f(−3)?"], square(),[-3]);
picture(["If f(x) = 10 − x, find f(6)."], line(-1,10,0,10),[6]);
picture(["If g(x) = 2(x + 3), find g(2)."], line(2,6,0,5,{eq:'g(x) = 2(x + 3)'}),[2]);
picture(["If f(x) = 2x + 3 and f(x) = 13, find x.", "Which value makes 2x + 3 = 13 true?"], line(2,3,0,6),[5]);
picture(["If h(x) = 4x + 2, which input produces 18?"], line(4,2),[4]);
picture(["Solve 3x = 18."], line(3,0,0,8),[6]);
picture(["Solve x − 5 = 7."], line(1,-5,0,15),[12]);
picture(["In y = 3x + 4, what is the slope?"], line(3,4),[0,1]);
picture(["In y = 2x + 5, what is the y-intercept?"], line(2,5),[0]);
picture(["A service costs $10 plus $4 per hour. What is the cost rule?"], line(4,10,0,6,{eq:'',xl:'Hours',yl:'Cost ($)'}),[0,1]);
picture(["Which rule has slope 4 and intercept −2?"], line(4,-2,0,4,{eq:''}),[0,1]);
picture(["What does the intercept mean in y = 8x + 20 for a cost?"], line(8,20),[0]);
picture(["What is the y-intercept of y = −5x?"], line(-5,0),[0]);
picture(["A dog walker earns $12 per hour. Which rule gives earnings?"], line(12,0,0,5,{eq:'',xl:'Hours',yl:'Earnings ($)'}),[1]);
picture(["Sales tax is 6%. Which rule gives tax alone?"], line(.06,0,0,100,{eq:'',xl:'Price ($)',yl:'Tax ($)'}),[100]);
picture(["A tank starts with 80 gallons and loses 4 per hour."], line(-4,80,0,20,{eq:'',xl:'Hours',yl:'Gallons'}),[0,1]);
picture(["Which is equivalent to 20−3x?"], line(-3,20,0,8,{eq:'y = 20 − 3x'}),[0]);
picture(["A package costs C(z)=2.50+0.08z. Find C(14)."], line(.08,2.5,0,20,{eq:'C(z) = 2.50 + 0.08z',xl:'Ounces',yl:'Cost ($)'}),[14]);
picture(["E(x)=40000+0.10x. What are earnings on $100,000 sales?"], line(.1,40000,0,100000,{eq:'E(x) = 40000 + 0.10x',xl:'Sales ($)',yl:'Earnings ($)'}),[100000]);
picture(["C(h)=15h models calls. How many in 9 hours?"], line(15,0,0,10,{xl:'Hours',yl:'Calls'}),[9]);
picture(["A table has inputs 1, 2, 3 and outputs 4, 7, 10 in order. What is f(2)?", "Table x=1,2,3; y=4,7,10. What is f(2)?", "Which input gives output 10?", "Which rule fits the table?"], tableTwo);
picture(["Find the slope between (0, 1) and (2, 7)."], line(3,1,0,3,{eq:''}),[0,2]);
picture(["For y = −2x + 8, what is y when x = 3?", "On y=−2x+8, what is the point at x=3?"], line(-2,8),[3]);
picture(["A line has slope 2. If x increases by 3, how much does y increase?"], line(2,0,0,4,{eq:'Example with slope 2'}),[0,3]);
picture(["What is the first coordinate in (−2,3)?", "A point is 2 left and 2 up. Which pair?"], coordinatePlane,[[-2,3]]);
picture(["Where is (4,−1)?"], coordinatePlane,[[4,-1]]);
picture(["What is the origin?"], coordinatePlane,[[0,0]]);
picture(["Which point lies on the y-axis?"], coordinatePlane,[[0,5],[5,0],[5,5]]);
picture(["Where is (−3,−2)?"], coordinatePlane,[[-3,-2]]);
picture(["Which point is on the x-axis?"], coordinatePlane,[[-4,0],[0,-4],[-4,1]]);
picture(["A point is 2 right and 2 down."], coordinatePlane,[[2,-2]]);
picture(["Where is (−0.5,0)?"], points([],{xmin:-1,xmax:1,ymin:-1,ymax:1}),[[-.5,0]]);
picture(["Where is (3,2.001) compared with (3,2)?"], points([],{xmin:2,xmax:4,ymin:1.999,ymax:2.002,yl:'Detail near 2'}),[[3,2],[3,2.001]]);
picture(["For y=2x+1, which point is correct at x=3?"], line(2,1),[3]);
picture(["For y=3x, plot x=2.", "On the graph y=3x, which point matches x=2?"], line(3,0),[2]);
picture(["For y=x−2, plot x=0."], line(1,-2,-2,4),[0]);
picture(["For y=−x+4, plot x=1."], line(-1,4),[1]);
picture(["For y=x², plot x=−2."], square(),[-2]);
picture(["For y=2x, which point is NOT on the graph?"], line(2,0,0,5,{dots:[[3,5],[1,2],[4,8]]}));
picture(["With C(p)=20−p, what point represents a $12.50 purchase?"], change,[12.5]);
picture(["Water costs $5.88 per thousand gallons. What does (10,58.8) mean?"], water,[10]);
picture(["What is the change from $20 if the price is $1.50?"], change,[1.5]);
picture(["What is the towing price for 50 miles using P(m)=1.8m+32?"], tow,[50]);
picture(["What does (0,32) mean on the towing graph?"], tow,[0]);
picture(["Is 60 miles within this towing model's stated domain?"], tow);
picture(["Which point is NOT on y=3x?"], line(3,0,0,6,{dots:[[6,2],[1,3],[0,0]]}));
picture(["A coffee shop earns $3 per cup. What does (4,12) mean?"], cups,[4]);
picture(["For y=2x+1, which point belongs on its graph?"], line(2,1,0,7,{dots:[[3,7],[7,3],[3,6]]}));
picture(["A graph shows (5,15). Which coordinate is read from the vertical axis?"], points([]),[[5,15]]);
picture(["A graph of y=4x passes through which point?"], line(4,0,0,4,{dots:[[0,0],[0,4],[4,0]]}));
picture(["At x=−1 on y=3x, which point matches?"], line(3,0,-3,3),[-1]);
picture(["Which rule contains (5,10)?"], points([]),[[5,10]]);
picture(["A savings graph contains (3,430.76). What does it mean?"], savings,[3]);
picture(["What does (0,400) mean on the savings graph?"], savings,[0]);
picture(["Which axis should cups sold usually be on?", "What should the revenue axis label include?", "If the table lists only whole cups, should all fractional cup inputs automatically be treated as possible?"], {...cups,table:true});
picture(["A row has 2 cups and $6 revenue. Plot which pair?"], {...cups,table:true},[2]);
picture(["Which is an appropriate equal scale?"], line(5,0,0,5,{eq:''}));
picture(["At x=3 the table gives y=9. Where is the point?"], {...cups,table:true},[3]);
picture(["A graph shows profit in dollars versus items sold. Which is the response variable?"], points([[1,2],[2,5],[3,7]],{xl:'Items sold',yl:'Profit ($)'}));
picture(["A graph has employee count on x and project duration on y. Which is independent?"], points([[2,8],[4,5],[6,4]],{xl:'Employees',yl:'Duration (days)'}));
picture(["Processor data include (3,3.8). What does this mean?"], processors,[3]);
picture(["A shop changes hat prices to study monthly sales. Which is dependent?"], points([[10,30],[15,20],[20,15]],{xl:'Hat price ($)',yl:'Monthly sales (hats)'}));
picture(["From 1 to 4 processors, search time falls from 5.6 to 3.6 minutes. How much faster?"], processors,[1,4]);
for(const prompt of ["Which interval includes 2 and excludes 5?", "Which value lies in [2,5)?"]) practicePictures.set(prompt,interval(2,5,true,false));
for(const prompt of ["Does (1,4) include 1?"]) practicePictures.set(prompt,interval(1,4,false,false));
for(const prompt of ["Which interval includes both endpoints?"]) practicePictures.set(prompt,interval(0,3,true,true));
for(const prompt of ["An open circle at x=3 means what?"]) practicePictures.set(prompt,interval(0,3,true,false));
for(const prompt of ["Which interval represents x from −2 through 4, including both?"]) practicePictures.set(prompt,interval(-2,4,true,true));
picture(["If y rises as x increases, the graph is…"], line(1,1));
picture(["What is the trend of y=−2x+6?"], line(-2,6));
picture(["Can a graph increase below the x-axis?"], line(1,-6,0,5));
picture(["What does a horizontal segment mean?"], line(0,3));
picture(["From x=1 to 3, y goes from 8 to 4. What is the trend?"], line(-2,10,1,3,{eq:''}),[1,3]);
picture(["For y=x², what happens from x=−3 to 0?"], square(),[-3,0]);
picture(["On y=x², what is f(2)?"], square(),[2]);
picture(["A point is (4,7). What is f(4)?"], points([]),[[4,7]]);
picture(["On y=2x+3, what is f(1)?"], line(2,3),[1]);
picture(["On y=−x+5, what is f(2)?"], line(-1,5),[2]);
picture(["Which test checks whether a graph represents a function?"], square(),[2]);
picture(["What does z(2016)=367 mean when z is measured in thousands of dollars?"], homes,[2016]);
picture(["Can a graph define a function without a known formula?"], points([[0,1],[1,4],[2,3]]));
picture(["What is F(25) for F(C)=1.8C+32?", "Which variable is the input in F(C)?"], temp,[25]);
picture(["On y=x², which inputs give output 4?", "Why does x² on all real numbers lack an inverse function?", "Which restriction makes x² one-to-one?"], square(),[-2,2]);
picture(["On y=2x+1, what input gives output 7?"], line(2,1),[3]);
picture(["A graph has points (1,5) and (4,5). Which inputs give 5?"], points([]),[[1,5],[4,5]]);
picture(["On y=x², which inputs give 0?"], square(),[0]);
picture(["To find an input given y, which direction do you first move from the y-axis?"], line(2,1),[2]);
picture(["As x increases, y generally increases. What trend?", "Does a positive trend prove x causes y?", "Must every point follow a positive trend exactly?", "What is a scatterplot point?"], points(M[20].viz[1]));
picture(["One point is far from the others. It may be…", "A point far below a rising cluster is…", "Can an outlier affect a fitted trend?"], points(M[45].viz[1]));
picture(["As x increases, y generally decreases. What trend?"], points([[1,8],[2,5],[3,6],[4,3],[5,1]]));
picture(["A U-shaped scatterplot is best described as…"], points([[-3,9],[-2,4],[-1,1],[0,0],[1,1],[2,4],[3,9]]));
picture(["Table: x=0,1,2; y=2,5,8. Which point matches?", "What is the constant change in y for that table?", "Which rule matches (0,2),(1,5),(2,8)?", "Which is essential when matching table to graph?", "A graph swaps x and y from the table. Is it necessarily correct?", "If two graphs represent the same table, what must match?"], tableOne);
picture(["Table y values double for each x-step. Which type may fit?"], points([[0,2],[1,4],[2,8],[3,16]],{table:true}));
picture(["If f(x)=4x−1, fill output for x=3."], line(4,-1),[3]);
picture(["If f(x)=2x+3 and output 9, what is input?"], line(2,3),[3]);
picture(["$12 plus $5 per hour. Which rule?"], line(5,12,0,6,{eq:''}),[0,1]);
picture(["What does C(2) mean?", "What is C(2) for 5h+12?"], line(5,12,0,5,{eq:'C(h) = 5h + 12',xl:'Hours',yl:'Cost ($)'}),[2]);
picture(["$3 per item with no fee. What rule?"], line(3,0,0,5,{eq:''}));
picture(["A tank begins with 50 L and loses 2 L/min. Rule?"], line(-2,50,0,25,{eq:''}));
picture(["Which is the domain?", "Which is the range?"], points([[1,4],[2,5],[3,7]]));
picture(["If domain is {1,2,3} and y=2x, range is…"], points([[1,2],[2,4],[3,6]],{eq:'y = 2x'}));
picture(["For x≥0 and y=x+5, smallest output?"], line(1,5),[0]);
picture(["If f(x) = x + 5, what is its inverse rule?"], line(1,5));
picture(["If f(x) = 3x, what is its inverse?"], line(3,0));
picture(["If f(x) = 2x + 3, what is f⁻¹(11)?"], line(2,3),[4]);
picture(["If f(2) = 9 and f has an inverse, then f⁻¹(9) = ?"], points([]),[[2,9]]);
picture(["If f(x) = 4x − 1, which is its inverse?"], line(4,-1));
picture(["For f(x) = x − 8, find f⁻¹(3)."], line(1,-8,0,12),[11]);
picture(["If f(x) = 5x + 10, find f⁻¹(30)."], line(5,10),[4]);
picture(["If f(x) = x/2, what is f⁻¹(7)?"], line(.5,0,0,16),[14]);
picture(["The graph of an inverse is reflected across which line?"], line(2,0,0,5,{second:line(.5,0)}));
picture(["If f(x) = 3x + 6, which is its inverse?"], line(3,6));
picture(["In P(t)=100+20t, initial value?", "What is fixed rate in P(t)=100+20t?", "What does P(0) represent?"], line(20,100),[0]);
picture(["What does P(3)=160 mean?"], line(20,100,0,5,{eq:'P(t) = 100 + 20t'}),[3]);
picture(["If distance d(t)=60t in miles, what are units of 60?"], line(60,0,0,5,{xl:'Hours',yl:'Miles'}));
picture(["Which is a parameter in C(x)=4x+7?"], line(4,7));
picture(["Which graph has a negative slope?"], line(-1,6,0,5,{eq:''}));
picture(["Which function has zero slope?"], line(0,6,0,4,{eq:''}));
picture(["A table gives y = 5, 8, 11 at x = 0, 1, 2. What is the slope?"], points([[0,5],[1,8],[2,11]],{table:true}));
picture(["Find the slope between (1, 7) and (3, 3)."], line(-2,9,0,4,{eq:''}),[1,3]);
picture(["For y=2x−4, x-intercept?"], line(2,-4),[2]);
picture(["For y=−x+3, y-intercept?"], line(-1,3),[0]);
picture(["Points (2,7),(4,11). Find slope.", "Which rule matches both points?"], line(2,3,0,5,{eq:'',dots:[[2,7],[4,11]],table:true}),[2,4]);
picture(["If m=2 and point (2,7), find b."], line(2,3,0,5,{eq:''}),[2]);
picture(["Line through (0,5),(2,9). Rule?"], line(2,5,0,4,{eq:''}),[0,2]);
picture(["Slope −1, point (2,4). Find b.", "Which rule has slope −1 and b=6?"], line(-1,6,0,6,{eq:''}),[2]);
picture(["5x+10=3x+20. Find x.", "At x=5 what is the common cost?", "What does the intersection mean?"], plans,[5]);
picture(["Which plan is cheaper at x=0?", "Which plan has the smaller per-unit rate?"], plans,[0]);
picture(["At x=10, which is cheaper?"], plans,[10]);
picture(["For f(x)=x²+3x+1, find f(−2)."], polynomial,[-2]);
picture(["For f(x)=x²−4, find f(3)."], square(-4),[3]);
picture(["For f(x)=2x², find f(−2)."], series('y = 2x²',t=>2*t*t,-3,3),[-2]);
picture(["For f(x)=x³, find f(−2).", "Which shape can y=x³ have?"], series('y = x³',t=>t**3,-3,3),[-2]);
picture(["For f(x)=x²+5, find f(0)."], series('y = x² + 5',t=>t*t+5,-3,3),[0]);
picture(["For f(x)=3x²−x, find f(2)."], series('y = 3x² − x',t=>3*t*t-t,-3,3),[2]);
picture(["For y=x²−4, what are zeros?", "What is the vertex of y=x²−4?"], square(-4));
picture(["Which direction does y=−x²+3 open?", "A parabola opening down has a vertex that is…"], series('y = −x² + 3',t=>3-t*t,-3,3));
picture(["For y=x², what is the minimum?"], square());
picture(["Which point is a zero of y=x²−9?"], square(-9));
picture(["For H(t)=−t²+4t, height at t=2?"], ball,[2]);
picture(["When does the ball model return to ground after launch?", "Why restrict t to 0 through 4?", "What is H(0)?"], ball);
picture(["In 100(1.2)^t, growth factor?", "100,120,144 has common ratio?"], growth(1.2),[0,1,2]);
picture(["What distinguishes exponential from linear change?", "Which change describes linear growth?", "Which change describes exponential growth?", "Which graph of positive exponential growth gets steeper over time?"], compareGrowth);
picture(["100 grows 10% twice. Result?", "After two periods, 100 growing 10% equals?"], growth(1.1),[2]);
picture(["In y=50(1.3)^t, initial amount?"], growth(1.3,50),[0]);
picture(["100 decays 20% twice. Result?", "Does a positive exponential decay model reach zero at finite t?"], growth(.8),[2]);
picture(["After two periods, 100 plus $10 each period equals?"], line(10,100),[2]);
picture(["Which table suggests linear change?"], points([[0,4],[1,7],[2,10],[3,13]],{table:true}));
picture(["Which curve is usually S-shaped?", "What happens as population approaches capacity?", "Which is a likely logistic context?", "What distinguishes logistic from exponential growth?", "At the beginning of a typical S curve, growth is…", "Does an increasing logistic curve keep rising at the same rate?", "In P(t)=100/(1+9·0.5^t), capacity?", "What is P(0)?", "Does the initial amount have to equal capacity?", "Which statement describes a limit?", "If capacity is 100, which is a reasonable long-run prediction for standard increasing logistic growth from below?", "For standard increasing logistic K=100, fastest growth at output?", "What does steepest slope represent?", "After the inflection point, growth generally…", "Before inflection on a typical increasing S-curve, growth rate…", "Is the maximum growth rate the same as maximum population?", "S-shaped growth with capacity suggests…"], logistic());
picture(["A curve levels toward 500. What is K?"], logistic(500));
picture(["For standard logistic K=240, inflection output?"], logistic(240));
for(const prompt of ["Bars are 98 and 100. Actual difference?", "A bar graph starts at 97. What risk?"]) practicePictures.set(prompt,bars);
picture(["What should you read before interpreting a graph?", "Tick marks read 0,10,20,30. Step size?", "Two graphs use different vertical scales. What should you compare?"], line(10,0,0,6,{eq:''}));
picture(["A y-axis is labeled thousands. Value 4 represents?"], points([[1,4]],{yl:'Thousands'}));
picture(["Which helps reveal overall direction?", "What does a line joining time observations imply visually?"], line(1,3,0,6,{xl:'Time'}));
for(const prompt of ["Data cover weeks 1–10. Predict week 5.", "Predict week 15 from those data.", "Which prediction is often more uncertain?"]) practicePictures.set(prompt,interval(1,10,true,true));
for(const prompt of ["Data x=2 to 8. Predict x=0.", "Data x=2 to 8. Estimate x=6."]) practicePictures.set(prompt,interval(2,8,true,true));

// Extra practice uses a separate round so a learner can leave the course
// mid-question, try a short set, and come back without losing an answer.
const variableSet=[
  ['Your library card number',0,'The digits identify your card. Adding two card numbers would not measure anything.'],
  ['The number of pages you read',1,'You can count the pages and add them together.'],
  ['A bus route name',0,'The name tells you which route.'],
  ['The weight of a parcel',1,'Weight is measured in units like pounds.'],
  ['A movie rating of poor, fair or good',0,'These are ordered descriptions.'],
  ['The time it takes to bake bread',1,'You can measure the time in minutes.'],
  ['A jersey number',0,'It labels a player. It does not count the players.'],
  ['The amount of rain in inches',1,'Inches measure how much rain fell.'],
  ['A choice of tea, juice or water',0,'The answer names a kind of drink.'],
  ['The number of missed calls',1,'You can count missed calls.']
].map(([name,key,reason])=>[name+' — what type of variable is this?',['Qualitative · a category','Quantitative · an amount'],key,
 'Ask whether you are naming a group or measuring how many or how much.',reason]);

const functionSet=[];
for(let i=0;i<5;i++){
  const a=i+2,b=i+1,t=i+1,y=a*t+b;
  const model=line(a,b,0,6,{eq:'f(x) = '+a+'x + '+b});
  const add=(q,correct,wrong,hint,explain,c,calculator)=>{
    functionSet.push([q,[correct,...wrong].map(String),0,hint,explain]);
    picture([q],c,[t]);
    if(calculator)calcQuestions[q]=calculator;
  };
  add('In f('+t+') = '+y+', which number is the input?',t,[y,a],
    'Find the number inside the parentheses.','The number inside f( ) is '+t+'. The point is '+pair([t,y])+'.',model);
  add('With this rule, what is f('+t+')?',y,[a*t,y+a],
    'Replace x with '+t+'. Multiply first.',a+' × '+t+' = '+a*t+'. Add '+b+' to get '+y+'.',model,a+'×'+t+'+'+b);
  add('If f(x) = '+y+', what was x?',t,[y,t+1],
    'Start at '+y+' on the vertical axis. Trace across to the line.',
    'Undo the addition first. '+y+' − '+b+' = '+a*t+'. Divide by '+a+' to get '+t+'.',model,'('+y+'−'+b+')÷'+a);
  add('Read the table. What output goes with input '+t+'?',y,[y-a,y+a],
    'Find '+t+' in the x column and read across the row.','The matching row is '+pair([t,y])+'.',
    points([t-1,t,t+1].map(x=>[x,model.fn(x)]),{table:true}));
  add('Which ordered pair shows the result for x = '+t+' on this line?',pair([t,y]),[pair([y,t]),pair([t,a*t])],
    'Write the horizontal value first.','Start at '+t+' on x. The line reaches '+y+' on y. Write '+pair([t,y])+'.',model);
}
const coordinateSet=[
  [-2,3], [4,-1], [0,3], [-3,-4], [2,0], [1,4], [-4,2], [3,-2], [-2,-1], [0,-3]
].map(([a,b],i)=>{
  const prompt='Point '+String.fromCharCode(65+i)+' is marked in orange. Which pair describes it?';
  picture([prompt],coordinatePlane,[[a,b]]);
  const wrong=a===0?[0,-b]:[-a,b];
  const horizontal=a===0?'Stay at x = 0':'Move '+Math.abs(a)+(a<0?' left':' right');
  const vertical=b===0?'stay on the x-axis':'move '+Math.abs(b)+(b<0?' down':' up');
  return [prompt,[[a,b],[b,a],wrong].map(pair),0,
    'Find the first number along the bottom. Find the second on the left.',
    horizontal+', then '+vertical+'. Write x first and y second: '+pair([a,b])+'.'];
});
function extraBank(r){
  if(r.topic==='Types of variables')return variableSet;
  if(r.topic==='Reading coordinates')return coordinateSet;
  return functionSet;
}
function startExtra(size){
  const variables=size===0,coordinates=size===-1;
  // Every group of five covers all five question types, with no repeated prompt.
  const pools=Array.from({length:5},(_,type)=>shuffle([0,1,2,3,4]).map(i=>i*5+type));
  const ids=coordinates?shuffle(coordinateSet.map((_,i)=>i)).slice(0,5):variables?shuffle(variableSet.map((_,i)=>i)).slice(0,5):
    Array.from({length:size},(_,i)=>pools[i%5].pop());
  const bank=coordinates?coordinateSet:variables?variableSet:functionSet;
  S.extra={topic:coordinates?'Reading coordinates':variables?'Types of variables':'Functions and inputs',ids,pos:0,score:0,hints:0,hinted:false,
    mistakes:[],answer:null,done:false,orders:ids.map(id=>shuffle(bank[id][1].map((_,i)=>i)))};
  mode='extra';navOpen=false;persist();render();
}
function roundView(r,bank,extra=false){
  const q=bank[r.ids[r.pos]], order=r.orders[r.pos], ans=r.answer, draw=practicePictures.get(q[0]);
  let h=`<p class="sub">Question ${r.pos+1} of ${r.ids.length}</p>`;
  const diagram=draw?draw(q,order):"";
  h+=diagram;
  if(draw&&draw!==relations&&draw!==bars&&!q[0].includes('interval')&&!q[0].includes('circle')&&diagram.includes('plotBox'))
    h+='<p class="guide">Read x across the bottom and y along the left. Follow the dashed guides when shown.</p>';
  h+='<h3 class="question">'+esc(q[0])+'</h3>';
  h+=order.map((a,i)=>`<button class="choice ${ans===null?'':a===q[2]?'right':a===ans?'wrong':''}" data-answer="${a}" ${ans===null?'':'disabled'}>
    <b>${String.fromCharCode(65+i)}</b> ${esc(q[1][a])}${ans!==null&&a===q[2]?' ✓':a===ans?' · Your choice':''}</button>`).join('');
  if(ans===null) h+='<button class="quiet" data-action="hint">I need a hint</button>'+
    (r.hinted?'<div class="feedback" role="status">'+esc(q[3])+'</div>':'');
  else h+='<div class="feedback" role="status"><strong>'+ (ans===q[2]?'Correct!':'The correct answer is '+esc(q[1][q[2]])+'.')+
    '</strong><p>'+esc(q[4])+'</p></div>';
  if(r.done)return h;
  if(ans!==null)h+='<button class="primary wide" data-action="next">'+
    (r.pos===r.ids.length-1?'See my results':'Next question')+'</button>';
  if(!extra)h+='<button class="quiet" data-action="definition">Review explanation</button>';
  return h;
}
function reviewList(r,bank){
  if(!r.mistakes?.length)return '';
  return '<h3>What to review</h3>'+r.mistakes.map(id=>{
    const q=bank[id];
    return '<details><summary>'+esc(q[0])+'</summary><p><strong>'+esc(q[1][q[2]])+'</strong></p><p>'+esc(q[4])+'</p></details>';
  }).join('');
}
function extraView(){
  const r=S.extra;
  let h='<p class="lessonhead">Extra practice · No change to mastery</p><h2>'+(r?r.topic:'Choose a quiz')+'</h2>';
  if(r&&!r.done)h+=roundView(r,extraBank(r),true)+calculatorHelp(null,r)+
    '<details><summary>Switch quizzes</summary><p>Starting a different quiz will replace this extra practice round. Your course progress stays saved.</p><button data-action="switchQuiz">Choose a new quiz</button></details>';
  else {
    if(r)h+='<p>You answered '+r.score+' of '+r.ids.length+' correctly. Hints used: '+r.hints+'.</p>'+reviewList(r,extraBank(r));
    h+='<p>Try one question at a time. You can return to your lesson at any point.</p>'+
      '<button class="choice" data-extra="-1">Read a point from a graph · 5 questions</button>'+
      '<button class="choice" data-extra="0">Qualitative or quantitative? · 5 questions</button>'+
      '<button class="choice" data-extra="5">Functions and inputs · 5 questions</button>'+
      '<button class="choice" data-extra="20">Functions and inputs · 20 questions</button>';
  }
  return h+'<button class="quiet" data-action="returnLesson">Back to my lesson</button>';
}

// The final bank contains repeated prompts from checkpoints. Prefer the
// specific teaching lesson over a checkpoint when linking back for review.
const finalLevel=M.length-1;
const sourceLesson=new Map();
M.slice(0,finalLevel).forEach((lesson,index)=>{
  for(const [prompt] of lesson.qs){
    if(!sourceLesson.has(prompt)||!/Quiz|review/i.test(lesson.label))sourceLesson.set(prompt,index);
  }
});
const bySection=sections.slice(0,-1).map(()=>[]);
const seenPrompts=new Set();
M[finalLevel].qs.forEach(([prompt],id)=>{
  if(seenPrompts.has(prompt))return;
  seenPrompts.add(prompt);
  const lesson=M[sourceLesson.get(prompt)];
  if(lesson)bySection[lesson.sec].push(id);
});
function mixedQuestions(rounds){
  // Two per section, plus one extra from four sections. Rotate extras
  // each round so consecutive sets cover the sections equally.
  const ids=[];
  bySection.forEach((pool,sec)=>{
    const extra=(rounds+sec)%2===0;
    const offset=Math.floor(rounds/2)*5+(rounds%2?(sec%2?2:3):0);
    for(let j=0;j<(extra?3:2);j++)ids.push(pool[(offset+j)%pool.length]);
  });
  return shuffle(ids);
}
function finalReview(r){
  if(!r.mistakes?.length)return '<p>You answered every question correctly.</p>';
  const counts=new Map();
  for(const id of r.mistakes){
    const index=sourceLesson.get(M[finalLevel].qs[id][0]);
    if(index!==undefined)counts.set(index,(counts.get(index)||0)+1);
  }
  return '<h3>Where to focus</h3><p>Choose a lesson to review. Your quiz results stay in Final Steps.</p>'+
    [...counts].sort((a,b)=>b[1]-a[1]).map(([index,count])=>
      '<button class="choice" data-jump="'+index+'"><small>Section '+(M[index].sec+1)+' · '+count+' missed</small>'+
      esc(M[index].title)+' →</button>').join('');
}
