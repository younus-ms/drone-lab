S({id:66,cat:'link',
t:['مدى الوصلة: من القدرة إلى المسافة','Link range: from power to distance'],
cap:['الهامش المتبقي مقابل المسافة، والخط عند صفر هامش.','Remaining margin against distance, with the zero-margin line.'],
idea:['المدى لا يُحدد بالقدرة وحدها بل بميزانية: قدرة الإرسال، وكسب الهوائيات، والفقد، وحساسية المستقبل. الهامش هو الفرق بين ما يصل وما يحتاجه المستقبل.','Range is not set by power alone but by a budget: transmit power, antenna gains, losses and receiver sensitivity. Margin is the gap between what arrives and what the receiver needs.'],
plain:["مدى الوصلة مش بيتحدد بقدرة الإرسال لوحدها، هو ميزانية بتتجمع وتتطرح. عندك قدرة بتبدأ بيها، وكسب الهوائيات بيزوّدها، والفقد في المسافة والكابلات بينقصها، والمستقبل محتاج حد أدنى عشان يشتغل. الفرق بين اللي بيوصل والحد الأدنى هو الهامش، وهو اللي بيقولك إنت بعيد عن الانقطاع قد إيه. تخيل حساب مصروف سفر: معاك مبلغ، والمواصلات بتاكل منه، والحد الأدنى اللي لازم يفضل معاك للطوارئ، والفرق هو اللي بيطمنك.\n\n«الديسيبل ميلي واط» هي وحدة القدرة في الراديو. و«الكسب» هو تركيز الهوائي في اتجاه، وبيتقاس بالديسيبل. و«الحساسية» هي أضعف إشارة المستقبل بيشتغل عندها. و«الهامش» هو الفرق بين اللي بيوصل والحساسية.\n\nعلى الشاشة قدرة {20} ديسيبل ميلي واط، وكسب {3} على كل طرف، وفقد إضافي {3}، وحساسية {−98}. عند {3} كيلومترات الفقد {109.6}، فالقدرة الواصلة = {20 + 6 − 109.6 − 3} = {−86.6} ديسيبل ميلي واط، والهامش {11.4} ديسيبل. وأقصى مدى نظري {11.2} كيلومتر. جرّب تنزّل القدرة لـ {14}: أقصى مدى ينزل للنص تقريبًا.\n\nالفايدة خارج الدرس إن الرقم ده هو اللي بيحدد إنت تقدر تطير بعيد قد إيه بأمان، مش قد إيه الجهاز مكتوب في الإعلان. والهامش هو اللي بيغطي المطر والرطوبة والمباني، وعشان كده الطيارين بيحطوا هامش {10} ديسيبل على الأقل قبل ما يبعدوا."," Link range is not set by transmit power alone, it is a budget that adds up and subtracts. You start with a power, antenna gain adds to it, distance and cable losses take away, and the receiver needs a minimum to work at all. The gap between what arrives and that minimum is the margin, and it tells you how far you are from losing the link. Picture a travel budget: you have an amount, transport eats into it, and a minimum must stay for emergencies, and the difference is your comfort.\n\nDecibel milliwatts is the power unit in radio. Gain is the antenna's concentration in a direction, measured in decibels. Sensitivity is the weakest signal the receiver works at. Margin is the gap between what arrives and the sensitivity.\n\nOn the screen power is 20 dBm, gain is 3 on each side, extra loss is 3, and sensitivity is minus 98. At 3 kilometres the path loss is 109.6, so received power is 20 plus 6 minus 109.6 minus 3, which is minus 86.6 dBm, and the margin is 11.4 dB. The theoretical maximum range is 11.2 kilometres. Drop power to 14 and the maximum range roughly halves.\n\nWhy it matters outside the classroom: this decides how far you can safely fly, not the number on the box. The margin is what covers rain, humidity and buildings, which is why pilots keep at least 10 dB before flying far."],
eq:'P_rx = P_tx + G_tx + G_rx − FSPL − L_misc\nmargin = P_rx − S_rx',
legend:'P_tx dBm · G antenna gain dBi · S_rx sensitivity dBm',
params:[{k:'P',l:['قدرة الإرسال','Transmit power'],u:'dBm',min:10,max:30,step:1,def:20},
        {k:'G',l:['كسب الهوائي (لكل طرف)','Antenna gain each side'],u:'dBi',min:0,max:9,step:0.5,def:3,d:1},
        {k:'Lm',l:['فقد إضافي','Extra losses'],u:'dB',min:0,max:10,step:0.5,def:3,d:1},
        {k:'S',l:['حساسية المستقبل','Receiver sensitivity'],u:'dBm',min:-110,max:-85,step:1,def:-98},
        {k:'d',l:['المسافة','Distance'],u:'km',min:0.1,max:20,step:0.1,def:3,d:1}],
calc:function(p){var L=F.fspl(p.d,2400), Pr=p.P+2*p.G-L-p.Lm, m=Pr-p.S;
  var maxd=Math.pow(10,(p.P+2*p.G-p.Lm-p.S-32.44-20*Math.log10(2400))/20);
  return {L:L,Pr:Pr,m:m,maxd:maxd,ok:m>10?1:0};},
tiles:[{k:'L',l:['فقد المسار','Path loss'],u:'dB',d:1},{k:'Pr',l:['القدرة الواصلة','Received power'],u:'dBm',d:1},
       {k:'m',l:['الهامش','Margin'],u:'dB',d:1},{k:'maxd',l:['أقصى مدى','Maximum range'],u:'km',d:2}],
draw:function(g,p,r){
  g.clear();
  g.plot(function(d){return p.P+2*p.G-F.fspl(d,2400)-p.Lm-p.S;},0.1,20,null,null,
    {xl:['المسافة (كم)','distance (km)'],yl:['الهامش (ديسيبل)','margin (dB)'],mark:p.d,mlabel:r.m.toFixed(1)+' dB',color:g.c.acc,fill:'rgba(63,208,196,.10)',
     marks:[{y:0,color:g.c.red,label:g.t(['صفر هامش','zero margin']),dy:-8},{y:10,color:g.c.warm,label:g.t(['هامش مريح','comfortable']),dy:-8}]});
},
take:['بقدرة {20} ديسيبل ميلي واط وكسب {3} على الطرفين وحساسية {−98}، أقصى مدى نظري نحو {11} كيلومترًا. والهامش المريح عند {10} ديسيبل يجعل المدى العملي نحو {3.5} كيلومتر.','At 20 dBm with 3 dBi each side and -98 dBm sensitivity the theoretical range is about 11 km. A comfortable 10 dB margin brings the working range down to about 3.5 km.'],
simp:['خط نظر مباشر وفضاء حر، والحساسية ثابتة. الواقع: العوائق والانعكاسات والتداخل تخفض المدى كثيرًا.','Direct line of sight in free space with fixed sensitivity. In reality obstacles, reflections and interference cut the range.'],
src:'Link budget from the Friis equation; receiver sensitivity and 10 dB margin as design practice in UAV data-link references.'});
