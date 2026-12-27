S({id:43,cat:'payload',
t:['مركز الثقل وحدود الاتزان','Centre of gravity and its limits'],
cap:['موضع مركز الثقل مع الحمولة، وحدود الأمان حول مركز الهندسة.','Centre of gravity with payload, and the safe band around the geometric centre.'],
idea:['الطائرة تحمل نفسها من مركز ثقلها. لو خرج المركز عن حدود ضيقة، تحتاج المراوح الأمامية دفعًا أكبر باستمرار، فتفقد هامش التحكم في اتجاه واحد.','An aircraft carries itself at its centre of gravity. If the centre leaves a narrow band, the front rotors work harder all the time and control margin is lost on that side.'],
plain:["الطيارة بتحمل نفسها من نقطة واحدة اسمها مركز الثقل، وكل حاجة لازم تتوازن حواليها. لو حمّلت الكاميرا في المقدمة، مركز الثقل بيتحرك للأمام، والمراوح الأمامية بتبقى شايلة أكتر، والطيارة بتحتاج جهد مستمر عشان تفضل أفقية. ولو المركز خرج عن حدود الأمان، ممكن تفقد السيطرة تمامًا في اتجاه واحد. تخيل إنك شايل شنطة على دراجة: لو علقتها على العجلة الأمامية، الدراجة بقت عصبية وصعبة، ولو حطيتها في النص، كل حاجة بتبقى طبيعية.\n\n«مركز الثقل» هو نقطة التوازن، وبتتحسب كمتوسط موزون لكتل الأجزاء ومواضعها. و«حد الأمان» هنا نسبة من المسافة بين المراوح، عادة حوالي {5} في المية. و«الحالة» في الشاشة بتقول {1} لو داخل الحد و{0} لو خارجه.\n\nعلى الشاشة الهيكل {1.6} كجم ومركزه {0.25} متر من المقدمة، والحمولة {0.5} كجم على {0.45} متر. مركز الثقل = {(1.6 × 0.25 + 0.5 × 0.45) ÷ 2.1} = {0.298} متر، أي إزاحة {4.8} سنتيمتر للأمام. وحد الأمان {0.0175} متر فقط، فالحالة {0}، يعني الحمولة خرجت بالمركز بره الحد. جرّب تحرّك الحمولة لـ {0.28} متر وتشوف الحالة بتتحول لـ {1}.\n\nالفايدة خارج الدرس إن الرقم ده هو سبب إن الشركات بتحط البطارية في النص بالظبط. تركيب كاميرا في المقدمة أو حساس في الخلف بيلخبط الاتزان، وممكن يخلي الطيارة «تسحب» لناحية معينة، والطيار يحس إنها عايزة تلف لوحدها."," An aircraft carries itself at one point called the centre of gravity, and everything has to balance around it. Load the camera at the nose and the centre moves forward, the front rotors carry more, and the aircraft works continuously to stay level. If the centre leaves the safe band it can lose control in one direction entirely. Picture a bag on a bicycle: hang it on the front wheel and the bike becomes twitchy and hard to steer, put it in the middle and everything is normal.\n\nThe centre of gravity is the balance point, computed as the weighted average of the masses and their positions. The safe limit here is a share of the rotor spacing, usually about 5 percent. The state tile shows 1 inside the limit and 0 outside it.\n\nOn the screen the frame is 1.6 kg with its centre 0.25 metres from the nose, and the payload is 0.5 kg at 0.45 metres. The centre of gravity is 1.6 times 0.25 plus 0.5 times 0.45, divided by 2.1, which is 0.298 metres, a shift of 4.8 centimetres forward. The safe limit is only 0.0175 metres, so the state is 0, the payload has pushed the centre out of the band. Move the payload to 0.28 metres and watch the state become 1.\n\nWhy it matters outside the classroom: this is why manufacturers put the battery exactly in the middle. A camera at the nose or a sensor at the tail throws the balance off, and the aircraft may start pulling to one side, so the pilot feels it wants to turn on its own."],
eq:'x_cg = Σ(m_i·x_i) / Σ m_i\nحد الأمان: |x_cg − x_geo| ≤ 0.05·L',
legend:'x measured from the nose · L wheelbase between rotors [m]',
params:[{k:'mf',l:['كتلة الهيكل','Frame mass'],u:'kg',min:0.3,max:15,step:0.1,def:1.6},
        {k:'xf',l:['موضع مركز الهيكل','Frame centre from nose'],u:'m',min:0.1,max:0.6,step:0.01,def:0.25,d:2},
        {k:'mp',l:['الحمولة','Payload'],u:'kg',min:0,max:4,step:0.1,def:0.5,d:2},
        {k:'xp',l:['موضع الحمولة','Payload position from nose'],u:'m',min:0.05,max:0.6,step:0.01,def:0.45,d:2},
        {k:'L',l:['المسافة بين المراوح','Rotor spacing'],u:'m',min:0.2,max:1.2,step:0.01,def:0.35,d:2}],
calc:function(p){var xc=(p.mf*p.xf+p.mp*p.xp)/(p.mf+p.mp), lim=0.05*p.L;
  return {xcg:xc,off:xc-p.xf,lim:lim,ok:Math.abs(xc-p.xf)<=lim?1:0,margin:lim-Math.abs(xc-p.xf)};},
tiles:[{k:'xcg',l:['مركز الثقل من المقدمة','Centre of gravity from nose'],u:'m',d:3},{k:'off',l:['الإزاحة عن المركز','Offset from centre'],u:'m',d:3},
       {k:'lim',l:['حد الأمان','Safe limit'],u:'m',d:3},{k:'ok',l:['الحالة','State'],u:'',d:0,fmt:'text'}],
draw:function(g,p,r){
  g.clear();
  var x0=g.W*0.12, x1=g.W*0.88, y=g.H*0.42, L=x1-x0;
  g.line([[x0,y],[x1,y]],'#3b506e',4);
  g.rotor(x0,y,26,{blades:2,angle:-0.5});g.rotor(x1,y,26,{blades:2,angle:-0.5});
  g.text(x0,y+44,'1',{size:11,color:g.c.dim});g.text(x1,y+44,'2',{size:11,color:g.c.dim});
  var px=function(x){return x0+L*x/p.L;};
  g.vline(px(p.xf),y-60,y+30,g.c.blue,[4,4]);
  g.text(px(p.xf),y-70,g.t(['مركز الهيكل','frame centre']),{size:11,color:g.c.blue});
  g.dot(px(r.xcg),y,7,g.c.warm);
  g.text(px(r.xcg),y-26,g.t(['مركز الثقل','CG'])+' '+r.xcg.toFixed(3)+' m',{size:11.5,color:g.c.warm});
  var band=g.ctx;band.save();band.fillStyle=r.ok?'rgba(104,211,145,.12)':'rgba(245,101,101,.14)';
  band.fillRect(px(p.xf-r.lim),y-12,px(p.xf+r.lim)-px(p.xf-r.lim),24);band.restore();
  g.text(g.W/2,g.H-20,r.ok?g.t(['داخل الحدود','within limits']):g.t(['خارج الحدود','outside limits']),{size:13,color:r.ok?g.c.ok:g.c.red});
},
take:['حمولة {0.5} كجم على مسافة {0.45} متر من المقدمة تنقل المركز {4} سنتيمترات. الحد هنا {1.7} سنتيمتر فقط، فالحمولة تحتاج أن تكون قريبة من المركز.','A 0.5 kg payload 0.45 m from the nose shifts the centre by about 4 cm. The limit here is under 2 cm, so payload must sit near the centre.'],
simp:['الوزن موزع في نقاط فقط، ولا حساب لعزم القصور ولا للارتفاع. الواقع: الحمولة العالية ترفع مركز الثقل.','Mass lumped at single points, with no inertia or height term. In reality a high payload raises the centre of gravity.'],
src:'Centre-of-gravity calculation from basic statics; the 5 percent of rotor spacing band is representative of multirotor tuning guidance.'});
