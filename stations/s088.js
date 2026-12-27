S({id:88,cat:'rules',
t:['مصر: التصاريح قبل الطيران','Egypt: permits before flight'],
cap:['المناطق التي تحتاج تصريحًا، والمسافة إلى أقرب منطقة محظورة.','Areas that need a permit, and the distance to the nearest restricted zone.'],
idea:['في مصر الطيران بدون تصريح مسبق غير مسموح، والموافقة تأتي من جهات متعددة لا من جهة واحدة. المسافة من المطارات والمنشآت الحساسة هي أول ما يُسأل عنه.','In Egypt flying without prior approval is not permitted, and approval comes from more than one authority. Distance from airports and sensitive sites is the first thing asked about.'],
plain:["في مصر الطيران بالدرون مش مسموح تلقائيًا، ومحتاج تصريح مسبق من الجهات المختصة، وده بياخد وقت وورق. وأهم حاجتين بيتسألوا عليهم: إنت فين بالنسبة للمطارات، وإنت فين بالنسبة للمنشآت الحساسة. والمسافات دي مش تفاصيل، هي اللي بتحدد هل الطلب هيتقبل ولا لأ. تخيل إنك عايز تبني سور في الشارع: مش هتبنيه وتقول آسف، لازم تصريح الأول.\n\n«التصريح المسبق» معناه موافقة قبل الطيران، مش إخطار بعده. و«المنطقة المسموحة» هي اللي مش جوه حظر مطار أو منشأة. والأرقام اللي على الشاشة هي قاعدة عملية للتفكير، مش نص قانوني، والمسافات الفعلية بتتأكد من الجهة المختصة.\n\nعلى الشاشة المسافة من المطار {8} كيلومتر، والمسافة من منشأة حساسة {3} كيلومتر، والارتفاع {60} متر. الحالة {0}، والمسافة الناقصة {3} كيلومتر، يعني محتاج تبعد كيلومتر عن المطار وكيلومترين عن المنشأة قبل ما تقدم. جرّب تحرك المسافة من المطار لـ {12}: الحالة تفضل {0} لحد ما المنشأة كمان تبعد.\n\nالفايدة خارج الدرس إن الرقم ده بيحميك من مشكلة قانونية حقيقية: الطيران في مكان محظور بيعرضك لمساءلة، وبيمنعك من شغل مشروع كنت بتعمله. والتخطيط المسبق بيخلي المشروع يمشي، والتسرع بيوقفه في أول يوم."," In Egypt flying a drone is not automatically permitted, and it needs prior approval from the competent authorities, which takes time and paperwork. The two things asked about first are where you are relative to airports and where you are relative to sensitive sites. Those distances are not details, they decide whether the request is accepted. Picture wanting to build a wall on the street: you do not build it and apologise later, you get the permit first.\n\nPrior approval means consent before flight, not a notice afterwards. A permitted area is one that is not inside an airport or facility restriction. The numbers on the screen are a working rule for thinking, not a legal text, and the actual distances must be confirmed with the authority.\n\nOn the screen the airport is 8 kilometres away, the sensitive site 3 kilometres, and the altitude 60 metres. The state is 0 and the missing distance is 3 kilometres, so you need another kilometre from the airport and two more from the site before applying. Move the airport to 12 kilometres and the state stays 0 until the site distance is met too.\n\nWhy it matters outside the classroom: this protects you from a real legal problem. Flying in a restricted place exposes you to liability and stops a legitimate project. Planning ahead lets the work proceed, while rushing stops it on day one."],
eq:'تصريح مسبق + منطقة مسموحة + مسافة من المطار',
legend:'figures below are the working rule of thumb, not a legal text',
params:[{k:'dair',l:['المسافة من المطار','Distance from airport'],u:'km',min:0.5,max:40,step:0.5,def:8,d:1},
        {k:'drest',l:['المسافة من منشأة حساسة','Distance from a sensitive site'],u:'km',min:0.1,max:20,step:0.1,def:3,d:1},
        {k:'h',l:['الارتفاع','Altitude'],u:'m',min:5,max:150,step:5,def:60}],
calc:function(p){var okAir=p.dair>=9, okRest=p.drest>=5, okH=p.h<=120;
  return {ok:(okAir&&okRest&&okH)?1:0,dair:p.dair,drest:p.drest,need:Math.max(0,9-p.dair)+Math.max(0,5-p.drest)};},
tiles:[{k:'dair',l:['المسافة من المطار','Airport distance'],u:'km',d:1},{k:'drest',l:['من منشأة حساسة','From a sensitive site'],u:'km',d:1},
       {k:'need',l:['المسافة الناقصة','Missing distance'],u:'km',d:1},{k:'ok',l:['جاهز للتقديم','Ready to apply'],u:'',d:0,fmt:'text'}],
draw:function(g,p,r){
  g.clear();
  var cx=g.W*0.5, cy=g.H*0.5, sc=Math.min(g.H*0.4,150)/20;
  [{r:9,c:g.c.red,n:['9 كم من المطار','9 km airport']},{r:5,c:g.c.warm,n:['5 كم من منشأة','5 km site']}].forEach(function(z){
    g.ctx.save();g.ctx.beginPath();g.ctx.arc(cx,cy,z.r*sc,0,7);g.ctx.strokeStyle=z.c;g.ctx.lineWidth=1.6;g.ctx.setLineDash([6,5]);g.ctx.stroke();g.ctx.restore();
    g.text(cx,cy-z.r*sc-10,g.t(z.n),{size:11,color:z.c});
  });
  g.dot(cx,cy,5,g.c.acc);
  g.text(cx,cy+18,g.t(['موقعك','your site']),{size:11,color:g.c.acc});
},
take:['قبل أي رحلة في مصر: تصريح من الجهات المختصة، وموقع بعيد عن المطارات والمنشآت الحساسة، وارتفاع داخل الحد. لا توجد منطقة عامة مسموحة بلا تصريح.','Before any flight in Egypt: approval from the competent authorities, a site clear of airports and sensitive sites, and altitude within the limit. There is no general permit-free zone.'],
simp:['الأرقام هنا قاعدة عمل تقريبية للتخطيط، وليست نصًا قانونيًا. الحدود الفعلية تصدر مع التصريح نفسه.','The figures here are a planning rule of thumb, not a legal text. The actual limits come with the permit itself.'],
src:'Egyptian civil aviation and NTRA permitting practice for unmanned aircraft; no public text is quoted here. Confirm current requirements with the authority before flying.'});
