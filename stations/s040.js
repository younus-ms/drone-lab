S({id:40,cat:'payload',
t:['الحمولة ومدة الطيران','Payload against flight time'],
cap:['مدة التحويم مقابل الحمولة عند طاقة بطارية ثابتة.','Hover time against payload at fixed battery energy.'],
idea:['الحمولة تأخذ من الزمن مرتين: تزيد القدرة وتأخذ من وزن البطارية إن قللتها. المنحنى ليس خطًا مستقيمًا، بل ينحدر أسرع كلما زادت الحمولة.','Payload costs time twice: it raises power, and it competes with battery mass. The curve is not a straight line; it steepens as payload grows.'],
plain:["مدة الطيران مع الحمولة هي أبسط منحنى في الدفتر وأكتر واحد بيوجع: كل كيلوجرام تحطه فوق الطيارة بياخد من الوقت، والوقت المفقود بيكبر أسرع من الحمولة نفسها. السبب إن القدرة بتزيد مع الوزن أس {1.5}، والزمن هو الطاقة مقسومة على القدرة. يعني الحمولة بتاكل من الزمن مرتين: مرة في القدرة، ومرة في إنها بتزاحم البطارية على الوزن المسموح. تخيل إنك شايل مية في رحلة صحراوية: كل لتر زيادة بيشربه الموتور من نفس التانك.\n\n«المدة بالحمولة» هي الزمن المتوقع وأنت شايل الحمل. و«المدة بدونها» هي الزمن اللي كنت هتوصله فاضي. والفرق بينهم هو «الزمن المفقود»، ونسبته هي اللي بتقرر هل الحمولة مستحقة ولا لأ.\n\nعلى الشاشة الكتلة بلا حمولة وبطارية {1.4} كجم، والبطارية {0.6} كجم، والطاقة {120} واط-ساعة، والحمولة {0.5} كجم. المدة بالحمولة {27.7} دقيقة، وبدونها {38.6} دقيقة، فالزمن المفقود {11} دقيقة، أي {28} في المية. جرّب تحط الحمولة {1.5} كجم: المدة تنزل تحت {20} دقيقة، وده اللي بيخلي الطيار يختار كاميرا أخف.\n\nالفايدة خارج الدرس إن الرقم ده هو اللي بيحكم قرارات الشغل الحقيقية: كاميرا أثقل بجودة أعلى، ولا كاميرا أخف ووقت أطول؟ في التصوير التجاري، الدقايق الزيادة بتفرق في عدد اللقطات، ووزن الكاميرا بيفرق في جودة اللقطة، والقرار دايمًا وسط."," Flight time with payload is the simplest curve in the notebook and the most painful. Every kilogram you add takes time away, and the time lost grows faster than the payload itself. The reason is that power rises with weight to the power 1.5, and time is energy divided by power. So payload costs time twice: once through power, and once by competing with the battery for the allowed weight. Picture carrying water on a desert trip: every extra litre is drunk by the engine from the same tank.\n\nTime with payload is the expected endurance while carrying the load, time without is what you would get empty, and the gap is the time lost, whose share decides whether the payload is worth it.\n\nOn the screen empty mass without battery is 1.4 kg, the battery is 0.6 kg, energy is 120 watt-hours and payload is 0.5 kg. Time with payload is 27.7 minutes and without it 38.6, so 11 minutes are lost, which is 28 percent. Set payload to 1.5 kg and time drops below 20 minutes, which is why pilots choose a lighter camera.\n\nWhy it matters outside the classroom: this governs real work decisions. A heavier camera with better quality, or a lighter one and more airtime? In commercial filming the extra minutes mean more shots and the camera weight means better images, and the choice always sits in between."],
eq:'t = E_usable / P_hover(m0 + m_p)',
legend:'E fixed [Wh] · P from momentum theory',
params:[{k:'m0',l:['الكتلة بلا حمولة وبطارية','Empty mass without battery'],u:'kg',min:0.3,max:10,step:0.1,def:1.4},
        {k:'mb',l:['البطارية','Battery'],u:'kg',min:0.1,max:3,step:0.05,def:0.6,d:2},
        {k:'E',l:['الطاقة','Energy'],u:'Wh',min:20,max:400,step:10,def:120},
        {k:'mp',l:['الحمولة','Payload'],u:'kg',min:0,max:4,step:0.1,def:0.5,d:2}],
calc:function(p){var t=function(mp){return p.E/F.Phover(p.m0+p.mb+mp,0.12,4,1.225,0.7)*60;};
  return {t:t(p.mp),t0:t(0),loss:t(0)-t(p.mp),pct:(1-t(p.mp)/t(0))*100};},
tiles:[{k:'t',l:['المدة بالحمولة','Time with payload'],u:'min',d:1},{k:'t0',l:['المدة بدونها','Time without'],u:'min',d:1},
       {k:'loss',l:['الزمن المفقود','Time lost'],u:'min',d:1},{k:'pct',l:['نسبة الفقد','Loss'],u:'%',d:1}],
draw:function(g,p,r){
  g.clear();
  g.plot(function(mp){return p.E/F.Phover(p.m0+p.mb+mp,0.12,4,1.225,0.7)*60;},0,4,null,null,
    {xl:['الحمولة (كجم)','payload (kg)'],yl:['مدة التحويم (دقيقة)','hover time (min)'],mark:p.mp,mlabel:r.t.toFixed(1)+' min',color:g.c.ok,fill:'rgba(104,211,145,.12)'});
},
take:['حمولة {0.5} كجم على طائرة {1.4} كجم تأخذ نحو ربع المدة. إضافة الحمولة آخر شيء تفعله بعد تثبيت البطارية.','Half a kilogram on a 1.4 kg aircraft costs about a quarter of the flight time. Add payload last, after the battery is settled.'],
simp:['القدرة ثابتة مع الزمن، ولا حساب لزيادة السحب مع الحمولة في الطيران الأمامي.','Power constant over time, with no drag increase from payload in forward flight.'],
src:'Hover power from momentum theory (Leishman section 2.3); endurance as energy over power.'});
