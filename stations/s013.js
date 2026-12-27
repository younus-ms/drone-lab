S({id:13,cat:'thrust',
t:['سلسلة الكفاءة: من البطارية إلى الدفع','Efficiency chain from battery to thrust'],
cap:['كل مرحلة تفقد جزءًا؛ الشريط يبين أين تذهب الطاقة الكهربائية.','Each stage loses a share; the bar shows where the electrical energy goes.'],
idea:['الكهرباء تمر بأربع مراحل: منظم السرعة، المحرك، ثم المروحة. كل مرحلة لها كفاءتها، والكفاءة الكلية حاصل ضربها. خسارة {5}% في كل مرحلة تعني خسارة {15}% في النهاية.','Power passes through four stages: ESC, motor, then rotor. Each has its own efficiency and the total is their product. Losing 5 percent at each stage loses about 15 percent overall.'],
plain:["من البطارية لحد الدفع فيه طريق طويل، وكل محطة على الطريق بتاخد جزء. الكهرباء بتعدي على منظم السرعة (اللي بيحدد سرعة الموتور)، وبعدها الموتور نفسه، وأخيرًا المروحة. كل واحد فيهم له كفاءة، يعني نسبة اللي بيطلع منه لللي بيدخل فيه، والكفاءة الكلية هي حاصل ضرب الثلاثة. خسارة صغيرة في كل مرحلة بتتجمع لخسارة كبيرة في النهاية، زي ما تسرب مية من تلات حنفيات صغيرة في طريقها للحنفية الكبيرة: كل تسريب لوحده بسيط، والمية اللي توصل قليلة.\n\n«الكفاءة» رقم بين صفر وواحد، فـ {0.9} معناها إن تسعين في المية من الطاقة بتوصل والباقي بيتحول حرارة. و«القدرة المثالية» هي الحد النظري اللي حسبناه في المحطة الرابعة، و«القدرة من البطارية» هي اللي بتدفعها فعلاً.\n\nعلى الشاشة: القدرة المثالية {130} واط، وكفاءة المروحة {0.7} والمحرك {0.85} والمنظم {0.95}. الكفاءة الكلية = {0.7 × 0.85 × 0.95} = {0.565}، يعني حوالي {57} في المية. القدرة من البطارية = {130 ÷ 0.565} = {231} واط، والفقد {100} واط، أي {43} في المية. والشريط الملوّن بيقسّم الـ{100} واط لفقد المروحة والمحرك والمنظم. جرّب تحسّن المحرك لـ {0.92} وشوف الشريط بيتغير إزاي.\n\nالفايدة خارج الدرس إن الرقم ده بيفسر ليه البطارية بتسخن والطيارة بتحس بإيدك سخنة بعد الطيران، وليه تحسين بسيط في المنظم أو المحرك بيطوّل الرحلة من غير ما تلمس البطارية. وهو كمان اللي بيخليك تشتري موتور غالي بدل رخيص بنفس الأرقام المكتوبة."," From the battery to actual thrust there is a long path, and every stop on it takes a share. Electricity passes through the speed controller, then the motor, then the rotor. Each has an efficiency, meaning the fraction of what goes in that comes out, and the overall efficiency is the product of the three. Small losses at each stage add up to a big loss at the end, like water leaking from three small taps along a pipe: each leak looks minor, and what arrives is little.\n\nEfficiency is a number between zero and one, so 0.9 means ninety percent of the energy gets through and the rest becomes heat. Ideal power is the theoretical floor computed in station 4, and the power from the battery is what you actually pay.\n\nOn the screen ideal power is 130 watts, rotor efficiency 0.7, motor 0.85 and controller 0.95. Overall efficiency is 0.7 times 0.85 times 0.95, which is 0.565, about 57 percent. Power drawn from the battery is 130 divided by 0.565, about 231 watts, so the loss is 100 watts, or 43 percent. The coloured bar splits those 100 watts into rotor, motor and controller losses. Improve the motor to 0.92 and watch the bar change.\n\nWhy it matters outside the classroom: this explains why a battery gets warm and why the aircraft feels hot after a flight, and why a better controller or motor can lengthen a flight without touching the battery. It is also why a more expensive motor beats a cheap one with the same headline numbers."],
eq:'η_total = η_esc · η_motor · FM\nP_in = P_ideal / η_total',
legend:'each efficiency is between 0 and 1',
params:[{k:'m',l:['الكتلة','Mass'],u:'kg',min:0.3,max:25,step:0.1,def:2.0},
        {k:'R',l:['نصف القطر','Radius'],u:'m',min:0.08,max:0.3,step:0.01,def:0.12,d:2},
        {k:'FM',l:['المروحة','Rotor'],u:'',min:0.5,max:0.85,step:0.01,def:0.7,d:2},
        {k:'em',l:['المحرك','Motor'],u:'',min:0.6,max:0.95,step:0.01,def:0.85,d:2},
        {k:'ee',l:['منظم السرعة','ESC'],u:'',min:0.85,max:0.99,step:0.01,def:0.95,d:2}],
calc:function(p){var T=p.m*9.80665,A=4*Math.PI*p.R*p.R,Pi=Math.pow(T,1.5)/Math.sqrt(2*1.225*A);
  var eta=p.FM*p.em*p.ee;return {eta:eta,Pi:Pi,Pin:Pi/eta,loss:Pi/eta-Pi,lossPct:(1-eta)*100};},
tiles:[{k:'eta',l:['الكفاءة الكلية','Total efficiency'],u:'',d:3},{k:'Pi',l:['القدرة المثالية','Ideal power'],u:'W',d:1},
       {k:'Pin',l:['القدرة من البطارية','Power from battery'],u:'W',d:1},{k:'lossPct',l:['الفقد الكلي','Total loss'],u:'%',d:1}],
draw:function(g,p,r){
  g.clear();
  var x0=g.W*0.08, w=g.W*0.84, y0=g.H*0.36, h=52;
  var parts=[{v:r.Pi,c:'#3fd0c4',l:['مفيدة في الهواء','into the air']},
             {v:r.Pi*(1/p.FM-1),c:'#f6ad55',l:['فقد المروحة','rotor loss']},
             {v:r.Pi/(p.FM*p.em)-r.Pi/p.FM,c:'#f687b3',l:['فقد المحرك','motor loss']},
             {v:r.Pin-r.Pi/(p.FM*p.em),c:'#b794f4',l:['فقد المنظم','ESC loss']}];
  var x=x0;
  parts.forEach(function(it){var ww=w*it.v/r.Pin;g.box(x,y0,Math.max(ww,1),h,{fill:it.c+'44',stroke:it.c,r:2});x+=ww;});
  x=x0;
  parts.forEach(function(it){var ww=w*it.v/r.Pin;
    if(ww>60){g.num(x+ww/2,y0+h/2,it.v,'W',{color:it.c,d:0,size:12});}
    g.text(x+ww/2,y0+h+22,g.t(it.l),{size:10.5,color:g.c.dim});x+=ww;});
  g.text(g.W/2,y0-30,g.t(['كل 100 واط من البطارية','of every 100 W from the battery'])+' → '+(r.eta*100).toFixed(0)+' W '+g.t(['في الهواء','in the air']),{size:13,color:g.c.txt});
  g.text(g.W/2,g.H-24,g.t(['الطاقة المفقودة','energy lost'])+' '+r.loss.toFixed(0)+' W  ·  '+g.t(['الكفاءة','efficiency'])+' '+(r.eta*100).toFixed(1)+'%',{size:12,color:g.c.dim});
}
,
take:['الكفاءة الكلية هنا نحو {57} في المئة، أي أن نحو {43} في المئة من طاقة البطارية لا تصبح دفعًا.','Total efficiency here is about 57 percent, so roughly 43 percent of battery energy never becomes thrust.'],
simp:['كل مرحلة بكفاءة ثابتة لا تتغير مع الحمل أو الحرارة. في الواقع كفاءة المحرك تنخفض عند التيار العالي.','Each stage has a fixed efficiency independent of load and temperature. In reality motor efficiency falls at high current.'],
src:'Typical component efficiencies from hobby motor and ESC datasheets (motor 80-90 percent, ESC 95-98 percent); rotor FM from Leishman section 2.5.',
});
