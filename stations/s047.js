S({id:47,cat:'control',
t:['استجابة نظام من الدرجة الثانية','Response of a second-order system'],
cap:['استجابة خطوة لنظام تحكم: كلما قل التخميد زاد التجاوز وطال الاستقرار.','Step response of a control loop: less damping means more overshoot and a longer settle.'],
idea:['حلقة التحكم في الميل تشبه كتلة على زنبرك. التردد الطبيعي يحدد السرعة، ونسبة التخميد تحدد التجاوز. التخميد بين {0.6} و{0.8} يعطي استجابة سريعة بلا تجاوز كبير.','The attitude loop behaves like a mass on a spring. Natural frequency sets the speed and damping ratio sets the overshoot. Damping between 0.6 and 0.8 gives a fast response with little overshoot.'],
plain:["حلقة التحكم في الميل بتتصرف زي كتلة معلقة في زنبرك. لو حرّكتها وسيبتها، بترجع تهتز حوالين نقطة الاستقرار، وبعد شوية تهدى. فيه رقمين بيوصفوا التصرف ده: التردد الطبيعي، وهو سرعة الاهتزاز، ونسبة التخميد، وهي قد إيه الاهتزاز بيهدى بسرعة. التخميد المنخفض بيدي استجابة سريعة بس مع تجاوز كبير، والتخميد العالي بيدي استجابة بطيئة من غير تجاوز. تخيل باب بيقفل بسوستة: لو السوستة قوية والباب خفيف، الباب بيقفل بسرعة وبيرتد، ولو فيه مكبس تخميد، بيقفل بهدوء.\n\n«التجاوز» هو أعلى من الهدف بكام في المية قبل ما يرجع. و«زمن الاستقرار» هو الوقت اللي الاستجابة بتوصل فيه وتفضل جوه {2} في المية من الهدف. و«زمن الصعود» هو الوقت للوصول لأول مرة.\n\nعلى الشاشة التردد {6} راديان في الثانية والتخميد {0.5}. التجاوز = {16.3} في المية، وزمن الاستقرار {1.33} ثانية، وزمن الصعود {0.30} ثانية، والتردد المخمد {5.2}. جرّب تخلي التخميد {0.7}: التجاوز ينزل لـ {4.6} في المئة، وزمن الاستقرار يطول شوية. ولو نزّلته لـ {0.2}: تجاوز ضخم وتذبذب طويل.\n\nالفايدة خارج الدرس إن الرقم ده هو اللي بيفرق بين درون بيثبت بسرعة ودرون بيرجّع نفسه كذا مرة قبل ما يستقر. الطيار بيحس ده في الصورة: تجاوز كبير معناه إن الكاميرا بتعدي الهدف وترجع، وده بيبان في الفيديو كاهتزاز."," The attitude control loop behaves like a mass hanging on a spring. Move it and let go and it oscillates around the rest point before settling. Two numbers describe that behaviour: the natural frequency, which is how fast it oscillates, and the damping ratio, which is how quickly the oscillation dies. Low damping gives a fast response with big overshoot, high damping gives a slow response with none. Picture a door closing on a spring: a strong spring and a light door close fast and bounce, add a damper and it closes calmly.\n\nOvershoot is how far past the target it goes, in percent. Settling time is when the response arrives and stays within 2 percent of the target. Rise time is when it first gets there.\n\nOn the screen natural frequency is 6 radians per second and damping is 0.5. Overshoot is 16.3 percent, settling time 1.33 seconds, rise time 0.30 seconds, and the damped frequency 5.2. Set damping to 0.7 and overshoot falls to 4.6 percent while settling takes a little longer. Drop damping to 0.2 and you get a huge overshoot and a long wobble.\n\nWhy it matters outside the classroom: this is the difference between a drone that settles quickly and one that rocks back into place several times. A pilot sees it in the footage: big overshoot means the camera passes the target and comes back, which shows up as shake in the video."],
eq:'y(t) = 1 − e^(−ζωt)·(cos(ω_d t) + ζ/√(1−ζ²)·sin(ω_d t))\nω_d = ω·√(1−ζ²)',
legend:'ζ damping ratio · ω natural frequency [rad/s]',
params:[{k:'w',l:['التردد الطبيعي','Natural frequency'],u:'rad/s',min:1,max:20,step:0.5,def:6,d:1},
        {k:'z',l:['نسبة التخميد','Damping ratio'],u:'',min:0.1,max:1.2,step:0.02,def:0.5,d:2}],
calc:function(p){var wd=p.w*Math.sqrt(Math.max(0.001,1-p.z*p.z));
  var os=p.z<1?Math.exp(-Math.PI*p.z/Math.sqrt(1-p.z*p.z))*100:0;
  var ts=p.z<1?4/(p.z*p.w):4/p.w, tr=1.8/p.w;
  return {os:os,ts:ts,tr:tr,wd:wd};},
tiles:[{k:'os',l:['التجاوز','Overshoot'],u:'%',d:1},{k:'ts',l:['زمن الاستقرار (2%)','Settling time (2%)'],u:'s',d:2},
       {k:'tr',l:['زمن الصعود','Rise time'],u:'s',d:2},{k:'wd',l:['التردد المخمد','Damped frequency'],u:'rad/s',d:2}],
draw:function(g,p,r){
  g.clear();
  g.plot(function(t){var e=Math.exp(-p.z*p.w*t),wd=r.wd;
    return 1-e*(Math.cos(wd*t)+p.z/Math.sqrt(Math.max(0.001,1-p.z*p.z))*Math.sin(wd*t));},0,3,0,1.6,
    {xl:['الزمن (ثانية)','time (s)'],yl:['الاستجابة','response'],mark:r.ts,mlabel:r.ts.toFixed(2)+' s',color:g.c.acc,fill:false,
     marks:[{y:1,color:g.c.dim},{y:1+r.os/100,color:g.c.warm,label:'+'+r.os.toFixed(0)+'%',dy:-8}]});
},
take:['بتخميد {0.5} يكون التجاوز نحو {16} في المئة. رفع التخميد إلى {0.7} ينزل التجاوز إلى {5} في المئة تقريبًا مع بطء بسيط.','At 0.5 damping the overshoot is about 16 percent. Raising damping to 0.7 cuts it to about 5 percent with little extra delay.'],
simp:['نظام خطي من الدرجة الثانية بلا تأخير ولا تشبع. الواقع: المحركات تتشبع، والحساسات تضيف تأخيرًا.','A linear second-order system with no delay or saturation. In reality motors saturate and sensors add lag.'],
src:'Standard second-order step response (Ogata, Modern Control Engineering, ch. 5); overshoot and settling formulas from the same source.'});
