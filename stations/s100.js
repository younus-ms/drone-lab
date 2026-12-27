S({id:100,cat:'ops',
t:['المهمة كاملة: من الفكرة إلى الرحلة','The whole mission, from idea to flight'],
cap:['أرقام المهمة النهائية محسوبة معًا: قدرة، مدة، مدى، دقة صورة، وهامش.','The mission numbers computed together: power, endurance, range, image detail and margin.'],
idea:['كل المحطات السابقة كانت أجزاءً. هنا تُجمع: كتلة ومراوح تحدد القدرة، والقدرة تحدد المدة، والمدة تحدد المدى، والارتفاع يحدد دقة الصورة. تغيير رقم واحد يحرك كل الباقي.','Every earlier station was a piece. Here they combine: mass and rotors set power, power sets endurance, endurance sets range, and altitude sets image detail. Changing one number moves all the rest.'],
plain:["المحطات اللي فاتت كانت أجزاء منفصلة، والمحطة الأخيرة بتجمعها في مهمة واحدة. الكتلة والمراوح بيحددوا القدرة، والقدرة بتحدد المدة، والمدة والسرعة بيحددوا المدى، والارتفاع والبعد البؤري بيحددوا دقة الصورة. وأهم حاجة إن الأرقام دي مش مستقلة: لو زوّدت الحمولة، القدرة تزيد، والمدة تقل، والمدى يقل، وكل حاجة تتحرك مع بعض. تخيل إنك بتجهز شنطة سفر: كل حاجة تحطها بتاخد مساحة، وكل حاجة تشيلها بتخلي حاجة تانية ممكنة.\n\n«قدرة التحويم» هي اللي المروحة بتحتاجها عشان تشيل الوزن. و«مدة الطيران» هي الطاقة القابلة للاستخدام مقسومة على القدرة. و«المدى» هو السرعة مضروبة في الزمن. و«دقة الصورة» هي حجم البكسل على الأرض.\n\nعلى الشاشة الكتلة {1.6} كجم والحمولة {0.4}، فالكتلة الكلية {2} كجم، وقدرة التحويم {186} واط. الطاقة {90} واط-ساعة، فالمدة = {90 × 0.8 ÷ 186 × 60} = {23.2} دقيقة. والمدى على {12} متر في الثانية = {16.7} كيلومتر. والارتفاع {60} متر بيدي بكسل {16.4} مليمتر على الأرض. جرّب تزوّد الحمولة لـ {1} كجم: كل رقم في الجدول بيتحرك.\n\nالفايدة خارج الدرس إن الرقم ده هو اللي بيخليك تخطط لمهمة كاملة قبل ما تفتح الشنطة. والقرارات بتتقفل واحدة بواحدة: لو محتاج دقة أعلى، اطير أوطى، ولو محتاج مدى أكبر، خفف الحمولة. المحطة دي بتديك الأرقام كلها في مكان واحد عشان تشوف المقايضة قبل ما تطير، مش بعد ما ترجع."," The earlier stations were separate parts, and this last one gathers them into a single mission. Mass and rotors set power, power sets endurance, endurance and speed set range, and altitude and focal length set image detail. The important thing is that these numbers are not independent: add payload and power rises, endurance falls, range falls, and everything moves together. Picture packing a travel bag: everything you put in takes space, and everything you remove makes something else possible.\n\nHover power is what the rotors need to carry the weight. Flight time is usable energy divided by power. Range is speed times time. Image detail is the ground size of one pixel.\n\nOn the screen the airframe is 1.6 kilograms and payload 0.4, so all-up mass is 2 kilograms and hover power is 186 watts. Energy is 90 watt-hours, so flight time is 90 times 0.8 divided by 186, times 60, which is 23.2 minutes. Range at 12 metres per second is 16.7 kilometres. Imaging at 60 metres gives a 16.4 millimetre ground pixel. Raise the payload to 1 kilogram and every number in the table moves.\n\nWhy it matters outside the classroom: this is how you plan a whole mission before opening the case. Decisions settle one at a time: need more detail and you fly lower, need more range and you lighten the payload. This station puts all the numbers in one place so you see the trade before you fly, not after you land."],
eq:'P = T^(3/2)/(FM·√(2ρA))\nt = E·k/P ; R = V·t ; GSD = H·p/f',
legend:'all relations from the earlier stations',
params:[{k:'m',l:['كتلة الطائرة','Aircraft mass'],u:'kg',min:0.3,max:10,step:0.1,def:1.6,d:1},
        {k:'mp',l:['الحمولة','Payload'],u:'kg',min:0,max:2,step:0.1,def:0.4,d:1},
        {k:'R',l:['نصف قطر المروحة','Rotor radius'],u:'m',min:0.08,max:0.3,step:0.01,def:0.12,d:2},
        {k:'E',l:['طاقة البطارية','Battery energy'],u:'Wh',min:20,max:300,step:10,def:90},
        {k:'H',l:['ارتفاع التصوير','Imaging altitude'],u:'m',min:10,max:150,step:5,def:60}],
calc:function(p){var mt=p.m+p.mp, Ph=F.Phover(mt,p.R,4,1.225,0.7);
  var t=p.E*0.8/Ph*60, V=12, R=V*p.E*0.8/Ph*3600;
  var gsd=p.H*2.4/1000/8.8*1000;
  return {Ph:Ph,t:t,R:R,gsd:gsd,V:V};},
tiles:[{k:'Ph',l:['قدرة التحويم','Hover power'],u:'W',d:0},{k:'t',l:['مدة الطيران','Flight time'],u:'min',d:1},
       {k:'R',l:['المدى على {12} م/ث','Range at 12 m/s'],u:'m',d:0},{k:'gsd',l:['دقة الصورة','Ground pixel'],u:'mm',d:1}],
draw:function(g,p,r){
  g.clear();
  var rows=[
    {n:['الكتلة الكلية','All-up mass'],v:(p.m+p.mp).toFixed(2),u:'kg'},
    {n:['قدرة التحويم','Hover power'],v:r.Ph.toFixed(0),u:'W'},
    {n:['مدة الطيران','Flight time'],v:r.t.toFixed(1),u:'min'},
    {n:['المدى','Range'],v:r.R.toFixed(0),u:'m'},
    {n:['البكسل على الأرض','Ground pixel'],v:r.gsd.toFixed(1),u:'mm'}];
  rows.forEach(function(it,i){
    var y=g.H*0.18+i*(g.H*0.14);
    g.box(g.W*0.08,y-g.H*0.05,g.W*0.84,g.H*0.1,{fill:i%2?'rgba(99,179,237,.07)':'rgba(63,208,196,.07)',stroke:'#243349',r:6});
    g.text(g.W*0.12,y,g.t(it.n),{align:'left',size:12.5,color:g.c.dim});
    g.num(g.W*0.9,y,it.v,it.u,{align:'right',size:14,color:g.c.acc,d:1});
  });
},
take:['بهذه الأرقام: {2} كجم كتلة كلية، {186} واط تحويم، {23} دقيقة طيران، {16.7} كيلومتر مدى، وبكسل {16.4} مليمترًا على الأرض. كل رقم منها يتحرك إذا حرّكت رقمًا آخر.','With these numbers: about 2 kg all-up, 186 W to hover, 23 minutes of flight, 16.7 km of range, and a 16.4 mm ground pixel. Every number moves when you move another.'],
simp:['الهواء ساكن والقدرة ثابتة، ولا حساب للريح ولا للحرارة ولا لفقد المحرك. المحطة خلاصة الحسابات لا بديل عن اختبار طيران.','Still air and constant power, ignoring wind, heat and motor losses. This is a summary of the calculations, not a substitute for a test flight.'],
src:'Combines momentum-theory hover power (Leishman section 2.3), battery energy, range from the power curve, and GSD from photogrammetry; each relation is documented in its own station.'});
