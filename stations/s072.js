S({id:72,cat:'link',
t:['فقدان الوصلة: ماذا يحدث بعدها','Link loss: what happens next'],
cap:['المسافة المقطوعة بعد فقد الإشارة حتى بدء العودة.','Distance covered after signal loss until the return starts.'],
idea:['فقدان الوصلة ليس نهاية الرحلة إن كان النظام مُعدًّا. لكن بين لحظة الفقدان وبدء العودة تقطع الطائرة مسافة. كل ثانية تأخير في الاكتشاف تعني أمتارًا إضافية.','Losing the link is not the end of the flight if the system is configured. But between loss and the start of the return the craft covers distance. Every second of detection delay is extra metres.'],
plain:["فقدان الإشارة مش نهاية الرحلة لو النظام مظبوط. الطيارة بتحس إن الإشارة راحت، وبتستنى تأخير معين، وبعدين بتبدأ ترجع لوحدها. المشكلة إن بين لحظة الفقدان وبدء العودة الطيارة بتمشي مسافة، والمسافة دي بتزيد مع السرعة ومع كل ثانية استنى. تخيل طيارة ورقية شالتها الريح: بين ما تحس إنك فقدتها وبين ما تجري وراها، هي بتبقى مشيت مسافة.\n\n«زمن الاكتشاف» هو الوقت اللي النظام بياخده عشان يتأكد إن الإشارة راحت، وبيبقى ثانية تقريبًا. و«تأخير الإعداد» هو اللي إنت بتظبطه في البرنامج قبل ما تبدأ العودة. والمسافة المقطوعة هي السرعة مضروبة في مجموع الزمنين.\n\nعلى الشاشة السرعة {12} متر في الثانية، وزمن الاكتشاف {1} ثانية، وتأخير الإعداد {3} ثوان، فالمسافة {48} مترًا. ولو التأخير بقى {10} ثوان، المسافة تطلع لـ {132} مترًا. والحالة {1} معناها إن الزمن الكلي أقل من {5} ثوان. جرّب تزوّد التأخير: المسافة تكبر بسرعة، والطيارة تقرب من حيطة أو شجرة.\n\nالفايدة خارج الدرس إن الرقم ده هو اللي بتظبطه قبل كل مهمة: في مكان فيه مباني، قلل التأخير عشان الطيارة متقربش من عائق، وفي مكان مفتوح ممكن تزوّده عشان تتجنب العودة الكاذبة. الإعداد الغلط بيكلف طيارة، والإعداد الصح بيكلفك دقيقة تفكير."," Losing the link is not the end of the flight if the system is set up. The aircraft notices the signal is gone, waits a set delay, then starts coming home on its own. The problem is that between losing the link and starting back it covers distance, and that distance grows with speed and with every second of waiting. Picture a paper plane carried off by the wind: between realising it is gone and running after it, it has already travelled.\n\nDetection time is how long the system takes to confirm the link is lost, usually about a second. Configured delay is the wait you set in software before the return begins. Distance covered is speed times the sum of the two.\n\nOn the screen speed is 12 metres per second, detection is 1 second and the configured delay is 3, so the distance is 48 metres. With a 10 second delay the distance becomes 132 metres. The state is 1 while the total stays under 5 seconds. Increase the delay and the distance grows fast, and the aircraft gets closer to a wall or a tree.\n\nWhy it matters outside the classroom: this is what you set before every mission. Among buildings, shorten the delay so the aircraft does not drift toward an obstacle; in open ground you can lengthen it to avoid a false return. A wrong setting costs an aircraft, and the right one costs a minute of thought."],
eq:'d = V · (t_detect + t_failsafe)',
legend:'t_detect time to declare loss [s] · t_failsafe configured delay [s]',
params:[{k:'V',l:['السرعة','Speed'],u:'m/s',min:2,max:25,step:0.5,def:12},
        {k:'td',l:['زمن الاكتشاف','Detection time'],u:'s',min:0.2,max:5,step:0.1,def:1,d:1},
        {k:'tf',l:['تأخير الإعداد','Configured failsafe delay'],u:'s',min:0,max:10,step:0.5,def:3,d:1}],
calc:function(p){var d=p.V*(p.td+p.tf);return {d:d,td:p.td+p.tf,at10:p.V*(p.td+p.tf)/10,ok:(p.td+p.tf)<5?1:0};},
tiles:[{k:'d',l:['المسافة بعد الفقدان','Distance after loss'],u:'m',d:0},{k:'td',l:['الزمن الكلي','Total time'],u:'s',d:1},
       {k:'at10',l:['لكل 10 م/ث','Per 10 m/s'],u:'m',d:0},{k:'ok',l:['الحالة','State'],u:'',d:0,fmt:'text'}],
draw:function(g,p,r){
  g.clear();
  var x0=g.W*0.1, x1=g.W*0.9, y=g.H*0.5;
  g.line([[x0,y],[x1,y]],'#3b506e',3);
  var a=x0+(x1-x0)*p.td/(p.td+p.tf+3), b=x0+(x1-x0)*(p.td+p.tf)/(p.td+p.tf+3);
  g.line([[x0,y],[a,y]],g.c.blue,4);
  g.line([[a,y],[b,y]],g.c.warm,4);
  g.line([[b,y],[x1,y]],g.c.acc,4);
  g.text(x0+6,y-18,g.t(['آخر إشارة','last packet']),{align:'left',size:11,color:g.c.blue});
  g.text(a,y+18,g.t(['اكتشاف','detect']),{size:11,color:g.c.warm});
  g.text(b,y-18,g.t(['بدء العودة','return starts']),{size:11,color:g.c.acc});
  g.text(g.W/2,g.H-20,g.t(['المسافة المقطوعة','distance covered'])+' '+r.d.toFixed(0)+' m',{size:13,color:g.c.txt});
},
take:['بسرعة {12} م/ث واكتشاف بعد ثانية وتأخير {3} ثوان، تقطع الطائرة {48} مترًا قبل أن تبدأ العودة. لو كان التأخير {10} ثوان لكانت {132} مترًا.','At 12 m/s with one second of detection and a 3 s delay the craft covers 48 m before returning. A 10 s delay makes it 132 m.'],
simp:['السرعة ثابتة أثناء الفقدان، ولا حساب لالتفاف الطائرة ولا لارتفاعها.','Constant speed during the loss, ignoring the turn back and altitude.'],
src:'Failsafe behaviour as documented in ArduPilot and PX4 failsafe configuration guides; the distance relation is simple kinematics.'});
