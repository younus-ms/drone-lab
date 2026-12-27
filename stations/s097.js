S({id:97,cat:'ops',
t:['تخزين البطارية','Storing the battery'],
cap:['جهد التخزين مقابل حالة الشحن، ومنطقة التخزين الآمنة.','Storage voltage against state of charge, with the safe band.'],
idea:['البطارية الممتلئة تُتلف نفسها بالتخزين، والفارغة أيضًا. الجهد الآمن للتخزين نحو {3.8} فولت للخلية، أي نحو نصف الشحن. تخزينها ممتلئة شهرًا يفقد سعة أكثر من عشرين رحلة.','A full pack damages itself in storage, and so does an empty one. The safe storage voltage is about 3.8 V per cell, roughly half charge. Storing full for a month costs more capacity than twenty flights.'],
plain:["البطارية بتتلف وهي مركونة، مش بس وهي طايرة. التخزين الممتلئ بيحط الخلية تحت جهد عالي لفترة طويلة، وده بيسرّع التدهور. والتخزين الفاضي كمان بيضرها. الجهد الآمن للتخزين حوالي {3.8} فولت للخلية، يعني نص الشحن تقريبًا. تخيل إنك بتخزن كورة بإيدك مشدودة على الآخر: لو سبتها مشدودة شهر، السوستة بتفقد قوتها.\n\n«حالة الشحن» هي النسبة من السعة، و«جهد التخزين» هو الجهد اللي بيتنصح بيه للراحة. و«فقد السعة المتوقع» بيتحسب من حالة الشحن ومدة التخزين، وبيزيد مع مربع تقريبًا من نسبة الشحن.\n\nعلى الشاشة {4} خلايا وحالة شحن {100} في المية و{30} يوم. جهد الخلية {3.85} فولت، والحزمة {15.4} فولت، وفقد السعة المتوقع {1.8} في المئة، والحالة {0} لأنك بره نطاق التخزين. جرّب تنزّل حالة الشحن لـ {50}: الجهد ينزل لـ {3.81}، والفقد يبقى {0.5} في المئة، والحالة {1}.\n\nالفايدة خارج الدرس إن الرقم ده هو الفرق بين حزمة بتعيش سنتين وحزمة بتضعف في سنة. والطيارين المحترفين بيفرغوا الحزم بعد يوم تصوير لـ {3.8} فولت للخلية قبل ما يخزنوها، وده إجراء بياخد دقايق وبيوفر بطاريات."," Batteries wear out while sitting on the shelf, not only while flying. Storing a pack full keeps the cell at high voltage for a long time, which speeds decay, and storing it empty damages it too. The safe storage voltage is about 3.8 volts per cell, roughly half charge. Picture storing a spring stretched to its limit: leave it stretched for a month and it loses its strength.\n\nState of charge is the fraction of capacity, and storage voltage is the level recommended for resting. Expected capacity loss is computed from state of charge and storage time, and grows roughly with the square of charge level.\n\nOn the screen there are 4 cells at 100 percent charge for 30 days. Cell voltage is 3.85, pack voltage 15.4, expected capacity loss is 1.8 percent, and the state is 0 because you are outside the storage band. Set charge to 50 and the voltage falls to 3.81, the loss becomes 0.5 percent, and the state is 1.\n\nWhy it matters outside the classroom: this is the difference between a pack lasting two years and one that fades in a year. Professional pilots discharge packs to 3.8 volts per cell after a shooting day before storing them, a procedure that takes minutes and saves batteries."],
eq:'V_storage ≈ 3.80 V/cell\nSoC ≈ 40–60%',
legend:'4.2 V full · 3.3 V empty · 3.8 V storage',
params:[{k:'cells',l:['عدد الخلايا','Cells'],u:'S',min:2,max:14,step:1,def:4},
        {k:'soc',l:['حالة الشحن عند التخزين','State of charge in storage'],u:'%',min:0,max:100,step:5,def:100},
        {k:'days',l:['مدة التخزين','Storage time'],u:'days',min:1,max:180,step:1,def:30}],
calc:function(p){var V=3.0+1.2*(p.soc/100)-0.35*Math.pow(p.soc/100,3);
  var fade=Math.pow(p.soc/100,1.8)*p.days*0.0006;
  return {V:V,pack:V*p.cells,fade:fade*100,ok:(p.soc>=40&&p.soc<=60)?1:0};},
tiles:[{k:'V',l:['جهد الخلية','Cell voltage'],u:'V',d:3},{k:'pack',l:['جهد الحزمة','Pack voltage'],u:'V',d:2},
       {k:'fade',l:['فقد السعة المتوقع','Expected capacity loss'],u:'%',d:2},{k:'ok',l:['الحالة','State'],u:'',d:0,fmt:'text'}],
draw:function(g,p,r){
  g.clear();
  g.plot(function(s){return 3.0+1.2*s-0.35*s*s*s;},0,1,2.8,4.3,
    {xl:['حالة الشحن','state of charge'],yl:['جهد الخلية (فولت)','cell voltage (V)'],mark:p.soc/100,mlabel:r.V.toFixed(2)+' V',color:g.c.acc,fill:false,y0fix:2.8,y1fix:4.3,
     marks:[{x:0.5,color:g.c.ok,label:g.t(['منطقة التخزين','storage band']),dy:-10}]});
  g.ctx.save();g.ctx.fillStyle='rgba(104,211,145,.12)';
  g.ctx.fillRect(g.sx(0.4),g.plot.y0,g.sx(0.6)-g.sx(0.4),g.plot.y1-g.plot.y0);g.ctx.restore();
},
take:['تخزين حزمة ممتلئة {30} يومًا يفقد نحو {1.8} في المئة من السعة، والتخزين عند {50} في المئة يفقد أقل من {0.5}. البطارية تُخزن نصف ممتلئة.','Storing a full pack for thirty days loses about 1.8 percent of capacity, while storing at 50 percent loses under 0.5. Store half full.'],
simp:['نموذج فقد تجريبي، ولا حساب للحرارة ولا للرطوبة ولا للشحن الزائد.','An empirical fade model, ignoring temperature, humidity and overcharge.'],
src:'Storage-voltage guidance of about 3.8 V per cell from Li-ion cell datasheets and battery university references; calendar-ageing dependence on state of charge from published cell studies.'});
