S({id:83,cat:'rules',
t:['حد الارتفاع: 400 قدم','The altitude limit: 400 feet'],
cap:['الارتفاع المسموح مقابل ما تطلبه المهمة، مع التحويل إلى أمتار.','The permitted altitude against what the mission asks, converted to metres.'],
idea:['قاعدة {400} قدم هي الحد الأشهر في لوائح الدرون المدني. لكن الحد مرتبط بالأرض لا بمستوى البحر، ولذلك في منطقة مرتفعة يختلف الارتفاع الفعلي عن قراءة الجهاز.','The 400 foot limit is the best known rule in civil drone regulation. It is measured above the ground, not above sea level, so on high terrain the real clearance differs from the instrument reading.'],
plain:["قاعدة الأربعمية قدم هي أشهر رقم في لوائح الدرون المدني، وهي بتقيس الارتفاع عن الأرض اللي تحتها، مش عن سطح البحر. المعنى إنك لو طاير فوق جبل، الحد بيتحرك معاك لفوق. والفرق ده مهم لأن الجهاز بيقيس الارتفاع بطريقته، وإنت لازم تعرف إنت بتبعد عن الأرض قد إيه فعلاً. تخيل إن فيه سقف زجاجي على ارتفاع ثابت فوق المكان اللي إنت واقف فيه، وبيمشي معاك زي ما تمشي.\n\n«فوق مستوى الأرض» يعني الارتفاع عن السطح اللي تحته مباشرة. و«فوق سطح البحر» هو الارتفاع المطلق، وهو اللي الخرايط والرادار بيستخدموه. والحد بالأمتار {121.9} متر، وده تحويل الـ{400} قدم.\n\nعلى الشاشة المهمة عايزة {90} متر، والعائق {20} متر، والأرض على {50} متر عن سطح البحر. الحد {121.9} متر فوق الأرض، فالمسافة تحت الحد {101.9} متر، والحالة {1}، يعني المهمة جوه الحد. والارتفاع عن سطح البحر يبقى {140} متر. جرّب تطلب {150} متر: الحالة تنقلب لـ {0}، والزيادة {28} متر فوق الحد.\n\nالفايدة خارج الدرس إن الرقم ده هو اللي بيمنع مخالفة من غير ما تقصد: طيار واقف على تلة وطاير على {100} متر فوق سطح البحر ممكن يبقى قريب جدًا من الأرض اللي جنبه، أو العكس. عشان كده الدرونات الحديثة بتحسب الارتفاع عن الأرض من حساسات سفلية، مش من البارومتر."," The four hundred foot rule is the most famous number in civil drone regulation, and it measures height above the ground beneath, not above sea level. That means flying over a hill moves the ceiling with you. The difference matters because the aircraft measures altitude its own way, and you need to know your real clearance. Picture a glass ceiling at a fixed height above wherever you are standing, moving with you as you walk.\n\nAbove ground level means height over the surface directly below. Above sea level is absolute altitude, which maps and radar use. The limit in metres is 121.9, the conversion of 400 feet.\n\nOn the screen the mission wants 90 metres, the obstacle is 20 metres and the ground sits 50 metres above sea level. The limit is 121.9 metres above ground, so room under it is 101.9 metres, the state is 1, and the mission fits. Altitude above sea level becomes 140 metres. Ask for 150 metres and the state flips to 0, 28 metres over the limit.\n\nWhy it matters outside the classroom: this prevents accidental violations. A pilot standing on a hill flying at 100 metres above sea level may be very close to the ground beside them, or the opposite. That is why modern drones measure height above ground with downward sensors rather than a barometer."],
eq:'h_max = 400 ft = 121.9 m AGL\nh_clearance = h_max − obstacle',
legend:'AGL above ground level; 1 ft = 0.3048 m',
params:[{k:'task',l:['الارتفاع المطلوب للمهمة','Mission altitude wanted'],u:'m',min:5,max:200,step:1,def:90},
        {k:'ob',l:['ارتفاع العائق','Obstacle height'],u:'m',min:0,max:80,step:1,def:20},
        {k:'ground',l:['ارتفاع الأرض عن سطح البحر','Ground elevation'],u:'m',min:0,max:2000,step:10,def:50}],
calc:function(p){var lim=121.92, clear=lim-p.ob;
  return {lim:lim,ft:400,clear:clear,ok:p.task<=lim?1:0,msl:p.ground+p.task,over:p.task-lim};},
tiles:[{k:'lim',l:['الحد بالأمتار','Limit in metres'],u:'m',d:1},{k:'clear',l:['المسافة تحت الحد','Room under the limit'],u:'m',d:1},
       {k:'msl',l:['الارتفاع عن سطح البحر','Altitude above sea level'],u:'m',d:0},{k:'ok',l:['الحالة','State'],u:'',d:0,fmt:'text'}],
draw:function(g,p,r){
  g.clear();
  var base=g.H*0.82, x0=g.W*0.12, x1=g.W*0.88;
  g.line([[x0,base],[x1,base]],g.c.ok,3);
  g.text(x0+6,base+16,g.t(['الأرض','ground']),{align:'left',size:11,color:g.c.ok});
  var ylim=base-g.H*0.6;
  g.hline(x0,x1,ylim,g.c.red,[6,5]);
  g.text(x1,ylim-12,'400 ft = 121.9 m',{align:'right',size:11.5,color:g.c.red});
  var ytask=base-g.H*0.6*p.task/121.92;
  g.hline(x0,x1,ytask,g.c.acc,[3,4]);
  g.text(x1,ytask-10,g.t(['المهمة','mission'])+' '+p.task+' m',{align:'right',size:11,color:g.c.acc});
  var yob=base-g.H*0.6*p.ob/121.92;
  g.box(x0+g.W*0.12,yob,g.W*0.06,base-yob,{fill:'rgba(143,163,189,.18)',stroke:g.c.dim,r:2});
  g.text(x0+g.W*0.15,yob-10,g.t(['عائق','obstacle']),{size:10.5,color:g.c.dim});
},
take:['الحد {400} قدم يساوي {121.9} مترًا فوق الأرض. في أرض بارتفاع {50} مترًا عن سطح البحر يصبح الحد {172} مترًا فوق سطح البحر، والقراءة البارومترية تختلف.','The 400 ft limit is 121.9 m above ground. Over ground 50 m above sea level the limit is 172 m above sea level, and the barometric reading differs.'],
simp:['الحد ثابت في كل الولايات القضائية، وهو ليس كذلك: بعض الدول تسمح بحدود مختلفة وبعض المطارات تفرض حدودًا أدنى.','The limit assumed the same everywhere, which it is not: some countries allow different limits and airports impose lower ones.'],
src:'FAA 14 CFR 107.51(b) (400 ft AGL) and 107.51(d) (400 ft within 400 ft of a structure); metric conversion exact. Verify the current rule text before flying.'});
