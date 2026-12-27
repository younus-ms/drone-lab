S({id:17,cat:'thrust',
t:['انحراف الطائرة: توازن عزم المراوح','Yaw: balancing rotor torque'],
cap:['مروحتان تدوران مع عقارب الساعة ومروحتان عكسه؛ الفرق بينهما هو عزم الانحراف.','Two rotors turn clockwise and two the other way; the difference between them is the yaw torque.'],
idea:['كل مروحة تدفع الهواء في اتجاه، فترد عليها الطائرة في الاتجاه المعاكس. لذلك تُركب مراوح متعاكسة لتلغي العزوم. لتُدير الطائرة حول نفسها تحتاج فرقًا صغيرًا بين المجموعتين، وليس عزمًا كبيرًا.','Every rotor pushes air one way and the craft reacts the other. Opposite-handed props cancel the torques. To turn the craft you need only a small difference between the two sets, not a large torque.'],
plain:["كل مروحة بتلف في اتجاه، والهوا بيرد عليها بعزم في الاتجاه العكسي، بالظبط زي ما تحرك مروحة مكتب: الهوا يروح قدام والجسم بيحاول يلف في العكس. عشان كده الدرون الرباعي بيركّب مروحتين بلفة مع عقارب الساعة ومروحتين عكسها، فالعزوم بتلغي بعضها. ولما تحب تلف الطيارة حول نفسها، مش محتاج عزم كبير، محتاج فرق صغير بين المجموعتين. تخيل قارب بمجدافين واحد يمين وواحد شمال: لو جذفوا بنفس القوة القارب يمشي مستقيم، ولو زوّدت واحدة شوية القارب يلف بهدوء.\n\n«العزم» هنا هو قوة اللف عند كل مروحة، و«عزم القصور» رقم بيقول الطيارة قد إيه بتقاوم إنها تتلف، وبيساوي تقريبًا الكتلة مضروبة في مربع المسافة من المحور. و«التسارع الزاوي» هو معدل زيادة سرعة اللف.\n\nعلى الشاشة دفع المروحة {4.9} نيوتن ونصف القطر {0.12} متر، فالقدرة على العمود {46.5} واط لكل مروحة، وعند {6000} لفة في الدقيقة العزم = {46.5 ÷ 628} = {0.074} نيوتن·متر. لو فرقنا {8} في المية بين المجموعتين، العزم الصافي = {0.0119} نيوتن·متر. وعزم القصور {0.02} كيلوجرام·متر مربع، فالتسارع الزاوي = {0.59} راديان في الثانية تربيع. جرّب تزوّد عزم القصور: اللفة بتبقى أبطأ وأثقل.\n\nالفايدة خارج الدرس إن الرقم ده هو اللي بيفسر ليه الطيارة الثقيلة بتحتاج وقت أطول عشان تلف، وليه الانحراف بيتأثر بالريح الجانبية. وهو كمان اللي بيخلي الطيار يحس إن الطيارة «مش حاسة بالعصا» لما يبقى فيه حمل كبير تحت."," Every rotor turns one way and the air pushes back with a torque the other way, exactly like a desk fan: air goes forward and the body tries to spin backwards. That is why a quad mounts two props turning clockwise and two counter-clockwise, so the torques cancel. To turn the aircraft itself you do not need big torque, only a small difference between the two sets. Picture a boat with two paddles, one on each side: equal effort and it goes straight, a little extra on one side and it turns gently.\n\nTorque here is the twisting force at each rotor, and yaw inertia is a number saying how strongly the aircraft resists being spun, roughly mass times the square of its distance from the axis. Angular acceleration is how fast the spin rate builds.\n\nOn the screen rotor thrust is 4.9 newtons at 0.12 metres radius, so shaft power is about 46.5 watts per rotor, and at 6000 rpm the torque is 46.5 divided by 628, about 0.074 newton metres. With an 8 percent difference between the sets, net yaw torque is about 0.0119 newton metres. Yaw inertia is 0.02 kilogram metres squared, so angular acceleration is about 0.59 radians per second squared. Increase the inertia and the turn becomes slower and heavier.\n\nWhy it matters outside the classroom: this explains why a heavy drone takes longer to turn, and why yaw is disturbed by crosswind. It is also why a pilot feels the aircraft stops answering the rudder when a heavy payload hangs below it."],
eq:'Q_i = P_i / Ω\nQ_yaw = Σ Q_CW − Σ Q_CCW\nα = Q_yaw / I_z',
legend:'I_z yaw moment of inertia [kg·m²]',
params:[{k:'T',l:['دفع المروحة','Thrust per rotor'],u:'N',min:1,max:12,step:0.1,def:4.9,d:1},
        {k:'R',l:['نصف القطر','Radius'],u:'m',min:0.08,max:0.3,step:0.01,def:0.12,d:2},
        {k:'dq',l:['فرق الدفع بين المجموعتين','Thrust difference between sets'],u:'%',min:0,max:40,step:1,def:8},
        {k:'I',l:['عزم القصور حول المحور الرأسي','Yaw inertia'],u:'kg·m²',min:0.005,max:0.2,step:0.005,def:0.02,d:3}],
calc:function(p){var Om=2*Math.PI*6000/60, P=Math.pow(p.T,1.5)/(0.7*Math.sqrt(2*1.225*Math.PI*p.R*p.R));
  var Q=P/Om, dQ=Q*p.dq/100, net=2*dQ;
  return {Q:Q,net:net,alpha:net/p.I,rate:net/p.I*0.35};},
tiles:[{k:'Q',l:['عزم مروحة واحدة','Torque of one rotor'],u:'N·m',d:3},{k:'net',l:['عزم الانحراف الصافي','Net yaw torque'],u:'N·m',d:3},
       {k:'alpha',l:['التسارع الزاوي','Angular acceleration'],u:'rad/s²',d:2},{k:'rate',l:['معدل الدوران بعد لحظة','Yaw rate after a moment'],u:'rad/s',d:2}],
draw:function(g,p,r){
  g.clear();
  var cx=g.W*0.5, cy=g.H*0.42, arm=Math.min(g.W*0.15,100);
  g.quad(cx,cy,arm,{rot:0,rr:arm*0.5,heading:true});
  var cw=[[-1,-1],[1,1]], ccw=[[1,-1],[-1,1]];
  cw.forEach(function(q){var x=cx+q[0]*arm,y=cy+q[1]*arm;
    g.ctx.save();g.ctx.beginPath();g.ctx.arc(x,y,arm*0.62,0.3,2.6);g.ctx.strokeStyle=g.c.warm;g.ctx.lineWidth=2;g.ctx.stroke();g.ctx.restore();
    g.text(x,y-arm*0.72,'CW',{size:10,color:g.c.warm});});
  ccw.forEach(function(q){var x=cx+q[0]*arm,y=cy+q[1]*arm;
    g.ctx.save();g.ctx.beginPath();g.ctx.arc(x,y,arm*0.62,3.4,5.9);g.ctx.strokeStyle=g.c.blue;g.ctx.lineWidth=2;g.ctx.stroke();g.ctx.restore();
    g.text(x,y-arm*0.72,'CCW',{size:10,color:g.c.blue});});
  g.arrow(cx-arm*1.9,cy+arm*0.4,cx-arm*1.9,cy+arm*1.5,{color:g.c.acc,w:2.4,head:9,label:g.t(['الاتجاه','direction'])});
  g.text(g.W/2,g.H-22,g.t(['عزم المروحة','rotor torque'])+' '+r.Q.toFixed(3)+' N·m  ·  '+g.t(['الصافي','net'])+' '+r.net.toFixed(3)+' N·m',{size:12,color:g.c.dim});
}
,
take:['الانحراف يحتاج فرقًا صغيرًا بين مجموعتي المراوح. الفرق الكبير يخفض الدفع الكلي ويُنزل الطائرة.','Yaw needs only a small difference between the two rotor sets. A large difference cuts total thrust and drops the craft.'],
simp:['عزم السحب ثابت مع الدفع، والقصور الذاتي حول المحور الرأسي ثابت، ولا تأثير للرياح.','Drag torque fixed with thrust, constant yaw inertia, and no wind effect.'],
src:'Rotor torque from shaft power over angular speed; yaw control by torque difference as in Leishman section 2.4 and quadrotor control literature.',
});
