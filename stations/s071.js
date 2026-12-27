S({id:71,cat:'link',
t:['2.4 أم 5.8 جيجاهرتز؟','2.4 or 5.8 GHz?'],
cap:['الفقد الإضافي عند التردد الأعلى، والمدى النسبي.','The extra loss at the higher band, and the relative range.'],
idea:['التردد الأعلى يعطي عرض نطاق أكبر لفيديو أفضل، لكنه يفقد أكثر مع المسافة ويمر عبر العوائق أسوأ. الاختيار بين جودة الصورة والمدى، لا أفضلية مطلقة.','The higher band gives more bandwidth for better video but loses more with distance and passes through obstacles worse. The choice is image quality against range, not one being better.'],
plain:["اختيار التردد في الدرون مش مسألة «الأحدث أحسن». التردد الأعلى بيدي عرض نطاق أوسع، يعني فيديو بجودة أعلى، لكنه بيفقد أكتر مع المسافة وبيتعب أكتر في اختراق العوائق. والتردد الأقل بيدي مدى أطول لكن بجودة أقل. يعني إنت بتختار بين صورة أحلى ومدى أبعد. تخيل إنك بتختار ماسورة مية: الأوسع بتدي تصريف أكبر، لكن الضغط بينزل أسرع مع طول الماسورة.\n\n«التردد» هو عدد الذبذبات في الثانية، والموجة الأقصر بتضعف أسرع. و«فرق الفقد» هو الفرق بالديسيبل بين الترددين، ونسبة المدى بتتحسب من نفس المنحدر. وقاعدة سهلة: كل ما تضاعف التردد، تخسر حوالي {6} ديسيبل، يعني نص المدى تقريبًا.\n\nعلى الشاشة التردد الأول {2400} ميجاهرتز والتاني {5800}. الفقد عند الأول لكل كيلومتر {100} ديسيبل، وعند التاني {107.7}، فالفرق {7.7} ديسيبل. ونسبة المدى {0.41}، يعني التردد الأعلى بيوصل لحوالي {41} في المية من مدى الأقل بنفس القدرة. جرّب تغيّر التردد التاني لـ {900}: الفرق يبقى سلبي، والمدى يطول.\n\nالفايدة خارج الدرس إن الرقم ده هو اللي بيحدد اختيار الراديو حسب المهمة: تصوير قريب بجودة عالية في مكان واحد، ولا مسح لمنطقة كبيرة؟ ومفيش اختيار واحد صح للاتنين، وده اللي بيخلي بعض الطيارات فيها راديوين."," Choosing a frequency for a drone is not a case of newer is better. The higher band gives wider bandwidth, meaning better video, but it loses more with distance and struggles more through obstacles. The lower band gives more range at lower quality. You are choosing between a prettier picture and a longer reach. Picture choosing a water pipe: the wider one gives more flow, but pressure drops faster along its length.\n\nFrequency is cycles per second, and shorter waves fade faster. Loss difference is the gap in decibels between the two bands, and the range ratio follows from the same slope. An easy rule: double the frequency and you lose about 6 decibels, roughly half the range.\n\nOn the screen the first band is 2400 megahertz and the second 5800. Loss per kilometre is 100 decibels at the first and 107.7 at the second, a difference of 7.7 decibels. The range ratio is 0.41, so the higher band reaches about 41 percent of the lower one at the same power. Change the second band to 900 and the difference goes negative and range grows.\n\nWhy it matters outside the classroom: this decides the radio for the job, close filming in high quality in one spot or a wide survey over a large area. There is no single right choice for both, which is why some aircraft carry two radios."],
eq:'ΔL = 20·log₁₀(f₂/f₁)\nR₂/R₁ = f₁/f₂',
legend:'f in MHz; range ratio follows from the same path-loss slope',
params:[{k:'f1',l:['التردد الأول','First band'],u:'MHz',min:400,max:6000,step:100,def:2400},
        {k:'f2',l:['التردد الثاني','Second band'],u:'MHz',min:400,max:6000,step:100,def:5800}],
calc:function(p){var d=20*Math.log10(p.f2/p.f1);return {dL:Math.abs(d),ratio:p.f1/p.f2,L1:F.fspl(1,p.f1),L2:F.fspl(1,p.f2),more:p.f2>p.f1?1:0};},
tiles:[{k:'L1',l:['الفقد عند التردد الأول لكل كم','Loss at the first band per km'],u:'dB',d:1},{k:'L2',l:['عند التردد الثاني','At the second band'],u:'dB',d:1},
       {k:'dL',l:['فرق الفقد','Loss difference'],u:'dB',d:1},{k:'ratio',l:['نسبة المدى','Range ratio'],u:'×',d:2}],
draw:function(g,p,r){
  g.clear();
  var bands=[{f:900,n:['900 ميجاهرتز','900 MHz'],c:g.c.ok},{f:2400,n:['2.4 جيجاهرتز','2.4 GHz'],c:g.c.acc},{f:5800,n:['5.8 جيجاهرتز','5.8 GHz'],c:g.c.warm}];
  var base=F.fspl(1,900);
  bands.forEach(function(b,i){
    var y=g.H*0.26+i*70, L=F.fspl(1,b.f), w=(g.W-260)*(1-(L-base)/16);
    g.box(180,y,w,34,{fill:b.c+'33',stroke:b.c,r:5});
    g.text(172,y+17,g.t(b.n),{align:'right',size:12,color:g.c.dim});
    g.num(190+w,y+17,L,'dB',{align:'left',size:11.5,color:b.c,d:1});
  });
  g.text(g.W/2,g.H-18,g.t(['الفقد على مسافة كيلومتر واحد','loss at one kilometre']),{size:11.5,color:g.c.dim});
},
take:['الانتقال من {2.4} إلى {5.8} جيجاهرتز يضيف {7.7} ديسيبل، أي يقلل المدى إلى نحو {41} في المئة عند نفس القدرة. المقابل عرض نطاق أوسع للفيديو.','Moving from 2.4 to 5.8 GHz adds about 7.7 dB, cutting range to roughly 41 percent at the same power. In exchange you get more bandwidth for video.'],
simp:['مقارنة الفقد في الفضاء الحر فقط، ولا حساب لاختراق العوائق ولا للتداخل من شبكات Wi-Fi.','Free-space loss only, ignoring obstacle penetration and Wi-Fi interference.'],
src:'Path-loss difference between bands from ITU-R P.525; 2.4 GHz and 5.8 GHz as the common UAV control and video bands in radio datasheets.'});
