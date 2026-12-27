S({id:98,cat:'ops',
t:['تكلفة الساعة الطيران','Cost per flight hour'],
cap:['مكونات التكلفة لكل ساعة: بطاريات ومراوح وصيانة.','Cost components per hour: batteries, props and maintenance.'],
idea:['التكلفة الحقيقية ليست سعر الطائرة مقسومًا على سنوات. هي البطاريات والمراوح والأعطال مقسومة على ساعات الطيران الفعلية. الطائرة التي تطير قليلًا تكلف أكثر لكل ساعة.','Real cost is not the aircraft price spread over years. It is batteries, props and failures divided by actual flight hours. An aircraft that flies little costs more per hour.'],
plain:["التكلفة الحقيقية للساعة الطيران مش سعر الطيارة مقسوم على سنوات. الطيارة نفسها بتعيش سنين، لكن البطاريات والمراوح بتستهلك، والصيانة بتتكلف. الحساب الصح هو إنك تجمع تكلفة كل مكوّن مقسومة على عمره بالساعات، وتقسم على ساعات الطيران الفعلية. تخيل عربية قديمة: تمنها رخيص، لكن مصروفها الشهري هو اللي بيحدد إذا كانت اقتصادية ولا لأ.\n\n«تكلفة الساعة» هي مجموع تكاليف المكونات لكل ساعة. و«العمر بالساعات» بيجي من عدد الدورات مضروب في زمن كل رحلة. و«حصة البطاريات» بتوضح هل البطارية هي البند الأغلى ولا الصيانة.\n\nعلى الشاشة بطارية {80} تعيش {75} ساعة، أي {1.07} في الساعة، ومراوح {20} تعيش {50} ساعة، أي {0.40}، وصيانة {15} في الساعة. الإجمالي {16.5} في الساعة، والصيانة هي الحصة الكبرى. جرّب تنزّل الصيانة لـ {1}: الإجمالي ينزل لـ {2.5}، وحصة البطاريات تطلع لـ {43} في المية.\n\nالفايدة خارج الدرس إن الرقم ده هو اللي بيحدد سعر ساعتك في السوق. لو بتقدم خدمة تصوير، والتكلفة الحقيقية {16} في الساعة، وسعرك {10}، إنت بتخسر وإنت شغال. والرقم ده كمان بيقوللك فين تحسّن: لو البطاريات هي الأغلى، اشتر بطارية أطول عمرًا، ولو الصيانة، غيّر طريقة التشغيل."," The real cost of a flight hour is not the aircraft price spread over years. The airframe lasts years, but batteries and props wear out and maintenance costs money. The right sum is each component's cost divided by its life in hours, added up and spread over actual flight hours. Picture an old car: cheap to buy, but its monthly running cost decides whether it is economical.\n\nCost per hour is the sum of component costs per hour. Life in hours comes from cycle count times flight duration. The battery share shows whether the pack or maintenance is the bigger line.\n\nOn the screen an 80 pack lasting 75 hours is 1.07 per hour, 20 props lasting 50 hours is 0.40, and maintenance is 15 per hour. The total is 16.5 per hour with maintenance dominating. Cut maintenance to 1 and the total falls to 2.5 with batteries at 43 percent.\n\nWhy it matters outside the classroom: this sets your hourly price. If you sell filming and the real cost is 16 per hour while you charge 10, you lose money while working. The same number shows where to improve: if batteries dominate, buy a longer lived pack, and if maintenance does, change how you operate."],
eq:'cost/h = Σ(component cost / component life hours)',
legend:'life hours from cycle life and component wear',
params:[{k:'pack',l:['سعر البطارية','Battery price'],u:'',min:20,max:400,step:10,def:80},
        {k:'packH',l:['عمر البطارية بالساعات','Battery life in hours'],u:'h',min:20,max:600,step:10,def:75},
        {k:'props',l:['سعر طقم المراوح','Prop set price'],u:'',min:5,max:80,step:5,def:20},
        {k:'propH',l:['عمر المراوح','Prop life'],u:'h',min:10,max:300,step:10,def:50},
        {k:'maint',l:['صيانة لكل ساعة','Maintenance per hour'],u:'',min:0,max:100,step:5,def:15}],
calc:function(p){var b=p.pack/p.packH, pr=p.props/p.propH;
  return {b:b,pr:pr,total:b+pr+p.maint,share:b/(b+pr+p.maint)*100};},
tiles:[{k:'b',l:['البطاريات','Batteries'],u:'/h',d:2},{k:'pr',l:['المراوح','Props'],u:'/h',d:2},
       {k:'total',l:['الإجمالي','Total'],u:'/h',d:2},{k:'share',l:['حصة البطاريات','Battery share'],u:'%',d:0}],
draw:function(g,p,r){
  g.clear();
  var parts=[{v:r.b,c:g.c.acc,n:['بطاريات','batteries']},{v:r.pr,c:g.c.warm,n:['مراوح','props']},{v:p.maint,c:g.c.purple,n:['صيانة','maintenance']}];
  var y0=g.H*0.34, w=g.W*0.84, x0=g.W*0.08, x=x0, h=50;
  parts.forEach(function(it){var ww=w*it.v/r.total;
    g.box(x,y0,Math.max(ww,2),h,{fill:it.c+'44',stroke:it.c,r:3});
    if(ww>70)g.num(x+ww/2,y0+h/2,it.v,'',{color:it.c,d:2,size:12});
    g.text(x+ww/2,y0+h+20,g.t(it.n),{size:11,color:g.c.dim});x+=ww;});
  g.text(g.W/2,y0-24,g.t(['التكلفة لكل ساعة طيران','cost per flight hour'])+' '+r.total.toFixed(2),{size:14,color:g.c.txt});
},
take:['بطارية {80} تعيش {75} ساعة ومراوح {20} تعيش {50} ساعة وصيانة {15} لكل ساعة تعطي نحو {16.5} لكل ساعة، والصيانة هي الحصة الكبرى. لو نزلت الصيانة لـ {1} في الساعة، الإجمالي ينزل لـ {2.5} والبطاريات تبقى نحو {43} في المئة.','An 80 pack lasting 75 hours, 20 props lasting 50 hours and 15 of maintenance per hour give about 16.5 per hour, with maintenance dominating. Cut maintenance to 1 per hour and the total falls to 2.5, with batteries at about 43 percent.'],
simp:['التكاليف ثابتة ولا تشمل سعر الطائرة ولا الإهلاك ولا وقت المُشغّل.','Fixed component costs excluding the aircraft price, depreciation and operator time.'],
src:'Cost-per-hour accounting from UAV operating cost models; cycle life and prop wear intervals from manufacturer recommendations.'});
