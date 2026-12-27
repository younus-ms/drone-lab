S({id:59,cat:'nav',
t:['المسافة بين نقطتين على الأرض','Distance between two points on the ground'],
cap:['نقطتان على الخريطة، والمسافة والاتجاه بينهما.','Two points on a map, with the distance and bearing between them.'],
idea:['الأرض كرة، والمسافة بين نقطتين تُحسب بدالة هافرساين لا بمسطرة. الفرق يظهر في المسافات الطويلة، وفي الاتجاه يظهر الفرق بين الشمال الحقيقي والمغناطيسي.','The Earth is a sphere, so the distance between two points comes from the haversine formula, not a ruler. The difference shows on long legs, and heading shows the gap between true and magnetic north.'],
plain:["الأرض كرة، والمسافة بين نقطتين عليها مش خط مستقيم على ورقة، هي قوس على سطح منحني. في المسافات القصيرة الفرق مش بيبان، لكن في المسافات الطويلة بيبقى كبير. والاتجاه بين النقطتين كمان بيتحسب بزاوية من الشمال، ومحتاج تفريق بين الشمال الحقيقي والشمال المغناطيسي اللي البوصلة بتقراه. تخيل إنك بتحاول تقيس مسافة بين نقطتين على كورة قدم بمسطرة: المسطرة بتديك خط مستقيم بيقطع جوه الكورة، مش الطريق اللي على السطح.\n\n«هافرساين» هي الصيغة اللي بتحسب المسافة على الكرة من خطوط الطول والعرض. و«الاتجاه» هو الزاوية من الشمال في اتجاه عقارب الساعة، وبتتحسب من فرق الإحداثيات. والمسافة مقسومة على السرعة بتدي زمن الطيران.\n\nعلى الشاشة النقطة الأولى {30.013} عرض و{31.208} طول، والتانية {30.045} عرض و{31.235} طول. الفرق في العرض {0.032} درجة، وكل درجة عرض حوالي {111} كيلومتر، يعني {3.56} كيلومتر. والفرق في الطول {0.027} درجة، وكل درجة طول عند خط عرض {30} حوالي {96} كيلومتر، يعني {2.6} كيلومتر. بالجمع الاتجاهي المسافة {4407} متر، والاتجاه {36.1} درجة، والزمن {367} ثانية على سرعة {12} متر في الثانية.\n\nالفايدة خارج الدرس إن الرقم ده هو اللي بيبني عليه أي برنامج خرائط أو تخطيط مسار. ولاحظ إن خط الطول مش ثابت القيمة: كل ما تقرب من القطبين، الدرجة بتقصر، ولو حسبت المسافة على أساس إن الدرجة دايمًا {111} كيلومتر هتغلط في الشمال والجنوب بفرق كبير."," The Earth is a sphere, so the distance between two points on it is not a straight line on paper, it is an arc on a curved surface. Over short distances the difference is invisible, over long ones it is large. Bearing is measured as an angle from north, and it needs the distinction between true north and the magnetic north a compass reads. Picture measuring the distance between two spots on a football with a ruler: the ruler gives a straight line through the inside of the ball, not the path across its surface.\n\nHaversine is the formula that computes distance on a sphere from latitude and longitude. Bearing is the angle from north, clockwise, computed from the coordinate differences. Distance divided by speed gives flight time.\n\nOn the screen the first point is 30.013 latitude and 31.208 longitude, the second 30.045 and 31.235. The latitude difference is 0.032 degrees, and a degree of latitude is about 111 kilometres, so 3.56 kilometres. The longitude difference is 0.027 degrees, and a degree of longitude at 30 degrees latitude is about 96 kilometres, so 2.6 kilometres. Combined as vectors the distance is 4407 metres, the bearing 36.1 degrees, and the time 367 seconds at 12 metres per second.\n\nWhy it matters outside the classroom: every mapping app and every flight plan is built on this. Note that a degree of longitude is not constant: nearer the poles it shrinks, and treating it as a fixed 111 kilometres would put you badly wrong in the north and south."],
eq:'a = sin²(Δφ/2) + cosφ₁·cosφ₂·sin²(Δλ/2)\nd = 2R·asin(√a)',
legend:'R = 6371 km mean Earth radius · φ latitude · λ longitude',
params:[{k:'la1',l:['خط عرض النقطة 1','Latitude 1'],u:'°',min:20,max:32,step:0.001,def:30.013,d:3},
        {k:'lo1',l:['طول النقطة 1','Longitude 1'],u:'°',min:29,max:33,step:0.001,def:31.208,d:3},
        {k:'la2',l:['خط عرض النقطة 2','Latitude 2'],u:'°',min:20,max:32,step:0.001,def:30.045,d:3},
        {k:'lo2',l:['طول النقطة 2','Longitude 2'],u:'°',min:29,max:33,step:0.001,def:31.235,d:3},
        {k:'v',l:['سرعة الطيران','Flight speed'],u:'m/s',min:2,max:25,step:0.5,def:12}],
calc:function(p){var d=F.hav(p.la1,p.lo1,p.la2,p.lo2);
  var y=Math.sin((p.lo2-p.lo1)*Math.PI/180)*Math.cos(p.la2*Math.PI/180);
  var x=Math.cos(p.la1*Math.PI/180)*Math.sin(p.la2*Math.PI/180)-Math.sin(p.la1*Math.PI/180)*Math.cos(p.la2*Math.PI/180)*Math.cos((p.lo2-p.lo1)*Math.PI/180);
  var brg=(Math.atan2(y,x)*180/Math.PI+360)%360;
  return {d:d,brg:brg,t:d/p.v,dkm:d/1000};},
tiles:[{k:'d',l:['المسافة','Distance'],u:'m',d:1},{k:'brg',l:['الاتجاه','Bearing'],u:'°',d:1},
       {k:'t',l:['زمن الطيران','Flight time'],u:'s',d:1},{k:'dkm',l:['المسافة بالكيلومتر','Distance in km'],u:'km',d:3}],
draw:function(g,p,r){
  g.clear();
  var x0=g.W*0.2,x1=g.W*0.8,y0=g.H*0.62,y1=g.H*0.34;
  g.line([[x0,y0],[x1,y1]],g.c.acc,2.6,[8,5]);
  g.dot(x0,y0,6,g.c.ok);g.dot(x1,y1,6,g.c.warm);
  g.text(x0,y0+22,g.t(['النقطة 1','point 1']),{size:11.5,color:g.c.ok});
  g.text(x1,y1-16,g.t(['النقطة 2','point 2']),{size:11.5,color:g.c.warm});
  g.text(g.W/2,(y0+y1)/2-18,r.d.toFixed(0)+' m',{size:14,color:g.c.acc});
  g.text(g.W/2,(y0+y1)/2+4,g.t(['اتجاه','bearing'])+' '+r.brg.toFixed(0)+'°',{size:12,color:g.c.dim});
  g.arrow(g.W*0.86,g.H*0.62,g.W*0.86,g.H*0.3,{color:g.c.dim,w:1.6,head:8});
  g.text(g.W*0.86,g.H*0.28,g.t(['شمال','N']),{size:11,color:g.c.dim});
},
take:['نقطتان بفارق {0.032} درجة عرض و{0.027} درجة طول بينهما نحو {4.4} كيلومتر. الفرق بين حساب الكرة والمستوى يظهر بعد عشرات الكيلومترات.','Two points 0.032 degrees apart in latitude and 0.027 in longitude are about 4.4 km apart. The sphere-versus-plane difference shows up at tens of kilometres.'],
simp:['الأرض كرة مثالية بنصف قطر {6371} كم، ولا حساب لشكلها الحقيقي ولا للارتفاع.','A perfect sphere of 6371 km radius, ignoring the real shape and altitude.'],
src:'Haversine formula and initial-bearing formula from standard geodesy references (Sinnott, "Virtues of the Haversine", Sky and Telescope, 1984).'});
