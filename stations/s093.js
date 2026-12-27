S({id:93,cat:'ops',
t:['الاهتزاز ومعايير القياس','Vibration and the measurement standard'],
cap:['سرعة الاهتزاز مقابل الدوران، ومناطق التصنيف.','Vibration velocity against rpm, with the classification bands.'],
idea:['الاهتزاز يُقاس بسرعة بالملليمتر في الثانية لا بالإحساس. المعايير تصنف الآلات إلى مناطق من A إلى D، والانتقال من منطقة إلى أخرى يعني صيانة.','Vibration is measured as velocity in millimetres per second, not by feel. Standards classify machines into bands A to D, and moving up a band means maintenance.'],
plain:["الاهتزاز مش حاجة بتحسها بإيدك وخلاص، هو رقم بيتقاس. المعايير الصناعية بتقيس سرعة الاهتزاز بالملليمتر في الثانية، وبتقسم الآلات لمناطق من A لـ D حسب الشدة. المنطقة A معناها آلة سليمة، وD معناها محتاجة صيانة فورًا. والانتقال من منطقة للتانية مش مسألة إحساس، هو قرار صيانة. تخيل إنك بتحس بحرارة جسمك بإيدك: تقدير تقريبي، لكن الترمومتر هو اللي بيقولك فيه حمى ولا لأ.\n\n«سعة الاهتزاز» هي أقصى إزاحة بالميكرومتر. و«سرعة الاهتزاز» هي السرعة اللي الجسم بيتحرك بيها وهو بيهتز، وبتتحسب من السعة والتردد مع بعض. والتردد بيفرق جدًا: نفس السعة على تردد أعلى معناها سرعة أعلى وطاقة أكبر.\n\nعلى الشاشة السعة {30} ميكرومتر والتردد {120} هرتز. سرعة الاهتزاز = {30 × 2π × 120 ÷ 1.414} = {16} ملليمتر في الثانية، فالمنطقة D، والحالة {0}. والتسارع {1.74} جي. جرّب تنزّل التردد لـ {40} هرتز: السرعة تنزل لـ {5.3}، والمنطقة تبقى C.\n\nالفايدة خارج الدرس إن الرقم ده هو اللي بيخلي الصيانة مبنية على قياس مش على إحساس. الطيار اللي بيقول «الطيارة بتهتز شوية» مش هيعرف هو في منطقة B ولا D، والقياس هو اللي بيقول. وفي الميدان، الاهتزاز الزيادة بيوصل للحساس فيخلي الطيارة تعمل تصحيحات غلط."," Vibration is not something you feel by hand and leave at that, it is a measured number. Industry standards measure vibration velocity in millimetres per second and split machines into bands A to D by severity. Band A means a healthy machine, D means maintenance now. Moving up a band is a maintenance decision, not a feeling. Picture judging your temperature with your hand: a rough guess, while a thermometer tells you whether there is a fever.\n\nAmplitude is the peak displacement in micrometres. Vibration velocity is how fast the body moves while shaking, computed from amplitude and frequency together. Frequency matters a lot: the same amplitude at a higher frequency means higher velocity and more energy.\n\nOn the screen amplitude is 30 micrometres at 120 hertz. Vibration velocity is 30 times 2 pi times 120, divided by 1.414, which is 16 millimetres per second, so the band is D and the state is 0. Acceleration is 1.74 g. Drop the frequency to 40 hertz and velocity falls to 5.3 and the band becomes C.\n\nWhy it matters outside the classroom: this makes maintenance depend on a measurement rather than a feeling. A pilot who says the aircraft shakes a bit does not know whether that is band B or D, and the measurement says. In the field, excess vibration reaches the sensor and makes the aircraft apply wrong corrections."],
eq:'v_rms = A · 2π·f / √2\nحيث A الإزاحة بالمتر',
legend:'ISO 10816 bands for small machines: A < 0.71, B < 1.8, C < 4.5, D > 4.5 mm/s',
params:[{k:'A',l:['سعة الاهتزاز','Vibration amplitude'],u:'µm',min:1,max:200,step:1,def:30},
        {k:'f',l:['التردد','Frequency'],u:'Hz',min:20,max:500,step:5,def:120}],
calc:function(p){var v=p.A*1e-6*2*Math.PI*p.f/Math.SQRT2*1000;
  var zone=v<0.71?'A':v<1.8?'B':v<4.5?'C':'D';
  return {v:v,zone:zone,ok:v<1.8?1:0,acc:p.A*1e-6*Math.pow(2*Math.PI*p.f,2)/9.81};},
tiles:[{k:'v',l:['سرعة الاهتزاز','Vibration velocity'],u:'mm/s',d:2},{k:'zone',l:['المنطقة','Zone'],u:'',d:0,fmt:'text'},
       {k:'acc',l:['التسارع','Acceleration'],u:'g',d:2},{k:'ok',l:['الحالة','State'],u:'',d:0,fmt:'text'}],
draw:function(g,p,r){
  g.clear();
  var y=g.H*0.5, x0=g.W*0.1, x1=g.W*0.9;
  var bands=[{v:0.71,c:'rgba(104,211,145,.25)',n:'A'},{v:1.8,c:'rgba(63,208,196,.22)',n:'B'},{v:4.5,c:'rgba(246,173,85,.22)',n:'C'},{v:10,c:'rgba(245,101,101,.22)',n:'D'}];
  var max=10, prev=0;
  bands.forEach(function(b){var w=(x1-x0)*(b.v-prev)/max;
    g.box(x0+(x1-x0)*prev/max,y-24,w,48,{fill:b.c,stroke:'#2b3c55',r:0});
    g.text(x0+(x1-x0)*(prev+b.v)/2/max,y,b.n,{size:13,color:g.c.txt});prev=b.v;});
  var xm=x0+(x1-x0)*Math.min(1,r.v/max);
  g.vline(xm,y-40,y+40,g.c.warm,[4,3]);
  g.text(xm,y-52,r.v.toFixed(2)+' mm/s',{size:12,color:g.c.warm});
  g.text(g.W/2,g.H-16,g.t(['المناطق: A جديد، B مقبول، C يحتاج صيانة، D خطر','A new, B acceptable, C maintenance, D danger']),{size:11,color:g.c.dim});
},
take:['سعة {30} ميكرومترًا على {120} هرتز تعطي {16} مم/ث، أي المنطقة D. نفس السعة على {40} هرتزًا تعطي {5} فقط، فالتردد لا يقل أهمية عن السعة.','A 30 µm amplitude at 120 Hz gives 16 mm/s, zone D. The same amplitude at 40 Hz gives only 5, so frequency matters as much as amplitude.'],
simp:['اهتزاز جيبي على تردد واحد، ولا حساب لطيف الترددات ولا لاتجاه القياس.','Sinusoidal vibration at a single frequency, ignoring the spectrum and measurement direction.'],
src:'ISO 10816-1 vibration severity bands for small machines; velocity RMS from sinusoidal displacement.'});
