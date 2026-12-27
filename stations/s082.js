S({id:82,cat:'sense',
t:['تحريف العدسة وتصحيحه','Lens distortion and its correction'],
cap:['الانزياح الشعاعي مقابل المسافة من المركز قبل التصحيح وبعده.','Radial offset against distance from centre, before and after correction.'],
idea:['العدسة العريضة تحني الخطوط المستقيمة إلى الخارج. التصحيح يطرح هذا الانزياح، وبدونه تتراكم أخطاء المسح عند حواف الصورة.','A wide lens bends straight lines outward. Correction removes that offset; without it survey errors pile up at the image edges.'],
plain:["العدسة العريضة مش بترسم العالم زي ما هو بالظبط. الخطوط المستقيمة القريبة من حافة الصورة بتطلع منحنية للخارج، والزوايا بتتغير، والمسافات بتتقاس غلط لو أخدت الصورة على طول. التصحيح بيطرح الانزياح ده بمعاملات بتتقاس لكل عدسة على حدة. تخيل إنك بتبص من كوباية سمك مستديرة: الخطوط اللي برّه تبان منحنية، ومع إن دماغك بتصلحها، المسطرة اللي هتحطها على الصورة هتغلط.\n\n«الانزياح الشعاعي» هو مقدار إزاحة النقطة عن مكانها الصح، وبيزيد مع البعد عن مركز الصورة. و«معاملات التشويه» أرقام بتوصف شكل الانحناء لكل عدسة، وبتتقاس في المعمل. والتصحيح بيتم قبل أي قياس أو تركيب صور.\n\nعلى الشاشة معامل {−0.15} ومعامل {0.04} وصورة عرضها {4000} بكسل. أقصى تشويه نسبي عند الحافة {0.11}، والانزياح عند الحافة = {0.11 × 2000} = {220} بكسل. ده يعني إن نقطة على الحافة مكانها غلط بمسافة أكبر من عرض صورة صغيرة. جرّب تخلّي المعامل {−0.05}: الانزياح ينزل لحوالي {20} بكسل.\n\nالفايدة خارج الدرس إن الرقم ده هو اللي بيفسر ليه الصور بتترصّ في برامج المسح قبل الاستخدام. ولو بنيت خريطة من صور غير مصححة، الخطأ مش بيبقى في النص، بيبقى عند الحواف، وده بيخلي القطع اللي بين الصور ما تتطابقش، والخريطة تطلع مايلة أو متكررة."," A wide lens does not draw the world exactly as it is. Straight lines near the edge of the frame bow outward, angles change, and distances measure wrong if you take the image at face value. Correction removes that offset using coefficients measured for each lens. Picture looking through a round fishbowl: lines away from the centre look bent, and even though your brain corrects it, a ruler laid on the image will not.\n\nRadial offset is how far a point is displaced from where it belongs, and it grows with distance from the image centre. Distortion coefficients describe the shape of the bend for each lens and are measured in a lab. Correction happens before any measurement or stitching.\n\nOn the screen the coefficients are minus 0.15 and 0.04 on a 4000 pixel frame. Maximum relative distortion at the edge is 0.11, so the edge offset is 0.11 times 2000, which is 220 pixels. That means a point at the edge sits more than a small frame's width from where it should be. Set the first coefficient to minus 0.05 and the offset falls to about 20 pixels.\n\nWhy it matters outside the classroom: this is why survey software rectifies images before use. Build a map from uncorrected frames and the error is not in the middle, it is at the edges, so neighbouring frames do not line up and the map comes out skewed or doubled."],
eq:'r_corrected = r·(1 + k₁·r² + k₂·r⁴)',
legend:'r normalised radius from centre · k₁, k₂ radial coefficients',
params:[{k:'k1',l:['معامل التشويه k₁','Distortion k₁'],u:'',min:-0.3,max:0.3,step:0.01,def:-0.15,d:2},
        {k:'k2',l:['المعامل k₂','k₂'],u:'',min:-0.2,max:0.2,step:0.01,def:0.04,d:2},
        {k:'W',l:['عرض الصورة','Image width'],u:'px',min:1000,max:6000,step:100,def:4000}],
calc:function(p){var r=1, d=(p.k1*p.k2?1:1), corr=Math.abs(r*(p.k1+p.k2));
  return {edge:Math.abs(p.k1+p.k2)*p.W/2,max:Math.abs(p.k1+p.k2),px:Math.abs(p.k1+p.k2)*p.W/2};},
tiles:[{k:'edge',l:['الانزياح عند الحافة','Offset at the edge'],u:'px',d:1},{k:'max',l:['أقصى تشويه نسبي','Maximum relative distortion'],u:'',d:3}],
draw:function(g,p,r){
  g.clear();
  var cx=g.W*0.5, cy=g.H*0.5, R=Math.min(g.H*0.4,150);
  g.ctx.save();g.ctx.strokeStyle='rgba(99,179,237,.35)';g.ctx.lineWidth=1;
  for(var i=1;i<=3;i++){g.ctx.beginPath();g.ctx.arc(cx,cy,R*i/3,0,7);g.ctx.stroke();}
  g.ctx.restore();
  var pts=[],pts2=[];
  for(var a=0;a<360;a+=4){
    var t=a*Math.PI/180, rr=R*(1+p.k1*1+p.k2*1);
    pts.push([cx+Math.cos(t)*rr,cy+Math.sin(t)*rr]);
    pts2.push([cx+Math.cos(t)*R,cy+Math.sin(t)*R]);
  }
  g.line(pts,g.c.warm,2);g.line(pts2,g.c.acc,2);
  g.text(cx,cy+R+26,g.t(['الخط البرتقالي: الحافة كما تصورها العدسة، والأخضر: بعد التصحيح','orange: edge as the lens draws it, green: after correction']),{size:11,color:g.c.dim});
},
take:['بمعاملي {−0.15} و{0.04}، تنزاح الحافة نحو {220} بكسل في صورة بعرض {4000}. بدون تصحيح، القياسات عند الحواف تخطئ بأكثر من متر.','With coefficients of -0.15 and 0.04 the edge shifts about 220 pixels on a 4000 pixel frame. Uncorrected, edge measurements are off by more than a metre.'],
simp:['تشويه شعاعي فقط، بلا تشويه مماسي ولا انحراف المحور. الواقع: العدسة تحتاج معايرة كاملة.','Radial distortion only, with no tangential term and no axis tilt. A real lens needs a full calibration.'],
src:'Brown-Conrady radial distortion model as used in OpenCV and photogrammetric calibration (Brown 1971).'});
