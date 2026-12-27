S({id:2,cat:'flight',
t:['حمولة القرص: كم نيوتن على كل متر مربع','Disk loading: newtons per square metre of rotor'],
cap:['أقراص المراوح بأحجامها الحقيقية، والشريط يقارن حمولة القرص بقيم مرجعية.','Rotor disks at their true size, with a bar comparing disk loading to reference machines.'],
idea:['قرص المروحة هو الدائرة التي تمسحها الريشة. حمولة القرص هي الوزن موزّعًا على مساحة كل الأقراص. مروحة صغيرة تحمل نفس الوزن تعني ضغطًا أعلى على الهواء، أي سرعة هواء أكبر وقدرة أكبر.','The rotor disk is the circle a blade sweeps. Disk loading is weight spread over the area of all disks. Small rotors carrying the same weight press the air harder, which means faster downwash and more power.'],
plain:["المروحة بتمسح دايرة في الهوا، والدايرة دي اسمها قرص المروحة، ومساحتها بتتحسب من نصف قطر الريشة. حمولة القرص معناها: كل متر مربع من الدايرة دي شايل كام نيوتن من وزن الطيارة. الرقم ده هو اللي بيفرق بين مروحة كبيرة بطيئة ومروحة صغيرة بتلف بسرعة. تخيل واحدة لابسة كعب رفيع وواقفة على رجلها، وواحدة لابسة جزمة تزلج عريضة: نفس الوزن بالظبط، لكن الأولى بتغرس في الأرض والتانية واقفة مرتاحة. الفرق مش في الوزن، الفرق في المساحة اللي الوزن اتصرف عليها.\n\nكلمة «ضغط» هنا معناها القوة موزعة على مساحة، وعشان كده وحدتها نيوتن لكل متر مربع. لما تصغّر نصف القطر، المساحة بتقل بمربع النسبة، فالضغط يطلع بسرعة. والنتيجة العملية إن الهوا بيتحرك أسرع تحت المروحة الصغيرة، والسرعة دي اسمها سرعة الهواء المستحثة، وبتتطلب قدرة أكبر من الموتور، وصوت أعلى كمان.\n\nنحسب من الشاشة. نصف القطر {0.12} متر، فمساحة القرص الواحد {π × 0.12 × 0.12 = 0.045} متر مربع تقريبًا، وبأربع مراوح المجموع {0.181} متر مربع، وده مربع مساحة الأقراص. الوزن {2 × 9.80665 = 19.61} نيوتن، وحمولة القرص = {19.61 ÷ 0.181 = 108} نيوتن لكل متر مربع، وهو الرقم اللي في المربع التاني، وتحويله {2.26} رطل لكل قدم مربع. والشريط اللي تحت بيحط الرقم ده جنب مروحية خفيفة ودرون تصوير وطائرة إقلاع عمودي، عشان تشوف مكانك منهم.\n\nالفايدة خارج الدرس إن حمولة القرص بتفسر ليه المراوح الكبيرة أهدى وأطول في الطيران: نفس الوزن على مساحة أكبر معناه هوا أبطأ وقدرة أقل. ولو المروحة صغيرة أوي، الطيارة بتفضل تصرخ وتاكل بطارية من غير ما تكسب حاجة."," A propeller sweeps a circle through the air. That circle is the rotor disk, and its area follows from the blade radius. Disk loading means how many newtons of the aircraft's weight each square metre of that circle carries. That single number separates a big slow rotor from a small fast one. Picture one person standing on a narrow stiletto heel and another on a wide snowshoe: identical weight, but the heel sinks into the ground while the snowshoe rests comfortably. Nothing changed about the weight, only the area it is spread over.\n\nPressure here just means force spread over an area, which is why its unit is newtons per square metre. Shrink the radius and the area falls with the square of that change, so the pressure climbs quickly. The practical result is that the air under a small rotor has to move faster. That speed is the induced velocity, and it costs more motor power and makes more noise.\n\nRun the screen numbers. Radius is 0.12 m, so one disk is pi times 0.12 times 0.12, about 0.045 square metres, and four rotors give 0.181 square metres, the disk-area tile. Weight is 2 times 9.80665, about 19.61 newtons, so disk loading is 19.61 divided by 0.181, about 108 newtons per square metre, the second tile, which converts to 2.26 pounds per square foot. The bar below puts that number beside a light helicopter, a camera drone and an eVTOL so you can see where you sit.\n\nWhy it matters outside the classroom: disk loading explains why large rotors are quieter and fly longer. The same weight over more area means slower air and less power. A very small rotor keeps screaming and draining the battery without gaining anything."],
eq:'A = n · π · R²\nDL = T / A',
legend:'A disk area [m²] · R rotor radius [m] · DL disk loading [N/m²]',
params:[{k:'m',l:['الكتلة','Mass'],u:'kg',min:0.3,max:25,step:0.1,def:2.0},
        {k:'R',l:['نصف قطر المروحة','Rotor radius'],u:'m',min:0.08,max:0.7,step:0.01,def:0.12,d:2},
        {k:'n',l:['عدد المراوح','Rotors'],u:'',min:3,max:8,step:1,def:4}],
calc:function(p){var A=p.n*Math.PI*p.R*p.R,T=p.m*9.80665;return {A:A,DL:T/A,DLlb:T/A*0.02089,vi:Math.sqrt(T/(2*1.225*A))};},
tiles:[{k:'A',l:['مساحة الأقراص','Total disk area'],u:'m²',d:3},{k:'DL',l:['حمولة القرص','Disk loading'],u:'N/m²',d:0},
       {k:'DLlb',l:['بالرطل/قدم²','In lb/ft²'],u:'lb/ft²',d:2},{k:'vi',l:['سرعة الهواء المستحثة','Induced velocity'],u:'m/s',d:2}],
draw:function(g,p,r){
  g.clear();
  var cx=g.W*0.5, cy=g.H*0.34;
  var scale=Math.min(220, 120/p.R*0.12);
  var arm=Math.min(g.W*0.2, 160);
  g.quad(cx,cy,arm,{rr:Math.min(52,p.R*scale),heading:false,blades:2});
  g.text(cx,cy+arm*1.15,g.t(['نصف القطر','radius'])+' '+p.R.toFixed(2)+' m',{size:12,color:g.c.dim});
  var refs=[{n:g.t(['مروحية خفيفة','light helicopter']),v:350,c:g.c.purple},
            {n:g.t(['درون تصوير شائع','common camera drone']),v:70,c:g.c.blue},
            {n:'eVTOL',v:900,c:g.c.pink},
            {n:g.t(['هذه الطائرة','this aircraft']),v:r.DL,c:g.c.acc}];
  var y0=g.H*0.62, max=Math.max.apply(null,refs.map(function(x){return x.v;}));
  refs.forEach(function(it,i){
    var y=y0+i*26, w=(g.W-200)*it.v/max;
    g.box(140,y-9,w,16,{fill:it.c+'22',stroke:it.c,r:4});
    g.text(132,y,g.t(it.n),{align:'right',size:11.5,color:g.c.dim});
    g.num(146+w,y,it.v,'N/m²',{align:'left',size:11,color:it.c,d:0});
  });
},
take:['حمولة القرص تفسر لماذا المراوح الكبيرة أهدأ وأكفأ: نفس الوزن على مساحة أكبر يعني سرعة هواء أقل وقدرة أقل.','Disk loading explains why big rotors are quieter and more efficient: the same weight over more area means slower air and less power.'],
simp:['القرص كله يُحسب مساحة دفع مع أن الريشة تشغل جزءًا صغيرًا منه، وهذا تعريف نظرية الزخم لا الشكل الحقيقي.','The whole disk counts as thrust area although the blades cover a small part of it; that is the momentum-theory definition, not the real blade shape.'],
src:'Leishman, Principles of Helicopter Aerodynamics, 2nd ed., section 2.2 (disk loading); reference values from published specs of the Robinson R22 and the DJI Mavic 2.',
});
