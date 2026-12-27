S({id:38,cat:'range',
t:['الانحراف التراكمي وتصحيح المسار','Cross-track drift and correction'],
cap:['الانحراف عن الخط مع الزمن: بلا تصحيح، وبعد تصحيح كل عشر ثوان.','Distance off track over time: uncorrected, and corrected every ten seconds.'],
idea:['بدون تصحيح، خطأ صغير في الاتجاه يتحول إلى انحراف كبير مع المسافة. التصحيح الدوري يبقي الخطأ محدودًا. وكلما زادت سرعة الريح الجانبية زاد معدل الانحراف.','Without correction a small heading error becomes a large offset with distance. Periodic correction keeps the error bounded, and a stronger crosswind drifts you faster.'],
plain:["لو مشيت في خط مستقيم وأنت مش حاطط في اعتبارك الريح الجانبية، كل ثانية بتبعد عن الخط شوية، والانحراف بيتراكم مع الزمن زي الفايدة المركبة. الفرق إنك لو صححت كل فترة قصيرة، الانحراف بيفضل محدود، لأنك بترجعه للصفر قبل ما يكبر. تخيل إنك بتمشي في ممر ضيق وواحد بيدفعك من جنب كل شوية: لو مشيت نص ساعة من غير ما تعدل، هتخبط في الحيطة، ولو عدلت كل خطوتين هتفضل في النص.\n\n«الانحراف» هو المسافة الجانبية عن الخط المطلوب، و«معدل الانحراف» هو سرعة الريح الجانبية. و«دورة التصحيح» هي كل قد إيه بتعدّل المسار. وأقصى انحراف مع التصحيح هو حاصل ضرب الريح الجانبية في دورة التصحيح.\n\nعلى الشاشة الريح الجانبية {2} متر في الثانية وزمن الرحلة {120} ثانية. بلا تصحيح الانحراف = {2 × 120} = {240} متر. ومع تصحيح كل {10} ثوان، أقصى انحراف = {2 × 10} = {20} متر بس، أي تحسن {12} ضعف. جرّب تخلي دورة التصحيح {30} ثانية: أقصى انحراف يطلع لـ {60} متر، وتحس بالفرق في الرسم.\n\nالفايدة خارج الدرس إن الرقم ده هو أساس أنظمة الملاحة: كل ما التصحيح يبقى أسرع، الخطأ يبقى أصغر، لكن التصحيح السريع بياكل طاقة وحركة زيادة. وده اللي بيتظبط في الطيار الآلي للدرون: كل قد إيه يعدّل، وإمتى يسيب الريح تاخده شوية."," Fly in a straight line while ignoring a crosswind and every second you drift a little further off the line, and the error piles up with time like compound interest. The difference is that correcting often keeps the error bounded, because you bring it back to zero before it grows. Picture walking down a narrow corridor while someone nudges you sideways every so often: walk half an hour without correcting and you hit the wall, correct every couple of steps and you stay in the middle.\n\nCross-track error is the sideways distance from the intended line, and the drift rate is the crosswind speed. The correction period is how often you steer back. The worst case with correction is the crosswind times the correction period.\n\nOn the screen the crosswind is 2 metres per second and the flight lasts 120 seconds. Uncorrected, the drift is 2 times 120, which is 240 metres. Correcting every 10 seconds holds the worst case to 2 times 10, which is 20 metres, an improvement of 12 times. Set the correction period to 30 seconds and the worst case grows to 60 metres, and you can see it in the drawing.\n\nWhy it matters outside the classroom: this is the basis of every navigation system. Faster correction means smaller error, but frequent correction costs energy and extra movement. It is exactly what a drone autopilot tunes: how often to correct, and when to let the wind carry it a little."],
eq:'e(t) = V_cross · t\nبعد التصحيح: e ≤ V_cross · T_corr',
legend:'V_cross crosswind component [m/s] · T_corr correction period [s]',
params:[{k:'Vc',l:['الريح الجانبية','Crosswind'],u:'m/s',min:0,max:8,step:0.5,def:2,d:1},
        {k:'t',l:['زمن الرحلة','Flight time'],u:'s',min:10,max:300,step:10,def:120},
        {k:'T',l:['دورة التصحيح','Correction period'],u:'s',min:1,max:60,step:1,def:10}],
calc:function(p){return {e:p.Vc*p.t,ec:p.Vc*p.T,ratio:p.Vc*p.t/Math.max(0.1,p.Vc*p.T),t:p.t};},
tiles:[{k:'e',l:['الانحراف بلا تصحيح','Drift without correction'],u:'m',d:1},{k:'ec',l:['أقصى انحراف مع التصحيح','Worst case with correction'],u:'m',d:1},
       {k:'ratio',l:['نسبة التحسن','Improvement'],u:'×',d:0},{k:'t',l:['زمن الرحلة','Flight time'],u:'s',d:0}],
draw:function(g,p,r){
  g.clear();
  var base=g.H*0.5, x0=40, x1=g.W-30;
  g.line([[x0,base],[x1,base]],g.c.ok,2);
  g.line([[x0,base],[x1,base-r.e*0.25]],g.c.red,2.4);
  var pts=[];for(var t=0;t<=p.t;t+=0.5){var k=Math.floor(t/p.T);var e=p.Vc*(t-k*p.T);pts.push([x0+(x1-x0)*t/p.t,base-e*0.25]);}
  g.line(pts,g.c.acc,2);
  g.text(x1,base-r.e*0.25-14,g.t(['بلا تصحيح','no correction'])+' '+r.e.toFixed(0)+' m',{align:'right',size:12,color:g.c.red});
  g.text(x1,base+18,g.t(['مع التصحيح','corrected'])+' ≤ '+r.ec.toFixed(0)+' m',{align:'right',size:12,color:g.c.acc});
  g.text(x0+6,base-r.e*0.25+18,g.t(['الخط المطلوب','intended track']),{align:'left',size:11,color:g.c.ok});
},
take:['ريح جانبية {2} م/ث لمدتين تعني انحراف {240} مترًا بلا تصحيح، و{20} مترًا فقط مع تصحيح كل عشر ثوان.','A 2 m/s crosswind over two minutes means 240 m off track uncorrected, and only 20 m with a correction every ten seconds.'],
simp:['التصحيح فوري ودقيق بلا تأخير في القياس، والريح ثابتة. الواقع: تأخير GPS يضيف انحرافًا بين التصحيحات.','Instantaneous perfect correction with no sensing delay and steady wind. In reality GPS lag adds drift between corrections.'],
src:'Cross-track error growth from dead-reckoning and periodic position-fix navigation, as in standard navigation texts and UAV guidance literature.'});
