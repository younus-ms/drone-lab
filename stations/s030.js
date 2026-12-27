S({id:30,cat:'energy',
t:['لماذا البطارية تقصر الرحلة: مقارنة الطاقة النوعية','Why batteries shorten flights: specific energy compared'],
cap:['الطاقة لكل كيلوجرام لأنواع مصادر الطاقة، ثم الطاقة المفيدة بعد كفاءة السلسلة.','Energy per kilogram for several sources, then the useful energy after drivetrain efficiency.'],
idea:['البنزين يخزن نحو {12000} واط-ساعة لكل كيلوجرام، والليثيوم نحو {200}. لكن محرك البنزين كفاءته {25} في المئة، والمحرك الكهربائي {85} في المئة. يبقى الفارق كبيرًا، وهو سبب قصر رحلات الدرون الكهربائي.','Petrol stores about 12000 Wh per kilogram and lithium about 200. A petrol engine is only about 25 percent efficient while an electric motor is about 85. The gap stays large, and that is why electric drone flights are short.'],
plain:["ليه الدرون الكهربائي بيطير دقايق والطائرة البنزين بتطير ساعات؟ الإجابة مش في الموتور، الإجابة في كمية الطاقة اللي كل كيلوجرام بيشيلها. البنزين بيشيل طاقة لكل كيلوجرام أكبر من الليثيوم بحوالي خمسين مرة، وده فرق مستحيل التصميم يعوّضه. المحرك الكهربائي أكفأ بكتير، لكنه بيكسب شوية صغيرة من فرق كبير أوي. تخيل واحد شايل جركن بنزين وواحد شايل بطارية: الاتنين نفس الوزن، بس الأول فيه طاقة أسبوع والثاني فيه طاقة ساعة.\n\n«الطاقة النوعية» هي الطاقة في كل كيلوجرام، ووحدتها واط-ساعة لكل كيلوجرام. و«كفاءة السلسلة» هي نسبة اللي بيوصل للعمود من اللي مخزّن، وبتختلف جدًا بين محرك بنزين ومحرك كهربائي. والطاقة المفيدة هي حاصل ضرب الاتنين في الكتلة.\n\nعلى الشاشة كتلة {0.6} كجم والمصدر ليثيوم بوليمر بطاقة نوعية {250} واط-ساعة لكل كيلوجرام، فالطاقة المخزنة {150} واط-ساعة، والمفيدة على العمود {128} واط-ساعة، فالمدة عند {400} واط حوالي {19} دقيقة. غيّر المصدر للبنزين: الطاقة المخزنة تطلع لـ {7200} واط-ساعة، والمفيدة {1800}، والمدة تطلع لساعات. الشريط على الشاشة مرسوم بمقياس لوغاريتمي عشان الفرق الكبير يبان في نفس الصورة.\n\nالفايدة خارج الدرس إن الرقم ده هو سبب وجود الدرونات الهجينة والطائرات اللي بتشيل مولد. ولو شغلك محتاج ساعات طيران متواصلة، الاختيار مش بطارية أكبر، الاختيار مصدر طاقة مختلف، وده قرار تصميم مش قرار شراء."," Why does an electric drone fly for minutes while a petrol aircraft flies for hours? The answer is not the motor, it is how much energy each kilogram carries. Petrol holds roughly fifty times more energy per kilogram than lithium, and no design can close a gap like that. The electric motor is far more efficient, but it wins only a small slice of a very large difference. Picture one person carrying a jerrycan and another carrying a battery: same weight in hand, a week of energy in one and an hour in the other.\n\nSpecific energy is the energy per kilogram, in watt-hours per kilogram. Chain efficiency is the share of the stored energy that reaches the shaft, and it differs enormously between a petrol engine and an electric motor. Useful energy is the product of the two, times mass.\n\nOn the screen the source weighs 0.6 kg and is lithium polymer at 250 watt-hours per kilogram, so stored energy is 150 watt-hours and useful energy at the shaft is 128, giving about 19 minutes at 400 watts. Switch the source to petrol and stored energy becomes 7200 watt-hours, useful energy 1800, and the time runs into hours. The bar chart is drawn on a logarithmic scale so that a difference this large fits in one picture.\n\nWhy it matters outside the classroom: this is why hybrid drones and generator-carrying aircraft exist. If your work needs hours of continuous flight, the answer is not a bigger battery, it is a different energy source, and that is a design decision rather than a purchase."],
eq:'E_useful = e · η_chain\nزمن = E_useful · m / P',
legend:'e specific energy [Wh/kg] · η_chain from source to shaft',
params:[{k:'m',l:['كتلة مصدر الطاقة','Energy source mass'],u:'kg',min:0.1,max:5,step:0.1,def:0.6,d:1},
        {k:'P',l:['القدرة المطلوبة','Power required'],u:'W',min:50,max:1500,step:10,def:400},
        {k:'src',l:['المصدر','Source'],u:'',min:1,max:4,step:1,def:2}],
calc:function(p){var S=[{e:200,eff:0.85,n:['ليثيوم-أيون','Li-ion']},{e:250,eff:0.85,n:['ليثيوم بوليمر','LiPo']},
  {e:12000,eff:0.25,n:['بنزين','petrol']},{e:450,eff:0.45,n:['خلايا وقود هيدروجين','hydrogen fuel cell']}];
  var s=S[Math.min(3,p.src-1)];var Eu=s.e*p.m*s.eff;
  return {Eu:Eu,t:Eu/p.P*60,name:s.n[1],raw:s.e*p.m,eff:s.eff*100};},
tiles:[{k:'raw',l:['الطاقة المخزنة','Stored energy'],u:'Wh',d:0},{k:'Eu',l:['المفيدة على العمود','Useful at the shaft'],u:'Wh',d:0},
       {k:'t',l:['زمن التحويم','Hover time'],u:'min',d:1},{k:'eff',l:['كفاءة السلسلة','Chain efficiency'],u:'%',d:0}],
draw:function(g,p,r){
  g.clear();
  var items=[{n:['ليثيوم-أيون','Li-ion'],e:200,c:g.c.acc},{n:['ليثيوم بوليمر','LiPo'],e:250,c:g.c.blue},
             {n:['خلايا وقود','fuel cell'],e:450,c:g.c.purple},{n:['بنزين','petrol'],e:12000,c:g.c.warm}];
  var y0=g.H*0.2, hh=44, maxE=12000;
  items.forEach(function(it,i){
    var y=y0+i*(hh+16), w=(g.W-220)*Math.log10(it.e)/Math.log10(maxE);
    g.box(150,y,w,hh,{fill:it.c+'33',stroke:it.c,r:5});
    g.text(142,y+hh/2,g.t(it.n),{align:'right',size:12,color:g.c.dim});
    g.num(150+w+8,y+hh/2,it.e,'Wh/kg',{align:'left',size:12,color:it.c,d:0});
  });
  g.text(g.W/2,g.H-16,g.t(['المقياس لوغاريتمي لأن الفرق بين البنزين والليثيوم ستون ضعفًا','log scale: petrol stores sixty times more per kilogram']),{size:11,color:g.c.dim});
},
take:['مصدر طاقة بكتلة {0.6} كجم من البنزين يخزن طاقة تعادل {51} مرة حزمة ليثيوم بنفس الوزن. حتى بعد كفاءة أدنى، الفارق يبقى عشرات الأضعاف.','A 0.6 kg petrol source stores about fifty times the energy of a lithium pack of the same mass. Even after the lower efficiency, the gap stays in the tens.'],
simp:['كفاءة ثابتة لكل مصدر، ولا وزن للمحرك نفسه ولا للخزان ولا لنظام التبريد. الواقع: محرك البنزين يضيف وزنًا كبيرًا.','A fixed efficiency per source, ignoring engine, tank and cooling mass. In reality a petrol engine adds substantial weight.'],
src:'Specific energy values: Li-ion 150-250 Wh/kg and petrol about 12 kWh/kg from standard references; engine efficiency ranges from thermodynamics texts and fuel-cell datasheets.'});
