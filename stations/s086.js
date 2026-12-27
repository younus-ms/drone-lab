S({id:86,cat:'rules',
t:['المسافة من السحاب','Distance from clouds'],
cap:['مسافة الطائرة من قاعدة السحاب مقارنة بالحد القانوني.','Aircraft distance below cloud base against the legal minimum.'],
idea:['حتى في يوم صافٍ تحت سحاب منخفض، القاعدة تفرض مسافة رأسية وأفقية من السحاب. الطيران في السحاب يحتاج تجهيزات لا تملكها طائرة صغيرة.','Even on a clear day under a low deck, the rule sets vertical and horizontal clearance from cloud. Flying in cloud needs equipment a small drone does not carry.'],
plain:["اللوائح مش بتتكلم عن السحاب بس في الأيام الممطرة. حتى في يوم صافٍ، لو فيه سحاب منخفض، فيه مسافة إلزامية بينك وبينه: {500} قدم رأسيًا و{2000} قدم أفقيًا. والسبب إن الطيار اللي جاي في طيارة تانية مش هيشوفك وإنت خارج السحاب بالعافية. تخيل إنك ماشي في الضباب: القانون بيقولك ابعد عن الضباب بمسافة، لأن اللي جاي مش هيشوفك، ومش هتلاقي وقت تتفادى.\n\n«قاعدة السحاب» هي ارتفاع أول طبقة سحاب عن الأرض. و«المسافة الرأسية» هي اللي بينك وبينها. و«المسافة الأفقية» هي اللي بينك وبين حدود السحاب لو إنت جنبه. والحد الرأسي {152.4} متر، والأفقي {609.6} متر.\n\nعلى الشاشة قاعدة السحاب {600} متر وارتفاع طيرانك {100} متر. المسافة تحت السحاب {500} متر، والحد المطلوب {152} متر، فالحالة {1}. وأقصى ارتفاع مسموح {448} متر. جرّب ترفع ارتفاعك لـ {470}: الحالة تنقلب لـ {0}، لأن المسافة تبقى {130} متر، أقل من الحد.\n\nالفايدة خارج الدرس إن الرقم ده هو اللي بيمنع أخطر تصادم ممكن: طيارة صغيرة في مسار طيارة كبيرة أو هليكوبتر. وفي مصر والساحل، السحاب المنخفض في الصباح بيخلي القاعدة دي عملية مش نظرية، والطيار اللي بيحسبها بيطير بأمان واللي بيسيبها بيلاقي نفسه في مسار حد تاني."," Rules do not only talk about cloud on rainy days. Even on a clear day with a low deck, there is a mandatory gap: 500 feet vertically and 2000 feet horizontally. The reason is that a pilot in another aircraft will not see you just outside the cloud. Picture walking in fog: the rule tells you to keep your distance from it, because whoever is coming will not see you and there will be no time to avoid them.\n\nCloud base is the height of the first cloud layer above ground. Vertical distance is the gap to it. Horizontal distance is the gap to the cloud's edge if you are beside it. The vertical limit is 152.4 metres and the horizontal 609.6 metres.\n\nOn the screen cloud base is 600 metres and your altitude is 100. Distance below cloud is 500 metres against a required 152, so the state is 1. The highest permitted altitude is 448 metres. Raise your altitude to 470 and the state flips to 0, because the gap becomes 130 metres, below the limit.\n\nWhy it matters outside the classroom: this prevents the worst kind of collision, a small aircraft in the path of an airliner or helicopter. In Egypt and on the coast, low morning cloud makes this rule practical rather than theoretical, and the pilot who computes it flies safely while the one who ignores it ends up in someone else's path."],
eq:'500 ft تحت السحاب = 152.4 m\n2000 ft أفقيًا = 609.6 m',
legend:'cloud ceiling measured AGL',
params:[{k:'ceiling',l:['قاعدة السحاب','Cloud base'],u:'m',min:100,max:2000,step:10,def:600},
        {k:'alt',l:['ارتفاع طيرانك','Your altitude'],u:'m',min:10,max:400,step:5,def:100}],
calc:function(p){var v=p.ceiling-p.alt, need=152.4;
  return {v:v,need:need,ok:v>=need?1:0,maxAlt:Math.max(0,p.ceiling-need),margin:v-need};},
tiles:[{k:'v',l:['المسافة تحت السحاب','Distance below cloud'],u:'m',d:0},{k:'need',l:['الحد المطلوب','Required clearance'],u:'m',d:0},
       {k:'maxAlt',l:['أقصى ارتفاع مسموح','Highest permitted altitude'],u:'m',d:0},{k:'ok',l:['الحالة','State'],u:'',d:0,fmt:'text'}],
draw:function(g,p,r){
  g.clear();
  var base=g.H*0.85, ycl=base-g.H*0.7*Math.min(1,p.ceiling/2000);
  g.ctx.save();g.ctx.fillStyle='rgba(143,163,189,.18)';
  for(var i=0;i<9;i++){g.ctx.beginPath();g.ctx.arc(g.W*0.1+i*g.W*0.1,ycl,26,0,7);g.ctx.fill();}
  g.ctx.restore();
  g.line([[g.W*0.06,ycl],[g.W*0.94,ycl]],g.c.dim,1.5,[5,4]);
  g.text(g.W*0.9,ycl-34,g.t(['قاعدة السحاب','cloud base'])+' '+p.ceiling+' m',{align:'right',size:11,color:g.c.dim});
  g.line([[g.W*0.06,base],[g.W*0.94,base]],g.c.ok,2);
  var ya=base-g.H*0.7*Math.min(1,p.alt/2000);
  g.quad(g.W*0.5,ya,22,{rr:14,heading:false});
  g.text(g.W*0.5,ya-26,p.alt+' m',{size:11,color:g.c.acc});
  g.text(g.W*0.5,(ya+ycl)/2,g.t(['المسافة','gap'])+' '+r.v.toFixed(0)+' m',{size:12,color:r.ok?g.c.ok:g.c.red});
},
take:['بسحاب على {600} متر، أقصى ارتفاع مسموح {447} مترًا. بالطيران على ارتفاع {100} متر تبقى {500} متر تحت السحاب، وهو أكثر بكثير من الحد المطلوب {152} مترًا.','With cloud at 600 m the highest permitted altitude is 447 m. Flying at 100 m leaves 500 m of clearance, far more than required.'],
simp:['قاعدة سحاب مسطحة، ولا حساب للسحب المتقطعة ولا للرؤية الأفقية.','A flat cloud base, ignoring broken cloud and horizontal visibility.'],
src:'FAA 14 CFR 107.51(c): 500 ft below and 2000 ft horizontally from clouds; metric conversions exact. Verify current text before flying.'});
