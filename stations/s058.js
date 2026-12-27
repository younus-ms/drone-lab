S({id:58,cat:'nav',
t:['CEP ودائرة الثقة','CEP and the confidence circle'],
cap:['دوائر الثقة حول نقطة: 50% و95% من القياسات داخلها.','Confidence circles around a point: 50 and 95 percent of fixes inside.'],
idea:['CEP هو نصف قطر الدائرة التي تقع داخلها نصف القياسات. الدائرة الأكبر تحتوي {95} في المئة. لا يمكن ضمان نقطة واحدة، بل مساحة احتمال.','CEP is the radius that contains half the fixes. A larger circle holds 95 percent. You never get a point, you get an area of probability.'],
plain:["GPS مش بيقولك نقطة، بيقولك منطقة. كل قياس فيه خطأ عشوائي، ولو رسمت كل القياسات على خريطة هتلاقيها متكومة حوالين النقطة الحقيقية، وأكتر كثافة في النص. عشان كده بيتكلموا بدواير ثقة: دايرة فيها نص القياسات، ودايرة فيها {95} في المية، ودايرة فيها {99} في المية. تخيل رشاش مية بيرش على نقطة: معظم الرشق حوالين النقطة، لكن فيه نقط بعيدة، ولو عايز تضمن إنك مش هتبل، لازم تاخد الدايرة الكبيرة.\n\n«CEP» هو نصف قطر الدايرة اللي فيها نص القياسات، وهو الرقم اللي بيتكتب في مواصفات الأجهزة. و«الانحراف المعياري» هو مقياس تشتت القياسات، وكل الدواير بتتحسب منه بمعاملات ثابتة. ودايرة {95} في المية تقريبًا {2.45} ضعف الانحراف، ودايرة {99} في المية {3} أضعاف.\n\nعلى الشاشة الانحراف {1.5} متر، فالـ CEP {1.77} متر، ونصف قطر 95% {3.67} متر، ونصف قطر 99% {4.55} متر، ومساحة دايرة 95% حوالي {42} متر مربع. جرّب ترفع الانحراف لـ {3}: نصف قطر 95% يطلع لـ {7.3} متر، ومساحة الدايرة تتضاعف أربع مرات، لأن المساحة بتزيد مع مربع نصف القطر.\n\nالفايدة خارج الدرس إن الرقم ده هو اللي بيحدد قرارات السلامة: لو بتحط طيارة تهبط في مكان ضيق، إنت بتشتغل على دايرة 95% مش على المتوسط. ونفس الفكرة في الخرايط وفي تحديد حدود الأرض، الفرق بين 2 متر و4 متر بيفرق في الفلوس والقانون."," GPS does not give you a point, it gives you an area. Every fix carries random error, and if you plot all the fixes on a map they cluster around the true point with most density in the middle. So engineers talk in confidence circles: one holding half the fixes, one holding 95 percent, one holding 99. Picture a sprinkler aimed at a spot: most of the spray lands near it, some lands far, and to be sure you stay dry you need the big circle.\n\nCEP is the radius that contains half the fixes, and it is the number quoted in device specs. Standard deviation measures how spread the fixes are, and every circle is computed from it with fixed multipliers. The 95 percent circle is about 2.45 times the deviation, and the 99 percent circle about 3 times.\n\nOn the screen the deviation is 1.5 metres, so CEP is 1.77 metres, the 95 percent radius 3.67 metres, the 99 percent radius 4.55 metres, and the 95 percent circle covers about 42 square metres. Raise the deviation to 3 and the 95 percent radius grows to 7.3 metres while the area grows four times, because area follows the square of the radius.\n\nWhy it matters outside the classroom: this drives safety decisions. If you are landing in a tight space you are working to the 95 percent circle, not the average. The same idea applies in mapping and in property boundaries, where the difference between 2 and 4 metres is money and law."],
eq:'CEP = 1.177·σ\nR95 = 2.448·σ\nR99 = 3.035·σ',
legend:'σ per-axis standard deviation [m] (Rayleigh distribution)',
params:[{k:'sig',l:['الانحراف المعياري','Standard deviation'],u:'m',min:0.2,max:6,step:0.1,def:1.5,d:1}],
calc:function(p){return {cep:1.177*p.sig,r95:2.448*p.sig,r99:3.035*p.sig,area:Math.PI*Math.pow(2.448*p.sig,2)};},
tiles:[{k:'cep',l:['CEP','CEP'],u:'m',d:2},{k:'r95',l:['نصف قطر 95%','95 percent radius'],u:'m',d:2},
       {k:'r99',l:['نصف قطر 99%','99 percent radius'],u:'m',d:2},{k:'area',l:['مساحة دائرة 95%','Area of the 95 circle'],u:'m²',d:0}],
draw:function(g,p,r){
  g.clear();
  var cx=g.W*0.5, cy=g.H*0.5, sc=Math.min(g.H*0.38,150)/r.r99;
  [{k:1.177,c:'#63b3ed',n:['CEP 50%','CEP 50%']},{k:2.448,c:'#3fd0c4',n:['95%','95%']},{k:3.035,c:'#f6ad55',n:['99%','99%']}].forEach(function(it){
    g.ctx.save();g.ctx.beginPath();g.ctx.arc(cx,cy,it.k*p.sig*sc,0,7);
    g.ctx.fillStyle=it.c+'14';g.ctx.fill();g.ctx.strokeStyle=it.c;g.ctx.lineWidth=1.4;g.ctx.stroke();g.ctx.restore();
    g.text(cx,cy-it.k*p.sig*sc-8,g.t(it.n)+' · '+(it.k*p.sig).toFixed(1)+' m',{size:11,color:it.c});
  });
  g.dot(cx,cy,4,g.c.warm);
},
take:['بانحراف {1.5} متر، نصف القياسات داخل {1.8} متر، و{95} في المئة داخل {3.7} متر. للتأكد تحتاج الدائرة الأكبر لا المتوسط.','At 1.5 m sigma, half the fixes fall within 1.8 m and 95 percent within 3.7 m. Confidence needs the larger circle, not the average.'],
simp:['توزيع رايلي متناظر في المحورين، ولا حساب لخطأ منهجي ثابت ولا لارتفاع.','A Rayleigh distribution symmetric in both axes, ignoring systematic bias and altitude.'],
src:'CEP, R95 and R99 coefficients for a circular normal distribution, as tabulated in GNSS references (Kaplan and Hegarty).'});
