S({id:36,cat:'range',
t:['احتياطي الطاقة وقرار الهبوط','Energy reserve and the landing decision'],
cap:['الطاقة المتبقية مع الزمن عند استهلاكين مختلفين، وخط القرار.','Energy left over time at two consumption rates, with the decision line.'],
idea:['الاحتياطي ليس رقمًا شكليًا. هو الطاقة التي تحتاجها للوصول والهبوط والانتظار. القرار يجب أن يُتخذ عند خط الاحتياطي لا بعده، لأن الطاقة لا تعود.','The reserve is not a formality. It is the energy needed to arrive, land and hold. The decision must be taken at the reserve line, not after it, because energy does not come back.'],
plain:["الاحتياطي مش رقم شكلي بيحطه المهندس في الجدول، هو الطاقة اللي هتحتاجها عشان توصل وتهبط وتستنى لو حصل حاجة. والقاعدة إن القرار بيتاخد عند خط الاحتياطي، مش بعده، لأن الطاقة مش بترجع لما تخلص. تخيل لمبة البنزين في العربية: اللمبة مش معناها إن العربية هتقف حالاً، هي معناها إن عندك مسافة محدودة تتصرف فيها. اللي بيستنى العربية تقف بيمشي على رجله.\n\n«خط الاحتياطي» هو نسبة من طاقة البداية بتتحجز للطوارئ، و«الزمن حتى الاحتياطي» هو الوقت الباقي قبل ما توصل للخط ده عند قدرة معينة. و«الحالة» في الشاشة بتقول {1} لو إنت فوق الخط و{0} لو نزلت تحته.\n\nعلى الشاشة: طاقة بداية {74} واط-ساعة، قدرة {400} واط، احتياطي {20} في المية، وزمن {8} دقائق. الطاقة المتبقية = {74 − 400 × 8 ÷ 60} = {20.7} واط-ساعة، وخط الاحتياطي {14.8} واط-ساعة. الزمن الباقي لحد الخط = {(20.7 − 14.8) ÷ 400 × 60} = {0.9} دقيقة فقط. جرّب تنزّل الزمن لـ {6}: تبقى لسه فوق الخط بفارق مريح.\n\nالفايدة خارج الدرس إن الرقم ده بيمنع نوع معين من الحوادث: الطيار اللي بيطير لحد آخر واط وبعدين يكتشف إن الهوا أقوى من المتوقع. الاحتياطي بيدي مساحة للريح وللهبوط في مكان مختلف، وده الفرق بين هبوط عادي وهبوط اضطراري في مكان مزدحم."," The reserve is not a decorative number an engineer puts in a table, it is the energy you need to arrive, land and hold if something goes wrong. The rule is that the decision happens at the reserve line, not after it, because energy does not come back. Picture the fuel light in a car: it does not mean the car is about to stop, it means you have a limited distance to act in. The person who waits for the engine to die walks home.\n\nThe reserve line is a share of starting energy held for emergencies, and time to the reserve is how long is left before reaching it at a given power. The state tile shows 1 while you are above the line and 0 once you are below it.\n\nOn the screen: 74 watt-hours at start, 400 watts, a 20 percent reserve, and 8 minutes elapsed. Energy left is 74 minus 400 times 8 divided by 60, about 20.7 watt-hours, and the reserve line is 14.8 watt-hours. Time to the line is 20.7 minus 14.8, divided by 400, times 60, which is only 0.9 minutes. Set the time to 6 minutes and you are comfortably above the line.\n\nWhy it matters outside the classroom: this prevents a specific kind of accident, the pilot who flies to the last watt and then discovers the wind is stronger than forecast. A reserve buys room for wind and for landing somewhere else, and that is the difference between a normal landing and an emergency one in a crowded place."],
eq:'E(t) = E0 − P·t/3600\nE_reserve = k·E0',
legend:'k reserve fraction (0.15–0.25 typical) · P power [W]',
params:[{k:'E0',l:['طاقة البداية','Starting energy'],u:'Wh',min:20,max:500,step:10,def:74},
        {k:'P',l:['القدرة','Power'],u:'W',min:50,max:1200,step:10,def:400},
        {k:'k',l:['نسبة الاحتياطي','Reserve fraction'],u:'',min:0.1,max:0.3,step:0.01,def:0.2,d:2},
        {k:'t',l:['الزمن','Time'],u:'min',min:0,max:40,step:1,def:8}],
calc:function(p){var E=p.E0-p.P*p.t/60, res=p.E0*p.k;
  return {E:E,res:res,ok:E>res?1:0,total:p.E0/p.P*60,tleft:(E-res)/p.P*60};},
tiles:[{k:'E',l:['الطاقة المتبقية','Energy left'],u:'Wh',d:1},{k:'res',l:['خط الاحتياطي','Reserve line'],u:'Wh',d:1},
       {k:'tleft',l:['الزمن حتى الاحتياطي','Time to the reserve'],u:'min',d:1},{k:'ok',l:['الحالة','State'],u:'',d:0,fmt:'text'}],
draw:function(g,p,r){
  g.clear();
  g.plot(function(t){return Math.max(0,p.E0-p.P*t/60);},0,40,0,p.E0*1.05,
    {xl:['الزمن (دقيقة)','time (min)'],yl:['الطاقة (واط-ساعة)','energy (Wh)'],mark:p.t,mlabel:r.E.toFixed(1)+' Wh',color:g.c.acc,fill:'rgba(63,208,196,.10)',
     marks:[{y:r.res,color:g.c.red,label:g.t(['الاحتياطي','reserve']),dy:-6}]});
},
take:['بطاقة {74} واط-ساعة واحتياطي {20} في المئة عند قدرة {400} واط، لديك {9} دقائق فقط قبل خط القرار.','With 74 Wh and a 20 percent reserve at 400 W you have only nine minutes before the decision line.'],
simp:['القدرة ثابتة والطاقة تتناقص خطيًا؛ في الواقع القدرة ترتفع قليلًا مع انخفاض الجهد.','Constant power with energy falling linearly; in reality power drifts up slightly as voltage falls.'],
src:'Reserve policy of 15-25 percent appears in UAV operating manuals and in manned-aircraft fuel-reserve rules (FAA 14 CFR 91.151 uses 20 minutes for VFR day).'});
