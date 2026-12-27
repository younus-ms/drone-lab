S({id:61,cat:'nav',
t:['نقاط الطريق وزمن المسار','Waypoints and the time to fly them'],
cap:['مسار من أربع نقاط مع أزمنة القطع، والزمن الكلي من السرعة.','A four-point route with leg times, and the total from the speed.'],
idea:['زمن المهمة هو مجموع أطوال القطع مقسومة على السرعة، مضافًا إليه زمن الالتفاف عند كل نقطة. المسار الذي يبدو قصيرًا على الخريطة قد يستغرق أطول بسبب الالتفافات.','Mission time is total leg length over speed, plus a turn allowance at each point. A route that looks short on the map can take longer because of the turns.'],
plain:["المهمة في الدرون مش نقطة واحدة، هي مجموعة نقاط بيتحرك بينها بترتيب، وكل قطعة بين نقطتين ليها طول وزمن. الزمن الكلي هو مجموع أطوال القطع مقسوم على السرعة، زائد وقت الالتفاف عند كل نقطة. والالتفاف ده مش تفصيلة صغيرة: الطيارة بتقف تقريبًا عند كل نقطة عشان تلف، والدقايق بتتجمع. تخيل إنك بتحسب وقت مشوار مشي في مدينة، ونسيت إنك هتقف تسأل عن الطريق كل شوية: المسافة واحدة، لكن الوقت الحقيقي أطول.\n\n«نقطة الطريق» هي نقطة بتمر بيها الطيارة في مسار محدد. و«القطعة» هي المسافة بين نقطتين متتاليتين. و«زمن الالتفاف» هو الوقت اللي الطيارة بتاخده عشان تغير اتجاهها عند النقطة.\n\nعلى الشاشة {4} قطع، كل واحدة {250} متر، بسرعة {12} متر في الثانية، وزمن التفاف {3} ثوان. الطول الكلي {1000} متر، وزمن الطيران = {1000 ÷ 12} = {83} ثانية. وزمن الالتفاف = {4 × 3} = {12} ثانية. فالزمن الكلي {95} ثانية. جرّب تزوّد زمن الالتفاف لـ {8} ثوان: الزمن الكلي يطلع لـ {115} ثانية، يعني زيادة {20} ثانية من غير أي متر زيادة.\n\nالفايدة خارج الدرس إن الرقم ده هو اللي بيخليك تعرف هل البطارية تكفي المهمة ولا لأ. مهمة مسح فيها {40} نقطة، كل نقطة بتاخد {3} ثوان التفاف، يبقى {120} ثانية بس في اللف، وده ممكن يبقى أكبر من زمن التصوير نفسه. وعشان كده المسارات بتتصمم بخطوط مستقيمة قليلة الالتفاف."," A mission is not a single point, it is a set of points flown in order, and every leg between two points has a length and a time. Total time is the sum of the legs divided by speed, plus a turning time at each point. Those turns are not a detail: the aircraft slows and rotates at each point and the seconds add up. Picture planning a walk across a city and forgetting that you will stop to ask directions along the way: same distance, longer real time.\n\nA waypoint is a point the aircraft must pass through on a set route. A leg is the distance between two consecutive points. Turn time is what it takes to change direction at a point.\n\nOn the screen there are 4 legs of 250 metres at 12 metres per second with a 3 second turn. Total length is 1000 metres and flying time is 1000 divided by 12, about 83 seconds. Turning is 4 times 3, which is 12 seconds, so the total is 95 seconds. Raise the turn time to 8 seconds and the total becomes 115 seconds, 20 seconds more without a single extra metre.\n\nWhy it matters outside the classroom: this tells you whether the battery covers the mission. A survey with 40 waypoints at 3 seconds each spends 120 seconds just turning, which can exceed the filming time itself. That is why routes are designed with long straight runs and few turns."],
eq:'T = Σ d_i / V + n_turn · t_turn',
legend:'d leg length [m] · V speed [m/s] · t_turn 2–5 s per waypoint',
params:[{k:'n',l:['عدد القطع','Legs'],u:'',min:2,max:8,step:1,def:4},
        {k:'d',l:['طول القطعة','Leg length'],u:'m',min:50,max:1000,step:10,def:250},
        {k:'V',l:['السرعة','Speed'],u:'m/s',min:3,max:25,step:0.5,def:12},
        {k:'tt',l:['زمن الالتفاف','Turn time'],u:'s',min:0,max:10,step:0.5,def:3,d:1}],
calc:function(p){var fly=p.n*p.d/p.V;return {dist:p.n*p.d,fly:fly,turn:p.n*p.tt,total:fly+p.n*p.tt,avg:p.V};},
tiles:[{k:'dist',l:['طول المسار','Route length'],u:'m',d:0},{k:'fly',l:['زمن الطيران','Flying time'],u:'s',d:0},
       {k:'turn',l:['زمن الالتفاف','Turning time'],u:'s',d:0},{k:'total',l:['الزمن الكلي','Total time'],u:'s',d:0}],
draw:function(g,p,r){
  g.clear();
  var pts=[[0.15,0.7],[0.4,0.3],[0.65,0.6],[0.88,0.32]].slice(0,p.n);
  var W=g.W,H=g.H;
  for(var i=0;i<pts.length-1;i++){
    g.line([[pts[i][0]*W,pts[i][1]*H],[pts[i+1][0]*W,pts[i+1][1]*H]],g.c.acc,2.4);
  }
  pts.forEach(function(q,i){
    g.dot(q[0]*W,q[1]*H,6,i===0?g.c.ok:g.c.warm);
    g.text(q[0]*W,q[1]*H-14,'WP'+(i+1),{size:11,color:g.c.dim});
  });
  g.text(g.W/2,g.H-16,g.t(['الزمن الكلي','total time'])+' '+r.total.toFixed(0)+' s  ·  '+g.t(['المسافة','distance'])+' '+r.dist+' m',{size:12,color:g.c.dim});
},
take:['أربع قطع بطول {250} مترًا على {12} م/ث تستغرق {83} ثانية طيرانًا، و{12} ثانية التفاتًا، أي {95} ثانية. الالتفافات ليست هامشًا صغيرًا.','Four 250 m legs at 12 m/s take 83 s of flying and 12 s of turning, so 95 s. Turns are not a rounding error.'],
simp:['السرعة ثابتة والالتفاف يستغرق زمنًا ثابتًا، ولا حساب للتسارع والكبح عند كل نقطة.','Constant speed with a fixed turn time, ignoring acceleration and braking at each point.'],
src:'Mission time as sum of leg times plus turn allowance, standard in UAV mission planning (ArduPilot and PX4 mission documentation).'});
