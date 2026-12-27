S({id:56,cat:'control',
t:['تثبيت الموقع وضوضاء GPS','Position hold and GPS noise'],
cap:['خطأ التثبيت مع الزمن عند ضوضاء قياس مختلفة.','Hold error over time at different measurement noise levels.'],
idea:['التثبيت في مكان واحد ليس ثباتًا مطلقًا. الحساس يقيس بخطأ، والفلتر يرشّح، لكن الريح تزيح الطائرة بين القياسات. الخطأ يتراوح حول نقطة، لا يتراكم.','Holding position is not absolute stillness. The sensor has noise, the filter smooths it, and wind moves the craft between measurements. The error wanders around a point rather than growing without bound.'],
plain:["لما الطيارة تثبت في مكان واحد، هي مش واقفة زي الحجر. الحساس بيقيس مكانها بخطأ، والفلتر بيحاول يخفف الضوضاء، والريح بتزيحها بين القياسات. النتيجة إن الطيارة بتتحرك في دايرة صغيرة حوالين النقطة المطلوبة، وبترجع، ومش بتتراكم في اتجاه واحد. تخيل إنك واقف بعينيك مغمضين بعد ما لفّيت حوالين نفسك: بتحاول تقف في مكانك لكن جسمك بيتمايل حوالين النقطة، مش بيمشي في خط.\n\n«انحراف التثبيت» هو مدى التمايل حوالين النقطة. و«دائرة 95%» هي الدايرة اللي الطيارة بتبقى جواها {95} في المية من الوقت. و«معامل الفلتر» رقم بين صفر وواحد بيقول الفلتر بيثق في القياس الجديد قد إيه، وكل ما يزيد الثقة، الضوضاء تعدي أكتر.\n\nعلى الشاشة دقة GPS {1.5} متر ومعامل الفلتر {0.5}. انحراف التثبيت = {1.5 × جذر 0.5} = {1.06} متر، ودائرة 95% = {2.6} متر. والريح {3} متر في الثانية بتضيف إزاحة {0.45} متر وترحال {0.36} متر. جرّب ترفع معامل الفلتر لـ {0.9}: الانحراف ينزل لـ {0.47} متر، بس التمايل بيبقى أسرع وأعصاب أكتر.\n\nالفايدة خارج الدرس إن الرقم ده هو اللي بيحدد هل تقدر تصور لقطة قريبة ولا لأ. لقطة على مسافة متر محتاجة ثبات أقل من نص متر، وده مش بيجي من GPS لوحده، بيجي من تثبيت بصري أو حساسات إضافية. عشان كده التصوير القريب بيعتمد على الكاميرا نفسها مش على الأقمار."," When a drone holds its position it is not standing still like a stone. The sensor measures its place with error, the filter tries to smooth the noise, and wind moves it between measurements. The result is that it drifts in a small circle around the target and comes back, rather than accumulating in one direction. Picture standing with your eyes closed after spinning around: you try to hold your spot but your body sways around the point rather than walking in a line.\n\nHold deviation is how far it sways around the point. The 95 percent circle is the area it stays inside 95 percent of the time. The filter weight is a number between zero and one saying how much the filter trusts each new measurement, and more trust lets more noise through.\n\nOn the screen GPS accuracy is 1.5 metres and the filter weight is 0.5. Hold deviation is 1.5 times the square root of 0.5, about 1.06 metres, and the 95 percent circle is 2.6 metres. A 3 metre per second wind adds 0.45 metres of offset and 0.36 metres of wander. Raise the filter weight to 0.9 and deviation falls to 0.47 metres, but the motion becomes faster and twitchier.\n\nWhy it matters outside the classroom: this decides whether a close shot is possible. A shot from one metre away needs better than half a metre of steadiness, and that does not come from GPS alone but from visual positioning or extra sensors. That is why close-up work relies on the camera itself rather than on satellites."],
eq:'σ_hold ≈ σ_gps · √(1 − α)\nα معامل الفلتر',
legend:'σ_gps horizontal accuracy [m] · α filter weight 0–1',
params:[{k:'sig',l:['دقة GPS الأفقية','GPS horizontal accuracy'],u:'m',min:0.3,max:5,step:0.1,def:1.5,d:1},
        {k:'a',l:['معامل الفلتر','Filter weight'],u:'',min:0.05,max:0.95,step:0.05,def:0.5,d:2},
        {k:'w',l:['الريح','Wind'],u:'m/s',min:0,max:10,step:0.5,def:3,d:1}],
calc:function(p){var s=p.sig*Math.sqrt(Math.max(0.02,1-p.a));
  return {s:s,wander:p.w*0.12,offset:p.w*0.15,r95:2.45*s};},
tiles:[{k:'s',l:['انحراف التثبيت','Hold deviation'],u:'m',d:2},{k:'offset',l:['الإزاحة مع الريح','Offset in wind'],u:'m',d:2},
       {k:'r95',l:['دائرة 95%','95 percent circle'],u:'m',d:2},{k:'wander',l:['الترحال','Wander'],u:'m',d:2}],
draw:function(g,p,r){
  g.clear();
  var cx=g.W*0.5, cy=g.H*0.5, sc=Math.min(g.H*0.35,120)/Math.max(1,r.r95);
  [0.5,1,1.5].forEach(function(k){
    g.ctx.save();g.ctx.beginPath();g.ctx.arc(cx,cy,r.r95*sc*k/1.5,0,7);g.ctx.strokeStyle='rgba(99,179,237,'+(0.5/k)+')';g.ctx.lineWidth=1.2;g.ctx.stroke();g.ctx.restore();
  });
  for(var i=0;i<160;i++){var a=i*2.399, rr=r.s*sc*Math.sqrt(i/160)*1.6;
    g.dot(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,1.8,'rgba(63,208,196,.5)');}
  g.dot(cx,cy,4,g.c.warm);
  g.text(cx,cy+r.r95*sc+16,g.t(['دائرة 95%','95 percent circle'])+' '+r.r95.toFixed(1)+' m',{size:11.5,color:g.c.blue});
},
take:['بدقة GPS {1.5} متر وفلتر {0.5}، التثبيت يتراوح حول {1.1} متر. لقطة قريبة تحتاج دقة أعلى أو تثبيتًا بصريًا.','At 1.5 m GPS accuracy and a 0.5 filter the hold wanders about 1.1 m. Close-up work needs better accuracy or visual positioning.'],
simp:['الضوضاء بيضاء ومستقلة، ولا حساب لانحراف GPS البطيء ولا لتداخل المباني.','White independent noise, ignoring slow GPS bias drift and multipath near buildings.'],
src:'GPS horizontal accuracy as HDOP times UERE, standard in GNSS texts (e.g. Kaplan and Hegarty, Understanding GPS); 95 percent circle factor 2.45 for two dimensions.'});
