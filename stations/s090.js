S({id:90,cat:'rules',
t:['الطيران الليلي والإضاءة','Night flying and lighting'],
cap:['الوقت المتاح بعد الغروب حتى نهاية فترة السماح.','Time available after sunset before the allowance ends.'],
idea:['الطيران الليلي مسموح في بعض اللوائح بشرط إضاءة مانعة للاصطدام تُرى من مسافة كافية. الفترة بعد الغروب محدودة بالوقت المدني لا بالظلام الكامل.','Night flight is allowed in some rules on condition of anti-collision lighting visible from a sufficient distance. The window after sunset is set by civil twilight, not by full darkness.'],
plain:["الطيران بالليل مش ممنوع في كل اللوائح، لكنه مش زي الطيران بالنهار. الشرط الأساسي إن الطيارة تبقى فيها إضاءة مانعة للاصطدام تبان من مسافة كافية، عشان أي حد في الجو أو على الأرض يشوفها. وفيه فترة سماح بعد الغروب، وهي مرتبطة بالشفق المدني، مش بالظلام الكامل، يعني نص ساعة تقريبًا. تخيل عربية بالليل من غير نور: القانون مش بيمنعها تسير، بيمنعها تسير من غير نور.\n\n«الشفق المدني» هو الفترة بعد الغروب اللي لسه فيها ضوء كافي في السما. و«الإضاءة المانعة للاصطدام» هي نور ثابت أو وامض بيبين مكان الطيارة، وبيتحدد بمسافة رؤية معينة. والزمن المتبقي هو الفرق بين الوقت الحالي ونهاية الفترة.\n\nعلى الشاشة الغروب {17.8} (أي {17:48})، فالسماح ينتهي {18.3} (أي {18:18}). والوقت الآن {18.1} ({18:06})، فالمتبقي {12} دقيقة، وعدى على الغروب {18} دقيقة. جرّب تحرك الوقت لـ {18.4}: الحالة تنقلب لـ {0}، والفترة خلصت.\n\nالفايدة خارج الدرس إن الرقم ده هو اللي بيحميك من مخالفة بسيطة في وقت حساس: نص ساعة بتفرق بين رحلة مسموحة ورحلة مش مسموحة. ولاحظ إن الإضاءة مش رفاهية بصرية، هي اللي بتخلي طيارة تانية تشوفك، وده اللي بيمنع تصادم في الهوا."," Flying at night is not forbidden everywhere, but it is not like flying in daylight. The basic condition is that the aircraft carries anti-collision lighting visible from a sufficient distance, so anyone in the air or on the ground can see it. There is a grace period after sunset tied to civil twilight rather than full darkness, about half an hour. Picture a car at night without lights: the law does not forbid it to move, it forbids it to move without lights.\n\nCivil twilight is the period after sunset when there is still enough light in the sky. Anti-collision lighting is a steady or flashing light that shows where the aircraft is, specified by a visibility distance. Time left is the gap between now and the end of the period.\n\nOn the screen sunset is 17.8, which is 17:48, so the allowance ends at 18.3, which is 18:18. The current time is 18.1, or 18:06, so 12 minutes remain and 18 minutes have passed since sunset. Move the time to 18.4 and the state flips to 0, the window has closed.\n\nWhy it matters outside the classroom: this protects you from a simple violation at a sensitive moment. Half an hour separates a permitted flight from a prohibited one. Note that lighting is not decoration, it is what lets another aircraft see you, which is what prevents a collision in the air."],
eq:'t_end = sunset + 30 min (civil twilight)',
legend:'civil twilight in most latitudes lasts 20–40 minutes',
params:[{k:'ss',l:['وقت الغروب','Sunset time'],u:'h',min:16,max:20,step:0.1,def:17.8,d:1},
        {k:'now',l:['الوقت الآن','Current time'],u:'h',min:16,max:21,step:0.1,def:18.1,d:1}],
calc:function(p){var end=p.ss+0.5, left=end-p.now;
  return {end:end,left:left*60,ok:left>0?1:0,dark:Math.max(0,p.now-p.ss)*60};},
tiles:[{k:'end',l:['نهاية السماح','End of the allowance'],u:'h',d:2},{k:'left',l:['المتبقي','Time left'],u:'min',d:0},
       {k:'dark',l:['منذ الغروب','Since sunset'],u:'min',d:0},{k:'ok',l:['الحالة','State'],u:'',d:0,fmt:'text'}],
draw:function(g,p,r){
  g.clear();
  var y=g.H*0.55, x0=g.W*0.08, x1=g.W*0.92;
  var h0=16, h1=21, X=function(h){return x0+(x1-x0)*(h-h0)/(h1-h0);};
  g.line([[x0,y],[x1,y]],'#3b506e',4);
  g.line([[X(p.ss),y],[X(r.end),y]],g.c.warm,7);
  g.line([[X(r.end),y],[x1,y]],g.c.red,7);
  g.line([[X(p.now),y-26],[X(p.now),y+26]],g.c.acc,2.4);
  g.text(X(p.ss),y-40,g.t(['الغروب','sunset'])+' '+p.ss.toFixed(1),{size:11,color:g.c.warm});
  g.text(X(r.end),y+34,g.t(['نهاية السماح','allowance ends']),{size:11,color:g.c.red});
  g.text(X(p.now),y-40,g.t(['الآن','now']),{size:11,color:g.c.acc});
  g.text(g.W/2,g.H-16,g.t(['المتبقي','left'])+' '+r.left.toFixed(0)+' min',{size:12.5,color:g.c.txt});
},
take:['بعد الغروب بنصف ساعة تنتهي فترة السماح ما لم تكن الطائرة مجهزة بإضاءة تُرى من {3} أميال. الإضاءة شرط لا إضافة.','Half an hour after sunset the allowance ends unless the aircraft carries lighting visible from three miles. The lighting is the condition, not an extra.'],
simp:['الغروب في يوم واحد وفي خط عرض واحد، ولا حساب للغروب المدني الحقيقي ولا للفصول.','One sunset on one date at one latitude, ignoring the real civil twilight and seasons.'],
src:'FAA 14 CFR 107.29 (operations at night with anti-collision lighting) and 107.31 visibility; civil twilight definition from the US Naval Observatory. Verify current text before flying.'});
