S({id:14,cat:'thrust',
t:['المحرك: Kv والتيار والعزم','The motor: Kv, current and torque'],
cap:['تيار المحرك مقابل سرعة الدوران عند جهد ثابت، وخط الحمل من المروحة.','Motor current against rpm at fixed voltage, with the propeller load line.'],
idea:['ثابت المحرك {Kv} يقول كم دورة يعطي لكل فولت بلا حمل. عزم المحرك يتناسب مع التيار، والتيار يتحدد بفرق الجهد بين ما يعطيه المحرك وما تطلبه المروحة.','The motor constant Kv is how many rpm it gives per volt with no load. Torque is proportional to current, and current is set by the gap between what the motor can deliver and what the propeller demands.'],
plain:["الموتور مش بياخد كهرباء ويطلع لف بس، هو بيحولها لعزم. وفيه رقم بيكتب على كل موتور اسمه Kv، ومعناه: كام لفة في الدقيقة بيدّيها لكل فولت من غير حمل، يعني من غير مروحة. كل ما Kv يزيد، الموتور بيلف أسرع لكل فولت، لكنه بيدّي عزم أقل لنفس التيار. تخيل عجلة دراجة بترس صغير وترس كبير: نفس رجلّك بتدور، بس الترس الصغير بيمشي أسرع بقوة أقل، والكبير بيمشي أبطأ بقوة أكبر.\n\n«العزم» هو قوة اللف، و«التيار» هو كمية الكهرباء في الثانية بالأمبير، والعلاقة بينهم إن كل أمبير بيدّي عزم إضافي بمقدار ثابت اسمه Kt. و«الجهد» هو الضغط الكهربائي، و«المقاومة» هي اللي بتخنق التيار جوه الملف.\n\nعلى الشاشة: Kv {900} وجهد {15.2} فولت، فالموتور بيلف {900 × 15.2 × 0.82} = حوالي {11218} لفة في الدقيقة. Kt = {9.549 ÷ 900} = {0.0106} نيوتن·متر لكل أمبير. والتيار = {(15.2 − 12.46) ÷ 0.12} + 0.6 = {23.4} أمبير، فالعزم = {0.0106 × 22.8} = {0.242} نيوتن·متر، والقدرة الكهربائية {15.2 × 23.4} = {356} واط. جرّب ترفع المقاومة لـ {0.2} أوم: التيار يقل والقدرة تقل معاه.\n\nالفايدة خارج الدرس إن الرقم ده هو سبب حرق المواتير: التيار الزيادة بيسخّن الملف، والحرارة بتاكل العزل. ولما تختار موتور لمروحة كبيرة، Kv العالي هيخلي التيار يعلى بسرعة، وده الفرق بين موتور بيعيش سنين وموتور بيحترق في أول رحلة."," A motor does not simply spin when fed electricity; it converts it into torque. Every motor carries a number called Kv, which means how many revolutions per minute it gives per volt with no load, meaning no propeller attached. Higher Kv spins faster per volt but delivers less torque for the same current. Picture a bicycle with a small sprocket and a large one: your legs turn the same, the small sprocket drives you faster with less force and the large one slower with more force.\n\nTorque is the twisting force, current is how much electricity flows each second in amps, and the link between them is that every extra amp adds a fixed amount of torque set by Kt. Voltage is the electrical pressure and resistance is what chokes the current inside the winding.\n\nOn the screen Kv is 900 at 15.2 volts, so the motor turns 900 times 15.2 times 0.82, about 11218 rpm. Kt is 9.549 divided by 900, about 0.0106 newton metres per amp. Current is 15.2 minus 12.46, divided by 0.12, plus 0.6, which is 23.4 amps, so torque is 0.0106 times 22.8, about 0.242 newton metres, and electrical power is 15.2 times 23.4, about 356 watts. Raise resistance to 0.2 ohms and current and power both fall.\n\nWhy it matters outside the classroom: this number is behind burnt motors. Excess current heats the winding and heat destroys the insulation. Choosing a motor for a big prop with high Kv makes current climb fast, and that is the difference between a motor that lasts years and one that dies on the first flight."],
eq:'Kt = 9.549 / Kv\nQ = Kt · (I − I0)\nI = (V − Ω/Kv) / R',
legend:'Kv rpm/V · Kt N·m/A · R winding resistance [Ω] · I0 no-load current [A]',
params:[{k:'Kv',l:['ثابت المحرك','Motor Kv'],u:'rpm/V',min:300,max:2000,step:10,def:900},
        {k:'V',l:['الجهد','Voltage'],u:'V',min:7,max:25,step:0.1,def:15.2,d:1},
        {k:'R',l:['مقاومة الملف','Winding resistance'],u:'Ω',min:0.03,max:0.4,step:0.01,def:0.12,d:2},
        {k:'I0',l:['تيار بلا حمل','No-load current'],u:'A',min:0.2,max:2,step:0.1,def:0.6,d:1}],
calc:function(p){var Om=p.Kv*p.V*0.82;var I=Math.max(0,(p.V-Om/p.Kv)/p.R+p.I0);
  var Kt=9.549/p.Kv;return {Kt:Kt,I:I,Q:Kt*(I-p.I0),Pin:p.V*I,rpm:Om};},
tiles:[{k:'Kt',l:['ثابت العزم','Torque constant'],u:'N·m/A',d:4},{k:'I',l:['التيار','Current'],u:'A',d:1},
       {k:'Q',l:['العزم','Torque'],u:'N·m',d:3},{k:'Pin',l:['القدرة الكهربائية','Electrical power'],u:'W',d:0}],
draw:function(g,p,r){
  g.clear();
  g.plot(function(I){return r.Kt*(I-p.I0);},0,40,null,null,{xl:['التيار (أمبير)','current (A)'],yl:['العزم (نيوتن·متر)','torque (N·m)'],
    mark:r.I,mlabel:r.I.toFixed(1)+' A',color:g.c.blue,fill:'rgba(99,179,237,.10)'});
  g.tag(g.W-16,24,g.t(['عند أقصى دوران','at full rpm'])+' '+r.rpm.toFixed(0)+' rpm  ·  '+r.Pin.toFixed(0)+' W',{align:'right',size:11.5});
}
,
take:['التيار هو الذي يسخن المحرك ويحدد عمره، لا الجهد. محرك بثابت {Kv} عالٍ يسحب تيارًا أكبر لنفس المروحة.','Current, not voltage, heats a motor and sets its life. A higher Kv motor draws more current on the same prop.'],
simp:['المحرك خطي: العزم يتناسب مع التيار بلا تشبع مغناطيسي، والمقاومة ثابتة مع الحرارة.','A linear motor: torque proportional to current with no magnetic saturation, and resistance fixed with temperature.'],
src:'Standard DC motor model (Kt = 9.549/Kv, back-EMF and winding resistance); hobby motor test data for 900-1000 Kv class motors.',
});
