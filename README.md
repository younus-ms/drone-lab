# مختبر الدرونز — Drone Lab

**100 محطة تفاعلية · 100 interactive stations · ملف واحد أوفلاين · one offline file**

![الفهرس / index](screenshot.png)

## ما هذا · What this is

مئة تجربة صغيرة عن الدرون، كل واحدة تعمل بلا إنترنت داخل ملف HTML واحد. تحرّك المتغيّرات فيُعاد حساب كل رقم على الشاشة من المعادلة نفسها، ويُرسم الشكل من تلك الأرقام لحظيًا. لا صورة محفوظة، ولا رقم مكتوب يدويًا.

One hundred small drone experiments in a single offline HTML file. Move the variables and every number on screen is recomputed from the equation itself, and the drawing is rebuilt from those numbers. No stored images, no hand-typed figures.

## التشغيل · How to run

- افتح `drone-lab.html` بنقرة مزدوجة. لا يحتاج إنترنت ولا تثبيت. / Double-click `drone-lab.html`. No internet, no install.
- اللغة الافتراضية عربية، وزر في الأعلى يبدّل إلى الإنجليزية ويحفظ الاختيار على الجهاز. / Arabic is the default; the button switches to English and the choice is saved on the device.
- رابط ثابت للعرض على بروجكتور: `drone-lab.html?lang=en` / A fixed language for projection: `?lang=en`.
- رابط مباشر لأي محطة: `#s37` (مع اللغة: `?lang=en#s37`). / Direct link to any station: `#s37`.

## المحطات · The stations

| المجموعة / Group | Group | عدد | Stations |
|---|---|---|---|
| أساسيات الطيران | Flight foundations | 10 | 1–10 |
| الدفع والمراوح | Thrust and propellers | 10 | 11–20 |
| الطاقة والبطاريات | Energy and batteries | 10 | 21–30 |
| المدى والرياح | Range and wind | 8 | 31–38 |
| الحمولة والأداء | Payload and performance | 8 | 39–46 |
| الاستقرار والتحكم | Stability and control | 10 | 47–56 |
| الملاحة وGPS | Navigation and GPS | 8 | 57–64 |
| الاتصال والفيديو | Link and video | 8 | 65–72 |
| الحساسات والتصوير | Sensors and imaging | 10 | 73–82 |
| اللوائح والسلامة | Regulations and safety | 8 | 83–90 |
| التشغيل والصيانة | Operations and maintenance | 10 | 91–100 |

كل محطة تحتوي: متحكمات، وأرقامًا محسوبة، ورسمًا من نفس الأرقام، والفكرة، وقسمًا مطويًا اسمه «شرح مبسط» يشرح المحطة لغير المتخصص بأسلوب يومي مع مثال محسوس، والمعادلة مكتوبة، والخلاصة، وسطر «ما تم تبسيطه هنا»، والمصدر.

Every station carries controls, computed tiles, a drawing made from the same numbers, the idea, a collapsible plain explanation written for a non-specialist with a concrete everyday analogy, the equation written out, the takeaway, a "what is simplified here" line, and the source.

![شرح مبسط / plain explanation](screenshot-plain.png)

## شرح مبسط · Plain explanation

كل محطة فيها قسم مطوي تحت سطر الفكرة اسمه «شرح مبسط» (أو "Plain explanation" بالإنجليزية). القسم مكتوب لشخص من خارج المجال: أربع فقرات بالعربية العامية، كل مصطلح تقني متفسّر في نفس الجملة اللي بيظهر فيها، مثال محسوس خاص بالمحطة نفسها، وفقرة تتبّع أرقام الشاشة من معادلة المحطة وقيمها، وسطر أخير عن ليه الموضوع يهم خارج الفصل. النسخة الإنجليزية شرح كامل لنفس المحتوى، مش ترجمة مختصرة. القسم مطوي افتراضيًا عشان الرسم يفضل هو بؤرة المحطة، وبيتفرد بالضغط عليه.

Every station has a collapsible section under the idea line called «شرح مبسط» (Plain explanation in English). It is written for someone outside the field: four short paragraphs in plain language, every technical term explained in the same sentence it first appears, one concrete analogy specific to that station, a paragraph tracing the numbers on screen back to that station's own formula and values, and a closing line on why it matters outside the classroom. The English version explains the same content in full rather than summarising the Arabic. The section is collapsed by default so the drawing stays the focus, and expands on click.

