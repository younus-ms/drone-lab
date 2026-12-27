S({id:42,cat:'payload',
t:['الصعود مع الحمولة','Climbing with payload'],
cap:['معدل الصعود مقابل الحمولة عند قدرة متاحة ثابتة.','Climb rate against payload at fixed available power.'],
idea:['القدرة المتاحة ثابتة، والحمولة ترفع قدرة التحويم، فيضيق الفارق الذي يصعد بالطائرة. عند حد معين يصبح الفارق صفرًا ولا تصعد إطلاقًا.','Available power is fixed while payload raises hover power, so the margin that climbs narrows. At some payload the margin is zero and the aircraft cannot climb at all.'],
plain:["لما تحط حمولة، مش بس الوزن بيزيد، إنت كمان بتاكل من القدرة اللي كانت بتصعدك. القدرة المتاحة ثابتة، وقدرة التحويم بتزيد مع الوزن، فالفرق بينهم، وهو اللي بيصعد الطيارة، بيضيق. ولما الفرق يوصل صفر، الطيارة بتفضل تحوم على الأرض ومش بتقدر تطلع، مهما زوّدت في العصا. تخيل بالونة: كل ما تحط فيها حاجة تقيلة، طلوعها يبقى أبطأ، ولحد معين بتقعد على الأرض.\n\n«معدل الصعود» هو سرعة الطلوع بالأمتار في الثانية. و«القدرة المتاحة» هي أقصى قدرة الموتورات تقدر تديها. و«أقصى حمولة تصعد» هي أكبر وزن زيادة لسه بيسيب فرق قدرة موجب.\n\nعلى الشاشة الكتلة الفارغة {2} كجم والقدرة المتاحة {800} واط، فقدرة التحويم بدون حمولة {186} واط، ومعدل الصعود {31.3} متر في الثانية. مع حمولة {0.5} كجم تصبح قدرة التحويم {260} واط، ومعدل الصعود {22} متر في الثانية. والشاشة بتحسب أقصى حمولة تصعد: {3.25} كجم، لأن عندها قدرة التحويم بتبقى {800} واط بالظبط. جرّب تنزّل القدرة لـ {400} واط: أقصى حمولة تنزل بسرعة.\n\nالفايدة خارج الدرس إن الرقم ده هو اللي بيحدد إنت تقدر تشيل كاميرا تقيلة ولا لأ في يوم حار وعلى ارتفاع عالي. وكتير من الحوادث بتحصل لأن الطيار حسب الحمولة على الأرض في جو بارد، وبعدين طار في جو حر فالقدرة المتاحة نزلت والحمولة بقت فوق الحد."," When you add payload it is not only weight that rises, you also eat into the power that was climbing you. Available power is fixed and hover power grows with weight, so the gap between them, which is what climbs the aircraft, narrows. When the gap reaches zero the aircraft hovers on the spot and cannot climb, however hard you push the stick. Picture a balloon: every heavy thing you tie to it slows the climb, and at some point it sits on the ground.\n\nClimb rate is vertical speed in metres per second. Available power is the most the motors can deliver. The largest payload that still climbs is the biggest added mass that leaves a positive power gap.\n\nOn the screen the empty mass is 2 kg and available power is 800 watts, so hover power empty is 186 watts and climb rate is 31.3 metres per second. With 0.5 kg of payload hover power becomes 260 watts and climb rate 22 metres per second. The screen also finds the largest payload that still climbs, which is 3.25 kg, because there hover power equals the 800 watts available. Drop available power to 400 watts and that payload limit falls quickly.\n\nWhy it matters outside the classroom: this decides whether a heavy camera can go up on a hot day at altitude. Many incidents happen because the pilot checked the payload on the ground in cool air, then flew into heat where available power fell and the payload was suddenly over the limit."],
eq:'v = (P_avail − P_hover(m)) / (m·g)',
legend:'P_avail available power at the rotors [W]',
params:[{k:'m0',l:['الكتلة الفارغة','Empty mass'],u:'kg',min:0.3,max:20,step:0.1,def:2.0},
        {k:'P',l:['القدرة المتاحة','Available power'],u:'W',min:100,max:2500,step:20,def:800},
        {k:'mp',l:['الحمولة','Payload'],u:'kg',min:0,max:5,step:0.1,def:0.5,d:2}],
calc:function(p){var v=function(mp){var m=p.m0+mp;return (p.P-F.Phover(m,0.12,4,1.225,0.7))/(m*9.80665);};
  var lim=0;for(var mp=0;mp<8;mp+=0.05){if(v(mp)>0)lim=mp;}
  return {v:v(p.mp),v0:v(0),maxPay:lim,Ph:F.Phover(p.m0+p.mp,0.12,4,1.225,0.7)};},
tiles:[{k:'v',l:['معدل الصعود','Climb rate'],u:'m/s',d:2},{k:'v0',l:['بدون حمولة','Without payload'],u:'m/s',d:2},
       {k:'maxPay',l:['أقصى حمولة تصعد','Largest payload that still climbs'],u:'kg',d:2},{k:'Ph',l:['قدرة التحويم','Hover power'],u:'W',d:0}],
draw:function(g,p,r){
  g.clear();
  g.plot(function(mp){var m=p.m0+mp;return (p.P-F.Phover(m,0.12,4,1.225,0.7))/(m*9.80665);},0,5,null,null,
    {xl:['الحمولة (كجم)','payload (kg)'],yl:['معدل الصعود (م/ث)','climb rate (m/s)'],mark:p.mp,mlabel:r.v.toFixed(1)+' m/s',color:g.c.acc,
     marks:[{y:0,color:g.c.red,label:g.t(['حد الصعود','no climb']),dy:-8}]});
},
take:['بقدرة {800} واط على طائرة {2} كجم، الحمولة التي لا تصعد بعدها نحو {3.3} كجم. الحمولة القصوى ليست حد التصميم بل حد القدرة.','With 800 W on a 2 kg aircraft the payload that stops the climb is near 3.3 kg. The payload limit is a power limit, not a structural one.'],
simp:['القدرة المتاحة ثابتة مع الحمل، ولا حساب لانخفاض كفاءة المحرك عند التيار العالي.','Available power fixed with load, ignoring motor efficiency loss at high current.'],
src:'Climb from excess power (FAA PHAK ch. 4-5); hover power from Leishman section 2.3.'});
