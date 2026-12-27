S({id:95,cat:'ops',
t:['حجم سجل الطيران','Flight log size'],
cap:['حجم السجل مقابل معدل التسجيل وعدد الحقول.','Log size against logging rate and field count.'],
idea:['السجل هو ما يفسر الحادث بعد وقوعه. معدل {100} هرتز لعشرين حقلًا يعطي ملفًا صغيرًا لكل رحلة، لكن تسجيل كل شيء بمعدل {1000} هرتز يستهلك بطاقة الذاكرة.','The log is what explains an incident after it happens. A hundred hertz over twenty fields gives a small file per flight, but logging everything at a thousand hertz fills the card.'],
plain:["سجل الطيران هو اللي بيفسر الحادث بعد ما يحصل. فيه الأرقام اللي بتقول إيه اللي حصل بالظبط: التيار، الجهد، الوضع، الأوامر. وكل ما تسجل أكتر، الملف يكبر أسرع. والمقايضة إنك تسجل اللي يهمك بمعدل معقول، مش كل حاجة بأعلى معدل. تخيل إنك بتسجل مكالمة: التسجيل بيفيدك في الخلاف، لكن تسجيل كل مكالمة طول اليوم بيملا الذاكرة.\n\n«معدل التسجيل» هو عدد المرات في الثانية اللي بيتكتب فيها سطر. و«الحقل» هو كل قيمة بتسجلها، زي التيار أو الجهد، وبتتخزن في أربع بايت. والحجم الكلي = {المعدل × الحقول × 4 × الزمن}.\n\nعلى الشاشة معدل {100} هرتز و{30} حقلًا و{15} دقيقة. الحجم = {100 × 30 × 4 × 900} = {10.8} ميجابايت، أي {0.72} ميجابايت في الدقيقة. وبطاقة {32} جيجابايت تكفي {2962} رحلة. جرّب ترفع المعدل لـ {1000}: الحجم يبقى {108} ميجابايت، والبطاقة تكفي {296} رحلة بس.\n\nالفايدة خارج الدرس إن الرقم ده هو اللي بيحدد إعدادات التسجيل قبل المهمة: تسجيل عالي في رحلة تجريبية عشان تحلل، وتسجيل متوسط في الشغل اليومي عشان الذاكرة تكفي. واللي بيسجل كل حاجة على الآخر بيلاقي نفسه بينسخ ملفات كل يوم، واللي بيسجل قليل بيلاقي نفسه مش عارف إيه اللي حصل."," The flight log is what explains an incident after it happens. It holds the numbers that say exactly what occurred: current, voltage, attitude, commands. The more you log, the faster the file grows, and the trade is to record what matters at a sensible rate rather than everything at the highest rate. Picture recording a phone call: the recording helps in a dispute, but recording every call all day fills the memory.\n\nLogging rate is how many times per second a line is written. A field is each value you record, such as current or voltage, stored in four bytes. Total size is rate times fields times four times duration.\n\nOn the screen the rate is 100 hertz over 30 fields for 15 minutes. Size is 100 times 30 times 4 times 900, which is 10.8 megabytes, or 0.72 megabytes per minute. A 32 gigabyte card holds 2962 such flights. Raise the rate to 1000 and the file becomes 108 megabytes and the card holds only 296 flights.\n\nWhy it matters outside the classroom: this sets your logging before the mission, high rate on a test flight you want to analyse, moderate rate for daily work so the card lasts. Whoever logs everything ends up copying files daily, and whoever logs too little ends up not knowing what happened."],
eq:'bytes = rate · fields · bytes_per_field · t\nMB = bytes / 1e6',
legend:'each field stored as a 4-byte float',
params:[{k:'rate',l:['معدل التسجيل','Logging rate'],u:'Hz',min:10,max:1000,step:10,def:100},
        {k:'fields',l:['عدد الحقول','Fields'],u:'',min:5,max:200,step:5,def:30},
        {k:'t',l:['زمن الرحلة','Flight time'],u:'min',min:1,max:60,step:1,def:15}],
calc:function(p){var b=p.rate*p.fields*4*p.t*60;
  return {mb:b/1e6,perMin:p.rate*p.fields*4*60/1e6,flights:Math.floor(32000/(b/1e6)),gb:b/1e9};},
tiles:[{k:'mb',l:['حجم الرحلة','Size per flight'],u:'MB',d:2},{k:'perMin',l:['لكل دقيقة','Per minute'],u:'MB',d:2},
       {k:'flights',l:['رحلات في 32 جيجابايت','Flights in 32 GB'],u:'',d:0},{k:'gb',l:['بعد 100 رحلة','After 100 flights'],u:'GB',d:2}],
draw:function(g,p,r){
  g.clear();
  g.plot(function(rate){return rate*p.fields*4*p.t*60/1e6;},10,1000,null,null,
    {xl:['معدل التسجيل (هرتز)','logging rate (Hz)'],yl:['حجم الرحلة (ميجابايت)','size per flight (MB)'],mark:p.rate,mlabel:r.mb.toFixed(1)+' MB',color:g.c.blue,fill:'rgba(99,179,237,.10)',y0fix:0});
},
take:['{100} هرتز على {30} حقلًا لمدة {15} دقيقة تعطي {10.8} ميجابايت. بمعدل {1000} هرتز يصبح {108}، أي عشرة أضعاف.','A hundred hertz over thirty fields for fifteen minutes gives 10.8 MB. At a thousand hertz it becomes 108, ten times as much.'],
simp:['كل حقل أربعة بايتات بلا ضغط ولا رأس للملف، والتسجيل مستمر.','Every field four bytes with no compression or header, and logging never pauses.'],
src:'Log size relation from flight-controller logging documentation (ArduPilot and PX4 log formats use 4-byte floats per field).'});
