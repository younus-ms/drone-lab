S({id:99,cat:'ops',
t:['طاقة الاصطدام','Impact energy'],
cap:['طاقة الاصطدام مقابل السرعة، وخط الطاقة الآمنة.','Impact energy against speed, with a safety line.'],
idea:['الخطر ليس الوزن وحده بل الطاقة عند الاصطدام، وهي نصف الكتلة في مربع السرعة. مضاعفة السرعة تضاعف الطاقة أربع مرات، والطائرة الثقيلة السريعة أخطر بكثير من الخفيفة.','The hazard is not weight alone but impact energy, half the mass times speed squared. Doubling speed quadruples energy, and a heavy fast aircraft is far more dangerous than a light one.'],
plain:["الخطر في الدرون مش وزنه، هو الطاقة اللي بيحملها وهو ماشي. والطاقة دي بتزيد مع مربع السرعة، يعني مضاعفة السرعة بتضاعف الطاقة أربع مرات. وده اللي بيفسر ليه طيارة صغيرة سريعة أخطر من طيارة كبيرة بطيئة، وليه اللوائح بتحط حدود على السرعة والوزن مع بعض. تخيل كورة بتضربك: نفس الكورة لو جت أسرع، الألم أكتر بكتير من الضعف.\n\n«طاقة الاصطدام» هي الطاقة الحركية عند لحظة التلامس، ووحدتها الجول. والجول الواحد تقريبًا هو شغل رفع {100} جرام لمسافة متر. و«أقصى سرعة آمنة» هي السرعة اللي عندها الطاقة تساوي الحد المسموح.\n\nعلى الشاشة الكتلة {1.2} كجم والسرعة {12} متر في الثانية، فالطاقة = {0.5 × 1.2 × 144} = {86} جول. والحد {80}، فالنسبة {1.08} والحالة {0}. وأقصى سرعة آمنة {11.6} متر في الثانية. جرّب تنزّل السرعة لـ {8}: الطاقة تنزل لـ {38} جول، والحالة تبقى {1}.\n\nالفايدة خارج الدرس إن الرقم ده هو اللي بيحمي الناس اللي تحت الطيارة. الطيار اللي بيقلل السرعة في المناطق المزدحمة مش بيعمل كده عشان يبان مهذب، هو بيقلل الطاقة بأربعة أضعاف لما ينزل بالسرعة للنص. والرقم ده كمان هو أساس حدود الوزن في اللوائح."," The danger in a drone is not its weight, it is the energy it carries while moving. That energy grows with the square of speed, so doubling speed quadruples it. This explains why a small fast aircraft is more dangerous than a large slow one, and why rules limit speed and mass together. Picture being hit by a ball: the same ball arriving faster hurts far more than twice as much.\n\nImpact energy is the kinetic energy at the moment of contact, in joules. One joule is roughly the work of lifting 100 grams by one metre. Highest safe speed is the speed at which energy equals the permitted limit.\n\nOn the screen mass is 1.2 kilograms at 12 metres per second, so energy is 0.5 times 1.2 times 144, which is 86 joules. The limit is 80, so the ratio is 1.08 and the state is 0. The highest safe speed is 11.6 metres per second. Drop the speed to 8 and energy falls to 38 joules and the state becomes 1.\n\nWhy it matters outside the classroom: this protects the people under the aircraft. A pilot who slows down over crowded areas is not being polite, they are cutting energy fourfold by halving speed. The same number is the basis of the mass limits in the rules."],
eq:'E = ½·m·v²',
legend:'E in joules; 1 J lifts about 100 g by 1 m',
params:[{k:'m',l:['الكتلة','Mass'],u:'kg',min:0.1,max:25,step:0.1,def:1.2,d:1},
        {k:'v',l:['سرعة الاصطدام','Impact speed'],u:'m/s',min:1,max:40,step:0.5,def:12},
        {k:'limit',l:['حد الطاقة','Energy limit'],u:'J',min:5,max:200,step:5,def:80}],
calc:function(p){var E=0.5*p.m*p.v*p.v;
  return {E:E,ratio:E/p.limit,ok:E<p.limit?1:0,vmax:Math.sqrt(2*p.limit/p.m)};},
tiles:[{k:'E',l:['طاقة الاصطدام','Impact energy'],u:'J',d:1},{k:'ratio',l:['من الحد','Of the limit'],u:'×',d:2},
       {k:'vmax',l:['أقصى سرعة آمنة','Highest safe speed'],u:'m/s',d:1},{k:'ok',l:['الحالة','State'],u:'',d:0,fmt:'text'}],
draw:function(g,p,r){
  g.clear();
  g.plot(function(v){return 0.5*p.m*v*v;},1,40,null,null,
    {xl:['سرعة الاصطدام (م/ث)','impact speed (m/s)'],yl:['الطاقة (جول)','energy (J)'],mark:p.v,mlabel:r.E.toFixed(0)+' J',color:g.c.red,fill:'rgba(245,101,101,.10)',y0fix:0,
     marks:[{y:p.limit,color:g.c.ok,label:g.t(['الحد','limit']),dy:-8}]});
},
take:['طائرة {1.2} كجم على {12} م/ث تحمل {86} جول، أي أكثر من طلقة كرة قدم. خفض السرعة إلى {8} ينزل الطاقة إلى {38}.','A 1.2 kg aircraft at 12 m/s carries 86 J, more than a football kick. Dropping to 8 m/s cuts it to 38.'],
simp:['الطاقة كلها تتحول إلى اصطدام، ولا حساب لشكل الارتطام ولا لمساحة التلامس ولا للجزء الذي يتحطم أولًا.','All energy goes into the impact, ignoring the contact area and which part crushes first.'],
src:'Kinetic energy relation; 80 J threshold as used in several national drone safety discussions (e.g. UK CAA and EASA impact-energy studies).'});
