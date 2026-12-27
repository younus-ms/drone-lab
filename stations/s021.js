S({id:21,cat:'energy',
t:['طاقة البطارية ومدة التحويم','Battery energy and hover time'],
cap:['الطاقة المتاحة مقابل القدرة المسحوبة: زمن التحويم هو المسافة بينهما.','Available energy against power drawn; hover time is the ratio of the two.'],
idea:['الواط-ساعة هي وحدة الطاقة: فولت × أمبير-ساعة. مدة التحويم هي الطاقة القابلة للاستخدام مقسومة على القدرة. لا يمكن استخدام كل الطاقة، لأن خفض الجهد أكثر من اللازم يضر الخلايا.','A watt-hour is the energy unit: volts times amp-hours. Hover time is usable energy divided by power. Not all energy is usable, because pulling the voltage too low damages the cells.'],
plain:["البطارية بتتكتب عليها حاجتين: الفولت والأمبير-ساعة. الفولت هو الضغط، والأمبير-ساعة هي كمية الشحنة اللي تقدر تطلعها. عشان تعرف الطاقة الحقيقية اللي في إيدك، بتضربهم في بعض، والناتج اسمه واط-ساعة، وهو اللي بيحدد مدة الطيران. تخيل تانك مية: الأمبير-ساعة هي حجم التانك، والفولت هو ارتفاع التانك عن الأرض، والواط-ساعة هي الشغل اللي المية تقدر تعمله وهي نازلة. عشان كده بطارية بنفس الحجم على فولت أعلى بتدي طاقة أكتر.\n\n«الطاقة القابلة للاستخدام» هي الجزء اللي مسموح تسحبه بأمان، وبيبقى حوالي {80} في المية، لأن نزول الجهد لآخر مدى بيضر الخلايا. و«القدرة المسحوبة» هي اللي الموتورات بتاخده في اللحظة، ومدة الطيران هي الطاقة مقسومة على القدرة.\n\nعلى الشاشة: {4} خلايا، أي {14.8} فولت، وسعة {5} أمبير-ساعة، فالطاقة = {14.8 × 5} = {74} واط-ساعة، ومنها {59.2} قابلة للاستخدام. لو القدرة {400} واط، فالمدة = {59.2 ÷ 400 × 60} = {8.9} دقيقة. جرّب تزوّد السعة لـ {10} أمبير-ساعة: الطاقة تتضاعف والمدة تتضاعف، بس الوزن يزيد كمان، وهنشوف تأثير ده في محطة البطارية والوزن.\n\nالفايدة خارج الدرس إن الرقم ده هو اللي بيقول للطيار قبل ما يقلع: عندي كام دقيقة فعلية، مش كام دقيقة مكتوبة على العلبة. والفرق بين الرقمين هو اللي بيحدد احتياطي الطاقة اللي لازم يفضل في البطارية عشان ترجع بأمان."," A battery is labelled with two things: volts and amp-hours. Volts are the pressure, amp-hours are how much charge it can deliver. To know the energy you actually hold you multiply them, and the result is watt-hours, which is what sets flight time. Picture a water tank: amp-hours are the tank volume, volts are how high the tank sits, and watt-hours are the work the water can do on the way down. That is why a pack of the same size at higher voltage holds more energy.\n\nUsable energy is the share you may safely draw, about 80 percent, because pushing the voltage to the very end damages cells. Power drawn is what the motors take at that moment, and flight time is energy divided by power.\n\nOn the screen: 4 cells means 14.8 volts, and 5 amp-hours gives 14.8 times 5, which is 74 watt-hours, of which 59.2 are usable. At 400 watts the time is 59.2 divided by 400, times 60, about 8.9 minutes. Set capacity to 10 amp-hours and both energy and time double, but weight rises too, and the battery weight station shows what that does.\n\nWhy it matters outside the classroom: this number tells a pilot before takeoff how many real minutes they have, not the number printed on the box. The gap between the two is what sets the reserve that must stay in the pack to come home safely."],
eq:'E = V · C   [Wh]\nt = E · k_usable / P_hover',
legend:'C capacity [Ah] · k_usable typically 0.8 for Li-ion packs',
params:[{k:'cells',l:['عدد الخلايا','Cells in series'],u:'S',min:2,max:14,step:1,def:4},
        {k:'cap',l:['السعة','Capacity'],u:'Ah',min:1,max:20,step:0.5,def:5},
        {k:'P',l:['قدرة التحويم','Hover power'],u:'W',min:50,max:1200,step:10,def:400},
        {k:'k',l:['الطاقة القابلة للاستخدام','Usable fraction'],u:'',min:0.6,max:0.95,step:0.01,def:0.8,d:2}],
calc:function(p){var V=3.7*p.cells,E=V*p.cap;return {E:E,Eu:E*p.k,t:E*p.k/p.P*60,P:p.P,V:V};},
tiles:[{k:'E',l:['طاقة الحزمة','Pack energy'],u:'Wh',d:1},{k:'Eu',l:['القابلة للاستخدام','Usable energy'],u:'Wh',d:1},
       {k:'t',l:['مدة التحويم','Hover time'],u:'min',d:1},{k:'P',l:['القدرة المسحوبة','Power drawn'],u:'W',d:0}],
draw:function(g,p,r){
  g.clear();
  var cx=g.W*0.5, by=g.H*0.34, bw=Math.min(g.W*0.66,420), bh=46;
  g.box(cx-bw/2,by,bw,bh,{r:8,stroke:'#3b506e'});
  g.ctx.save();g.ctx.fillStyle='rgba(63,208,196,.35)';g.ctx.fillRect(cx-bw/2+3,by+3,(bw-6)*p.k,bh-6);g.ctx.restore();
  g.text(cx,by-16,g.t(['كل الطاقة','all energy'])+' '+r.E.toFixed(1)+' Wh',{size:12,color:g.c.dim});
  g.text(cx,by+bh+18,g.t(['قابل للاستخدام','usable'])+' '+(p.k*100).toFixed(0)+'% = '+r.Eu.toFixed(1)+' Wh',{size:12,color:g.c.acc});
  var hmax=g.H*0.34, base=g.H-34, w=g.W*0.2;
  g.box(cx-w/2,base-hmax*r.t/60,w,hmax*r.t/60,{fill:'rgba(246,173,85,.2)',stroke:g.c.warm});
  g.num(cx,base-hmax*r.t/60-16,r.t,'min',{size:14,color:g.c.warm,d:1});
  g.text(cx,base+14,g.t(['زمن التحويم','hover time']),{size:11.5,color:g.c.dim});
},
take:['حزمة {4}S بسعة {5} أمبير-ساعة تخزن نحو {74} واط-ساعة، وتكفي نحو {9} دقائق على قدرة {400} واط. مضاعفة السعة تضاعف الزمن لكنها تضيف وزنًا.','A 4S 5 Ah pack stores about 74 Wh, enough for roughly 9 minutes at 400 W. Doubling capacity doubles the time but adds weight.'],
simp:['القدرة ثابتة طوال الرحلة والجهد ثابت حتى القطع. الواقع: الجهد يهبط تدريجيًا والقدرة ترتفع قليلًا مع الوزن الثابت.','Power fixed for the whole flight and voltage flat until cutoff. In reality voltage sags and power drifts as the pack drains.'],
src:'Battery energy definition (Wh = V x Ah); usable-depth guidance of 80 percent from Li-ion pack manufacturer datasheets.'});
