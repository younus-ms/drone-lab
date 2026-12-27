S({id:5,cat:'flight',
t:['معامل الجدارة: كم تخسر مقابل المثالي','Figure of merit: what a real rotor loses'],
cap:['شريط القدرة المثالية مقابل القدرة الحقيقية، والفارق هو ما يضيع في الاحتكاك والالتواء.','Ideal power against real power; the gap is lost to profile drag and swirl.'],
idea:['معامل الجدارة هو نسبة القدرة المثالية إلى القدرة الفعلية على العمود. المروحيات الصغيرة الجيدة تصل إلى {0.6}–{0.75}. الباقي يذهب إلى سحب الريشة واضطراب الهواء.','Figure of merit is ideal power divided by actual shaft power. Good small rotors reach 0.6 to 0.75. The rest goes to blade drag and swirl.'],
plain:["القدرة اللي حسبناها في المحطة اللي فاتت هي قدرة مثالية، يعني في عالم مفيهوش احتكاك. في الحقيقة الريشة بتشق الهوا بجسمها فتصرف قدرة على الفاضي، والهوا بيلف ورا المروحة بدل ما ينزل مستقيم، وده كله بياكل من الطاقة اللي جاية من البطارية. عشان نقيس الخسارة دي بنقسم القدرة المثالية على القدرة الحقيقية، والناتج اسمه معامل الجدارة. رقم قريب من {1} معناه مروحة ممتازة، والواقعي للمراوح الصغيرة بين {0.6} و {0.75}. تخيل كوباية شاي على النار من غير غطا: الشاي بيغلي عادي، لكن جزء من الحرارة بيطير في الهوا، والغطا مش بيخلّي الشاي يغلي أسرع، هو بس بيمنع الهدر.\n\n«المعامل» هنا معناه رقم من غير وحدة، نسبة بين رقمين من نفس النوع، فمفيش كيلوجرام ولا واط. و«القدرة على العمود» معناها القدرة اللي الموتور بيسلّمها للمروحة فعلاً بعد ما يخسر جزء في نفسه.\n\nعلى الشاشة: القدرة المثالية {130} واط، ومعامل الجدارة الافتراضي {0.7}، فالقدرة الفعلية = {130 ÷ 0.7} = {186} واط، وده المربع التاني. الفرق بينهم {56} واط، يعني حوالي {30} في المية من اللي بيدخل المروحة بيروح في احتكاك ودوامة هوا. جرّب تحرك المعامل لـ {0.6}: القدرة الفعلية تطلع لـ {217} واط، ولو رفعته لـ {0.85} تنزل لـ {153} واط. نفس الوزن، نفس المروحة، وفرق {64} واط في الاستهلاك.\n\nالفايدة خارج الدرس إن الفرق ده هو الفرق بين رحلة {20} دقيقة ورحلة {25} دقيقة على نفس البطارية. وعشان كده الشركات بتدفع فلوس في تصميم شكل الريشة، مش في الموتور بس: كل نقطة في معامل الجدارة بتتحول لوقت طيران حقيقي."," The power computed in the previous station is ideal power, meaning a world with no friction. In reality the blade has a body and drags through the air, spending power for nothing, and the air swirls behind the rotor instead of leaving straight down. All of that eats into the energy the battery supplies. To measure the loss we divide ideal power by real power, and the result is the figure of merit. A number near 1 means an excellent rotor, and real small rotors land between about 0.6 and 0.75. Think of a cup of tea boiling without a lid: it still boils, but part of the heat escapes into the room, and the lid does not make it boil faster, it only stops the waste.\n\nA coefficient here means a number with no unit, a ratio between two quantities of the same kind, so no kilograms and no watts. Shaft power is what the motor actually delivers to the rotor after losing some in itself.\n\nOn the screen: ideal power is 130 watts and the default figure of merit is 0.7, so actual power is 130 divided by 0.7, about 186 watts, the second tile. The difference is 56 watts, roughly 30 percent of what enters the rotor, lost to drag and wake swirl. Move the coefficient to 0.6 and actual power climbs to about 217 watts; raise it to 0.85 and it drops to about 153 watts. Same weight, same rotor, and a 64 watt gap in consumption.\n\nWhy it matters outside the classroom: that gap is the difference between a 20 minute flight and a 25 minute flight on the same battery. It is why manufacturers spend money on blade shape, not only on motors. Every point of figure of merit turns into real flight time."],
eq:'FM = P_ideal / P_actual\nP_actual = P_ideal / FM',
legend:'FM dimensionless, typically 0.5–0.8 for small multirotor rotors',
params:[{k:'m',l:['الكتلة','Mass'],u:'kg',min:0.3,max:25,step:0.1,def:2.0},
        {k:'R',l:['نصف قطر المروحة','Rotor radius'],u:'m',min:0.08,max:0.7,step:0.01,def:0.12,d:2},
        {k:'FM',l:['معامل الجدارة','Figure of merit'],u:'',min:0.45,max:0.85,step:0.01,def:0.7,d:2}],
calc:function(p){var T=p.m*9.80665,A=4*Math.PI*p.R*p.R,Pi=Math.pow(T,1.5)/Math.sqrt(2*1.225*A);
  var Pa=Pi/p.FM;return {Pi:Pi,Pa:Pa,loss:Pa-Pi,lossPct:(1-p.FM)*100,eff:p.FM*100};},
tiles:[{k:'Pi',l:['القدرة المثالية','Ideal power'],u:'W',d:1},{k:'Pa',l:['القدرة الفعلية','Actual power'],u:'W',d:1},
       {k:'loss',l:['المفقود','Lost'],u:'W',d:1},{k:'lossPct',l:['نسبة الفقد','Loss share'],u:'%',d:1}],
draw:function(g,p,r){
  g.clear();
  var x0=g.W*0.18, w=g.W*0.42, y0=g.H*0.28, h=g.H*0.42;
  var max=r.Pa;
  var hi=h*r.Pi/max, ha=h;
  g.box(x0,y0+h-hi,w,hi,{fill:'rgba(63,208,196,.25)',stroke:g.c.acc});
  g.box(x0+w+30,y0,w,ha,{fill:'rgba(246,173,85,.18)',stroke:g.c.warm});
  g.text(x0+w/2,y0-16,g.t(['مثالية','ideal']),{size:12,color:g.c.acc});
  g.text(x0+w+30+w/2,y0-16,g.t(['فعلية','actual']),{size:12,color:g.c.warm});
  g.num(x0+w/2,y0+h-hi/2,r.Pi,'W',{color:g.c.acc,d:1,size:13});
  g.num(x0+w+30+w/2,y0+h/2,r.Pa,'W',{color:g.c.warm,d:1,size:13});
  g.text(g.W/2,g.H-30,g.t(['معامل الجدارة','figure of merit'])+' = '+p.FM.toFixed(2)+'   ·   '+g.t(['الفقد','loss'])+' '+r.lossPct.toFixed(0)+'%',{size:12.5,color:g.c.dim});
},
take:['رفع معامل الجدارة من {0.6} إلى {0.75} يوفر خُمس القدرة، أي خُمس مدة الطيران تقريبًا عند نفس البطارية.','Raising figure of merit from 0.6 to 0.75 saves a fifth of the power, which is about a fifth of the flight time on the same battery.'],
simp:['الفقد مجموع في رقم واحد. في الواقع ينقسم إلى سحب ريشة ودوران عادم وتشويه، وكل واحد يتغير مع الدفع.','All losses are folded into one number. In reality they split into blade drag, wake swirl and non-uniform inflow, each varying with thrust.'],
src:'Leishman, section 2.5 and fig. 2.10 (figure of merit, typically 0.6-0.8 for small rotors).',
});
