S({id:91,cat:'ops',
t:['فحص ما قبل الطيران','The pre-flight check'],
cap:['بنود الفحص وزمنها: ما يُنسى عادة هو الأغلى.','Checklist items and their time; the ones skipped are the expensive ones.'],
idea:['الفحص ليس إجراءً شكليًا. معظم الأعطال التي تُسقط طائرة كانت مرئية قبل الإقلاع: مروحة مشقوقة، بطارية منتفخة، أو مسار غير محمّل. الفحص يكلّف دقائق ويوفر الطائرة.','The check is not a formality. Most failures that down an aircraft were visible before take-off: a cracked prop, a swollen pack, a route not loaded. The check costs minutes and saves the aircraft.'],
plain:["الفحص قبل الطيران مش إجراء شكلي بيملا وقت، هو أرخص تأمين على الطيارة. معظم الأعطال اللي بتسقط طيارة كانت بتبان قبل الإقلاع: مروحة مشقوقة، بطارية منتفخة، أو مسار مش متحمّل على الجهاز. والفحص بيكلف دقايق، والطيارة بتكلف أضعاف. تخيل إنك بتراجع فرامل عربية قبل مشوار طويل: خمس دقايق في الجراج، أو حادثة على الطريق.\n\n«البند» هو كل حاجة بتتأكد منها: المراوح، البطارية، الاتصال، المسار، الإضاءة. و«زمن الفحص» هو مجموع أزمنة البنود. و«حصة الفحص» هي نسبة زمن الفحص من الزمن الكلي، وهي الرقم اللي بيقنعك إن الفحص مش رفاهية.\n\nعلى الشاشة {14} بندًا بعشرين ثانية للبند، فزمن الفحص = {14 × 20 ÷ 60} = {4.7} دقيقة. مع {15} دقيقة طيران، الزمن الكلي {19.7} دقيقة، وحصة الفحص {24} في المية. جرّب تزوّد عدد البنود لـ {30}: الفحص ياخد {10} دقايق، يعني ثلث الزمن الكلي.\n\nالفايدة خارج الدرس إن الرقم ده بيغير طريقة شغلك: الفحص بيبقى جزء من المهمة مش وقفة قبلها. والفرق بين فريق بيفحص وفريق بيستعجل بيبان مش في يوم، بيبان في الشهر: فريق بيخسر طيارة كل شهور وفريق بيطير بنفس الطيارة سنين."," The pre-flight check is not a formality to fill time, it is the cheapest insurance on the aircraft. Most failures that bring one down were visible before take-off: a cracked prop, a swollen pack, a route not loaded on the device. The check costs minutes and the aircraft costs far more. Picture checking the brakes before a long drive: five minutes in the garage, or an accident on the road.\n\nAn item is each thing you confirm: props, battery, link, route, lighting. Check time is the sum of the items. Check share is its portion of total time, the number that shows the check is not a luxury.\n\nOn the screen there are 14 items at twenty seconds each, so check time is 14 times 20 divided by 60, which is 4.7 minutes. With a 15 minute flight the total is 19.7 minutes and the check share is 24 percent. Raise the items to 30 and the check takes 10 minutes, a third of the whole.\n\nWhy it matters outside the classroom: this changes how you work, making the check part of the mission rather than a pause before it. The difference between a team that checks and one that rushes does not show in a day, it shows in a month: one loses an aircraft every few months, the other flies the same one for years."],
eq:'t_check = Σ t_i\nt_total = t_check + t_flight',
legend:'times in minutes',
params:[{k:'items',l:['عدد البنود','Checklist items'],u:'',min:5,max:40,step:1,def:14},
        {k:'per',l:['زمن البند','Time per item'],u:'s',min:5,max:60,step:5,def:20},
        {k:'tf',l:['زمن الطيران','Flight time'],u:'min',min:3,max:40,step:1,def:15}],
calc:function(p){var tc=p.items*p.per/60;return {tc:tc,total:tc+p.tf,pct:tc/(tc+p.tf)*100,items:p.items};},
tiles:[{k:'tc',l:['زمن الفحص','Check time'],u:'min',d:1},{k:'total',l:['الزمن الكلي','Total time'],u:'min',d:1},
       {k:'pct',l:['حصة الفحص','Check share'],u:'%',d:0},{k:'items',l:['البنود','Items'],u:'',d:0}],
draw:function(g,p,r){
  g.clear();
  var y0=g.H*0.2, hh=Math.min(22,(g.H*0.62)/p.items);
  for(var i=0;i<p.items;i++){
    var y=y0+i*hh;
    g.box(g.W*0.1,y,g.W*0.8,hh-3,{fill:i%2?'rgba(99,179,237,.07)':'rgba(63,208,196,.07)',stroke:'#243349',r:2});
    g.text(g.W*0.13,y+(hh-3)/2,'☐',{align:'left',size:Math.min(14,hh),color:g.c.dim});
  }
  g.text(g.W/2,g.H-14,g.t(['الفحص','check'])+' '+r.tc.toFixed(1)+' min  ·  '+g.t(['الطيران','flight'])+' '+p.tf+' min',{size:12,color:g.c.dim});
},
take:['{14} بندًا بعشرين ثانية للبند تعني خمس دقائق فحص مقابل ربع ساعة طيران. لو أسقطت بندًا واحدًا فقطعت مروحة، خسرت الطائرة كلها.','Fourteen items at twenty seconds each is five minutes against a fifteen minute flight. Skipping one item for a cracked prop can cost the whole aircraft.'],
simp:['البنود متساوية في الزمن، ولا حساب للبنود التي تحتاج أدوات أو قياسات.','Equal time per item, ignoring checks that need tools or measurements.'],
src:'Pre-flight checklist practice from UAV operating manuals and manned-aviation checklist discipline (FAA AC 120-71 on normal checklists).'});
