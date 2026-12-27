S({id:92,cat:'ops',
t:['تكلفة البطارية لكل رحلة','Battery cost per flight'],
cap:['تكلفة الحزمة موزعة على عدد الرحلات حتى استبدالها.','Pack cost spread over the flights it survives.'],
idea:['البطارية ليست مجانية بعد شرائها. كل دورة تستهلك جزءًا من عمرها، فتكلفتها الحقيقية هي سعرها مقسومًا على عدد الرحلات التي ستعطيها قبل أن تفقد سعتها.','A battery is not free after purchase. Every cycle uses part of its life, so its real cost is the price divided by the flights it gives before losing capacity.'],
plain:["البطارية مش مجانية بعد ما بتشتريها. كل دورة شحن بتاكل جزء من عمرها، فالفلوس اللي دفعتها بتتوزع على الرحلات اللي هتعطيها قبل ما تفقد سعتها. وده معناه إن تكلفة الرحلة بتشمل جزء من تمن البطارية، مش بس الكهرباء. تخيل إنك بتشتري جزمة: التكلفة الحقيقية مش سعرها، هي سعرها مقسوم على عدد المرات اللي هتلبسها فيها.\n\n«تكلفة الرحلة» هي سعر الحزمة مقسوم على عدد الدورات لحد ما السعة تنزل لـ {80} في المية. و«عمر الحزمة بالأيام» هو عدد الدورات مقسوم على عدد الرحلات في اليوم. والرقم ده بيقوللك إمتى تشتري حزمة جديدة.\n\nعلى الشاشة سعر {80} و{300} دورة، فتكلفة الرحلة {0.27}. بأربع رحلات في اليوم و{12} يوم في الشهر، الشهر بيكلف {12.8} والسنة {154}، وعمر الحزمة {6} أيام شغل فعلية. جرّب تنزّل عدد الدورات لـ {150}: تكلفة الرحلة تتضاعف، وده معناه إن الحزمة الرخيصة اللي بتعيش نص العمر أغلى فعلاً.\n\nالفايدة خارج الدرس إن الرقم ده هو اللي بيخليك تختار بطارية على أساس التكلفة لكل رحلة مش على أساس السعر على الرف. وفي الشغل التجاري، التكلفة دي بتتحسب في سعر الخدمة، واللي مش بيحسبها بيشتغل ويخسر من غير ما يعرف."," A battery is not free after you buy it. Every charge cycle uses part of its life, so the money you paid is spread across the flights it will give before losing capacity. That means the cost of a flight includes a slice of the pack's price, not just the electricity. Picture buying a pair of shoes: the real cost is not the price, it is the price divided by the times you wear them.\n\nCost per flight is the pack price divided by the cycles until capacity falls to 80 percent. Pack life in days is cycles divided by flights per day. That number tells you when to buy a new pack.\n\nOn the screen the pack costs 80 and lasts 300 cycles, so a flight costs 0.27. At four flights a day on twelve days a month, a month costs 12.8 and a year 154, and the pack lasts 6 actual working days. Drop the cycles to 150 and cost per flight doubles, which means a cheap pack lasting half as long is actually more expensive.\n\nWhy it matters outside the classroom: this is how you choose a battery on cost per flight rather than sticker price. In commercial work it goes into the service price, and whoever ignores it is working and losing money without knowing."],
eq:'cost_per_flight = price / cycles_to_80%\ntotal = cost_per_flight · flights_per_year',
legend:'cycles counted to 80 percent capacity',
params:[{k:'price',l:['سعر الحزمة','Pack price'],u:'',min:10,max:500,step:5,def:80},
        {k:'cycles',l:['عدد الدورات','Cycles'],u:'',min:50,max:1000,step:10,def:300},
        {k:'per',l:['رحلات في اليوم','Flights per day'],u:'',min:1,max:20,step:1,def:4},
        {k:'days',l:['أيام الشهر','Days per month'],u:'',min:1,max:30,step:1,def:12}],
calc:function(p){var c=p.price/p.cycles, f=p.per*p.days;
  return {c:c,month:c*f,year:c*f*12,life:p.cycles/f};},
tiles:[{k:'c',l:['تكلفة الرحلة','Cost per flight'],u:'',d:2},{k:'month',l:['تكلفة الشهر','Cost per month'],u:'',d:1},
       {k:'year',l:['تكلفة السنة','Cost per year'],u:'',d:0},{k:'life',l:['عمر الحزمة بالأيام','Pack life in days'],u:'days',d:0}],
draw:function(g,p,r){
  g.clear();
  g.plot(function(cy){return p.price/cy;},50,1000,null,null,
    {xl:['الدورات حتى 80%','cycles to 80 percent'],yl:['تكلفة الرحلة','cost per flight'],mark:p.cycles,mlabel:r.c.toFixed(2),color:g.c.warm,fill:'rgba(246,173,85,.10)',y0fix:0});
},
take:['حزمة بـ{80} تعيش {300} دورة تكلف {0.27} لكل رحلة. بأربع رحلات يوميًا و{12} يومًا شهريًا تصبح {12.8} شهريًا، و{154} سنويًا.','An 80 pack lasting 300 cycles costs 0.27 per flight. At four flights a day on twelve days a month that is 12.8 a month and 154 a year.'],
simp:['العمر يعتمد على الدورات فقط، ولا حساب لعمق التفريغ ولا للحرارة ولا لتغير السعر.','Life depends on cycles alone, ignoring depth of discharge, heat and price changes.'],
src:'Cycle life to 80 percent capacity from Li-ion cell datasheets; cost-per-flight accounting as used in UAV operating cost models.'});
