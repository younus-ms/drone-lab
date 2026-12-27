S({id:89,cat:'rules',
t:['التسجيل والهوية الرقمية','Registration and remote identification'],
cap:['حد الوزن الذي يفرض التسجيل، وموقع طائرتك منه.','The mass threshold that requires registration, and where your aircraft sits.'],
idea:['فوق حد وزن معين يجب تسجيل الطائرة وحمل هوية رقمية تبث موقعها. تحت الحد تُعفى في كثير من الدول، وهذا سبب وجود الطائرات الصغيرة.','Above a mass threshold the aircraft must be registered and carry a remote identity broadcasting its position. Below it many countries exempt it, which is why small aircraft exist.'],
plain:["التسجيل والهوية الرقمية مش تعقيد بيروقراطي، هي طريقة عشان أي حد يعرف الطيارة دي بتاعة مين وهي في الهوا. فوق وزن معين، معظم الدول بتطلب تسجيل الطائرة وحمل جهاز يبث الهوية والموقع. والحد الأشهر {250} جرامًا، والفرق بين {249} و{251} جرامًا بيفرق في الورق. تخيل إن وزن شنطة اليد في الطيارة هو اللي بيحدد إذا كانت تطلع معاك ولا لازم تتشحن: فرق بسيط، وقاعدة مختلفة تمامًا.\n\n«وزن الإقلاع» هو اللي بيتقاس، وبيشمل البطارية والكاميرا وأي حاجة مركبة. و«الهوية الرقمية» هي إشارة بتبث رقم التسجيل وموقع الطيارة، وبتقراها أجهزة على الأرض. والحد {250} جرامًا في أوروبا وأمريكا، وبعض الدول عندها حدود تانية.\n\nعلى الشاشة الوزن {249} جرامًا، فالحالة {0}، يعني التسجيل مش مطلوب، وإنت على {99.6} في المية من الحد. جرّب تزوّد الوزن لـ {260}: الحالة تنقلب لـ {1}، والتسجيل يبقى مطلوب. والفرق {11} جرامًا بس، وده وزن كابل.\n\nالفايدة خارج الدرس إن الرقم ده هو اللي بيخلي الشركات بتصمم طائرات على الحد بالظبط: كل جرام بيفرق في الورق والتكلفة. ولو إنت بتركب كاميرا أو بطارية إضافية على طيارة صغيرة، اعرف إنك ممكن تعدي الحد من غير ما تحس، وساعتها إنت مسؤول عن تسجيلها."," Registration and remote identification are not bureaucracy, they are how anyone can tell whose aircraft this is while it is flying. Above a certain mass most countries require registering the aircraft and carrying a device that broadcasts identity and position. The best known threshold is 250 grams, and the gap between 249 and 251 grams changes the paperwork. Picture the cabin bag weight that decides whether it travels with you or has to be checked: a small difference, a completely different rule.\n\nTake-off mass is what counts, and it includes battery, camera and anything fitted. Remote identification is a signal broadcasting the registration number and the aircraft's position, read by receivers on the ground. The 250 gram line applies in Europe and the United States, and some countries use other limits.\n\nOn the screen mass is 249 grams, so the state is 0, registration is not required, and you are at 99.6 percent of the threshold. Raise mass to 260 and the state flips to 1 and registration is required. The difference is 11 grams, the weight of a cable.\n\nWhy it matters outside the classroom: this is why manufacturers design aircraft exactly at the line, because every gram changes paperwork and cost. If you fit a camera or an extra battery to a small aircraft, know that you can cross the threshold without noticing, and then registering it is your responsibility."],
eq:'m ≥ 250 g ⇒ تسجيل + بث هوية',
legend:'EU and US both use 250 g as the lower registration line',
params:[{k:'m',l:['وزن الطائرة','Aircraft mass'],u:'g',min:100,max:2000,step:10,def:249},
        {k:'batt',l:['البطارية','Battery'],u:'g',min:10,max:600,step:5,def:60}],
calc:function(p){var tot=p.m;return {tot:tot,reg:tot>=250?1:0,over:tot-250,pct:tot/250*100};},
tiles:[{k:'tot',l:['الوزن الكلي','Total mass'],u:'g',d:0},{k:'over',l:['فوق الحد','Above the threshold'],u:'g',d:0},
       {k:'reg',l:['التسجيل مطلوب','Registration required'],u:'',d:0,fmt:'text'},{k:'pct',l:['من الحد','Of the threshold'],u:'%',d:0}],
draw:function(g,p,r){
  g.clear();
  var y=g.H*0.55, x0=g.W*0.1, x1=g.W*0.9;
  g.line([[x0,y],[x1,y]],'#3b506e',5);
  var xm=x0+(x1-x0)*Math.min(1,p.m/1000);
  g.line([[x0,y],[xm,y]],p.m>=250?g.c.warm:g.c.ok,5);
  var xt=x0+(x1-x0)*0.25;
  g.vline(xt,y-34,y+34,g.c.red,[5,4]);
  g.text(xt,y-46,'250 g',{size:12,color:g.c.red});
  g.text(xm,y+30,p.m+' g',{size:13,color:p.m>=250?g.c.warm:g.c.ok});
  g.text(g.W/2,g.H-18,p.m>=250?g.t(['تحتاج تسجيلًا وبث هوية','registration and remote ID required']):g.t(['تحت حد التسجيل','below the registration threshold']),{size:12.5,color:p.m>=250?g.c.warm:g.c.ok});
},
take:['{249} جرامًا تحت الحد، و{251} فوقه. الفرق جرامان، والنتيجة تسجيل وبث هوية. لهذا تُصمم الطائرات الصغيرة على الحد بالضبط.','249 g is under the threshold and 251 is over it. Two grams decide registration and a broadcast identity, which is why small drones are designed right at the line.'],
simp:['الوزن الكلي يشمل البطارية، ولا حساب للملحقات ولا لاختلاف الحدود بين الدول.','All-up mass includes the battery, ignoring accessories and differences between countries.'],
src:'EU Regulation 2019/947 and FAA 14 CFR Part 48 registration threshold of 250 g; remote identification under FAA Part 89 (effective 2023). Verify current text before flying.'});
