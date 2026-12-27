S({id:69,cat:'link',
t:['ميزانية زمن الوصول من الأمر إلى الحركة','Latency budget from stick to motion'],
cap:['كل مرحلة تضيف زمنًا؛ الشريط يبين أين يذهب التأخير.','Each stage adds delay; the bar shows where the time goes.'],
idea:['بين حركة عصا المُشغّل وحركة الطائرة عدة مراحل: القياس، والتصفية، والحساب، والراديو، والتنفيذ. مجموعها هو ما يشعر به الطيار كتأخير.','Between the operator moving a stick and the aircraft moving there are several stages: sensing, filtering, computation, radio and actuation. Their sum is what the pilot feels as lag.'],
plain:["بين حركة العصا في إيدك وحركة الطيارة في الهوا فيه طريق طويل: الحساس بيقرا، والفلتر بيمرر القراءة، والحاسب بيحسب الأمر، والراديو بيوصله، والموتور بينفذه. كل مرحلة بتاخد جزء من الثانية، والمجموع هو التأخير اللي الطيار بيحسه. ولاحظ إن التأخير مش بيضيع في الفراغ: الطيارة بتبقى ماشية مسافة وهو بيحصل، والمسافة دي بتزيد مع السرعة. تخيل إنك بتلعب لعبة على شاشة فيها تأخير: كل ما السرعة تزيد، الخطأ بين إيدك واللي على الشاشة يكبر.\n\n«زمن الوصول» هو الوقت من الأمر للتنفيذ، ووحدته المللي ثانية. وكل مرحلة ليها رقمها: الحساس، الفلتر، الحساب، الراديو، الموتور. والفلتر بالذات بياخد وقت أكتر عشان يقلل الضوضاء، وده مقايضة دايمة بين النعومة والسرعة.\n\nعلى الشاشة الحساس {4} مللي ثانية، والفلتر {8}، والحساب {3}، والراديو {25}، والموتور {6}، فالمجموع {46} مللي ثانية. على سرعة {5} متر في الثانية، الطيارة بتقطع {23} سنتيمتر في الزمن ده. وعلى {10} متر في الثانية بتقطع {46} سنتيمتر. جرّب تنزّل زمن الفلتر لـ {2}: المجموع ينزل لـ {40} مللي ثانية، والمسافة تقل.\n\nالفايدة خارج الدرس إن الرقم ده هو اللي بيفرق بين تحكم بيحس إنه مباشر وتحكم بيحس إنه «متأخر». وفي التصوير القريب، {46} سنتيمتر فرق بين اللقطة اللي عايزها واللقطة اللي طلعت، وده اللي بيخلي الطيار يبص على السرعة مش على المسافة بس."," Between the stick in your hand and the aircraft in the air there is a long path: the sensor reads, the filter smooths, the computer computes, the radio delivers, the motor acts. Each stage takes a slice of a second, and the sum is the lag the pilot feels. Note that the lag is not lost in empty space: the aircraft travels a distance while it happens, and that distance grows with speed. Picture playing a game on a screen with lag: the faster the action the bigger the gap between your hand and what you see.\n\nLatency is the time from command to motion, in milliseconds. Every stage has its own number: sensor, filter, compute, radio, actuator. The filter in particular takes longer in exchange for less noise, a permanent trade between smoothness and speed.\n\nOn the screen the sensor is 4 milliseconds, the filter 8, compute 3, radio 25 and actuator 6, so the total is 46 milliseconds. At 5 metres per second the aircraft covers 23 centimetres in that time. At 10 metres per second it covers 46 centimetres. Set the filter to 2 and the total falls to 40 milliseconds and the distance shrinks.\n\nWhy it matters outside the classroom: this separates controls that feel direct from ones that feel delayed. In close-up work, 46 centimetres is the difference between the shot you wanted and the shot you got, which is why a pilot watches speed, not only distance."],
eq:'T_total = Σ T_i',
legend:'all values in milliseconds',
params:[{k:'ts',l:['الحساس','Sensor'],u:'ms',min:1,max:20,step:1,def:4},
        {k:'tf',l:['الفلتر','Filter'],u:'ms',min:0,max:30,step:1,def:8},
        {k:'tc',l:['الحساب','Compute'],u:'ms',min:1,max:20,step:1,def:3},
        {k:'tr',l:['الراديو','Radio'],u:'ms',min:5,max:100,step:5,def:25},
        {k:'ta',l:['المحرك','Actuator'],u:'ms',min:2,max:30,step:1,def:6}],
calc:function(p){var T=p.ts+p.tf+p.tc+p.tr+p.ta;return {T:T,at5:T*5/10,at10:T*10/10,ratio:T/1000*20};},
tiles:[{k:'T',l:['الزمن الكلي','Total latency'],u:'ms',d:0},{k:'at5',l:['مسافة على 5 م/ث','Distance at 5 m/s'],u:'cm',d:0},
       {k:'at10',l:['على 10 م/ث','At 10 m/s'],u:'cm',d:0},{k:'ratio',l:['نسبة من الثانية','Share of a second'],u:'%',d:1}],
draw:function(g,p,r){
  g.clear();
  var parts=[{v:p.ts,c:'#63b3ed',n:['حساس','sensor']},{v:p.tf,c:'#b794f4',n:['فلتر','filter']},
             {v:p.tc,c:'#3fd0c4',n:['حساب','compute']},{v:p.tr,c:'#f6ad55',n:['راديو','radio']},{v:p.ta,c:'#f687b3',n:['محرك','actuator']}];
  var x0=g.W*0.06,w=g.W*0.88,y=g.H*0.42,h=46,x=x0;
  parts.forEach(function(it){var ww=w*it.v/r.T;g.box(x,y,ww,h,{fill:it.c+'44',stroke:it.c,r:3});
    if(ww>52)g.num(x+ww/2,y+h/2,it.v,'ms',{color:it.c,d:0,size:11});
    g.text(x+ww/2,y+h+20,g.t(it.n),{size:10.5,color:g.c.dim});x+=ww;});
  g.text(g.W/2,y-24,g.t(['الزمن الكلي','total'])+' '+r.T+' ms',{size:14,color:g.c.txt});
},
take:['المجموع هنا {46} مللي ثانية. على {10} م/ث تعني {46} سنتيمترًا بين الأمر والحركة، وهذا يظهر في التصوير القريب.','The total here is 46 ms. At 10 m/s that is 46 cm between command and motion, which shows up in close-up work.'],
simp:['كل مرحلة تأخير ثابت، ولا حساب لتباين الشبكة ولا لفقد الحزم وإعادة الإرسال.','Fixed delay per stage, ignoring network jitter, packet loss and retransmission.'],
src:'Typical component latencies from flight-controller and radio datasheets; the operator-perceived lag budget follows UAV teleoperation literature.'});