<details>
<summary>قائمة المحطات الكاملة · Full station list</summary>


**أساسيات الطيران · Flight foundations**

1. الوزن والدفع المطلوب للتحويم — Weight and the thrust needed to hover
2. حمولة القرص: كم نيوتن على كل متر مربع — Disk loading: newtons per square metre of rotor
3. نظرية الزخم: كم سرعة يكتسبها الهواء — Momentum theory: how fast the air is pushed down
4. القدرة المثالية للتحويم — Ideal power to hover
5. معامل الجدارة: كم تخسر مقابل المثالي — Figure of merit: what a real rotor loses
6. كثافة الهواء مع الارتفاع — Air density with altitude
7. اتزان القوى عند الميل — Force balance when the craft tilts
8. سرعة طرف الريشة ورقم ماخ — Blade tip speed and tip Mach
9. مقاومة الجسم في الهواء — Body drag through the air
10. القدرة الزائدة ومعدل الصعود — Excess power and climb rate

**الدفع والمراوح · Thrust and propellers**

11. الدفع يتناسب مع مربع سرعة الدوران — Thrust rises with the square of rotor speed
12. العزم والقدرة على العمود — Torque and shaft power
13. سلسلة الكفاءة: من البطارية إلى الدفع — Efficiency chain from battery to thrust
14. المحرك: Kv والتيار والعزم — The motor: Kv, current and torque
15. تيار البطارية وC-rate والهبوط في الجهد — Battery current, C-rate and voltage sag
16. خلط المحركات: كيف تصدر الأوامر — Motor mixing: how a command becomes thrust
17. انحراف الطائرة: توازن عزم المراوح — Yaw: balancing rotor torque
18. الصلابة النسبية وقدرة السحب — Solidity and profile power
19. زاوية الهجوم على الريشة — Angle of attack along the blade
20. نسبة التقدم وكفاءة المروحة — Advance ratio and propeller efficiency

**الطاقة والبطاريات · Energy and batteries**

21. طاقة البطارية ومدة التحويم — Battery energy and hover time
22. منحنى تفريغ البطارية — The battery discharge curve
23. حرارة البطارية والمقاومة الداخلية — Battery heat from internal resistance
24. وزن البطارية ومدة الطيران — Battery weight against flight time
25. زمن الشحن ومعدل C — Charging time and C-rate
26. طاقة الصعود والهبوط — Energy spent climbing and descending
27. منحنى القدرة في الطيران الأمامي — The power curve in forward flight
28. أقصى مدة طيران وأقصى مدى — Best endurance and best range
29. عمر البطارية ودورات الشحن — Battery life across charge cycles
30. لماذا البطارية تقصر الرحلة: مقارنة الطاقة النوعية — Why batteries shorten flights: specific energy compared

**المدى والرياح · Range and wind**

31. المدى من الطاقة المتاحة — Range from available energy
32. المدى مع الريح — Range with wind
33. مثلث السرعات وزاوية الانحراف — The wind triangle and crab angle
34. هل تكفي البطارية للعودة؟ — Will the battery get you home?
35. القدرة الإضافية للحفاظ على السرعة الأرضية — Extra power to hold ground speed in wind
36. احتياطي الطاقة وقرار الهبوط — Energy reserve and the landing decision
37. الريح الرأسية ومعدل الصعود — Vertical wind and climb rate
38. الانحراف التراكمي وتصحيح المسار — Cross-track drift and correction

**الحمولة والأداء · Payload and performance**

39. الحمولة والقدرة: لماذا تتضاعف المشكلة — Payload and power: why the penalty is steep
40. الحمولة ومدة الطيران — Payload against flight time
41. هامش الدفع: كم تحتاج فوق الوزن — Thrust margin above weight
42. الصعود مع الحمولة — Climbing with payload
43. مركز الثقل وحدود الاتزان — Centre of gravity and its limits
44. توزيع الحمل على المراوح — Load sharing between rotors
45. سقف الارتفاع والقدرة المتاحة — Altitude ceiling from available power
46. أقصى سرعة: عندما يتساوى الدفع مع السحب — Maximum speed when thrust meets drag

