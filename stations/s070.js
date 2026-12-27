S({id:70,cat:'link',
t:['كسب الهوائي وعرض الحزمة','Antenna gain and beamwidth'],
cap:['الكسب مقابل عرض الحزمة: الكسب يأتي من التركيز لا من السحر.','Gain against beamwidth: gain comes from focus, not magic.'],
idea:['الهوائي لا يضاعف القدرة، بل يركزها في اتجاه أضيق. الكسب {6} ديسيبل يعني نصف عرض حزمة تقريبًا، ومدى أكبر في اتجاه واحد على حساب الاتجاهات الأخرى.','An antenna does not create power, it concentrates it into a narrower cone. Six decibels of gain roughly halves the beamwidth, giving more range one way at the cost of the others.'],
plain:["الهوائي مش بيخلق طاقة، هو بيوجهها. لو الهوائي صغير، بيبث في كل الاتجاهات تقريبًا، فالقدرة بتتوزع على كورة كبيرة والجزء اللي بيوصل للطيارة قليل. ولو الهوائي أكبر، بيركز القدرة في مخروط أضيق، فالمدى في الاتجاه ده يزيد، لكن الاتجاهات التانية بتضعف. الكسب بالديسيبل هو مقياس التركيز ده، وكل {3} ديسيبل معناها مضاعفة القدرة في الاتجاه المركّز. تخيل مصباح في أوضة: بمصباح عادي النور منتشر، ولو حطيت عليه عدسة، النور يوصل أبعد في اتجاه واحد، بس الأوضة تبقى ضلمة في الباقي.\n\n«الطول الموجي» هو المسافة بين قمتين في الموجة، وبيتحسب من سرعة الضوء مقسومة على التردد. و«عرض الحزمة» هي الزاوية اللي الهوائي بيشتغل فيها بكفاءة. و«الكسب» بيزيد مع كبر الهوائي وصغر الطول الموجي.\n\nعلى الشاشة عرض الهوائي {0.12} متر والتردد {2400} ميجاهرتز، فالطول الموجي {0.125} متر. عرض الحزمة = {70 × 0.125 ÷ 0.12} = {72.9} درجة، والكسب {8.9} ديسيبل، ومضاعف المدى {2.8} ضعف. جرّب ترفع التردد لـ {5800}: الطول الموجي يقصر، والحزمة تضيق، والكسب يزيد.\n\nالفايدة خارج الدرس إن الرقم ده هو اللي بيحدد شكل الطيران في المهمة. هوائي بكسب عالي معناها إن الطيارة لازم تفضل في نطاق زاوية ضيق، وأي لفّة بعيدة عن الاتجاه ده بتقطع الإشارة. عشان كده مهام المسح بتستخدم هوائيات متابعة تلف مع الطيارة، مش هوائي ثابت."," An antenna does not create power, it aims it. A small antenna radiates almost in all directions, so the power spreads over a large sphere and little reaches the aircraft. A larger antenna concentrates power into a narrower cone, so range in that direction grows while other directions weaken. Gain in decibels measures that concentration, and every 3 decibels doubles the power in the focused direction. Picture a lamp in a room: a bare bulb spreads light everywhere, add a reflector and the light reaches further one way while the rest of the room goes dark.\n\nWavelength is the distance between two wave peaks, computed from the speed of light divided by frequency. Beamwidth is the angle the antenna works well over. Gain grows with antenna size and with shorter wavelength.\n\nOn the screen the antenna is 0.12 metres and the frequency 2400 megahertz, so the wavelength is 0.125 metres. Beamwidth is 70 times 0.125 divided by 0.12, which is 72.9 degrees, gain is 8.9 dBi, and the range multiplier is 2.8. Raise the frequency to 5800 and the wavelength shortens, the beam narrows and gain rises.\n\nWhy it matters outside the classroom: this shapes how you fly a mission. High gain means the aircraft must stay inside a narrow cone, and any turn away from that direction drops the link. That is why survey missions use tracking antennas that follow the aircraft rather than a fixed one."],
eq:'G ≈ 10·log₁₀(41253 / (θ_h·θ_v))\nθ ≈ 70·λ / D',
legend:'θ beamwidth [deg] · D antenna dimension [m] · λ wavelength [m]',
params:[{k:'D',l:['عرض الهوائي','Antenna size'],u:'m',min:0.02,max:0.6,step:0.01,def:0.12,d:2},
        {k:'f',l:['التردد','Frequency'],u:'MHz',min:900,max:5800,step:100,def:2400}],
calc:function(p){var lam=300/p.f, th=70*lam/p.D, G=10*Math.log10(41253/(th*th));
  return {lam:lam,th:th,G:G,range:Math.pow(10,G/20)};},
tiles:[{k:'lam',l:['الطول الموجي','Wavelength'],u:'m',d:3},{k:'th',l:['عرض الحزمة','Beamwidth'],u:'°',d:1},
       {k:'G',l:['الكسب','Gain'],u:'dBi',d:1},{k:'range',l:['مضاعف المدى','Range multiplier'],u:'×',d:2}],
draw:function(g,p,r){
  g.clear();
  var cx=g.W*0.5, cy=g.H*0.85, L=Math.min(g.H*0.7,220);
  var half=r.th/2*Math.PI/180;
  g.ctx.save();g.ctx.beginPath();g.ctx.moveTo(cx,cy);
  g.ctx.arc(cx,cy,L,-Math.PI/2-half,-Math.PI/2+half);g.ctx.closePath();
  g.ctx.fillStyle='rgba(63,208,196,.12)';g.ctx.fill();g.ctx.strokeStyle=g.c.acc;g.ctx.lineWidth=1.4;g.ctx.stroke();g.ctx.restore();
  g.box(cx-14,cy-10,28,18,{fill:'#22344d',stroke:'#4c6a90'});
  g.text(cx,cy-L*0.55,g.t(['عرض الحزمة','beamwidth'])+' '+r.th.toFixed(1)+'°',{size:12,color:g.c.acc});
  g.text(g.W-16,24,g.t(['الكسب','gain'])+' '+r.G.toFixed(1)+' dBi',{align:'right',size:12,color:g.c.warm});
},
take:['هوائي {12} سنتيمترًا على {2.4} جيجاهرتز يعطي حزمة {73} درجة وكسب {9} ديسيبل تقريبًا. تكبير الهوائي يضاعف المدى لكنه يضيّق الحزمة بشدة.','A 12 cm antenna at 2.4 GHz gives about a 73 degree beam and 9 dBi. A bigger antenna doubles range but narrows the beam sharply.'],
simp:['صيغة تقريبية لهوائي فتحة، بلا فصوص جانبية ولا استقطاب ولا فقد في المطابقة.','An aperture approximation with no side lobes, polarisation or mismatch loss.'],
src:'Aperture antenna gain and beamwidth approximations from standard antenna texts (Balanis, Antenna Theory).'});
