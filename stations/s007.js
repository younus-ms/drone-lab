S({id:7,cat:'flight',
t:['اتزان القوى عند الميل','Force balance when the craft tilts'],
cap:['مثلث القوى: الدفع على الوتر، الوزن لأسفل، والمركبة الأفقية هي التسارع.','Force triangle: thrust along the hypotenuse, weight down, and the horizontal component is the acceleration.'],
idea:['الطائرة تميل لتمشي. الدفع يميل معها، فالمركبة الرأسية تحمل الوزن والمركبة الأفقية تسرّعها. الميل الزائد يعني دفعًا أكبر لتحمل نفس الوزن، ولهذا تفقد ارتفاعًا في المنعطفات الحادة.','A drone moves by tilting. Thrust tilts with it, so the vertical component carries the weight and the horizontal component accelerates it. More tilt means more thrust for the same weight, which is why hard turns lose altitude.'],
plain:["الدرون مش بيمشي للأمام بمروحة دافعة زي الطيارة، هو بيميل بجسمه كلّه، والمروحة اللي كانت بتدفع لفوق بقت بتدفع لفوق ومايل. الدفعة المايلة دي بتنقسم لحاجتين: جزء بيكمل شايل الوزن لفوق، وجزء بيدفع الطيارة أفقي. كل ما الميل يزيد، الجزء اللي شايل الوزن بيقل، فلازم تزيد الدفع الكلي عشان متقعش، والجزء الأفقي هو اللي بيسرّعك. تخيل حد بيسحب شنطة بعجلات من المقبض المايل: كل ما المقبض يبقى أفقي أكتر، الشنطة تمشي أسرع لكن إيده بتتعب أكتر وإحساسه بوزن الشنطة بيزيد.\n\nكلمة «المركبة» معناها نصيب القوة في اتجاه معين. و«زاوية الميل» هي الزاوية بين جسم الطيارة والرأسي، مش الأفقي، عشان كده {0} درجة معناها واقف عدل، و{90} درجة معناها على جنبه. و«حمل الجاذبية» رقم بيقول إنت بتحس بكام ضعف وزنك، و{1} معناه وزنك العادي.\n\nعلى الشاشة الميل {15} درجة والكتلة {2} كيلوجرام. الوزن {19.61} نيوتن، والدفع المطلوب = {19.61 ÷ جتا 15} = {20.3} نيوتن، وده أول مربع. التسارع الأفقي = {9.81 × ظا 15} = {2.63} متر في الثانية تربيع، وحمل الجاذبية {1.035}، يعني بتحس بـ {3.5} في المية وزن زيادة. والمربع الأخير بيقول إنت مستهلك {52} في المية من الدفع المتاح، فمازال في هامش. جرّب الميل {30} درجة: الدفع المطلوب {22.6} نيوتن، والتسارع {5.66}.\n\nالفايدة خارج الدرس إن ده سبب سقوط طيارات كثيرة في المنعطفات الحادة: الطيار بيبص على السرعة الأفقية وينسى إن الدفع كله بقى مايل، فالارتفاع بينزل من غير ما حد ياخد باله. والرقم ده كمان هو اللي بيحدد أقصى ميل آمن في يوم حار وفيه ريح."," A drone does not fly forward with a pusher propeller like an airplane. It tilts its whole body, so the rotor that was pushing straight up now pushes up at an angle. That tilted push splits into two parts: one part still carries the weight, and one part drives the aircraft sideways. The steeper the tilt the smaller the weight-carrying part, so total thrust must rise to avoid sinking, and the sideways part is what accelerates you. Picture dragging a wheeled suitcase by a tilted handle. The more horizontal the handle, the faster the case rolls, but the harder your arm works and the heavier the case feels.\n\nA component means the share of a force in a given direction. Tilt angle is measured from the vertical, not the horizontal, so 0 degrees is level and 90 degrees is on its side. Load factor is a number saying how many times your own weight you feel, with 1 meaning normal weight.\n\nOn the screen the tilt is 15 degrees and the mass 2 kilograms. Weight is 19.61 newtons, so required thrust is 19.61 divided by the cosine of 15 degrees, about 20.3 newtons, the first tile. Horizontal acceleration is 9.81 times the tangent of 15 degrees, about 2.63 metres per second squared, the second tile, and load factor is 1.035, meaning you feel 3.5 percent heavier. The last tile says you are using 52 percent of available thrust, so there is margin. Try 30 degrees: thrust needed is about 22.6 newtons and acceleration about 5.66.\n\nWhy it matters outside the classroom: this is behind many hard-turn crashes. The pilot watches horizontal speed and forgets that the whole thrust vector is tilted, so height drains away unnoticed. The same number sets the maximum safe bank on a hot day with wind."],
eq:'T·cosθ = m·g\nT = m·g / cosθ\na = g·tanθ',
legend:'θ tilt from vertical [deg] · a horizontal acceleration [m/s²]',
params:[{k:'th',l:['زاوية الميل','Tilt angle'],u:'°',min:0,max:45,step:1,def:15},
        {k:'m',l:['الكتلة','Mass'],u:'kg',min:0.3,max:25,step:0.1,def:2.0},
        {k:'k',l:['الدفع المتاح ÷ الوزن','Available thrust ÷ weight'],u:'×',min:1.1,max:3,step:0.05,def:2,d:2}],
calc:function(p){var th=p.th*Math.PI/180,W=p.m*9.80665,T=W/Math.cos(th);
  return {T:T,a:9.80665*Math.tan(th),gforce:1/Math.cos(th),use:T/(W*p.k)*100,ok:T<=W*p.k?1:0};},
tiles:[{k:'T',l:['الدفع المطلوب','Thrust needed'],u:'N',d:2},{k:'a',l:['التسارع الأفقي','Horizontal acceleration'],u:'m/s²',d:2},
       {k:'gforce',l:['حمل الجاذبية','Load factor'],u:'g',d:2},{k:'use',l:['من الدفع المتاح','Of available thrust'],u:'%',d:0}],
draw:function(g,p,r){
  g.clear();
  var cx=g.W*0.42, cy=g.H*0.62, L=Math.min(g.H*0.52,150);
  var th=p.th*Math.PI/180;
  var tx=cx+Math.sin(th)*L, ty=cy-Math.cos(th)*L;
  g.line([[cx,cy],[tx,ty]],'#2b3c55',1.2,[4,4]);
  g.arrow(cx,cy,tx,ty,{color:g.c.acc,w:3,head:11});
  g.text(tx+8,ty-6,g.t(['الدفع','thrust'])+' '+r.T.toFixed(1)+' N',{align:'left',size:12,color:g.c.acc});
  g.arrow(cx,cy,cx,cy+L*0.85,{color:g.c.warm,w:3,head:11});
  g.text(cx,cy+L*0.85+16,g.t(['الوزن','weight'])+' '+(p.m*9.80665).toFixed(1)+' N',{size:12,color:g.c.warm});
  g.arrow(cx,cy+L*0.85,tx,cy+L*0.85,{color:g.c.purple,w:2.4,head:9});
  g.text((cx+tx)/2,cy+L*0.85+18,g.t(['المركبة الأفقية','horizontal']),{size:11.5,color:g.c.purple});
  g.ctx.save(); g.ctx.beginPath(); g.ctx.arc(cx,cy,34,-Math.PI/2,-Math.PI/2+th);
  g.ctx.strokeStyle=g.c.dim; g.ctx.lineWidth=1.4; g.ctx.stroke(); g.ctx.restore();
  g.text(cx+18,cy-38,p.th.toFixed(0)+'°',{size:12,color:g.c.dim});
  g.quad(g.W*0.82,g.H*0.34,52,{rot:th,heading:true,rr:30});
  g.text(g.W*0.82,g.H*0.34+70,g.t(['الميل يحركها','tilt moves it']),{size:11.5,color:g.c.dim});
  if(r.use>100) g.tag(g.W-18,26,g.t(['الدفع غير كافٍ عند هذا الميل','thrust insufficient at this tilt']),{align:'right',fill:'rgba(245,101,101,.15)',stroke:'rgba(245,101,101,.5)',color:g.c.red});
},
take:['عند ميل {30} درجة تحتاج دفعًا أكبر بـ {15} في المئة لتحمل نفس الوزن، وتتسارع بنحو {0.58} من الجاذبية أفقيًا. الميل ليس مجانيًا.','At 30 degrees of tilt you need about 15 percent more thrust to hold the same weight, and you accelerate at about 0.58 g sideways. Tilt is not free.'],
simp:['اتزان في هواء ساكن باتجاه سرعة ثابت. الواقع يضيف مقاومة هواء تزيد مع الميل، وانزلاقًا جانبيًا.','Balance in still air with a steady velocity direction. Reality adds drag that grows with tilt, and side slip.'],
src:'FAA PHAK ch. 4 (forces in flight); rigid-body force balance.',
});
