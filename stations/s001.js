S({id:1,cat:'flight',
t:['الوزن والدفع المطلوب للتحويم','Weight and the thrust needed to hover'],
cap:['سهم الوزن لأسفل وسهام الدفع لأعلى؛ أطوالها من القيم المحسوبة.','Weight arrow down, thrust arrows up; lengths come from the computed values.'],
idea:['الطائرة تثبت في الهواء حين يتساوى الدفع الكلي مع الوزن. الوزن هو الكتلة مضروبة في عجلة الجاذبية، والدفع يتوزّع على عدد المراوح. على القمر نفس الكتلة تحتاج دفعًا أقل، لأن الجاذبية أضعف.','A drone holds altitude when total thrust equals its weight. Weight is mass times gravitational acceleration, and thrust is shared across the rotors. The same mass needs less thrust on the Moon because gravity there is weaker.'],
plain:["الدرون ما بيطيرش لأن المروحة بتضرب الهوا، هو بيطير لأن المروحة بتدفع الهوا لتحت والهوا بيرد عليها بقوة لفوق. القوة اللي الهوا بيرد بيها اسمها الدفع، ولازم تساوي وزن الطيارة بالظبط عشان تفضل واقفة في مكانها من غير ما تطلع ولا تنزل. زي واحد شايل شنطة تقيلة بإيد واحدة: طول ما هو شايلها بنفس قوتها هي مش هتنزل، وأول ما إيده تضعف الشنطة تبدأ تنزل.\n\nخد بالك من كلمتين مختلفتين. الكتلة هي كمية المادة بالكيلوجرام، وبتفضل زي ما هي في أي مكان في الكون. أما الوزن فهو القوة اللي الجاذبية بتشد بيها الكتلة، ووحدته النيوتن، وده اللي بيتغير لو رحت مكان جاذبيته مختلفة. عجلة الجاذبية معناها قوة الشد لكل كيلوجرام، وعندنا على سطح الأرض حوالي {9.81}. والدفع مش بيتحمّله موتور واحد، بيتوزع على عدد المراوح، فكل مروحة بتشيل نصيبها بس.\n\nتعالى نحسبها مع بعض. الكتلة في الشاشة {2} كيلوجرام، إذن الوزن = {2 × 9.81 = 19.62} نيوتن، وده الرقم اللي في مربع الوزن. وعندنا {4} مراوح، فكل مروحة بتدفع {19.62 ÷ 4 = 4.91} نيوتن، وده اللي في مربع الدفع لكل مروحة. المربعين التانيين مش أرقام جديدة، هما نفس الوزن بوحدتين تانيين: {19.62} نيوتن تعادل {2} كيلوجرام-قوة، وتساوي حوالي {4.41} رطل. جرّب تنزّل عجلة الجاذبية لـ {1.6} كأنك على القمر: هتلاقي الوزن نزل لوحده من غير ما تلمس الكتلة خالص.\n\nالفايدة خارج الدرس إن الرقم ده أول حاجة المهندس بيحسبها قبل ما يختار الموتور، لأنه هو اللي بيقول لكل مروحة كام نيوتن لازم تنتج. ولو الدفع الكلي أقل من الوزن، الطيارة مش هتقلع مهما كان شكلها حلو أو غالي."," A drone does not fly because the propeller beats the air. It flies because the propeller pushes air down and the air pushes back up. That upward push is called thrust, and to sit still in the air it has to equal the aircraft's weight exactly. Think of holding a heavy suitcase with one hand: as long as you hold it with the same force it stays put, and the moment your arm weakens it starts to sink.\n\nTwo words get mixed up all the time. Mass is how much material there is, in kilograms, and it stays the same wherever you go. Weight is the force gravity pulls that mass with, measured in newtons, and that is what changes if you move somewhere with different gravity. The gravitational acceleration is simply that pull per kilogram, about 9.81 on Earth. And the total thrust is not carried by one motor: it is shared across the rotors, so each one carries only its share.\n\nHere is the arithmetic with the numbers on screen. Mass is 2 kg, so weight is 2 times 9.81, which is 19.62 newtons, the figure in the weight tile. With 4 rotors, each rotor pushes 19.62 divided by 4, about 4.91 newtons, the figure in the thrust-per-rotor tile. The other two tiles are not new results, they are the same weight in other units: 19.62 newtons is 2 kilogram-force, and about 4.41 pounds. Slide gravity down to 1.6 as if you were on the Moon and the weight falls on its own, without touching the mass.\n\nWhy it matters outside the classroom: this is the first number an engineer computes before choosing a motor, because it says how many newtons each rotor must produce. If total thrust is below the weight, the aircraft never leaves the ground, however good it looks."],
eq:'T = m · g\nT_rotor = T / n',
legend:'T total thrust [N] · m mass [kg] · g gravity [m/s²] · n rotors',
params:[{k:'m',l:['الكتلة','Mass'],u:'kg',min:0.3,max:25,step:0.1,def:2.0},
        {k:'g',l:['عجلة الجاذبية','Gravity'],u:'m/s²',min:1.6,max:9.81,step:0.01,def:9.81,d:2},
        {k:'n',l:['عدد المراوح','Rotors'],u:'',min:3,max:8,step:1,def:4}],
calc:function(p){var W=p.m*p.g;return {W:W,Tr:W/p.n,kgf:W/9.80665,Wlb:W*0.2248};},
tiles:[{k:'W',l:['الوزن','Weight'],u:'N',d:2},{k:'Tr',l:['الدفع لكل مروحة','Thrust per rotor'],u:'N',d:2},
       {k:'kgf',l:['ما يعادله بالكيلوجرام-قوة','Equivalent in kgf'],u:'kgf',d:2},{k:'Wlb',l:['الوزن بالرطل','Weight in pounds'],u:'lb',d:2}],
draw:function(g,p,r){
  g.clear();
  var cx=g.W*0.5, cy=g.H*0.52, arm=Math.min(g.W*0.16,110);
  g.quad(cx,cy,arm,{rot:0,heading:false});
  var sc=Math.min(110,Math.max(34,r.W*3.2));
  var y0=cy+arm*1.25;
  g.arrow(cx,y0,cx,y0+sc,{color:g.c.warm,w:3,head:11});
  g.text(cx,y0+sc+16,g.t(['الوزن','Weight']),{size:12,color:g.c.warm});
  g.num(cx+8,y0+sc*0.55,r.W,'N',{align:'left',size:12,color:g.c.warm,d:1});
  for(var i=0;i<4;i++){
    var dx=(i<2?-1:1)*arm, dy=(i%2===0?-1:1)*arm;
    g.arrow(cx+dx,cy+dy,cx+dx,cy+dy-sc,{color:g.c.acc,w:2.4,head:9});
  }
  g.tag(g.W-18,26,g.t(['الدفع لكل مروحة','thrust per rotor'])+': '+(r.Tr).toFixed(1)+' N',{align:'right',size:11.5});
},
take:['كل كيلوجرام يحتاج نحو {9.81} نيوتن على الأرض، وربع هذا لكل مروحة في طائرة رباعية. هذا الرقم أول ما يحدد اختيار المحركات.','Every kilogram needs about 9.81 newtons on Earth, a quarter of that per rotor on a quad. This number is the first thing that sets the motor choice.'],
simp:['الهواء ساكن، والدفع عمودي تمامًا، والمراوح الأربع متساوية. لا ميل ولا رياح ولا فقد في الهيكل.','Still air, thrust perfectly vertical, four equal rotors. No tilt, no wind, no frame losses.'],
src:'FAA, Pilot Handbook of Aeronautical Knowledge (FAA-H-8083-25B), ch. 4 "Principles of Flight"; Newton second law.',
});
