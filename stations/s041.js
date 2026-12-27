S({id:41,cat:'payload',
t:['هامش الدفع: كم تحتاج فوق الوزن','Thrust margin above weight'],
cap:['نسبة الدفع الأقصى إلى الوزن، وما تبقى للتحكم والمناورة.','Maximum thrust to weight, and what is left for control and manoeuvre.'],
idea:['الطائرة التي دفعها الأقصى يساوي وزنها لا تستطيع المناورة ولا مقاومة الريح. الهامش المعتاد ضعف الوزن، ويُستهلك جزء منه في الميل والتسارع، ويبقى جزء للتحكم.','An aircraft whose maximum thrust equals its weight cannot manoeuvre or fight wind. The usual margin is twice the weight, part of it goes to tilt and acceleration, and part stays for control.'],
plain:["عشان الطيارة تطير، مش كفاية إن دفعها يساوي وزنها بالظبط. لو كان كده، الطيارة هتطفو لكنها مش هتقدر تميل ولا تقاوم نسمة هوا، لأن أي ميل بيقلل الجزء الرأسي من الدفع فتبدأ تنزل. عشان كده المهندس بيحط هامش: أقصى دفع أكبر من الوزن بمرة أو مرتين. تخيل عربية على منحدر: لو موتورها قد وزنها بالظبط، بالعافية تقف، ومش هتعرف تطلع. الفايض هو اللي بيخليها تتحرك.\n\n«نسبة الدفع للوزن» هي أقصى دفع مقسوم على الوزن، وهي الرقم اللي بيوصف الهامش. و«أقصى ميل مستقر» هي أكبر زاوية تقدر تثبت عليها من غير ما تنزل، وبتتحسب من نفس النسبة. و«أقصى تسارع رأسي» هو اللي بيطلع الطيارة لفوق لو حطيت كل الدفع.\n\nعلى الشاشة الكتلة {2} كجم، فالوزن {19.6} نيوتن. بنسبة {2} أقصى دفع {39.2} نيوتن، وأقصى ميل مستقر = {جتا⁻¹ (1 ÷ 2)} = {60} درجة. وأقصى تسارع رأسي = {(39.2 − 19.6) ÷ 2} = {9.81} متر في الثانية تربيع، أي جاذبية كاملة لفوق. جرّب تنزّل النسبة لـ {1.2}: أقصى ميل ينزل لـ {33.6} درجة، والهامش يبقى ضيق جدًا.\n\nالفايدة خارج الدرس إن الرقم ده هو الفرق بين درون بيصور في هدوء ودرون بيتشنج في الهوا. ونسبة أقل من {1.5} معناها إن الطيارة في يوم فيه ريح هتبقى مش قادرة تثبت مكانها، ومهما كان الكاميرا حلوة، الصورة مش هتطلع ثابتة."," For an aircraft to fly, thrust exactly equal to weight is not enough. With that it would float but could not tilt or fight a breeze, because any tilt reduces the vertical part of thrust and it starts to sink. So engineers build in a margin: maximum thrust one or two times the weight. Picture a car on a slope with an engine exactly as strong as its weight: it can barely hold still and cannot climb. The surplus is what makes it move.\n\nThrust-to-weight ratio is maximum thrust divided by weight, and it describes the margin. Maximum steady tilt is the steepest angle it can hold without sinking, computed from that ratio. Maximum vertical acceleration is what lifts it if all thrust is used.\n\nOn the screen mass is 2 kg, so weight is 19.6 newtons. At a ratio of 2 the maximum thrust is 39.2 newtons, and maximum steady tilt is the inverse cosine of 1 divided by 2, which is 60 degrees. Maximum vertical acceleration is 39.2 minus 19.6, divided by 2, which is 9.81 metres per second squared, a full gravity upwards. Set the ratio to 1.2 and maximum tilt falls to 33.6 degrees with almost no margin left.\n\nWhy it matters outside the classroom: this is the difference between a drone filming calmly and one twitching in the wind. A ratio below 1.5 means that on a windy day it cannot hold its position, and however good the camera is, the shot will not be steady."],
eq:'k = T_max / (m·g)\nTilt limit: θ_max = acos(1/k)',
legend:'k thrust-to-weight ratio, typical 1.8–2.5 for multirotors',
params:[{k:'k',l:['نسبة الدفع للوزن','Thrust-to-weight'],u:'×',min:1.1,max:3,step:0.05,def:2,d:2},
        {k:'m',l:['الكتلة','Mass'],u:'kg',min:0.3,max:25,step:0.1,def:2.0},
        {k:'mp',l:['الحمولة','Payload'],u:'kg',min:0,max:5,step:0.1,def:0,d:2}],
calc:function(p){var W=(p.m+p.mp)*9.80665,Tmax=p.k*W,th=Math.acos(Math.min(1,1/p.k))*180/Math.PI;
  return {W:W,Tmax:Tmax,th:th,left:Tmax-W,accel:(Tmax-W)/(p.m+p.mp)};},
tiles:[{k:'W',l:['الوزن','Weight'],u:'N',d:1},{k:'Tmax',l:['أقصى دفع','Maximum thrust'],u:'N',d:1},
       {k:'th',l:['أقصى ميل مستقر','Maximum steady tilt'],u:'°',d:1},{k:'accel',l:['أقصى تسارع رأسي','Maximum vertical acceleration'],u:'m/s²',d:2}],
draw:function(g,p,r){
  g.clear();
  var base=g.H-56, hmax=g.H*0.5, cx=g.W*0.5, w=g.W*0.22;
  g.box(cx-w*1.2,base-hmax,w,hmax,{fill:'rgba(99,179,237,.18)',stroke:g.c.blue});
  g.box(cx+w*0.2,base-hmax*r.Tmax/r.Tmax,w,hmax*r.Tmax/r.Tmax,{fill:'rgba(63,208,196,.18)',stroke:g.c.acc});
  g.num(cx-w*0.7,base-hmax-16,r.W,'N',{color:g.c.blue,d:0});
  g.num(cx+w*0.7,base-hmax-16,r.Tmax,'N',{color:g.c.acc,d:0});
  g.text(cx-w*0.7,base+16,g.t(['الوزن','weight']),{size:11.5,color:g.c.dim});
  g.text(cx+w*0.7,base+16,g.t(['أقصى دفع','max thrust']),{size:11.5,color:g.c.dim});
  g.hline(cx-w*1.2,base-hmax,cx+w*1.2,g.c.warm,[4,4]);
  g.text(cx,base-hmax-40,g.t(['الفارق للتحكم','margin for control'])+' '+r.left.toFixed(1)+' N',{size:12,color:g.c.warm});
},
take:['بنسبة {2} للوزن، أقصى ميل مستقر {60} درجة، وما يتبقى من الدفع هو ما تستخدمه للتحكم. نسبة {1.2} تجعل الطائرة تعجز عن مقاومة ريح متوسطة.','At 2 to 1 the maximum steady tilt is 60 degrees and the rest is control authority. At 1.2 to 1 the aircraft cannot fight a moderate wind.'],
simp:['الدفع الأقصى متاح عند أي ميل، والمراوح لا تفقد كفاءتها عند الميل. الواقع: الدفع المتاح ينقص مع سرعة الهواء القادم.','Maximum thrust available at any tilt with no loss as the craft tilts. In reality available thrust falls with inflow speed.'],
src:'Thrust-to-weight practice for multirotors from UAV design texts; the tilt limit follows from T cos(theta) = W.'});
