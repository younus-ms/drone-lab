S({id:84,cat:'rules',
t:['حد السرعة: 100 ميل في الساعة','The speed limit: 100 miles per hour'],
cap:['السرعة المسموحة مقابل سرعة الطائرة، والزمن لكيلومتر.','The permitted speed against the aircraft speed, and the time per kilometre.'],
idea:['لوائح الطيران المدني تضع حدًا أعلى للسرعة، ومعظم الطائرات التجارية لا تقترب منه. الحد موجود للطائرات السريعة وللحالات التي تُبنى فيها الطائرة يدويًا.','Civil rules set a top speed, and most consumer aircraft never approach it. The limit exists for fast aircraft and for cases where an airframe is built by hand.'],
plain:["لوائح الطيران المدني بتحط حد أعلى للسرعة، وهو في معظم اللوائح {100} ميل في الساعة، أي {44.7} متر في الثانية. وده رقم كبير جدًا بالنسبة لطائرات التصوير، لأنها بتطير بين {10} و{20} متر في الثانية. الحد موجود للطائرات السريعة وللطائرات اللي بتتبني يدويًا، لكنه بيفيدك كمرجع: لو طائرتك بتوصل لسرعة قريبة من الحد، يبقى إنت في فئة مختلفة من حيث المخاطر. تخيل حد السرعة على طريق سريع: القانون بيحط رقم، ومعظم العربيات العادية مش بتوصله، لكن اللي بيسابق بيحتاجه.\n\n«الميل في الساعة» وحدة سرعة، و{1} ميل = {1609} متر، فـ{100} ميل في الساعة = {44.7} متر في الثانية = {161} كيلومتر في الساعة. و«الزمن للكيلومتر» هو الوقت اللي بتاخده الطيارة عشان تقطع كيلومتر، وهو مفيد في التخطيط.\n\nعلى الشاشة سرعة الطيارة {15} متر في الثانية، أي {54} كيلومتر في الساعة و{33.6} ميل في الساعة. والحد {44.7} متر في الثانية، فالحالة {1}، والطيارة أقل من نصف الحد. والزمن للكيلومتر {67} ثانية. جرّب ترفع السرعة لـ {50}: الحالة تنقلب لـ {0}.\n\nالفايدة خارج الدرس إن الرقم ده بيربط بين وحدتين الناس بتخلط بينهم: الميل والكيلومتر. كتير من الطيارين بيقرا الحد {100} ويفتكر إنها كيلومترات، ويفتكر إنه بعيد عن الحد، وهو فعلاً أقرب منه بكتير. والفرق بين الوحدتين بيفرق في المخالفة وفي تقدير المخاطر."," Civil aviation rules set a top speed, and in most of them it is 100 miles per hour, which is 44.7 metres per second. That is a large number for camera drones, which fly between 10 and 20 metres per second. The limit exists for fast aircraft and for airframes built by hand, but it is useful as a reference: if your aircraft approaches it, you are in a different risk class. Picture a motorway speed limit: the law sets a number, most ordinary cars never reach it, but a racer needs it.\n\nMiles per hour is a speed unit, and one mile is 1609 metres, so 100 mph is 44.7 metres per second, or 161 km/h. Time per kilometre is how long the aircraft takes to cover a kilometre, useful in planning.\n\nOn the screen the aircraft flies at 15 metres per second, which is 54 km/h and 33.6 mph. The limit is 44.7 metres per second, so the state is 1 and the aircraft is under half the limit. Time per kilometre is 67 seconds. Raise the speed to 50 and the state flips to 0.\n\nWhy it matters outside the classroom: this links two units people mix up, miles and kilometres. Many pilots read 100 and assume kilometres, thinking they are far from the limit when they are much closer. The gap between the units changes both the violation and the risk estimate."],
eq:'v_max = 100 mph = 87 kt = 44.7 m/s',
legend:'1 mph = 0.44704 m/s · 1 knot = 0.5144 m/s',
params:[{k:'v',l:['سرعة طائرتك','Your aircraft speed'],u:'m/s',min:2,max:60,step:0.5,def:15}],
calc:function(p){var lim=44.7;return {v:p.v,kmh:p.v*3.6,mph:p.v/0.44704,lim:lim,ok:p.v<=lim?1:0,tkm:1000/p.v};},
tiles:[{k:'v',l:['بالكيلومتر/ساعة','In km/h'],u:'km/h',d:0},{k:'mph',l:['بالميل/ساعة','In mph'],u:'mph',d:1},
       {k:'lim',l:['الحد','Limit'],u:'m/s',d:1},{k:'ok',l:['الحالة','State'],u:'',d:0,fmt:'text'}],
draw:function(g,p,r){
  g.clear();
  var y=g.H*0.5, x0=g.W*0.08, x1=g.W*0.92;
  g.line([[x0,y],[x1,y]],'#3b506e',6);
  var xm=x0+(x1-x0)*Math.min(1,p.v/50);
  g.line([[x0,y],[xm,y]],p.v<=44.7?g.c.acc:g.c.red,6);
  var xl=x0+(x1-x0)*(44.7/50);
  g.vline(xl,y-30,y+30,g.c.warm,[5,4]);
  g.text(xl,y-42,g.t(['الحد','limit'])+' 44.7 m/s',{size:11.5,color:g.c.warm});
  g.text(xm,y+26,p.v.toFixed(0)+' m/s  ·  '+(p.v*3.6).toFixed(0)+' km/h',{size:12.5,color:g.c.txt});
  g.text(x0,y+26,'0',{size:11,color:g.c.dim});g.text(x1,y+26,'50 m/s',{size:11,color:g.c.dim});
},
take:['الحد {100} ميل/ساعة يساوي {44.7} مترًا في الثانية. معظم طائرات التصوير تطير بين {10} و{20}، أي أقل من نصف الحد.','The 100 mph limit is 44.7 m/s. Most camera drones fly between 10 and 20, less than half the limit.'],
simp:['الحد واحد لكل الطائرات، ولا حساب للحدود المحلية الأقل ولا لسرعة الريح المضافة إلى سرعة الأرض.','One limit for all aircraft, ignoring lower local limits and wind added to ground speed.'],
src:'FAA 14 CFR 107.51(a) (87 knots ground speed); exact conversions to m/s and km/h. Verify current text before flying.'});
