S({id:76,cat:'sense',
t:['زمن المسح الجوي','Survey flight time'],
cap:['زمن المسح مقابل مساحة المنطقة عند سرعة وارتفاع محددين.','Survey time against area at a given speed and altitude.'],
idea:['زمن المسح هو عدد الصور مقسومًا على معدل التصوير، أو المسافة الكلية على السرعة. الفرق بين الاثنين يكشف إن كان معدل التصوير أو السرعة هو القيد.','Survey time is either image count over frame rate or total path length over speed. Comparing the two shows whether the camera or the speed is the limit.'],
plain:["زمن المسح بيتحسب بطريقتين، والاتنين لازم يتفقوا. الطريقة الأولى: عدد الخطوط مضروب في طول كل خط مقسوم على السرعة، زائد وقت الالتفاف في نهاية كل خط. والطريقة التانية: عدد الصور مقسوم على معدل التصوير. لو الطريقة التانية أطول، يبقى الكاميرا هي القيد، ولو الأولى أطول، يبقى السرعة والمسافة. تخيل إنك بتحلق نجيلة: الوقت مش بس طول الحديقة، هو عدد الخطوط والوقت اللي بتضيعه في اللف في كل مرة.\n\n«عرض الشريط» هو المسافة اللي الصورة بتغطيها على الأرض، وهي اللي بتحدد عدد الخطوط. و«زمن الالتفاف» هو الوقت اللي بتضيعه في اللف في نهاية كل خط، وهو مش هامش صغير: {8} ثوان في {9} خطوط يعني أكتر من دقيقة.\n\nعلى الشاشة مساحة {40} هكتار، وعرض الشريط {77} متر، والسرعة {10} متر في الثانية، وزمن الالتفاف {8} ثوان. المنطقة المربعة طول ضلعها {632} متر، فمحتاجة {9} خطوط، وطول المسار {5692} متر. زمن الطيران {9.5} دقيقة، والزمن الكلي {10.7} دقيقة. جرّب تزوّد عرض الشريط لـ {150}: عدد الخطوط يقل للنص، والزمن ينزل معاه.\n\nالفايدة خارج الدرس إن الرقم ده هو اللي بتخطط بيه يوم تصوير كامل: كام منطقة تقدر تغطي ببطارية واحدة، وكام وقت تحتاج في الميدان. وفي الشغل التجاري، الزمن هو الفلوس، والفرق بين خطة بتحسب الالتفافات وخطة بتنساهم بيبان في آخر اليوم."," Survey time is computed two ways and they must agree. First: number of lines times line length, divided by speed, plus turn time at the end of each line. Second: image count divided by frame rate. If the second is longer the camera is the limit, if the first is longer then speed and distance are. Picture mowing a lawn: the time is not just the length of the garden, it is the number of lines and the time lost turning at each end.\n\nSwath width is the ground width one frame covers, and it sets the number of lines. Turn time is what you lose turning at the end of each line, and it is not a rounding error: 8 seconds over 9 lines is more than a minute.\n\nOn the screen the area is 40 hectares, the swath 77 metres, speed 10 metres per second and turn time 8 seconds. A square block of that area has sides of 632 metres, so it needs 9 lines and a path of 5692 metres. Flying time is 9.5 minutes and the total is 10.7. Double the swath to 150 and the line count halves and the time falls with it.\n\nWhy it matters outside the classroom: this is how you plan a full shooting day, how many areas fit in one battery and how long you need on site. In commercial work time is money, and the difference between a plan that counts turns and one that forgets them shows by the end of the day."],
eq:'t = (lines · length) / V + turns\nt_img = images / rate',
legend:'V speed [m/s] · rate frames per second',
params:[{k:'A',l:['مساحة المنطقة','Area'],u:'ha',min:1,max:500,step:1,def:40},
        {k:'W',l:['عرض الشريط','Swath width'],u:'m',min:10,max:200,step:1,def:77},
        {k:'V',l:['السرعة','Speed'],u:'m/s',min:2,max:20,step:0.5,def:10},
        {k:'tt',l:['زمن الالتفاف','Turn time'],u:'s',min:2,max:20,step:1,def:8}],
calc:function(p){var area=p.A*1e4, side=Math.sqrt(area), lines=Math.max(1,Math.ceil(side/p.W));
  var path=lines*side, t=path/p.V+lines*p.tt;
  return {lines:lines,path:path,t:t/60,rate:path/p.V/60};},
tiles:[{k:'lines',l:['عدد الخطوط','Lines'],u:'',d:0},{k:'path',l:['طول المسار','Path length'],u:'m',d:0},
       {k:'t',l:['زمن المسح','Survey time'],u:'min',d:1},{k:'rate',l:['زمن الطيران فقط','Flying time only'],u:'min',d:1}],
draw:function(g,p,r){
  g.clear();
  var side=Math.sqrt(p.A*1e4), sc=Math.min(g.W*0.7,g.H*0.6)/side;
  var x0=(g.W-side*sc)/2, y0=(g.H-side*sc)/2;
  g.box(x0,y0,side*sc,side*sc,{fill:'rgba(99,179,237,.06)',stroke:'rgba(99,179,237,.4)',r:2});
  for(var i=0;i<r.lines;i++){
    var y=y0+(i+0.5)*(side*sc/Math.max(1,r.lines));
    g.line([[x0+4,y],[x0+side*sc-4,y]],i%2?g.c.acc:g.c.blue,2);
  }
  g.text(g.W/2,g.H-16,g.t(['المساحة','area'])+' '+p.A+' ha  ·  '+g.t(['خطوط','lines'])+' '+r.lines+'  ·  '+g.t(['زمن','time'])+' '+r.t.toFixed(1)+' min',{size:12,color:g.c.dim});
},
take:['مساحة {40} هكتارًا بشريط {77} مترًا على {10} م/ث تحتاج نحو {9.5} دقيقة طيرانًا و{10.7} بالالتفافات. زيادة السرعة تخفض الزمن لكنها ترفع التداخل المطلوب.','A 40 hectare block with a 77 m swath at 10 m/s takes about 9.5 minutes flying and 10.7 with turns. More speed cuts time but demands more overlap.'],
simp:['المنطقة مربعة والخطوط متوازية، ولا حساب لزمن الإقلاع والهبوط ولا لتغيير الارتفاع.','A square block with parallel lines, ignoring take-off, landing and altitude changes.'],
src:'Survey path and time relations from photogrammetric mission planning guidance (Pix4D and USGS documentation).'});
