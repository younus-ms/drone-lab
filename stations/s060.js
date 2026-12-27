S({id:60,cat:'nav',
t:['السياج الجغرافي ومسافة العودة','Geofence and return distance'],
cap:['حد السياج ومسافة الكبح: كم يتبقى قبل أن تُوقف الطائرة.','The fence boundary and braking distance: how much room is left before it must stop.'],
idea:['السياج الجغرافي ليس خطًا، بل مسافة: الطائرة تحتاج وقتًا لتلتفت وتبدأ العودة. المسافة الآمنة تساوي مسافة رد الفعل زائد مسافة الكبح.','A geofence is not a line but a distance: the craft needs time to turn and start back. The safe margin is the reaction distance plus the braking distance.'],
plain:["السياج الجغرافي في الدرون مش خط بترسمه على الخريطة وخلاص. الطيارة محتاجة وقت عشان تلتفت وتبدأ ترجع، ومحتاجة مسافة عشان تفرمل. عشان كده الحد الآمن لازم يبقى خط ناقص مسافة، مش الخط نفسه. لو حطيت السياج على حد المكان بالظبط، الطيارة هتعديه وهي بتحاول توقف. تخيل إنك بتفرمل عند إشارة حمرا: لو بدأت الفرملة عند الخط بالظبط، هتعديه، وعشان كده بتبدأ قبلها بمسافة.\n\n«مسافة رد الفعل» هي السرعة مضروبة في زمن رد فعل الطيار الآلي، و«مسافة الكبح» هي السرعة تربيع مقسومة على ضعف التباطؤ. ومجموعهم هو الهامش اللي لازم تسيبه جوه السياج.\n\nعلى الشاشة السرعة {12} متر في الثانية، وزمن رد الفعل {0.8} ثانية، والتباطؤ {2} متر في الثانية تربيع، ونصف قطر السياج {500} متر. مسافة رد الفعل = {9.6} متر، ومسافة الكبح = {36} متر، فالهامش اللازم {45.6} متر، أي {9.1} في المئة من نصف قطر السياج. جرّب ترفع السرعة لـ {20}: الهامش يطلع لـ {116} متر، لأن الكبح بيتزايد مع مربع السرعة.\n\nالفايدة خارج الدرس إن الرقم ده هو اللي بيمنع أخطر أنواع الحوادث في المهام الآلية: طيارة عدت الحد وراحت في مكان مش مسموح، أو فوق ناس. وكل ما السرعة تزيد، الهامش المطلوب يكبر بسرعة أكبر، وده اللي بيخلي الطيران السريع قريب من الحدود فكرة سيّئة."," A drone's geofence is not a line you draw on a map and forget. The aircraft needs time to turn and start back, and distance to brake. So the safe boundary has to be the line minus a margin, not the line itself. Put the fence exactly at the edge of the site and the aircraft will cross it while trying to stop. Picture braking for a red light: start braking at the line and you will cross it, which is why you start before.\n\nReaction distance is speed times the autopilot's reaction time, and braking distance is speed squared over twice the deceleration. Their sum is the margin that must be left inside the fence.\n\nOn the screen speed is 12 metres per second, reaction time 0.8 seconds, deceleration 2 metres per second squared, and the fence radius is 500 metres. Reaction distance is 9.6 metres and braking distance 36 metres, so the required margin is 45.6 metres, which is 9.1 percent of the radius. Raise speed to 20 and the margin grows to 116 metres, because braking grows with the square of speed.\n\nWhy it matters outside the classroom: this prevents the worst kind of accident in automated work, an aircraft crossing its boundary into a place it is not allowed, or over people. The faster the flight the faster the margin grows, which is why flying fast near a boundary is a bad idea."],
eq:'d_react = V · t_react\nd_brake = V² / (2·a)\nd_min = d_react + d_brake',
legend:'t_react autopilot reaction [s] · a braking deceleration [m/s²]',
params:[{k:'V',l:['السرعة','Speed'],u:'m/s',min:2,max:25,step:0.5,def:12},
        {k:'tr',l:['زمن رد الفعل','Reaction time'],u:'s',min:0.2,max:3,step:0.1,def:0.8,d:1},
        {k:'a',l:['تباطؤ الكبح','Braking deceleration'],u:'m/s²',min:0.5,max:5,step:0.1,def:2,d:1},
        {k:'r',l:['نصف قطر السياج','Fence radius'],u:'m',min:50,max:2000,step:10,def:500}],
calc:function(p){var dr=p.V*p.tr, db=p.V*p.V/(2*p.a);
  return {dr:dr,db:db,dmin:dr+db,use:(dr+db)/p.r*100,ok:(dr+db)<p.r*0.5?1:0};},
tiles:[{k:'dr',l:['مسافة رد الفعل','Reaction distance'],u:'m',d:1},{k:'db',l:['مسافة الكبح','Braking distance'],u:'m',d:1},
       {k:'dmin',l:['الهامش اللازم','Required margin'],u:'m',d:1},{k:'use',l:['من نصف قطر السياج','Of the fence radius'],u:'%',d:1}],
draw:function(g,p,r){
  g.clear();
  var cx=g.W*0.5, cy=g.H*0.5, sc=Math.min(g.H*0.36,140)/p.r;
  g.ctx.save();g.ctx.beginPath();g.ctx.arc(cx,cy,p.r*sc,0,7);g.ctx.strokeStyle=g.c.red;g.ctx.lineWidth=2;g.ctx.setLineDash([6,5]);g.ctx.stroke();g.ctx.restore();
  g.ctx.save();g.ctx.beginPath();g.ctx.arc(cx,cy,Math.max(4,(p.r-r.dmin)*sc),0,7);g.ctx.strokeStyle=g.c.acc;g.ctx.lineWidth=1.4;g.ctx.stroke();g.ctx.restore();
  g.dot(cx,cy,4,g.c.txt);
  var ax=cx+p.r*sc*0.72;
  g.arrow(ax,cy,ax-r.dr*sc,cy,{color:g.c.warm,w:2.4,head:9});
  g.arrow(ax-r.dr*sc,cy,ax-(r.dr+r.db)*sc,cy,{color:g.c.red,w:2.4,head:9});
  g.text(cx,cy+p.r*sc+16,g.t(['نصف القطر','radius'])+' '+p.r+' m',{size:11.5,color:g.c.red});
  g.text(cx,cy-p.r*sc-10,g.t(['الهامش المطلوب','required margin'])+' '+r.dmin.toFixed(0)+' m',{size:11.5,color:g.c.acc});
},
take:['بسرعة {12} م/ث وزمن رد فعل {0.8} ثانية، تحتاج {9.6} مترًا للرد و{36} مترًا للكبح. السياج الذي لا يترك {46} مترًا داخل حده سيجعل الطائرة تتجاوزه قبل أن تتوقف.','At 12 m/s with 0.8 s reaction the craft needs 9.6 m to react and 36 m to stop. A fence that leaves less than 46 m inside its edge will be crossed before it stops.'],
simp:['التباطؤ ثابت والطائرة تتوقف في خط مستقيم، ولا حساب لوقت الالتفاف ولا للريح.','Constant deceleration with a straight-line stop, ignoring turn time and wind.'],
src:'Reaction plus braking distance from basic kinematics; geofence action design as described in UAV autopilot documentation (ArduPilot and PX4 fence behaviour).'});
