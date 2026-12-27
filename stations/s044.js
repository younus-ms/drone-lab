S({id:44,cat:'payload',
t:['توزيع الحمل على المراوح','Load sharing between rotors'],
cap:['دفع المراوح الأمامية والخلفية عند إزاحة مركز الثقل.','Front and rear rotor thrust when the centre of gravity moves.'],
idea:['عندما يكون المركز في المنتصف، كل مروحة تحمل ربع الوزن. مع إزاحة للأمام، تقترب المراوح الأمامية من مركز الثقل فتحمل أكثر، وتقل حصة الخلفية، لأن الطائرة تتزن حول مركزها لا حول منتصف الهيكل.','With the centre in the middle every rotor carries a quarter of the weight. Shift it forward and the front rotors sit closer to the centre of gravity so they carry more, while the rear share drops, because the aircraft balances around its own centre, not the frame midpoint.'],
plain:["كل مروحة بتحمل جزء من الوزن، وحجم الجزء بيعتمد على قربها من مركز الثقل. لو المركز في النص بالظبط، الأربع مراوح بيشيلوا بالتساوي. ولو المركز اتحرك ناحية الأمام، المراوح الأمامية بتبقى أقرب للتقلة فبتشيل أكتر، والخلفية بتشيل أقل، لأن الطيارة لازم تتزن حول مركزها. تخيل أربعة بيشيلوا كنبة: اللي واقف جنب التقلة بيشيل أكتر من اللي واقف على الطرف، مع إن الاتنين شايلين نفس الكنبة.\n\n«إزاحة المركز للأمام» هي المسافة بين مركز الثقل ومنتصف الهيكل. و«حصة الأمامية من الربع» رقم بيقول المروحة الأمامية شايلة كام في المية من نصيبها العادل، ولو عدّى {130} في المية معناها إنها قربت من أقصاها.\n\nعلى الشاشة الكتلة {2} كجم والإزاحة {4} سنتيمتر والمسافة بين المراوح {0.35} متر. كل مروحة أمامية بتشيل {6.02} نيوتن، وكل مروحة خلفية {3.78} نيوتن، والفرق بينهم {11.4} في المية من الوزن. وحصة الأمامية {123} في المئة من الربع، يعني فوق نصيبها العادل. جرّب تزوّد الإزاحة لـ {0.1} متر: الفرق يكبر، والأمامية تقرب من حدها.\n\nالفايدة خارج الدرس إن الرقم ده هو اللي بيفسر ليه الطيارة بتفقد قدرتها على الميل في اتجاه واحد لما تكون محمّلة بشكل غير متوازن: المراوح اللي شايلة أكتر أصلاً مش هتلاقي فايض تزوّد بيه. وده كمان اللي بيخلي الطيار يحس إن الطيارة «بترفض» تلف ناحية معينة."," Each rotor carries a share of the weight, and the size of that share depends on how close it is to the centre of gravity. With the centre exactly in the middle the four rotors share equally. Move the centre forward and the front rotors are closer to the load, so they carry more while the rear carry less, because the aircraft must balance around its own centre. Picture four people carrying a sofa: the one standing next to the heavy end carries more than the one at the far end, though they lift the same sofa.\n\nForward offset is the distance between the centre of gravity and the frame midpoint. The front share of a quarter says what percentage of its fair share a front rotor carries, and past 130 percent it is near its limit.\n\nOn the screen mass is 2 kg, the offset is 4 centimetres and rotor spacing is 0.35 metres. Each front rotor carries 6.02 newtons and each rear rotor 3.78, a gap of 11.4 percent of the weight. The front share is 123 percent of a quarter, above its fair share. Push the offset to 0.1 metres and the gap grows and the front rotors approach their limit.\n\nWhy it matters outside the classroom: this explains why an unevenly loaded aircraft loses pitch authority on one side. The rotors already carrying more have no surplus to add. It is also why a pilot feels the aircraft refuses to turn one way."],
eq:'T_front = W·(0.5 + x/L)\nT_rear = W·(0.5 − x/L)',
legend:'x offset of CG forward of centre [m] · L rotor spacing [m]',
params:[{k:'m',l:['الكتلة','Mass'],u:'kg',min:0.3,max:20,step:0.1,def:2.0},
        {k:'x',l:['إزاحة المركز للأمام','CG offset forward'],u:'m',min:-0.15,max:0.15,step:0.005,def:0.04,d:3},
        {k:'L',l:['المسافة بين المراوح','Rotor spacing'],u:'m',min:0.2,max:1.2,step:0.01,def:0.35,d:2}],
calc:function(p){var W=p.m*9.80665, f=W*(0.5+p.x/p.L)/2, r=W*(0.5-p.x/p.L)/2;
  return {front:f,rear:r,diff:(f-r)/W*100,fracF:f/(W/4)*100,over:Math.max(f,r)>W/4*1.3?1:0};},
tiles:[{k:'front',l:['دفع كل مروحة أمامية','Each front rotor'],u:'N',d:2},{k:'rear',l:['دفع كل مروحة خلفية','Each rear rotor'],u:'N',d:2},
       {k:'diff',l:['الفرق بينهما','Difference'],u:'%',d:1},{k:'fracF',l:['حصة الأمامية من الربع','Front share of a quarter'],u:'%',d:0}],
draw:function(g,p,r){
  g.clear();
  var cx=g.W*0.5, cy=g.H*0.45, arm=Math.min(g.W*0.15,100);
  g.quad(cx,cy,arm,{rot:0,rr:arm*0.5,heading:true});
  var vals=[r.front,r.front,r.rear,r.rear], pos=[[-1,-1],[1,-1],[1,1],[-1,1]];
  vals.forEach(function(v,i){
    var x=cx+pos[i][0]*arm, y=cy+pos[i][1]*arm;
    var h=30+v*4;
    g.arrow(x,y,x,y-h,{color:v>p.m*9.80665/4?g.c.warm:g.c.acc,w:2.4,head:8});
    g.num(x,y-h-12,v,'N',{size:11,color:g.c.dim,d:1});
  });
  g.dimline(cx-arm,cy+arm*1.7,cy+arm*1.7,arm*2,g.t(['L','L'])+' '+p.L.toFixed(2)+' m',g.c.dim);
},
take:['إزاحة {4} سنتيمترات للأمام تجعل المراوح الأمامية تحمل نحو {59} في المئة أكثر من الخلفية. الفرق يستهلك هامش التحكم قبل أن تبدأ المناورة.','A 4 cm forward shift makes the front rotors carry about 59 percent more than the rear. That difference eats control margin before you manoeuvre.'],
simp:['التوزيع ثابت، والمراوح كلها بنفس المنحنى، ولا حساب لاستجابة التحكم.','Static distribution with identical rotors and no control response.'],
src:'Moment balance about the lateral axis; the same relation appears in multirotor CG tuning guides.'});
