S({id:33,cat:'range',
t:['مثلث السرعات وزاوية الانحراف','The wind triangle and crab angle'],
cap:['مسار الطائرة بالنسبة للأرض مقابل اتجاه أنفها؛ الفرق هو زاوية الانحراف.','Ground track against nose heading; the difference is the crab angle.'],
idea:['لتطير في خط مستقيم نحو هدف مع ريح جانبية، يجب أن توجّه الأنف بعيدًا عن الهدف بمقدار معين. الزاوية تُحسب من مثلث: سرعة الطائرة، سرعة الريح، والنتيجة على الأرض.','To fly a straight line to a target in a crosswind, the nose must point away from the target by a fixed angle. That angle comes from a triangle of airspeed, wind and ground speed.'],
plain:["عشان توصل لنقطة معينة والريح بيدفعك جانبًا، مش كفاية إنك تبص على الهدف وتحط أنف الطيارة عليه. لازم تحط الأنف بعيد شوية في الاتجاه اللي الريح جاية منه، عشان الطيارة تزحف في الاتجاه اللي إنت عايزه. الزاوية دي اسمها زاوية الانحراف. تخيل إنك بتعبر نهر فيه تيار: لو سبحت في اتجاه البيت على طول، التيار هياخدك بعيد، وعشان توصل قدام البيت بالظبط لازم تتجه شوية عكس التيار.\n\n«السرعة في الهوا» هي سرعة الطيارة بالنسبة للهوا، و«سرعة الريح» هي سرعة الهوا نفسه، والجمع الاتجاهي بينهم بيدي السرعة على الأرض. «المركبة الجانبية» هي الجزء من الريح اللي بيدفعك بعيد عن الخط، و«المركبة المعاكسة» هي الجزء اللي بيقاومك.\n\nعلى الشاشة السرعة {15} متر في الثانية، والريح {6} متر في الثانية بزاوية {60} درجة عن المسار. المركبة الجانبية = {6 × جا 60} = {5.2} متر في الثانية، والمعاكسة = {3.0}. زاوية الانحراف = {جا⁻¹ (5.2 ÷ 15)} = {20.3} درجة، والسرعة على المسار {11.1} متر في الثانية. جرّب تخلي الزاوية {90}: الانحراف يطلع لـ {24} درجة، لأن الريح كلها بقت جانبية.\n\nالفايدة خارج الدرس إن الرقم ده هو اللي بيفرق بين صورة في مكانها وصورة مايلة: كاميرا الدرون بتصور في اتجاه الأنف، فالانحراف بيغيّر الكادر. وكمان لو مشيت بدون تصحيح، الانحراف بيتراكم مع المسافة زي ما المحطة الجاية بتقول."," To reach a point while wind pushes you sideways, looking at the target and pointing the nose at it is not enough. You have to aim the nose a little into the wind so the aircraft crabs toward where you want to go. That angle is the crab angle. Picture swimming across a river with a current: aim straight at the house and the current carries you downstream, so to land in front of the house you angle upstream.\n\nAirspeed is the aircraft's speed relative to the air, wind speed is the air's own speed, and the vector sum of the two gives ground speed. The crosswind component is the part pushing you off the line, and the headwind component is the part holding you back.\n\nOn the screen airspeed is 15 metres per second and the wind is 6 at 60 degrees off track. The crosswind component is 6 times the sine of 60, about 5.2 metres per second, and the headwind component is 3.0. The crab angle is the inverse sine of 5.2 divided by 15, about 20.3 degrees, and speed along track is 11.1 metres per second. Set the angle to 90 and crab rises to about 24 degrees, because the whole wind is now sideways.\n\nWhy it matters outside the classroom: this is the difference between a shot in place and a slanted one, since the drone camera looks along the nose, so crabbing changes the frame. And flying uncorrected lets the error pile up with distance, as the next station shows."],
eq:'ψ = asin(V_w·sin(θ_w) / V_air)\nV_g = V_air·cos ψ + V_w·cos θ_w',
legend:'ψ crab angle · θ_w wind direction relative to track',
params:[{k:'V',l:['السرعة في الهواء','Airspeed'],u:'m/s',min:3,max:30,step:0.5,def:15},
        {k:'W',l:['سرعة الريح','Wind speed'],u:'m/s',min:0,max:12,step:0.5,def:6,d:1},
        {k:'ang',l:['زاوية الريح عن المسار','Wind angle off track'],u:'°',min:0,max:90,step:5,def:60}],
calc:function(p){var th=p.ang*Math.PI/180, Wx=p.W*Math.sin(th), Wy=p.W*Math.cos(th);
  var psi=Math.asin(Math.min(0.99,Wx/p.V)), Vg=p.V*Math.cos(psi)-Wy;
  return {psi:psi*180/Math.PI,Vg:Vg,cross:Wx,along:Wy,ok:p.V>p.W?1:0};},
tiles:[{k:'psi',l:['زاوية الانحراف','Crab angle'],u:'°',d:1},{k:'Vg',l:['السرعة على المسار','Speed along track'],u:'m/s',d:1},
       {k:'cross',l:['المركبة الجانبية للريح','Crosswind component'],u:'m/s',d:1},{k:'along',l:['المركبة المعاكسة','Headwind component'],u:'m/s',d:1}],
draw:function(g,p,r){
  g.clear();
  var cx=g.W*0.32, cy=g.H*0.7, L=Math.min(g.H*0.42,150);
  g.arrow(cx,cy,cx,cy-L,{color:g.c.acc,w:3,head:11});
  g.text(cx-8,cy-L-12,g.t(['المسار','track']),{align:'right',size:12,color:g.c.acc});
  var psi=r.psi*Math.PI/180;
  g.arrow(cx,cy,cx+Math.sin(psi)*L,cy-Math.cos(psi)*L,{color:g.c.warm,w:2.6,head:10});
  g.text(cx+Math.sin(psi)*L+8,cy-Math.cos(psi)*L,g.t(['الأنف','nose'])+' '+r.psi.toFixed(1)+'°',{align:'left',size:12,color:g.c.warm});
  g.arrow(cx,cy,cx+r.cross*8,cy-r.along*8,{color:g.c.blue,w:2.2,head:9});
  g.text(cx+r.cross*8+6,cy-r.along*8,g.t(['الريح','wind']),{align:'left',size:11.5,color:g.c.blue});
  g.ctx.save();g.ctx.beginPath();g.ctx.arc(cx,cy,50,-Math.PI/2,-Math.PI/2+psi);g.ctx.strokeStyle=g.c.dim;g.ctx.stroke();g.ctx.restore();
  g.tag(g.W-16,24,g.t(['السرعة على المسار','ground speed'])+' '+r.Vg.toFixed(1)+' m/s',{align:'right',size:11.5});
},
take:['ريح {6} م/ث بزاوية {60} درجة على سرعة {15} م/ث تعني انحرافًا بنحو {20} درجة. ولو كانت الريح عمودية تمامًا على المسار تحتاج نحو {24} درجة. بدون التصحيح تنحرف الطائرة عن المسار بسرعة.','A 6 m/s wind 60 degrees off track at 15 m/s airspeed needs about 20 degrees of crab; fully perpendicular it needs about 24. Without the correction the aircraft drifts off track quickly.'],
simp:['ريح ثابتة في الاتجاه والسرعة، ولا حساب لتغير الريح مع الارتفاع أو للتوربulence.','Constant wind in speed and direction, with no variation with altitude or turbulence.'],
src:'Wind-triangle solution from standard navigation texts (FAA PHAK ch. 16, navigation).'});
