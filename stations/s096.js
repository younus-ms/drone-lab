S({id:96,cat:'ops',
t:['الطقس وحدود التشغيل','Weather and operating limits'],
cap:['هامش الريح مقابل قدرة الطائرة، وخط الحد.','Wind margin against aircraft capability, with the limit line.'],
idea:['الريح ليست مشكلة فقط في العودة. كل زيادة في سرعة الريح تقلل الهامش المتاح للمناورة، وعند حد معين تصبح الطائرة غير قادرة على العودة ضد الريح بسرعة معقولة.','Wind is not only a problem on the way home. Every increase in wind speed cuts the margin left for manoeuvring, and at some point the craft cannot make headway home at a useful speed.'],
plain:["الريح مش مشكلة في العودة بس، هي مشكلة في كل لحظة. كل ما الريح تزيد، الهامش المتاح للمناورة يقل، والطيار بيحس إن الطيارة بقت بطيئة في اتجاه وسمعية في اتجاه تاني. وعند حد معين، الطيارة مش بتقدر ترجع ضد الريح بسرعة مفيدة، وساعتها الطيران مش مغامرة، هو خطأ في التقدير. تخيل إنك بتمشي على سلم كهربائي نازل: بتمشي عادي، بس لو السلم أسرع من خطوتك، إنت بتنزل بدل ما تطلع.\n\n«هامش العودة» هو السرعة الأرضية في اتجاه القاعدة مقسومة على سرعة العبور. و«معامل العصفة» رقم بيوصف أعلى سرعة لحظية، وبيبقى حوالي {1.4} ضعف متوسط الريح. والحد العملي إن الهامش يفضل فوق {30} في المية.\n\nعلى الشاشة سرعة العبور {15} والريح {7}، فالسرعة للعودة {8} متر في الثانية، والهامش {53} في المية، والحالة {1}. والعصفة القصوى {9.8} متر في الثانية. جرّب ترفع الريح لـ {11}: الهامش ينزل لـ {27} في المية، والحالة تنقلب لـ {0}، يعني الطيران بيتأجل.\n\nالفايدة خارج الدرس إن الرقم ده هو اللي بيحميك من قرار بياخده طيار مستعجل: ينزل في مكان بعيد، وبعدين يكتشف إن الريح زادت والطيارة بترجع ببطء شديد. الحساب قبل الإقلاع بيديك رقم، والإحساس في الهوا بيديك مشكلة."," Wind is not only a problem on the way home, it is a problem every moment. As wind rises the margin for manoeuvring falls, and the pilot feels the aircraft slow one way and sluggish the other. Past a point the aircraft cannot make useful progress home against the wind, and flying then is not an adventure, it is an error of judgement. Picture walking down an escalator: you walk normally, but if it moves faster than your step you go down instead of up.\n\nReturn margin is ground speed toward base divided by cruise speed. Gust factor describes the peak momentary speed, about 1.4 times the average wind. The practical limit is to keep the margin above 30 percent.\n\nOn the screen cruise is 15 and the wind is 7, so speed home is 8 metres per second, the margin is 53 percent and the state is 1. The peak gust is 9.8 metres per second. Raise the wind to 11 and the margin falls to 27 percent, the state flips to 0, and the flight is postponed.\n\nWhy it matters outside the classroom: this protects you from a decision made by a pilot in a hurry, who lands far away and then discovers the wind rose and the aircraft crawls home. Arithmetic before takeoff gives you a number, and a feeling in the air gives you a problem."],
eq:'V_ground_home = V_cruise − V_wind\nهامش = V_ground_home / V_cruise',
legend:'cruise speed in still air [m/s]',
params:[{k:'Vc',l:['سرعة العبور','Cruise speed'],u:'m/s',min:3,max:25,step:0.5,def:15},
        {k:'W',l:['سرعة الريح','Wind speed'],u:'m/s',min:0,max:20,step:0.5,def:7},
        {k:'g',l:['عصفات','Gust factor'],u:'×',min:1,max:2,step:0.05,def:1.4,d:2}],
calc:function(p){var Vg=p.Vc-p.W, margin=Vg/p.Vc;
  var gust=p.W*p.g;
  return {Vg:Vg,margin:margin*100,gust:gust,ok:Vg>p.Vc*0.3?1:0};},
tiles:[{k:'Vg',l:['السرعة للعودة','Speed home'],u:'m/s',d:1},{k:'margin',l:['الهامش','Margin'],u:'%',d:0},
       {k:'gust',l:['العصفة القصوى','Peak gust'],u:'m/s',d:1},{k:'ok',l:['الحالة','State'],u:'',d:0,fmt:'text'}],
draw:function(g,p,r){
  g.clear();
  g.plot(function(W){return Math.max(0,(p.Vc-W)/p.Vc*100);},0,20,0,100,
    {xl:['الريح (م/ث)','wind (m/s)'],yl:['هامش العودة (%)','return margin (%)'],mark:p.W,mlabel:r.margin.toFixed(0)+'%',color:g.c.warm,fill:'rgba(246,173,85,.10)',y0fix:0,y1fix:100,
     marks:[{y:30,color:g.c.red,label:g.t(['حد الإلغاء','cancel limit']),dy:-8}]});
},
take:['ريح {7} م/ث على عبور {15} تترك {53} في المئة للعودة. مع عصفة {1.4} تصبح {9.8} م/ث، ويبقى {35} في المئة، قريبًا من حد الإلغاء.','A 7 m/s wind against a 15 m/s cruise leaves 53 percent for the return. With a 1.4 gust factor the gust is 9.8 m/s and only 35 percent remains, near the cancel line.'],
simp:['الريح أفقية ثابتة، ولا حساب للعصفات في الاتجاه ولا للاضطراب ولا للمطر.','A steady horizontal wind, ignoring directional gusts, turbulence and rain.'],
src:'Wind margin practice from UAV operations manuals; the 30 percent rule of thumb is common operator guidance, not a regulatory figure.'});
