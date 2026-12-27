S({id:63,cat:'nav',
t:['الانحراف المغناطيسي وخطأ الاتجاه','Magnetic declination and heading error'],
cap:['خطأ المسار بعد كيلومتر مقابل الانحراف المغناطيسي.','Track error after one kilometre against magnetic declination.'],
idea:['البوصلة تشير إلى الشمال المغناطيسي، والخريطة إلى الشمال الحقيقي. الفرق بينهما يسمى الانحراف، وهو يختلف باختلاف المكان. إهماله يعني انحرافًا يزيد مع المسافة.','A compass points to magnetic north while a map uses true north. The difference is declination and it varies by place. Ignoring it means an offset that grows with distance.'],
plain:["البوصلة بتشير للشمال المغناطيسي، والخريطة بتشتغل بالشمال الحقيقي، والفرق بينهم اسمه الانحراف المغناطيسي، وهو مش ثابت: بيختلف من مكان لمكان ومن سنة لسنة. لو تجاهلته، أنت مش بتغلط في الاتجاه لحظة واحدة بس، إنت بتبني خطأ بيزيد مع كل متر بتقطعه. تخيل إنك ظبطت ساعتك على توقيت مدينة تانية: مش هتفرق في دقيقة، لكن بعد ساعات الفرق بيبقى كبير.\n\n«الانحراف المغناطيسي» هو الزاوية بين الشمال المغناطيسي والحقيقي، وموجبة لو الشمال المغناطيسي شرق الحقيقي. و«الانحراف الجانبي» هو المسافة بعيدًا عن الخط المطلوب، وبتتحسب من المسافة مضروبة في ظل الزاوية.\n\nعلى الشاشة الانحراف {4.5} درجة والمسافة {1000} متر. الانحراف الجانبي = {1000 × ظا 4.5} = {79} متر. وده يعني {79} متر لكل كيلومتر. جرّب تحرك المسافة لـ {5000}: الخطأ يطلع لـ {393} متر، أي تقريبًا {4} أضعاف، لأن الظل بيكبر مع الزاوية.\n\nالفايدة خارج الدرس إن الرقم ده هو الفرق بين صورة في المكان الصح وصورة في مكان تاني تمامًا. وفي المهام الزراعية والمسح، خطأ {79} متر في الكيلومتر معناه إن المبيد بيتوزع في المكان الغلط. عشان كده البرامج بتحسب الانحراف حسب الموقع والتاريخ، مش بتحطه رقم ثابت."," A compass points to magnetic north while maps work in true north, and the difference is magnetic declination, which is not constant: it varies from place to place and year to year. Ignore it and you do not make a single mistake in heading, you build an error that grows with every metre flown. Picture setting your watch to another city's time: it makes no difference in a minute, and hours later it is huge.\n\nDeclination is the angle between magnetic and true north, positive when magnetic north lies east of true. Cross-track error is the distance off the intended line, computed from distance times the tangent of that angle.\n\nOn the screen declination is 4.5 degrees over 1000 metres. Cross-track error is 1000 times the tangent of 4.5 degrees, which is 79 metres, so 79 metres per kilometre. Move the distance to 5000 metres and the error becomes 393 metres, roughly four times more, because the tangent grows with the angle.\n\nWhy it matters outside the classroom: this is the difference between a shot in the right place and one somewhere else entirely. In farming and surveying, 79 metres off per kilometre means spray going on the wrong ground. That is why software computes declination from location and date rather than using a fixed number."],
eq:'ψ_true = ψ_magnetic + δ\ne = d · tan(δ)',
legend:'δ declination, positive east [deg] · d distance flown [m]',
params:[{k:'d',l:['الانحراف المغناطيسي','Declination'],u:'°',min:-15,max:15,step:0.5,def:4.5,d:1},
        {k:'dist',l:['المسافة','Distance'],u:'m',min:100,max:5000,step:100,def:1000}],
calc:function(p){return {err:p.dist*Math.tan(p.d*Math.PI/180),deg:p.dist*Math.tan(p.d*Math.PI/180)/p.dist*1000,d:p.d};},
tiles:[{k:'err',l:['الانحراف الجانبي','Cross-track error'],u:'m',d:1},{k:'deg',l:['لكل كيلومتر','Per kilometre'],u:'m/km',d:0},
       {k:'d',l:['الانحراف','Declination'],u:'°',d:1}],
draw:function(g,p,r){
  g.clear();
  var cx=g.W*0.18, cy=g.H*0.78;
  g.arrow(cx,cy,cx,cy-g.H*0.6,{color:g.c.ok,w:2.4,head:10});
  g.text(cx,cy-g.H*0.6-12,g.t(['شمال حقيقي','true north']),{size:11.5,color:g.c.ok});
  var a=p.d*Math.PI/180;
  g.arrow(cx,cy,cx+Math.sin(a)*g.H*0.6,cy-Math.cos(a)*g.H*0.6,{color:g.c.warm,w:2.4,head:10});
  g.text(cx+Math.sin(a)*g.H*0.6+8,cy-Math.cos(a)*g.H*0.6,g.t(['الشمال المغناطيسي','magnetic north']),{align:'left',size:11.5,color:g.c.warm});
  var ex=cx+Math.sin(a)*g.H*0.45;
  g.line([[ex,cy-g.H*0.45],[ex,cy-g.H*0.45]],g.c.red,2);
  g.text(g.W*0.62,g.H*0.4,g.t(['الانحراف الجانبي','cross-track'])+' '+r.err.toFixed(0)+' m',{size:13,color:g.c.red});
  g.text(g.W*0.62,g.H*0.4+24,g.t(['بعد','after'])+' '+p.dist+' m',{size:11.5,color:g.c.dim});
},
take:['انحراف {4.5} درجة يعني {79} مترًا جانبيًا بعد كيلومتر واحد. في مسار من خمسة كيلومترات يصبح الخطأ {390} مترًا.','A 4.5 degree declination means 79 m off to the side after one kilometre. Over a five kilometre route it becomes 390 m.'],
simp:['الانحراف ثابت في المنطقة، والمسار مستقيم بلا رياح. الواقع: الانحراف يتغير مع المكان ويضاف إليه خطأ البوصلة.','Constant declination over the area and a straight route with no wind. In reality declination varies and compass error adds to it.'],
src:'Declination correction from standard navigation texts; the 2026 value for Cairo is about 4.5 degrees east according to NOAA and IGRF geomagnetic models.'});
