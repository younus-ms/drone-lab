S({id:18,cat:'thrust',
t:['الصلابة النسبية وقدرة السحب','Solidity and profile power'],
cap:['نسبة مساحة الريش إلى مساحة القرص، وحصة السحب من القدرة الكلية.','Blade area against disk area, and the share of drag in total power.'],
idea:['الصلابة النسبية تقيس كم من القرص مغطى بالريش. صلابة أعلى تعني دفعًا أكبر في نفس القطر، لكنها تعني أيضًا سحبًا أكبر وقدرة مفقودة في تدوير الهواء بلا فائدة.','Solidity is how much of the disk the blades cover. More solidity means more thrust for the same diameter, but also more drag and more power wasted stirring air.'],
plain:["لو بصيت على المروحة من فوق، هتلاقي الريش بتغطي جزء صغير من الدايرة الكبيرة اللي بتلف فيها. النسبة بينهم اسمها الصلابة النسبية. الصلابة العالية معناها ريش عريض أو عدد ريش أكتر، وده بيدي دفع أكبر من نفس القطر، لكنه بيدفع تمنه: الريش بتشق هوا أكتر وبتاكل قدرة على الفاضي. تخيل إنك بتقلّب شوربة بمعلقة عريضة: بتلقط كمية أكبر في المرة الواحدة، بس بتحتاج مجهود أكبر في كل حركة، وممكن الشوربة تطير برّه.\n\n«الوتر» هو عرض الريشة. و«قدرة السحب» هي الجزء من القدرة اللي بيتبخر في مقاومة الهوا للريش، من غير أي دفع مفيد. و«القدرة المستحثة» هي الجزء اللي بيروح في دفع الهوا لتحت، وهو الجزء المفيد. والقدرة الكلية هي مجموعهم.\n\nعلى الشاشة: ريشة عددها {2} ووترها {0.02} متر ونصف القطر {0.12}، فالصلابة = {(2 × 0.02) ÷ (π × 0.12)} = {0.106}، يعني عُشر القرص بس ريش. قدرة السحب = {3.8} واط، والقدرة المستحثة {758} واط، فحصة السحب {0.5} في المية. الرقم التاني كبير لأن الدفع هنا جاي من معامل الدفع {0.1} المكتوب في المعادلة، مش من وزن طيارة. جرّب تزوّد الوتر لـ {0.04}: الصلابة تتضاعف وقدرة السحب تتضاعف معاها.\n\nالفايدة خارج الدرس إن الرقم ده بيفسر ليه المراوح الرقيقة الطويلة أكفأ من العريضة القصيرة: نفس الدفع بمساحة ريش أقل يعني سحب أقل وحرارة أقل في الموتور. وعشان كده المراوح الرفيعة اللي بتتصمم للطيران الطويل بتبان «ضعيفة» وهي فعلاً أكفأ."," Look down on a rotor and you see that the blades cover only a small part of the big circle they sweep. The ratio between the two is solidity. High solidity means wide blades or more of them, which gives more thrust from the same diameter but charges for it: more blade dragging through air and more power spent for nothing. Picture stirring soup with a wide spoon: you move more per stroke, but each stroke costs more effort and the soup may splash out.\n\nChord is blade width. Profile power is the share of power burned in the air's resistance to the blades without any useful thrust, and induced power is the share that goes into pushing air down, which is the useful part. Total power is the sum.\n\nOn the screen: 2 blades of 0.02 metres chord at 0.12 metres radius give solidity of 2 times 0.02 divided by pi times 0.12, which is 0.106, so only a tenth of the disk is blade. Profile power comes out at about 3.8 watts and induced power at about 758 watts, leaving a drag share of 0.5 percent. The second figure is large because the thrust here comes from the coefficient of 0.1 written in the equation, not from an aircraft's weight. Double the chord to 0.04 and solidity doubles and profile power with it.\n\nWhy it matters outside the classroom: this explains why thin long blades beat wide short ones. The same thrust from less blade area means less drag and less heat in the motor. That is why props designed for long flights look flimsy and are in fact the efficient ones."],
eq:'σ = N·c / (π·R)\nP0 = (σ·Cd0/8)·ρ·A·(Ω·R)³',
legend:'N blades · c chord [m] · Cd0 blade profile drag coefficient (0.008–0.02)',
params:[{k:'N',l:['عدد الريش','Blades'],u:'',min:2,max:5,step:1,def:2},
        {k:'c',l:['وتر الريشة','Blade chord'],u:'m',min:0.01,max:0.04,step:0.002,def:0.02,d:3},
        {k:'R',l:['نصف القطر','Radius'],u:'m',min:0.08,max:0.3,step:0.01,def:0.12,d:2},
        {k:'Cd0',l:['معامل سحب الريشة','Profile drag coefficient'],u:'',min:0.006,max:0.025,step:0.001,def:0.012,d:3}],
calc:function(p){var A=Math.PI*p.R*p.R,Om=2*Math.PI*6000/60,sig=p.N*p.c/(Math.PI*p.R);
  var P0=(sig*p.Cd0/8)*1.225*A*Math.pow(Om*p.R,3);
  var T=0.1*1.225*A*Math.pow(Om*p.R,2), Pi=Math.pow(T,1.5)/Math.sqrt(2*1.225*A)/0.7;
  return {sig:sig,P0:P0,Pi:Pi,share:P0/(P0+Pi)*100};},
tiles:[{k:'sig',l:['الصلابة النسبية','Solidity'],u:'',d:3},{k:'P0',l:['قدرة السحب','Profile power'],u:'W',d:1},
       {k:'Pi',l:['القدرة المستحثة','Induced power'],u:'W',d:1},{k:'share',l:['حصة السحب','Drag share'],u:'%',d:1}],
draw:function(g,p,r){
  g.clear();
  var cx=g.W*0.3, cy=g.H*0.42, R=Math.min(g.H*0.3,110);
  g.rotor(cx,cy,R,{blades:p.N,angle:-0.5,bw:Math.max(2,p.c/R*260),disk:true});
  g.text(cx,cy+R+26,g.t(['صلابة','solidity'])+' '+r.sig.toFixed(2),{size:12,color:g.c.dim});
  var x0=g.W*0.55, w=g.W*0.36, base=g.H*0.7;
  var hmax=g.H*0.36, max=r.P0+r.Pi;
  var h1=hmax*r.P0/max;
  g.box(x0,base-h1,w,h1,{fill:'rgba(246,173,85,.22)',stroke:g.c.warm});
  g.box(x0,base-h1-(hmax*r.Pi/max),w,hmax*r.Pi/max,{fill:'rgba(63,208,196,.22)',stroke:g.c.acc});
  g.text(x0+w/2,base+16,g.t(['سحب','drag'])+' / '+g.t(['مستحثة','induced']),{size:11,color:g.c.dim});
  g.num(x0+w/2,base-h1/2,r.P0,'W',{color:g.c.warm,d:0,size:12});
  g.num(x0+w/2,base-h1-hmax*r.Pi/max/2,r.Pi,'W',{color:g.c.acc,d:0,size:12});
}
,
take:['صلابة {0.1} تعني أن عُشر القرص فقط ريش. رفعها يزيد الدفع لكنه يرفع القدرة المفقودة في السحب.','Solidity of 0.1 means only a tenth of the disk is blade. Raising it adds thrust but also adds power lost to drag.'],
simp:['سحب الريشة يُحسب بمعامل ثابت على طول الريشة، بلا انضغاطية ولا تأثير ثلاثي الأبعاد عند الطرف.','Blade drag is taken with a constant coefficient along the span, ignoring compressibility and three-dimensional tip effects.'],
src:'Leishman, section 2.5 (profile power, solidity definition and typical Cd0 values).',
});
