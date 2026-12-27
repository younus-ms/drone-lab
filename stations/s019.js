S({id:19,cat:'thrust',
t:['زاوية الهجوم على الريشة','Angle of attack along the blade'],
cap:['مقطع الريشة: وترها بزاوية تركيب، والهواء القادم بزاوية، والفرق بينهما هو زاوية الهجوم.','A blade section: the chord sits at a pitch angle, the air arrives at an angle, and the difference is the angle of attack.'],
idea:['الريشة لا تدفع لأنها تدور فقط، بل لأن الهواء يضربها بزاوية. زاوية التركيب ثابتة، لكن زاوية الهواء القادم تتغير مع الدوران وسرعة الصعود، فزاوية الهجوم النافعة تتغير هي أيضًا.','A blade produces thrust because air meets it at an angle, not merely because it spins. Pitch is fixed, but the incoming air angle changes with rpm and climb, so the useful angle of attack changes too.'],
plain:["الريشة بتطلع رفع مش لأنها بتلف وخلاص، لكن لأن الهوا بيضربها بزاوية. لو الهوا جاي في نفس مستوى الريشة بالظبط، مفيش رفع. ولو جاي عمودي عليها، مفيش رفع برضه، لأن الريشة بتبقى زي لوح بيتزق. الرفع بيطلع في الزاوية الوسطانية، والزاوية دي اسمها زاوية الهجوم. تخيل إنك بتمد إيدك من عربية: لو خليت كفك أفقي بالظبط، الهوا بيعدي فوقه وتحت، ولو لفّيته شوية لفوق الإيد تتزق لفوق، ولو لفّيته كتير جدًا الإيد تتزق لورا وبس من غير رفع.\n\n«زاوية التركيب» هي الزاوية المثبتة في الريشة نفسها. و«زاوية الهواء القادم» هي الزاوية اللي الهوا داخل بيها على الريشة، وبتزيد مع سرعة الصعود. وزاوية الهجوم هي الفرق بينهم، وهي اللي بتحدد الرفع فعلاً. و«معامل الرفع» رقم بيحوّل الزاوية لقوة.\n\nعلى الشاشة: {6000} لفة في الدقيقة ونصف قطر {0.12}، فسرعة المقطع عند {75} في المية من النصف = {56.5} متر في الثانية. سرعة الهوا المستحثة {5} متر في الثانية، فزاوية الهواء القادم = {5.1} درجة. زاوية التركيب {8} درجات، إذن زاوية الهجوم = {2.9} درجة، ومعامل الرفع {0.29}، والرفع لكل متر من الريشة {11.4} نيوتن. جرّب ترفع زاوية التركيب لـ {14}: زاوية الهجوم تطلع لـ {8.9} درجة والرفع يتضاعف تقريبًا.\n\nالفايدة خارج الدرس إن الرقم ده هو اللي بيفسر إن الريشة ممكن «تنهار» لو زاوية الهجوم عدّت حد معين، والانهيار ده بيحصل في المناورات العنيفة أو في الهوا القوي. وعشان كده المراوح بتتصمم بزاوية تركيب محسوبة، مش بأي زاوية."," A blade makes lift not simply because it spins, but because air meets it at an angle. If the air arrives exactly in the blade's plane there is no lift, and if it arrives square on there is no lift either, because the blade is just a flat plate being pushed. Lift appears in the middle range, and that angle is the angle of attack. Picture putting your hand out of a car window: flat, air passes over and under; tilted slightly up, your hand is pushed up; tilted too far, your hand is just pushed backwards with no lift.\n\nPitch angle is the angle built into the blade itself. Inflow angle is the angle the incoming air arrives at, and it grows as the aircraft climbs. Angle of attack is the difference between them, and it is what actually sets the lift. The lift coefficient turns that angle into a force.\n\nOn the screen at 6000 rpm and 0.12 metres radius, the section speed at 75 percent of the radius is 56.5 metres per second. With induced velocity of 5 metres per second the inflow angle is 5.1 degrees. Pitch is 8 degrees, so angle of attack is 2.9 degrees, lift coefficient about 0.29, and lift per metre of blade about 11.4 newtons. Raise pitch to 14 degrees and the angle of attack becomes 8.9 degrees and lift roughly doubles.\n\nWhy it matters outside the classroom: this explains how a blade can stall if the angle of attack passes a limit, which happens in aggressive manoeuvres or strong wind. It is why props are built with a calculated pitch rather than an arbitrary one."],
eq:'W = Ω · 0.75·R\nφ = atan(v_i / W)\nα = θ − φ\nL′ = ½·ρ·W²·c·Cl',
legend:'θ geometric pitch [deg] · φ inflow angle [deg] · Cl = 5.7·α for a thin section in radians',
params:[{k:'n',l:['الدوران','Rotation'],u:'rpm',min:2000,max:10000,step:100,def:6000},
        {k:'th',l:['زاوية التركيب','Pitch angle'],u:'°',min:2,max:16,step:0.5,def:8,d:1},
        {k:'vi',l:['سرعة الهواء المستحثة','Induced velocity'],u:'m/s',min:1,max:12,step:0.1,def:5,d:1},
        {k:'c',l:['وتر الريشة','Chord'],u:'m',min:0.01,max:0.04,step:0.002,def:0.02,d:3}],
calc:function(p){var R=0.12,W=2*Math.PI*p.n/60*0.75*R,phi=Math.atan(p.vi/W)*180/Math.PI;
  var a=p.th-phi, al=a*Math.PI/180, Cl=Math.max(-0.3,Math.min(1.4,5.7*al));
  return {W:W,phi:phi,alpha:a,Cl:Cl,lift:0.5*1.225*W*W*p.c*Cl};},
tiles:[{k:'W',l:['سرعة المقطع','Section speed'],u:'m/s',d:1},{k:'phi',l:['زاوية الهواء القادم','Inflow angle'],u:'°',d:2},
       {k:'alpha',l:['زاوية الهجوم','Angle of attack'],u:'°',d:2},{k:'Cl',l:['معامل الرفع','Lift coefficient'],u:'',d:3}],
draw:function(g,p,r){
  g.clear();
  var cx=g.W*0.5, cy=g.H*0.58, L=Math.min(g.W*0.36,230);
  var th=p.th*Math.PI/180, phi=Math.atan(p.vi/(r.W))*1;
  var ax=cx-Math.cos(th)*L, ay=cy+Math.sin(th)*L;
  g.line([[ax,ay],[cx+Math.cos(th)*L,cy-Math.sin(th)*L]],g.c.txt,3);
  g.text(cx+Math.cos(th)*L*0.9,cy-Math.sin(th)*L*0.9-14,g.t(['وتر الريشة','chord']),{size:11.5,color:g.c.txt});
  g.arrow(cx-L*0.9,cy+L*0.55,cx+L*0.9,cy-L*0.55*0.35,{color:g.c.blue,w:2,head:9});
  g.text(cx+L*0.9+8,cy-L*0.55*0.35,g.t(['الهواء القادم','incoming air']),{align:'left',size:11.5,color:g.c.blue});
  g.line([[cx,cy],[cx-L*0.95,cy]],g.c.dim,1.2,[4,4]);
  g.ctx.save();g.ctx.beginPath();g.ctx.arc(cx,cy,52,Math.PI-th,Math.PI);g.ctx.strokeStyle=g.c.acc;g.ctx.lineWidth=1.6;g.ctx.stroke();g.ctx.restore();
  g.text(cx-60,cy-14,'θ '+p.th.toFixed(1)+'°',{align:'right',size:11.5,color:g.c.acc});
  g.text(cx-60,cy+22,'φ '+r.phi.toFixed(1)+'°',{align:'right',size:11.5,color:g.c.blue});
  g.text(cx,cy+L*0.9,g.t(['زاوية الهجوم','angle of attack'])+' '+r.alpha.toFixed(1)+'°',{size:13,color:r.alpha>14?g.c.red:g.c.warm});
  g.tag(16,24,g.t(['Cl','Cl'])+' '+r.Cl.toFixed(2),{align:'left',size:11.5});
},
take:['زاوية هجوم بين {4} و{10} درجات تعطي أفضل نسبة رفع إلى سحب. فوق {15} درجة تبدأ الريشة في الانهيار وفقدان الرفع.','An angle of attack between 4 and 10 degrees gives the best lift-to-drag ratio. Above about 15 degrees the blade stalls and loses lift.'],
simp:['مقطع واحد عند {75} في المئة من نصف القطر، وسرعة الهواء المستحثة موزعة بانتظام. الريشة الحقيقية ملتوية ويتغير كل مقطع فيها.','One section at 75 percent radius with uniform induced velocity. A real blade is twisted and every section differs.'],
src:'Leishman, section 3.3 (blade element theory, inflow angle and section lift); thin-airfoil lift slope 2 pi per radian approximated as 5.7.'});
