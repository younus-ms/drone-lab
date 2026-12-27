S({id:87,cat:'rules',
t:['الفئة المفتوحة الأوروبية: 120 مترًا و25 كجم','The European open category: 120 m and 25 kg'],
cap:['حدود الفئة المفتوحة، وموقع الطائرة منها.','Open-category limits and where the aircraft sits within them.'],
idea:['أوروبا قسمت الطيران إلى فئات. الفئة المفتوحة لا تحتاج تصريحًا مسبقًا لكنها محدودة بوزن وارتفاع ومسافة من الناس. تجاوز أي حد ينقلك إلى فئة تحتاج تقييم مخاطر.','Europe splits flying into categories. The open category needs no prior authorisation but is limited by mass, altitude and distance from people. Exceeding any limit moves you into a category that needs a risk assessment.'],
plain:["أوروبا مش بتتعامل مع الطيران كله بنفس القواعد، هي قسمته فئات. الفئة المفتوحة هي اللي مش محتاجة تصريح مسبق، لكنها مش مفتوحة بلا حدود: وزن أقصى {25} كيلوجرام، وارتفاع أقصى {120} متر، والطيران لازم يبقى في مرمى النظر. وتحت الفئة المفتوحة فيه تصنيفات فرعية بتتحكم في المسافة من الناس. تخيل رخص القيادة: كل فئة ليها حدودها وورقها، ومش ممكن تسوق حاجة أكبر من رخصتك.\n\n«وزن الإقلاع الأقصى» هو وزن الطائرة وهي طايرة، مش وزنها فاضية. و«مرمى النظر» يعني تشوفها بعينك. ولو خرجت عن أي حد من التلاتة، إنت مش في الفئة المفتوحة، ومحتاج تقييم مخاطر وتصريح.\n\nعلى الشاشة الوزن {1.2} كيلوجرام والارتفاع {80} متر والمسافة من الناس {50} متر. كله جوه الحدود، فالحالة {1}، والمتبقي من حد الارتفاع {40} متر. جرّب ترفع الارتفاع لـ {130}: الحالة تنقلب لـ {0}، لأنك عديت الـ{120}. ولو قربت من الناس لأقل من {30} متر، التصنيف بيتغير.\n\nالفايدة خارج الدرس إن الرقم ده هو اللي بيفرق بين رحلة قانونية ورحلة مخالفة من غير ما تعرف. كتير من الناس بيشتري طيارة ويطير، وبيكتشف بعدين إن وزنه عدى حد معين أو إن المسافة من الناس أقل من المسموح، وساعتها التصريح مش إجراء شكلي، هو اللي بيحميه."," Europe does not treat all flying the same way, it splits it into categories. The open category needs no prior authorisation, but it is not unlimited: 25 kilograms maximum mass, 120 metres maximum altitude, and flight must stay within visual line of sight. Inside the open category there are subcategories that control distance from people. Picture driving licences: each class has its limits and its paperwork, and you cannot drive something bigger than your licence allows.\n\nMaximum take-off mass is the aircraft's mass in flight, not empty. Visual line of sight means you can see it with your own eyes. Step outside any of the three limits and you are no longer in the open category, and you need a risk assessment and an authorisation.\n\nOn the screen mass is 1.2 kilograms, altitude 80 metres and distance from people 50 metres. Everything is inside the limits, so the state is 1, with 40 metres left to the altitude ceiling. Raise altitude to 130 and the state flips to 0 because you passed 120. Come closer than 30 metres to people and the subcategory changes.\n\nWhy it matters outside the classroom: this separates a legal flight from an accidental violation. Many people buy an aircraft and fly, then discover their mass passed a threshold or their distance from people was under the minimum, and at that point the authorisation is not paperwork, it is their protection."],
eq:'m ≤ 25 kg · h ≤ 120 m · VLOS',
legend:'MTOM maximum take-off mass',
params:[{k:'m',l:['وزن الإقلاع','Take-off mass'],u:'kg',min:0.1,max:30,step:0.1,def:1.2,d:1},
        {k:'h',l:['الارتفاع','Altitude'],u:'m',min:5,max:200,step:5,def:80},
        {k:'d',l:['المسافة من الناس','Distance from people'],u:'m',min:0,max:200,step:5,def:50}],
calc:function(p){var okM=p.m<=25, okH=p.h<=120;
  var sub=(p.m<0.9&&p.d>=5)?'A1':(p.d>=30?'A2':'A3');
  return {ok:(okM&&okH)?1:0,sub:sub,mm:p.m,hh:p.h,margin:120-p.h};},
tiles:[{k:'mm',l:['الوزن','Mass'],u:'kg',d:1},{k:'hh',l:['الارتفاع','Altitude'],u:'m',d:0},
       {k:'margin',l:['المتبقي من الحد','Left to the limit'],u:'m',d:0},{k:'ok',l:['داخل الفئة المفتوحة','Inside the open category'],u:'',d:0,fmt:'text'}],
draw:function(g,p,r){
  g.clear();
  var base=g.H*0.8, x0=g.W*0.1, x1=g.W*0.9;
  g.line([[x0,base],[x1,base]],g.c.ok,2);
  var y120=base-g.H*0.55;
  g.hline(x0,x1,y120,g.c.red,[6,5]);
  g.text(x1,y120-12,'120 m',{align:'right',size:12,color:g.c.red});
  var ya=base-g.H*0.55*Math.min(1,p.h/120);
  g.quad(g.W*0.5,ya,24,{rr:15,heading:false});
  g.text(g.W*0.5,ya-26,p.h+' m',{size:11.5,color:g.c.acc});
  g.text(g.W*0.5,g.H-20,g.t(['الوزن','mass'])+' '+p.m.toFixed(1)+' kg  ·  '+g.t(['الفئة الفرعية','subcategory'])+' '+r.sub,{size:12,color:g.c.dim});
},
take:['طائرة {1.2} كجم على {80} مترًا داخل الفئة المفتوحة. الاقتراب أقل من {5} أمتار من الناس ينقلها إلى فئة تحتاج شهادة وتقييمًا.','A 1.2 kg aircraft at 80 m is inside the open category. Flying within 5 m of people moves it into a category that needs a certificate and an assessment.'],
simp:['الحدود مبسطة، ولا حساب للفئات الفرعية A1/A2/A3 بتفاصيلها ولا لشهادات الطيار.','Simplified limits, ignoring the detail of the A1, A2 and A3 subcategories and pilot certificates.'],
src:'Commission Implementing Regulation (EU) 2019/947, open category: 25 kg MTOM, 120 m, visual line of sight. Verify the current text before flying.'});
