S({id:3,cat:'flight',
t:['نظرية الزخم: كم سرعة يكتسبها الهواء','Momentum theory: how fast the air is pushed down'],
cap:['أنبوب الهواء يمر بالقرص ويتسع أسفله؛ عرضه وسرعته من الحساب.','The streamtube passes through the disk and widens below; its width and speed come from the calculation.'],
idea:['المروحة تدفع الهواء لأسفل. كمية الحركة التي تكسبها للهواء في الثانية تساوي الدفع. من هذا وحده نحصل على سرعة الهواء المستحثة عند القرص، وهي أصغر بكثير من سرعة طرف الريشة.','A rotor pushes air down. The momentum it gives the air each second equals the thrust. From that alone comes the induced velocity at the disk, far smaller than the blade tip speed.'],
plain:["لما المروحة تدفع الهوا لتحت، الهوا مش بيروح بنفس السرعة في كل مكان. بيدخل على المروحة وهو شبه ساكن، وياخد سرعته عند المروحة، وبعد كده بيكمل يسرّع وهو نازل، فالعادم تحت أسرع من اللي عند القرص. القوة اللي المروحة بتديها للهوا بتيجي من كمية الهوا اللي بتعدي في الثانية مضروبة في السرعة اللي كسبتها. الفكرة دي اسمها نظرية الزخم، ومعناها إن الدفع مش بيتولد من ضغط الريشة على الهوا بس، لكن من إنك بتاخد هوا ساكن وترميه لتحت بسرعة. زي المجداف في الماية: كل ما تدفع ماية أكتر لورا في الثانية، القارب يمشي أقوى، لكن لو حرّكت كمية قليلة بسرعة عالية هتحتاج مجهود أكبر لنفس النتيجة.\n\nكلمة «تدفق الكتلة» معناها كام كيلوجرام هوا بيعدي من القرص كل ثانية. وكلمة «القدرة المستحثة» معناها الجزء من قدرة الموتور اللي بيروح في تسريع الهوا نفسه، مش في التغلب على احتكاك.\n\nنحسب. المساحة {0.181} متر مربع، والوزن {19.61} نيوتن، فسرعة الهواء عند القرص = جذر {19.61 ÷ (2 × 1.225 × 0.181)} = {6.65} متر في الثانية، وده مربع السرعة عند القرص. وفي العادم البعيد السرعة بتتضاعف، فتبقى {13.3} متر في الثانية. تدفق الكتلة = {1.225 × 0.181 × 6.65} = حوالي {1.47} كيلوجرام في الثانية، والقدرة المستحثة = {19.61 × 6.65} = {130} واط. لاحظ إن السرعة دي صغيرة جدًا جنب سرعة طرف الريشة اللي بتبقى عشرات الأمتار في الثانية.\n\nالفايدة خارج الدرس إن الرقم ده هو الحد الأدنى النظري لأي درون: مفيش موتور يقدر يشتغل بأقل من القدرة دي وهو شايل الوزن ده. وهو كمان اللي بيشرح ليه الطيارة بترمي هوا سريع لتحت وبتقلب التراب، وليه الطيران جنب حيطة بيبقى أصعب، لأن الهوا الراجع بيلخبط الدفع."," When a rotor pushes air down, the air does not move at one speed everywhere. It arrives almost still, picks up speed at the disk, and keeps accelerating below it, so the far wake is faster than the flow at the disk. The force the rotor gives the air equals the mass of air passing each second multiplied by the speed it gained. That idea is momentum theory, and it says thrust is not made by pressing on the air with a blade alone: it is made by taking still air and throwing it downwards. Think of a paddle in water. Move more water backwards each second and the boat pushes harder, but moving a small amount very fast costs you more effort for the same result.\n\nMass flow means how many kilograms of air cross the disk every second. Induced power is the share of motor power that goes into speeding the air up rather than into friction.\n\nNow the arithmetic. Disk area is 0.181 square metres and weight is 19.61 newtons, so the air speed at the disk is the square root of 19.61 divided by twice 1.225 times 0.181, which is 6.65 metres per second, the velocity-at-disk tile. In the far wake the speed doubles to 13.3 metres per second. Mass flow is 1.225 times 0.181 times 6.65, about 1.47 kilograms per second, and induced power is 19.61 times 6.65, about 130 watts. Notice how small that speed is next to the blade tip speed, which is tens of metres per second.\n\nWhy it matters outside the classroom: this number is the theoretical floor for any drone. No motor can hover that weight on less. It also explains why the aircraft throws fast air and dust below it, and why flying beside a wall is harder, because the air bouncing back disturbs the thrust."],
eq:'T = 2 · ρ · A · v_i²\nv_i = sqrt(T / (2·ρ·A))',
legend:'ρ air density [kg/m³] · v_i induced velocity [m/s] · A disk area [m²]',
params:[{k:'m',l:['الكتلة','Mass'],u:'kg',min:0.3,max:25,step:0.1,def:2.0},
        {k:'R',l:['نصف قطر المروحة','Rotor radius'],u:'m',min:0.08,max:0.7,step:0.01,def:0.12,d:2},
        {k:'rho',l:['كثافة الهواء','Air density'],u:'kg/m³',min:0.8,max:1.3,step:0.005,def:1.225,d:3}],
calc:function(p){var A=4*Math.PI*p.R*p.R,T=p.m*9.80665,vi=Math.sqrt(T/(2*p.rho*A));
  return {vi:vi,mflow:p.rho*A*vi,Pi:T*vi,v2:2*vi,A:A};},
tiles:[{k:'vi',l:['السرعة عند القرص','Velocity at disk'],u:'m/s',d:2},{k:'v2',l:['السرعة في العادم البعيد','Far-wake velocity'],u:'m/s',d:2},
       {k:'mflow',l:['تدفق الكتلة','Mass flow'],u:'kg/s',d:2},{k:'Pi',l:['القدرة المستحثة','Induced power'],u:'W',d:0}],
draw:function(g,p,r){
  g.clear();
  var cx=g.W*0.5, yD=g.H*0.34, yTop=40, yBot=g.H-34;
  var wTop=Math.min(60, r.A*300), wD=wTop*1.15, wBot=wTop*1.45;
  var c=g.ctx;
  c.save();
  c.beginPath();
  c.moveTo(cx-wTop,yTop); c.lineTo(cx-wD,yD); c.lineTo(cx-wBot,yBot);
  c.lineTo(cx+wBot,yBot); c.lineTo(cx+wD,yD); c.lineTo(cx+wTop,yTop);
  c.closePath();
  c.fillStyle='rgba(99,179,237,.08)'; c.fill();
  c.strokeStyle='rgba(99,179,237,.45)'; c.lineWidth=1.4; c.stroke();
  c.restore();
  g.line([[cx-wD-30,yD],[cx+wD+30,yD]],g.c.acc,3);
  g.rotor(cx,yD,wD,{blades:2,angle:-0.6,disk:false,blade:g.c.acc});
  for(var i=-1;i<=1;i+=2){
    g.arrow(cx+i*wD*0.55,yD+18,cx+i*wBot*0.8,yBot-30,{color:g.c.blue,w:1.8,head:8});
  }
  g.num(cx+wBot*0.6,yBot-14,r.v2,'m/s',{align:'left',size:12,color:g.c.blue,d:1});
  g.num(cx+wD*0.55,yD-14,r.vi,'m/s',{align:'left',size:12,color:g.c.acc,d:1});
  g.text(cx,yD-38,g.t(['قرص المروحة','rotor disk']),{size:12,color:g.c.acc});
  g.text(cx,yTop-14,g.t(['الهواء يدخل ساكنًا','air enters at rest']),{size:11.5,color:g.c.dim});
},
take:['سرعة الهواء المستحثة عند التحويم بضعة أمتار في الثانية، أي أقل من سرعة طرف الريشة بعشرات المرات، وهي التي تحدد القدرة المستحثة.','Hover induced velocity is only a few metres per second, tens of times slower than the blade tip, and it is what sets induced power.'],
simp:['نموذج القرص الفعال: قرص بلا سماكة، هواء غير لزج، دفع موزع بانتظام، ولا دوران في العادم.','Actuator-disk model: zero thickness, inviscid air, uniform thrust, no swirl in the wake.'],
src:'Leishman, sections 2.2-2.3 (actuator disk and momentum theory); Seddon and Newman, Basic Helicopter Aerodynamics, ch. 2.',
});
