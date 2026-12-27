S({id:15,cat:'thrust',
t:['تيار البطارية وC-rate والهبوط في الجهد','Battery current, C-rate and voltage sag'],
cap:['الجهد تحت الحمل مقابل التيار: كل أمبير إضافي يخفض الجهد بمقدار المقاومة الداخلية.','Voltage under load against current: every extra amp drops the voltage by the internal resistance.'],
idea:['البطارية ليست مصدرًا مثاليًا. كل أمبير يسحب منها يخفض جهدها بمقدار {I×R}، وهذا يقلل الدوران والدفع في نفس اللحظة التي تحتاجه فيها. وC-rate يقيس التيار نسبة إلى سعة البطارية.','A battery is not ideal. Every amp drawn drops its voltage by I times R, which cuts rpm and thrust exactly when you need them. C-rate measures current relative to capacity.'],
plain:["البطارية مش مصدر مثالي زي ما بنتخيل. جواها مقاومة داخلية، وكل أمبير بتسحبه بيعدي من المقاومة دي فبيخسّر جهد، والجهد اللي بيوصل للموتور بيقل. النتيجة إنك في اللحظة اللي محتاج فيها أقصى دفع، البطارية بتهبط في الجهد والدفع يهبط معاها. تخيل خرطوم مية طويل ورفيع: كل ما تفتح الحنفية أكتر، المية تطلع بضغط أقل، لأن الخرطوم نفسه بيقاوم.\n\n«معدل C» رقم بيقارن التيار بسعة البطارية: بطارية {5} أمبير-ساعة بتدي {5} أمبير عند {1}C، و{50} أمبير عند {10}C. و«الهبوط في الجهد» هو الفرق بين الجهد الاسمي والجهد الحقيقي تحت الحمل.\n\nعلى الشاشة: {4} خلايا، فالجهد الاسمي {14.8} فولت، والمقاومة الكلية {0.06} أوم. القدرة المسحوبة {400} واط، فالتيار = {400 ÷ 14.8} = {27} أمبير، ومعدل C = {27 ÷ 5} = {5.4}C. الهبوط = {27 × 0.06} = {1.62} فولت، فالجهد تحت الحمل {13.18} فولت، أي نزل {11} في المية. جرّب تنزّل السعة لـ {2} أمبير-ساعة: معدل C يطلع لـ {13.5}C، وده اللي بيسخّن البطارية ويقصّر عمرها.\n\nالفايدة خارج الدرس إن الرقم ده هو سبب إن الطيارة بتحس إنها «فقدت قوتها» قرب نهاية البطارية: الجهد بينزل فالدوران بينزل فالدفع بينزل، مع إن الشاشة لسه بتقول إن فيه شحن. وعشان كده الطيران في آخر دقيقة أخطر من أوله."," A battery is not the ideal source we imagine. It has internal resistance, every amp you draw passes through it and loses voltage, and less voltage reaches the motor. The result is that at the moment you need maximum thrust, the battery sags and thrust sags with it. Picture a long thin garden hose: the wider you open the tap, the lower the pressure at the far end, because the hose itself resists.\n\nC-rate compares current to capacity: a 5 amp-hour battery gives 5 amps at 1C and 50 amps at 10C. Voltage sag is the gap between nominal voltage and the real voltage under load.\n\nOn the screen there are 4 cells, so nominal voltage is 14.8 volts, and total resistance is 0.06 ohms. Drawing 400 watts means 400 divided by 14.8, about 27 amps, so the C-rate is 27 divided by 5, about 5.4C. Sag is 27 times 0.06, about 1.62 volts, leaving 13.18 volts under load, a drop of 11 percent. Set capacity to 2 amp-hours and the C-rate jumps to about 13.5C, which is what heats a pack and shortens its life.\n\nWhy it matters outside the classroom: this is why a drone feels like it lost its power near the end of a pack. Voltage falls, rpm falls, thrust falls, even though the display still shows charge. That is why the last minute of a flight is more dangerous than the first."],
eq:'I = P / (V · η)\nV_load = V_nom − I·R_pack\nC-rate = I / capacity',
legend:'R_pack total pack resistance [Ω] · capacity [Ah]',
params:[{k:'P',l:['القدرة المسحوبة','Power drawn'],u:'W',min:50,max:1500,step:10,def:400},
        {k:'cells',l:['عدد الخلايا','Cells in series'],u:'S',min:2,max:14,step:1,def:4},
        {k:'cap',l:['السعة','Capacity'],u:'Ah',min:1,max:20,step:0.5,def:5},
        {k:'Rc',l:['مقاومة الخلية','Resistance per cell'],u:'mΩ',min:5,max:40,step:1,def:15}],
calc:function(p){var Vn=3.7*p.cells,R=p.Rc/1000*p.cells;
  var I=p.P/Vn,Vl=Math.max(Vn*0.6,Vn-I*R);
  return {Vn:Vn,Vl:Vl,I:I,sag:I*R,crate:I/p.cap,drop:(1-Vl/Vn)*100};},
tiles:[{k:'Vn',l:['الجهد الاسمي','Nominal voltage'],u:'V',d:2},{k:'I',l:['التيار','Current'],u:'A',d:1},
       {k:'Vl',l:['الجهد تحت الحمل','Voltage under load'],u:'V',d:2},{k:'crate',l:['معدل C','C-rate'],u:'C',d:1}],
draw:function(g,p,r){
  g.clear();
  var Vn=3.7*p.cells,R=p.Rc/1000*p.cells;
  g.plot(function(I){return Vn-I*R;},0,Math.max(40,r.I*1.6),null,null,
    {xl:['التيار (أمبير)','current (A)'],yl:['جهد الحزمة (فولت)','pack voltage (V)'],mark:r.I,mlabel:r.Vl.toFixed(2)+' V',color:g.c.warm,fill:'rgba(246,173,85,.10)'});
  g.battery(g.W-140,26,90,22,r.Vl/Vn,{});
  g.text(g.W-150,37,(r.drop).toFixed(1)+'% '+g.t(['هبوط','sag']),{align:'right',size:11.5,color:g.c.dim});
}
,
take:['في اللحظة التي تسحب فيها تيارًا كبيرًا يهبط جهد الحزمة، ويهبط معه الدفع. البطارية الضعيفة تُشعرك أن الطائرة فقدت قوتها.','The moment you pull a large current the pack voltage sags and thrust sags with it. A weak battery feels like an aircraft that lost its power.'],
simp:['المقاومة الداخلية ثابتة ولا تتغير مع الحرارة أو عمر البطارية، والتفريغ منتظم.','Internal resistance is constant and does not change with temperature or age, and discharge is uniform.'],
src:'Typical Li-ion/LiPo cell internal resistance 10-25 milliohms; C-rate definitions from battery manufacturer datasheets.',
});