**الاستقرار والتحكم · Stability and control**

47. استجابة نظام من الدرجة الثانية — Response of a second-order system
48. ماذا يفعل كل حد في PID — What each PID term does
49. عزم القصور والتسارع الزاوي — Moment of inertia and angular acceleration
50. معدل الدوران الأقصى والتخميد — Maximum rotation rate and damping
51. تأخير الحلقة وهامش الطور — Loop delay and phase margin
52. رنين الهيكل وتردد المراوح — Frame resonance and blade-pass frequency
53. تشبع المحركات عند الأمر الكبير — Motor saturation on a large command
54. رفض الاضطراب: كم تقاوم الريح — Disturbance rejection: how much wind it fights
55. معدل تحديث الحلقة وتأخير العينة — Loop update rate and sample delay
56. تثبيت الموقع وضوضاء GPS — Position hold and GPS noise

**الملاحة وGPS · Navigation and GPS**

57. دقة GPS: HDOP مضروب في خطأ المدى — GPS accuracy: HDOP times range error
58. CEP ودائرة الثقة — CEP and the confidence circle
59. المسافة بين نقطتين على الأرض — Distance between two points on the ground
60. السياج الجغرافي ومسافة العودة — Geofence and return distance
61. نقاط الطريق وزمن المسار — Waypoints and the time to fly them
62. الارتفاع: بارومتر أم GPS؟ — Altitude: barometer or GPS?
63. الانحراف المغناطيسي وخطأ الاتجاه — Magnetic declination and heading error
64. انجراف حساس الحركة — Inertial sensor drift

**الاتصال والفيديو · Link and video**

65. فقد المسار الحر: كم تضعف الإشارة — Free-space path loss: how much signal is lost
66. مدى الوصلة: من القدرة إلى المسافة — Link range: from power to distance
67. RSSI والحساسية: متى تنقطع الإشارة — RSSI and sensitivity: when the link drops
68. معدل الفيديو والمدى — Video bitrate against range
69. ميزانية زمن الوصول من الأمر إلى الحركة — Latency budget from stick to motion
70. كسب الهوائي وعرض الحزمة — Antenna gain and beamwidth
71. 2.4 أم 5.8 جيجاهرتز؟ — 2.4 or 5.8 GHz?
72. فقدان الوصلة: ماذا يحدث بعدها — Link loss: what happens next

**الحساسات والتصوير · Sensors and imaging**

73. الدقة الأرضية للصورة GSD — Ground sample distance
74. مساحة الصورة على الأرض — The image footprint
75. التداخل الأمامي والجانبي وتخطيط المسار — Front and side overlap and flight-line spacing
76. زمن المسح الجوي — Survey flight time
77. دقة العمق من صورتين — Depth accuracy from two images
78. الليدار: النقاط في الثانية والتغطية — LiDAR: points per second and coverage
79. ضوضاء حساس الحركة — Inertial sensor noise
80. الكاميرا الحرارية: حجم البكسل الحراري — Thermal camera: the instantaneous field of view
81. زمن الاستدلال على الحاسوب المصغر — Inference time on a small computer
82. تحريف العدسة وتصحيحه — Lens distortion and its correction

**اللوائح والسلامة · Regulations and safety**

83. حد الارتفاع: 400 قدم — The altitude limit: 400 feet
84. حد السرعة: 100 ميل في الساعة — The speed limit: 100 miles per hour
85. مدى الرؤية: 3 أميال — Visual range: 3 statute miles
86. المسافة من السحاب — Distance from clouds
87. الفئة المفتوحة الأوروبية: 120 مترًا و25 كجم — The European open category: 120 m and 25 kg
88. مصر: التصاريح قبل الطيران — Egypt: permits before flight
89. التسجيل والهوية الرقمية — Registration and remote identification
90. الطيران الليلي والإضاءة — Night flying and lighting

**التشغيل والصيانة · Operations and maintenance**

