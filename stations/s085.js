S({id:85,cat:'rules',
t:['مدى الرؤية: 3 أميال','Visual range: 3 statute miles'],
cap:['أقصى مسافة ترى فيها الطائرة مقابل الطقس.','The farthest distance you can see the aircraft against weather.'],
idea:['القاعدة لا تتحدث عن كاميرا، بل عن عينك: يجب أن ترى الطائرة وتحدد اتجاهها بلا مساعدات. ثلاثة أميال هي نحو {4.8} كيلومتر، وهي أبعد بكثير مما تراه معظم الطائرات الصغيرة.','The rule is about your eyes, not the camera: you must see the aircraft and know its direction unaided. Three statute miles is about 4.8 km, far beyond what most small drones can be seen at.'],
plain:["القاعدة الأشهر في الطيران المدني مش عن الكاميرا، هي عن عينك: لازم تشوف الطيارة بعينك المجردة وتقدر تحدد اتجاهها، من غير مناظير ولا شاشة. والحد المكتوب في اللوائح {3} أميال، أي حوالي {4.8} كيلومتر، وهو رقم كبير جدًا مقارنة باللي عينك بتشوفه فعلاً. طيارة صغيرة على مسافة كيلومتر بتبان نقطة صغيرة، ومش هتعرف هي بتروح فين. تخيل إنك بتحاول تشوف صاحبك في زحمة: لو بعيد أوي، مش هتعرف هو بيلف يمين ولا شمال، حتى لو شايفه.\n\n«الحجم الزاوي» هو الزاوية اللي الجسم بيغطيها من عينك، وبيتقاس بالدقيقة القوسية. عين الإنسان بتفرق تفاصيل بحجم دقيقة قوسية واحدة في أحسن الأحوال. والقاعدة العملية إن أي حاجة أقل من دقيقة بتبان نقطة مش شكل.\n\nعلى الشاشة المسافة {500} متر وحجم الطيارة {0.35} متر. الحجم الزاوي = {0.35 ÷ 500 × 206265} = {144} ثانية قوسية، أي {2.4} دقيقة قوسية. والحالة {1}، وإنت على {10} في المية من الحد القانوني. جرّب المسافة {2000} متر: الحجم الزاوي ينزل لـ {0.6} دقيقة، يعني نقطة بالكاد تبان.\n\nالفايدة خارج الدرس إن الرقم ده هو اللي بيخلي الطيار يبص على الطيارة مش على الشاشة. والقاعدة مش بيروقراطية: الطيار اللي مش شايف طيارته مش هيقدر يتفادى طيارة تانية ولا يعرف إنها بتقرب من عائق. وعشان كده الطيران البصري شرط، مش توصية."," The best known rule in civil aviation is not about the camera, it is about your eyes: you must see the aircraft unaided and know its direction, with no binoculars and no screen. The written limit is 3 miles, about 4.8 kilometres, a very large number compared with what your eyes actually manage. A small aircraft a kilometre away is a dot, and you will not know which way it is going. Picture spotting a friend in a crowd: from far enough away you cannot tell which way they are turning, even while you can see them.\n\nAngular size is the angle the object covers from your eye, measured in arcminutes. The human eye resolves detail of about one arcminute at best. The practical rule is that anything under a minute reads as a dot rather than a shape.\n\nOn the screen the distance is 500 metres and the aircraft is 0.35 metres across. Angular size is 0.35 divided by 500, times 206265, which is 144 arcseconds, about 2.4 arcminutes. The state is 1 and you are at 10 percent of the legal limit. Try 2000 metres and angular size falls to 0.6 arcminutes, a dot you can barely see.\n\nWhy it matters outside the classroom: this is why a pilot watches the aircraft rather than the screen. The rule is not bureaucracy: a pilot who cannot see their aircraft cannot avoid another one or notice it approaching an obstacle. Visual line of sight is a condition, not a recommendation."],
eq:'d_vis = 3 SM = 4.83 km\nالحجم الزاوي = D / d',
legend:'SM statute mile = 1609.34 m',
params:[{k:'d',l:['المسافة','Distance'],u:'m',min:50,max:6000,step:50,def:500},
        {k:'size',l:['أكبر بعد للطائرة','Largest dimension'],u:'m',min:0.1,max:1.2,step:0.05,def:0.35,d:2}],
calc:function(p){var ang=p.size/p.d*206265, lim=4828;
  return {ang:ang,angmin:ang/60,lim:lim,ratio:p.d/lim,ok:p.d<lim?1:0};},
tiles:[{k:'ang',l:['الحجم الزاوي','Angular size'],u:'arcsec',d:1},{k:'angmin',l:['بالدقيقة القوسية','In arcminutes'],u:'arcmin',d:2},
       {k:'lim',l:['حد الرؤية القانوني','Legal visual range'],u:'m',d:0},{k:'ratio',l:['من الحد','Of the limit'],u:'%',d:0}],
draw:function(g,p,r){
  g.clear();
  var cx=g.W*0.1, cy=g.H*0.5;
  g.dot(cx,cy,5,g.c.txt);
  g.text(cx,cy-16,g.t(['المُشغّل','pilot']),{size:11,color:g.c.dim});
  g.arrow(cx,cy,g.W*0.9,cy,{color:g.c.dim,w:1.4,head:8});
  var xl=cx+(g.W*0.8)*(4828/6000);
  g.vline(xl,cy-40,cy+40,g.c.red,[5,4]);
  g.text(xl,cy-50,'3 SM',{size:11.5,color:g.c.red});
  var xp=cx+(g.W*0.8)*(p.d/6000);
  g.dot(xp,cy,4,g.c.acc);
  g.text(xp,cy+20,p.d+' m',{size:11,color:g.c.acc});
  g.text(g.W*0.55,g.H-20,g.t(['الحجم الزاوي','angular size'])+' '+r.ang.toFixed(1)+'″',{size:12,color:g.c.dim});
},
take:['طائرة بعرض {35} سنتيمترًا على {500} متر تبدو بحجم {2.4} دقيقة قوسية، أي نقطة. القانون يسمح بثلاثة أميال، لكن الرؤية الفعلية تحدّك قبل القانون.','A 35 cm aircraft at 500 m subtends about 2.4 arcminutes, a dot. The rule allows three miles, but your eyes stop you well before the rule does.'],
simp:['الرؤية تعتمد على الحجم الزاوي فقط، ولا حساب للتباين ولا للإضاءة ولا لخلفية السماء.','Visibility from angular size alone, ignoring contrast, lighting and sky background.'],
src:'FAA 14 CFR 107.31 (visual line of sight) and 107.51(c) (3 statute miles flight visibility). Verify current text before flying.'});
