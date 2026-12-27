S({id:74,cat:'sense',
t:['مساحة الصورة على الأرض','The image footprint'],
cap:['عرض وطول الصورة على الأرض من زاوية الرؤية والارتفاع.','Image width and height on the ground from field of view and altitude.'],
idea:['مساحة الصورة تحدد كم صورة تحتاج لتغطية منطقة. عدسة أوسع تغطي أكثر في صورة واحدة لكنها تعطي بكسلًا أكبر على الأرض.','Footprint sets how many images a survey needs. A wider lens covers more per frame but gives a coarser ground pixel.'],
plain:["الصورة الواحدة من الجو بتغطي مستطيل على الأرض، ومساحته بتتحدد من الارتفاع وزاوية رؤية العدسة. العدسة الواسعة بتغطي مساحة أكبر في صورة واحدة، لكن كل بكسل فيها بيبقى أكبر على الأرض، يعني تفاصيل أقل. العدسة الضيقة عكس كده. والرقم ده هو اللي بيقوللك كم صورة محتاج لتغطية منطقة. تخيل إنك بترش أرضية بخرطوم مية: كل ما تبعد، دايرة الرش تكبر، بس المية بتتوزع أرق.\n\n«زاوية الرؤية» هي الزاوية اللي الكاميرا بتشوف بيها، وبتتقاس بالدرجات. و«مساحة الصورة» هي المستطيل اللي بتغطيه على الأرض. والعلاقة بسيطة: العرض = {2 × الارتفاع × ظا (نصف الزاوية)}، والطول بيتحسب من نسبة أبعاد الصورة.\n\nعلى الشاشة الارتفاع {50} متر والزاوية {75} درجة ونسبة الأبعاد {4:3}. العرض = {2 × 50 × ظا 37.5} = {76.7} متر، والطول {57.5} متر، فالمساحة {0.44} هكتار. وكل كيلومتر مربع محتاج حوالي {227} صورة بلا تداخل. جرّب تزوّد الارتفاع لـ {100}: المساحة تتضاعف أربع مرات، والصور المطلوبة تنزل للربع.\n\nالفايدة خارج الدرس إن الرقم ده هو أول حاجة بتحسبها قبل مهمة مسح، لأنه بيحدد عدد الصور وزمن الطيران وحجم البطارية اللي هتحتاجها. وكتير من المهام بتفشل لأن حد افترض إن الصورة بتغطي أكتر مما بتغطي، وطلع في الآخر نص المنطقة مش مصوّرة."," A single shot from the air covers a rectangle on the ground, and its size is set by altitude and the lens field of view. A wide lens covers more ground per frame, but every pixel is bigger on the ground, meaning less detail. A narrow lens does the opposite. This number tells you how many frames you need to cover an area. Picture spraying a floor with a hose: the further you stand the bigger the circle, but the water spreads thinner.\n\nField of view is the angle the camera sees, in degrees. Footprint is the rectangle it covers on the ground. The relation is simple: width is twice the altitude times the tangent of half the angle, and height comes from the image aspect ratio.\n\nOn the screen altitude is 50 metres, the angle 75 degrees and the aspect ratio 4:3. Width is 2 times 50 times the tangent of 37.5, which is 76.7 metres, height is 57.5 metres, so the area is 0.44 hectares. A square kilometre needs about 227 frames with no overlap. Raise the altitude to 100 and the area grows four times while the frame count falls to a quarter.\n\nWhy it matters outside the classroom: this is the first thing you compute before a survey, because it sets the frame count, the flight time and the battery you need. Many missions fail because someone assumed the frame covered more ground than it did, and half the site was never photographed."],
eq:'W = 2·H·tan(HFOV/2)\nA = W · W·(9/16)',
legend:'HFOV horizontal field of view [deg] · H altitude [m]',
params:[{k:'H',l:['الارتفاع','Altitude'],u:'m',min:5,max:200,step:1,def:50},
        {k:'fov',l:['زاوية الرؤية الأفقية','Horizontal field of view'],u:'°',min:40,max:110,step:1,def:75},
        {k:'ar',l:['نسبة الأبعاد','Aspect ratio 4:3 أو 16:9'],u:'',min:0,max:1,step:1,def:0}],
calc:function(p){var W=2*p.H*Math.tan(p.fov*Math.PI/360), H2=p.ar?W*9/16:W*3/4;
  return {W:W,H:H2,A:W*H2/1e4,perKm2:1e6/(W*H2)};},
tiles:[{k:'W',l:['عرض الصورة','Image width'],u:'m',d:1},{k:'H',l:['طول الصورة','Image height'],u:'m',d:1},
       {k:'A',l:['المساحة','Area'],u:'ha',d:3},{k:'perKm2',l:['صور لكل كم²','Images per km²'],u:'',d:0}],
draw:function(g,p,r){
  g.clear();
  var cx=g.W*0.5, cy=g.H*0.78, sc=Math.min((g.W*0.8)/r.W,(g.H*0.62)/r.H);
  g.box(cx-r.W*sc/2,cy-r.H*sc,g.W>0?r.W*sc:0,r.H*sc,{fill:'rgba(99,179,237,.10)',stroke:g.c.blue,r:4});
  g.text(cx,cy-r.H*sc-16,g.t(['الصورة على الأرض','footprint'])+' '+r.W.toFixed(0)+' × '+r.H.toFixed(0)+' m',{size:12,color:g.c.blue});
  g.ctx.save();g.ctx.beginPath();g.ctx.moveTo(cx,cy);g.ctx.lineTo(cx-r.W*sc/2,cy-r.H*sc);g.ctx.lineTo(cx+r.W*sc/2,cy-r.H*sc);g.ctx.closePath();
  g.ctx.strokeStyle='rgba(63,208,196,.5)';g.ctx.setLineDash([4,4]);g.ctx.stroke();g.ctx.restore();
  g.text(cx,cy+16,g.t(['الارتفاع','altitude'])+' '+p.H+' m',{size:11.5,color:g.c.dim});
},
take:['على {50} مترًا بزاوية {75} درجة، الصورة تغطي {77} في {58} مترًا، أي {0.44} هكتار. لتغطية كيلومتر مربع تحتاج أكثر من {220} صورة بلا تداخل.','At 50 m with a 75 degree lens the frame covers about 77 by 58 m, or 0.44 ha. A square kilometre needs over 220 frames with no overlap.'],
simp:['الأرض مستوية والعدسة بلا تشويه، والكاميرا عمودية تمامًا.','Flat ground, an undistorted lens and a perfectly vertical camera.'],
src:'Field-of-view footprint geometry from photogrammetry and camera calibration texts; typical drone camera HFOV values from manufacturer specifications.'});
