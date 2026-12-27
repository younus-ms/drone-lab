S({id:48,cat:'control',
t:['ماذا يفعل كل حد في PID','What each PID term does'],
cap:['محاكاة حلقة تحكم بثلاثة معاملات: التجاوز والاستقرار والفارق النهائي.','A simulated loop with three gains: overshoot, settling and steady error.'],
idea:['الحد النسبي يرد بقوة الخطأ، والتكاملي يمحو الخطأ المتبقي، والتفاضلي يبطئ قبل الوصول. الزيادة في النسبي تسرّع وتزيد التذبذب، والتكاملي يزيل الفارق لكنه يبطئ.','The proportional term answers the error, the integral erases what is left, and the derivative brakes before arrival. More P speeds up and oscillates, I removes the offset but slows the loop.'],
plain:["منظم PID هو الطريقة اللي الطيارة بتصحح بيها نفسها. فيه تلات حدود: النسبي بيبص على الخطأ الحالي ويرد بقوة متناسبة معاه، التكاملي بيجمع الأخطاء الصغيرة اللي بتفضل موجودة ويمحوها، والتفاضلي بيبص على سرعة تغير الخطأ ويبطئ قبل ما يوصل. كل حد ليه فايدة وليه تمن، والمهارة في المزج بينهم. تخيل سواق بيعدّل الدركسيون: النسبي هو قد إيه بيلف، والتكاملي هو تصحيحه للانحراف اللي بيفضل ماشي، والتفاضلي هو تخفيفه اللفة قبل المنحنى عشان ميعوّضش.\n\n«الخطأ» هو الفرق بين الهدف والواقع. و«التجاوز» هو عدّى الهدف. و«زمن الاستقرار» هو الوقت لحد ما يثبت. و«الخطأ المتبقي» هو اللي بيفضل بعد ما يهدى، والتكاملي هو اللي بيقفله.\n\nعلى الشاشة القيم الابتدائية {4} و{1.2} و{1.0}. الحركة اللي على الرسم بتحسب الحلقة خطوة بخطوة. جرّب ترفع النسبي لـ {8}: الاستجابة تبقى أسرع بس التجاوز يكبر. جرّب تشيل التكاملي خالص: هيبقى فيه خطأ باقي مش بيقفل. وزوّد التفاضلي: الاهتزاز يهدى.\n\nالفايدة خارج الدرس إن الرقم ده هو اللي بيخلي الدرون يثبت في الهوا من غير ما يتمايل. والفرق بين ضبط كويس وضبط سيّئ بيبان في الفيديو مباشرة: ضبط سيّئ معناه كاميرا بتترعش، وضبط كويس معناه صورة ثابتة زي إنها من ترايبود."," A PID controller is how a drone corrects itself. It has three parts: the proportional term looks at the current error and answers in proportion to it, the integral term collects the small errors that persist and erases them, and the derivative term looks at how fast the error is changing and brakes before arrival. Each has a benefit and a cost, and the skill is in the mix. Picture a driver steering: proportional is how far the wheel turns, integral is correcting the drift that keeps pulling the car, and derivative is easing off before the corner so as not to overshoot.\n\nError is the gap between the target and reality. Overshoot is passing the target. Settling time is how long until it holds still. Residual error is what remains once it settles, and the integral term is what closes it.\n\nOn the screen the starting values are 4, 1.2 and 1.0. The trace on the chart steps the loop forward in time. Raise proportional to 8 and the response gets faster but overshoot grows. Remove the integral term and a leftover error never closes. Add derivative and the wobble calms down.\n\nWhy it matters outside the classroom: this is what makes a drone hold position without swaying. The difference between good and bad tuning shows directly in the footage: bad tuning means a shaking camera, good tuning means a still image as if from a tripod."],
eq:'u = Kp·e + Ki·∫e dt + Kd·de/dt',
legend:'e = setpoint − measured · simulated plant: second-order, damping 2',
params:[{k:'Kp',l:['الحد النسبي','Proportional'],u:'',min:0,max:12,step:0.2,def:4,d:1},
        {k:'Ki',l:['الحد التكاملي','Integral'],u:'',min:0,max:8,step:0.1,def:1.2,d:1},
        {k:'Kd',l:['الحد التفاضلي','Derivative'],u:'',min:0,max:6,step:0.1,def:1.0,d:1}],
calc:function(p){var x=0,v=0,i=0,dt=0.005,peak=0,settle=0,last=0;
  for(var k=0;k<1200;k++){var e=1-x;i+=e*dt;var d=-v;var u=p.Kp*e+p.Ki*i+p.Kd*d;
    if(u>1.6)u=1.6;if(u<-1.6)u=-1.6;
    var a=u-2*v-x;v+=a*dt;x+=v*dt;
    if(x>peak)peak=x;
    if(Math.abs(x-1)<0.02){last=last+dt;if(last>settle)settle=k*dt;}else last=0;
  }
  return {peak:peak*100,os:(peak-1)*100,settle:settle,err:(1-x)*100,fi:i};},
tiles:[{k:'os',l:['التجاوز','Overshoot'],u:'%',d:1},{k:'settle',l:['زمن الاستقرار','Settling time'],u:'s',d:2},
       {k:'err',l:['الخطأ المتبقي','Residual error'],u:'%',d:2},{k:'peak',l:['القيمة العظمى','Peak value'],u:'%',d:0}],
draw:function(g,p,r){
  g.clear();
  var x=0,v=0,i=0,dt=0.005,pts=[];
  for(var k=0;k<1200;k++){var e=1-x;i+=e*dt;var u=p.Kp*e+p.Ki*i+p.Kd*(-v);
    if(u>1.6)u=1.6;if(u<-1.6)u=-1.6;
    var a=u-2*v-x;v+=a*dt;x+=v*dt;if(k%8===0)pts.push([k*dt,x]);}
  var ymax=Math.max(1.5,r.peak/100+0.2);
  g.chart({x:{min:0,max:6,label:g.t(['الزمن (ثانية)','time (s)'])},y:{min:0,max:ymax,label:g.t(['الاستجابة','response'])},
    series:[{pts:pts,color:g.c.acc}],marks:[{y:1,color:g.c.dim}]});
},
take:['زيادة الحد النسبي تسرّع الاستجابة لكنها ترفع التجاوز. الحد التكاملي يزيل الفارق النهائي لكنه يضيف بطئًا وتذبذبًا منخفض التردد.','Raising P speeds the response but adds overshoot. The integral term removes steady error at the cost of slowness and low-frequency oscillation.'],
simp:['نموذج نبات بسيط من الدرجة الثانية، بلا تأخير حساس ولا ضوضاء ولا حد لمعدل تغير الأمر.','A simple second-order plant with no sensor lag, noise or command rate limit.'],
src:'PID structure from Ogata, Modern Control Engineering; discrete simulation with dt of 5 ms, same as a 200 Hz flight loop.'});