91. فحص ما قبل الطيران — The pre-flight check
92. تكلفة البطارية لكل رحلة — Battery cost per flight
93. الاهتزاز ومعايير القياس — Vibration and the measurement standard
94. حرارة المحرك والتيار — Motor temperature and current
95. حجم سجل الطيران — Flight log size
96. الطقس وحدود التشغيل — Weather and operating limits
97. تخزين البطارية — Storing the battery
98. تكلفة الساعة الطيران — Cost per flight hour
99. طاقة الاصطدام — Impact energy
100. المهمة كاملة: من الفكرة إلى الرحلة — The whole mission, from idea to flight

</details>

## الفحص الذاتي · Self-check

`node tools/selfcheck.mjs` يفتح الملف في Chrome بلا واجهة ويفحص 100 محطة في اللغتين: كل محطة تُرسم، وكل لوحة رسم غير فارغة، وكل رقم مملوء وغير `NaN`، ولا أخطاء في الطرفية، ولا نص عربي في الوضع الإنجليزي.

The self-check opens the file in headless Chrome and verifies all 100 stations in both languages: each renders, every canvas is non-blank, every number tile is filled and not NaN, there are no console errors, and no Arabic text leaks into English mode.

النتيجة الحالية / Current result: **100/100 في اللغتين، صفر مشاكل · 100/100 in both languages, zero problems.**

## البناء من المصدر · Build from source

```bash
node build.mjs            # يجمع stations/*.js + core/*.js + styles.css + template.html في dist/drone-lab.html
node tools/selfcheck.mjs  # الفحص الذاتي في اللغتين
node tools/selfcheck.mjs --shots --list='[["index",""],["s100","#s100"]]'   # لقطات شاشة
```

المصدر مقسّم: ملف لكل محطة (`stations/s001.js` … `s100.js`)، محرك (`core/engine.js`)، صيغ فيزيائية (`core/formulas.js`)، مكتبة رسم (`core/draw.js`)، ثم `build.mjs` يجمعها. شرح كامل في `docs/CODE-GUIDE.ar.md` و `docs/CODE-GUIDE.en.md`.

The source is split into one file per station, an engine, a formula module, a drawing library, and a build script. Full explanation in the code guides.

## ما لا يفعله هذا الملف · What this is not

- ليس بديلًا عن اختبار طيران. كل الحسابات نموذجية والهواء ساكن إلا حيث ذُكر غير ذلك.
- ليس مرجعًا قانونيًا. محطات اللوائح تذكر الأرقام المعروفة وقت البناء (ديسمبر 2026) وتطلب التحقق من النص الساري قبل الطيران.
- الأرقام المعروضة عند فتح المحطة هي قيم افتراضية للمتحكمات، وليست قياسات لطائرة بعينها.

- It is not a substitute for a test flight. All calculations are model-based and the air is still unless stated.
- It is not a legal reference. Regulation stations quote the figures known at build time (December 2026) and ask you to verify the current text before flying.
- The numbers shown when a station opens are the default control values, not measurements of any specific aircraft.

---

## التشغيل على لينكس · Running on Linux

```bash
./run.sh        # يقدّم الملف على http://localhost:8000 ويطبع الرابط
```
أو افتح `dist/drone-lab.html` بالنقر المزدوج: نفس الملف يعمل بدون سيرفر وبدون إنترنت.
الخطوات على ويندوز فوق زي ما هي؛ لينكس محتاج بس `python3` (موجود في أي توزيعة).

![تشغيل المعمل على لينكس · the lab running on Linux](screenshot-linux.png)

### ما تم التحقق منه · What was verified

- بُني الملف واتفتح في Chrome (headless) على لينكس في ٢٧ ديسمبر ٢٠٢٦: الصفحة اترسمت، ومفيش أخطاء JavaScript في الـ console.
- `run.sh` اتجرّب على لينكس وقدّم الصفحة برد 200.
- الصورة أعلاه لقطة من التشغيل الفعلي، مش رسم توضيحي.
- لم يُجرَّب على ويندوز في الجولة دي؛ خطوات ويندوز فوق متوثّقة من قبل.

Verified on Linux on 27 December 2026: the file was built and opened in headless Chrome with no JavaScript
console errors, `run.sh` served the page over HTTP (200), and the screenshot above comes from that run. It was
not re-tested on Windows in this pass; the Windows steps above are the earlier documented ones.
