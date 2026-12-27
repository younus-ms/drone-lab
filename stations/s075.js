S({id:75,cat:'sense',
t:['التداخل الأمامي والجانبي وتخطيط المسار','Front and side overlap and flight-line spacing'],
cap:['خطوط طيران متوازية بتباعد محسوب من التداخل الجانبي.','Parallel flight lines spaced from the side overlap.'],
idea:['لتركيب صورة كاملة تحتاج صورًا متراكبة. التداخل الأمامي يربط الصور على نفس الخط، والجانبي يربط الخطوط ببعضها. تقليل التداخل يقلل الصور لكنه يخاطر بفجوات في التركيب.','A mosaic needs overlapping frames. Front overlap links frames along a line and side overlap links the lines. Less overlap means fewer images but risks gaps in the reconstruction.'],
plain:["عشان تجمع صور في خريطة واحدة، لازم الصور تتراكب: كل صورة فيها جزء من اللي جنبها، والبرنامج بيلاقي النقط المشتركة ويضمهم. التداخل الأمامي بيربط الصور على نفس خط الطيران، والجانبي بيربط الخطوط ببعضها. تقليل التداخل بيقلل عدد الصور، يعني وقت أقل، لكنه بيخاطر بفجوات في التركيب. تخيل إنك بتلزق صور بانوراما بإيدك: لو كل صورة دخلت في التانية سنتيمتر، تلزقهم بسهولة، ولو لمسوا بعض بالعافية، أول غلطة تعمل فجوة.\n\n«التداخل الأمامي» هو نسبة الصورة المشتركة بين صورة واللي بعدها على نفس الخط. و«التداخل الجانبي» هو نسبة العرض المشترك بين خط طيران واللي جنبه. و«تباعد الخطوط» و«خطوة الصور» هما المسافتين اللي بينتجوا من النسبتين.\n\nعلى الشاشة عرض الصورة {77} متر وطولها {58}، والتداخل الأمامي {75} في المئة والجانبي {65}. خطوة الصور = {58 × 0.25} = {14.5} متر، وتباعد الخطوط = {77 × 0.35} = {27} متر. وده بيدي حوالي {37} خط في الكيلومتر و{68} صورة في الخط، أي {2559} صورة لكل كيلومتر مربع. جرّب تنزّل التداخل الأمامي لـ {60}: عدد الصور يقل بحوالي {40} في المية.\n\nالفايدة خارج الدرس إن الرقم ده هو اللي بيحدد زمن المهمة وحجم الملفات. وكتير من الناس بتقلل التداخل عشان توفر وقت، وبعدين تكتشف إن البرنامج مش قادر يركب الصور في المناطق اللي فيها أشجار أو مباني، لأن مفيش نقاط مشتركة كفاية."," To stitch images into one map they must overlap: each frame contains part of the next, and the software finds shared points and joins them. Front overlap links frames along a flight line, and side overlap links the lines to each other. Less overlap means fewer frames and less time, but risks gaps in the reconstruction. Picture assembling a panorama by hand: if each photo laps a centimetre over the next it goes together easily, and if they barely touch the first mistake leaves a gap.\n\nFront overlap is the share shared between a frame and the one after it on the same line. Side overlap is the share shared between one flight line and the next. Line spacing and frame step are the distances those percentages produce.\n\nOn the screen the frame is 77 metres wide and 58 long, with 75 percent front overlap and 65 percent side. Frame step is 58 times 0.25, which is 14.5 metres, and line spacing is 77 times 0.35, which is 27 metres. That gives about 37 lines per kilometre and 68 frames per line, so 2559 frames per square kilometre. Drop front overlap to 60 and the frame count falls by about 40 percent.\n\nWhy it matters outside the classroom: this sets mission time and file size. Many people cut overlap to save time and then find the software cannot stitch areas with trees or buildings, because there are not enough shared points."],
eq:'spacing = W·(1 − overlap_side)\nstep = H_img·(1 − overlap_front)',
legend:'W footprint width [m] · H_img footprint height along track [m]',
params:[{k:'W',l:['عرض الصورة','Footprint width'],u:'m',min:10,max:200,step:1,def:77},
        {k:'Hg',l:['طول الصورة','Footprint length'],u:'m',min:10,max:200,step:1,def:58},
        {k:'of',l:['التداخل الأمامي','Front overlap'],u:'%',min:40,max:90,step:5,def:75},
        {k:'os',l:['التداخل الجانبي','Side overlap'],u:'%',min:30,max:90,step:5,def:65}],
calc:function(p){var sp=p.W*(1-p.os/100), st=p.Hg*(1-p.of/100);
  return {sp:sp,st:st,imgsPerKm:1000/st,linesPerKm:1000/sp,total:1000/st*1000/sp};},
tiles:[{k:'sp',l:['تباعد الخطوط','Line spacing'],u:'m',d:1},{k:'st',l:['خطوة الصور','Frame step'],u:'m',d:1},
       {k:'linesPerKm',l:['خطوط لكل كم','Lines per km'],u:'',d:1},{k:'total',l:['صور لكل كم²','Images per km²'],u:'',d:0}],
draw:function(g,p,r){
  g.clear();
  var x0=g.W*0.1, y0=g.H*0.16, w=g.W*0.8, h=g.H*0.68;
  var n=Math.max(2,Math.min(6,Math.round(h/(p.W*0.18))));
  for(var i=0;i<n;i++){
    var y=y0+i*(h/(n-1||1));
    g.line([[x0,y],[x0+w,y]],i%2?g.c.acc:g.c.blue,2);
    for(var k=0;k<6;k++){var x=x0+w*k/5;g.box(x-14,y-10,28,20,{fill:'rgba(99,179,237,.08)',stroke:'rgba(99,179,237,.35)',r:2});}
  }
  g.text(g.W/2,g.H-16,g.t(['تباعد','spacing'])+' '+r.sp.toFixed(0)+' m  ·  '+g.t(['خطوة','step'])+' '+r.st.toFixed(0)+' m',{size:12,color:g.c.dim});
},
take:['بتداخل {75} أماميًا و{65} جانبيًا، الخطوة {14.5} مترًا والتباعد {27} مترًا، أي نحو {2500} صورة لكل كيلومتر مربع.','At 75 percent front and 65 percent side overlap the frame step is 14.5 m and the line spacing 27 m, about 2500 images per square kilometre.'],
simp:['الأرض مستوية والمسارات مستقيمة، ولا حساب لزمن الالتفاف بين الخطوط ولا للريح.','Flat ground and straight lines, ignoring turn time between lines and wind.'],
src:'Overlap and spacing relations from photogrammetry practice (USGS and Pix4D survey guidance); typical overlap values 70-80 percent front and 60-70 percent side.'});
