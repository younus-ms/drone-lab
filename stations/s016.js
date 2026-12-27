S({id:16,cat:'thrust',
t:['خلط المحركات: كيف تصدر الأوامر','Motor mixing: how a command becomes thrust'],
cap:['أربع مراوح، وكل عمود هو دفع المروحة بعد إضافة أمر اللف والميل والانحراف.','Four rotors; each bar is that rotor thrust after roll, pitch and yaw commands are added.'],
idea:['الطائرة الرباعية لا تحتوي أسطح تحكم. الأمر يصبح فرقًا في الدفع بين المراوح: اللف يرفع جانبًا ويخفض آخر، والانحراف يعتمد على فرق بين المراوح التي تدور في اتجاهين.','A quad has no control surfaces. A command becomes a difference in thrust between rotors: roll raises one side and lowers the other, and yaw uses the difference between clockwise and counter-clockwise rotors.'],
plain:["الدرون الرباعي ملهوش دفات ولا أسطح تحكم زي الطيارة. كل اللي بيعمله إنه بيغير الدفع بتاع كل مروحة لوحدها، والفرق بينهم هو اللي بيلف الطيارة أو يميّلها. عشان كده الأوامر بتتوزع على الأربع مراوح بمصفوفة بسيطة، كل مروحة بتاخد إشارة موجب أو سالب حسب مكانها. تخيل أربعة نفر شايلين طرابيزة: عايز تنزّل الناحية الشمال؟ متأمرش حد ينزل، إنت بس تطلب من اتنين يرفعوا شوية والتانيين ينزلوا شوية، والنتيجة إن الطرابيزة مايلة والمسافة بينهم ثابتة.\n\n«اللف» هو الميل حوالين المحور الأمامي الخلفي، و«الميل» هو حوالين المحور الجانبي، و«الانحراف» هو اللفة حوالين المحور الرأسي زي ما تبص لفوق وتلف. وكل أمر بيحدد فرق عن دفع التحويم، والدفع النهائي لكل مروحة هو التحويم زائد أو ناقص الفروق دي.\n\nعلى الشاشة دفع التحويم لكل مروحة {4.9} نيوتن، وأمر اللف {40} في المية وأمر الانحراف {20} في المية والميل صفر. المراوح بتطلع {4.01} و{5.79} و{5.38} و{4.42} نيوتن. اجمعهم: {19.6} نيوتن، نفس الدفع الكلي قبل الأوامر. ده أهم درس: الأمر بيعيد التوزيع ومش بيضيف دفع. جرّب ترفع أمر اللف لـ {100} في المية وتشوف الفرق بين المروحتين بيكبر.\n\nالفايدة خارج الدرس إن الرقم ده هو سبب إن الطيارة بتفقد قدرتها على اللف لما تكون على أقصى سرعة: المراوح اللي المفروض تزيد بتبقى أصلاً على أقصاها، فمفيش فرق تقدمه. وده اللي الطيار بيحسّه إن العصا بقت «طرية» في الهوا القوي."," A quadcopter has no flaps or control surfaces like an airplane. All it does is change each rotor's thrust separately, and the difference between them rolls or pitches the aircraft. Commands are distributed to the four rotors through a simple matrix, each rotor taking a plus or minus sign according to its position. Picture four people carrying a table: to lower the left side you do not order anyone to drop it, you ask two to lift a little and two to lower a little, and the table tilts while the spacing stays fixed.\n\nRoll is tilting around the front-to-back axis, pitch around the side-to-side axis, and yaw is turning around the vertical axis like looking up and spinning. Each command sets a difference from hover thrust, and each rotor's final thrust is hover plus or minus those differences.\n\nOn the screen hover thrust per rotor is 4.9 newtons, roll command is 40 percent, yaw is 20 percent and pitch is zero. The rotors come out at 4.01, 5.79, 5.38 and 4.42 newtons. Add them: 19.6 newtons, the same total as before the commands. That is the key lesson, a command redistributes thrust and does not add it. Raise roll to 100 percent and watch the gap between the two sides grow.\n\nWhy it matters outside the classroom: this is why a drone loses roll authority at high speed. The rotors that should rise are already at their limit, so there is no difference left to give. That is what a pilot feels as a soft stick in strong wind."],
eq:'T_i = T0 + k_r·r·s_i + k_p·p·a_i + k_y·y·d_i',
legend:'s_i, a_i, d_i are +1 or −1 per motor from the mixing matrix',
params:[{k:'T0',l:['دفع التحويم لكل مروحة','Hover thrust per rotor'],u:'N',min:1,max:12,step:0.1,def:4.9,d:1},
        {k:'roll',l:['أمر اللف','Roll command'],u:'%',min:-100,max:100,step:5,def:40},
        {k:'pitch',l:['أمر الميل','Pitch command'],u:'%',min:-100,max:100,step:5,def:0},
        {k:'yaw',l:['أمر الانحراف','Yaw command'],u:'%',min:-100,max:100,step:5,def:20}],
calc:function(p){var k=p.T0*0.35, s=[-1,1,1,-1], a=[1,1,-1,-1], d=[-1,1,-1,1];
  var T=s.map(function(si,i){return Math.max(0,p.T0+k*(p.roll/100)*si+k*(p.pitch/100)*a[i]+k*0.6*(p.yaw/100)*d[i]);});
  return {T1:T[0],T2:T[1],T3:T[2],T4:T[3],sum:T.reduce(function(x,y){return x+y;},0),sat:Math.max.apply(null,T)>p.T0*1.6?1:0};},
tiles:[{k:'T1',l:['مروحة 1 (أمامية يسار)','Rotor 1 (front left)'],u:'N',d:2},{k:'T2',l:['مروحة 2 (أمامية يمين)','Rotor 2 (front right)'],u:'N',d:2},
       {k:'T3',l:['مروحة 3 (خلفية يمين)','Rotor 3 (rear right)'],u:'N',d:2},{k:'T4',l:['مروحة 4 (خلفية يسار)','Rotor 4 (rear left)'],u:'N',d:2}],
draw:function(g,p,r){
  g.clear();
  var vals=[r.T1,r.T2,r.T3,r.T4], labels=['1','2','3','4'];
  var max=Math.max.apply(null,vals)*1.25, base=g.H-56, hmax=g.H*0.56;
  var cx=g.W*0.5, arm=Math.min(g.W*0.16,110);
  vals.forEach(function(v,i){
    var x=g.W*0.12+i*(g.W*0.19), h=hmax*v/max;
    g.box(x,base-h,g.W*0.13,h,{fill:'rgba(63,208,196,.18)',stroke:g.c.acc,r:4});
    g.num(x+g.W*0.065,base-h-14,v,'N',{size:12,color:g.c.acc,d:1});
    g.text(x+g.W*0.065,base+16,labels[i],{size:13,color:g.c.dim});
  });
  g.hline(g.W*0.08,g.W*0.94,base-hmax*p.T0/max,g.c.warm,[4,4]);
  g.text(g.W*0.92,base-hmax*p.T0/max-10,g.t(['التحويم','hover']),{align:'right',size:11,color:g.c.warm});
  g.quad(cx,g.H*0.2,arm,{rot:0,rr:arm*0.45,heading:true});
  g.text(cx,g.H*0.2+arm*1.5,g.t(['الشكل من أعلى','top view']),{size:11,color:g.c.dim});
}
,
take:['الأمر لا يزيد الدفع الكلي، بل يعيد توزيعه. عند الأمر الكامل تصل بعض المراوح إلى أقصاها وتفقد الطائرة جزءًا من قدرتها على اللف.','A command does not add total thrust, it redistributes it. At full command some rotors saturate and the craft loses part of its roll authority.'],
simp:['الخلط خطي وثابت، والمراوح الأربع متطابقة. في الواقع لكل مروحة منحنى دفع مختلف قليلًا.','Linear fixed mixing with four identical rotors. In reality each rotor has a slightly different thrust curve.'],
src:'Standard quad-X mixing matrix as documented in ArduPilot and PX4 flight-controller references.',
});
