S({id:53,cat:'control',
t:['تشبع المحركات عند الأمر الكبير','Motor saturation on a large command'],
cap:['أربعة أوامر دفع، وسقف لكل مروحة: الأمر الكبير يُقصّ ويقل اللف الفعلي.','Four thrust demands with a ceiling on each rotor: a large command is clipped and roll authority shrinks.'],
idea:['المروحة لا تستطيع أن تعطي أكثر من دفعها الأقصى. عند أمر لف كبير، تصل مروحتان إلى السقف، فيصبح الأمر المطلوب أكبر من الممكن، وتفقد الطائرة جزءًا من استجابتها.','A rotor cannot give more than its maximum thrust. On a large roll command two rotors hit the ceiling, the demand exceeds what is possible, and the craft loses part of its response.'],
plain:["كل مروحة ليها سقف: مهما زوّدت الأمر، مش هتدي أكتر من أقصى دفع عندها. ولما تطلب من الحلقة أمر لف كبير، مروحتين بيوصلوا للسقف، والمروحتين التانيين بينزلوا، فالأمر اللي اتنفذ بيبقى أقل من اللي اتطلب. يعني الطيارة بتفقد جزء من قدرتها على اللف بالظبط في اللحظة اللي محتاجاها. تخيل إنك بتلف مفتاح على الآخر: بعد ما يوصل لآخره، اللف الزيادة مش بتنفع، إنت بس بتضغط على الفاضي.\n\n«دفع التحويم لكل مروحة» هو نصيب المروحة من الوزن. و«أقصى دفع» هو اللي الموتور والمروحة يقدروا يدوه. و«معامل القص» رقم بيقول الأمر اتقص كام، والـ{1} معناها الأمر اتنفذ بالكامل.\n\nعلى الشاشة دفع التحويم {4.9} نيوتن، والهامش {1.8} ضعف، فأقصى دفع {8.82} نيوتن. بأمر لف {70} في المئة، أعلى أمر على مروحة {6.79} نيوتن، وهو أقل من السقف، فمعامل القص {1.00} والأمر اتنفذ بالكامل. جرّب تنزّل الهامش لـ {1.2}: السقف يبقى {5.88}، وأعلى أمر {6.79}، فالقص يبدأ ومعامل القص ينزل لـ {0.87}.\n\nالفايدة خارج الدرس إن الرقم ده هو اللي بيفسر ليه الطيارة بتحس «طرية» في الهوا القوي أو في المناورات العنيفة: المراوح على أقصاها ومفيش فايض تلف بيه. وعشان كده المصممين بيحطوا هامش دفع، مش عشان الطيران العادي، عشان اللحظات اللي بتحتاج فيها كل حاجة."," Every rotor has a ceiling: however hard you command it, it cannot give more than its maximum thrust. When the loop asks for a large roll, two rotors reach the ceiling while the other two drop, so the command actually delivered is less than the one requested. The aircraft loses part of its roll authority exactly when it needs it. Picture turning a key to its stop: past the stop, extra turning does nothing, you are just pressing on air.\n\nHover thrust per rotor is that rotor's share of the weight. Maximum thrust is what the motor and prop can give. The clipping factor says how much of the command survived, with 1 meaning all of it.\n\nOn the screen hover thrust is 4.9 newtons and the margin is 1.8 times, so the maximum is 8.82 newtons. At a 70 percent roll command the highest demand is 6.79 newtons, below the ceiling, so the clipping factor is 1.00 and the command goes through fully. Drop the margin to 1.2 and the ceiling becomes 5.88 against a demand of 6.79, so clipping starts and the factor falls to 0.87.\n\nWhy it matters outside the classroom: this explains why an aircraft feels soft in strong wind or in aggressive manoeuvres. The rotors are at their limit and there is no surplus left to roll with. That is why designers keep a thrust margin, not for normal flight, but for the moments when everything is needed."],
eq:'T_i = T0 ± Δ\nT_max = k·(m·g)/4\nscale = min(1, T_max / max(T_i))',
legend:'k maximum thrust per rotor over hover thrust, typical 1.6–2.0',
params:[{k:'T0',l:['دفع التحويم لكل مروحة','Hover thrust per rotor'],u:'N',min:1,max:12,step:0.1,def:4.9,d:1},
        {k:'k',l:['أقصى دفع ÷ التحويم','Max thrust ÷ hover'],u:'×',min:1.2,max:2.5,step:0.05,def:1.8,d:2},
        {k:'roll',l:['أمر اللف','Roll command'],u:'%',min:0,max:100,step:5,def:70}],
calc:function(p){var d=p.T0*0.55*p.roll/100, Tmax=p.T0*p.k, hi=p.T0+d, lo=p.T0-d;
  var scale=Math.min(1,Tmax/hi), eff=scale*100;
  return {hi:hi,lo:lo,Tmax:Tmax,scale:scale,eff:eff,real:(hi*scale-p.T0)*100/p.T0};},
tiles:[{k:'hi',l:['أعلى أمر','Highest demand'],u:'N',d:2},{k:'Tmax',l:['أقصى دفع للمروحة','Rotor maximum'],u:'N',d:2},
       {k:'scale',l:['معامل القص','Clipping factor'],u:'×',d:2},{k:'real',l:['العزم الفعلي مقابل المطلوب','Actual vs commanded torque'],u:'%',d:0}],
draw:function(g,p,r){
  g.clear();
  var base=g.H-56, hmax=g.H*0.56, Tmax=r.Tmax, x=g.W*0.1;
  [r.hi,r.lo,r.T0,r.T0].forEach(function(v,i){
    var h=hmax*Math.min(v,Tmax)/(Tmax*1.05), xx=x+i*g.W*0.2;
    var clipped=v>Tmax;
    g.box(xx,base-h,g.W*0.13,h,{fill:clipped?'rgba(245,101,101,.22)':'rgba(63,208,196,.18)',stroke:clipped?g.c.red:g.c.acc});
    g.num(xx+g.W*0.065,base-h-14,Math.min(v,Tmax),'N',{size:11.5,color:clipped?g.c.red:g.c.acc,d:1});
  });
  g.hline(g.W*0.06,g.W*0.94,base-hmax*Tmax/(Tmax*1.05),g.c.warm,[4,4]);
  g.text(g.W*0.92,base-hmax*Tmax/(Tmax*1.05)-10,g.t(['سقف المروحة','rotor ceiling']),{align:'right',size:11,color:g.c.warm});
},
take:['بهامش دفع {1.8} ضعف، الأمر عند {70} في المئة ما زال داخل الحد: أعلى أمر {6.8} نيوتن وأقصى دفع {8.8} نيوتن، فمعامل القص {1}. لو نزل الهامش لـ {1.2} يبدأ القص عند أمر {36} في المئة.','With 1.8 times hover thrust the 70 percent command still fits: the highest demand is 6.8 N against an 8.8 N rotor limit, so the clipping factor is 1. Drop the margin to 1.2 and clipping starts at a 36 percent command.'],
simp:['السقف ثابت لكل مروحة ولا يعتمد على سرعة الهواء القادم، والقصّ موزع بالتساوي.','A fixed ceiling per rotor independent of inflow, with clipping spread evenly.'],
src:'Control allocation with saturation is standard in multirotor control literature (e.g. Mahony, Kumar and Corke, "Multirotor Aerial Vehicles", IEEE RAM 2012).'});
