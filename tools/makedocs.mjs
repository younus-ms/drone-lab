import { readFileSync, writeFileSync } from 'node:fs';
const S = JSON.parse(readFileSync('/tmp/stations.json', 'utf8'));
const CATS = {flight:['أساسيات الطيران','Flight foundations'],thrust:['الدفع والمراوح','Thrust and propellers'],
energy:['الطاقة والبطاريات','Energy and batteries'],range:['المدى والرياح','Range and wind'],
payload:['الحمولة والأداء','Payload and performance'],control:['الاستقرار والتحكم','Stability and control'],
nav:['الملاحة وGPS','Navigation and GPS'],link:['الاتصال والفيديو','Link and video'],
sense:['الحساسات والتصوير','Sensors and imaging'],rules:['اللوائح والسلامة','Regulations and safety'],
ops:['التشغيل والصيانة','Operations and maintenance']};
const byCat = {};
S.forEach(s => (byCat[s.cat] = byCat[s.cat] || []).push(s));

/* ---------- SOURCES.md ---------- */
let src = `# المصادر والتبسيط — SOURCES\n\nلكل محطة: ما المرجع الذي تستند إليه، وما الذي تم تبسيطه أو إسقاطه. المصادر مذكورة بالنص كما تظهر داخل المحطة.\nFor each station: the reference it rests on, and what has been simplified or left out. Sources are quoted as they appear inside the station.\n\n`;
for (const k of Object.keys(byCat)) {
  src += `\n## ${CATS[k][0]} · ${CATS[k][1]}\n\n`;
  for (const s of byCat[k]) {
    src += `### ${s.id}. ${s.t[0]} / ${s.t[1]}\n`;
    src += `- **المعادلة / Equation:** \`${s.eq.replace(/\n/g, ' ; ')}\`\n`;
    src += `- **المصدر / Source:** ${s.src}\n`;
    src += `- **ما تم تبسيطه / Simplified:** ${s.simp[1]}\n\n`;
  }
}
writeFileSync('SOURCES.md', src);

/* ---------- README.md ---------- */
const catList = Object.keys(byCat).map(k => `| ${CATS[k][0]} | ${CATS[k][1]} | ${byCat[k].length} | ${byCat[k][0].id}–${byCat[k][byCat[k].length-1].id} |`).join('\n');
let toc = '';
for (const k of Object.keys(byCat)) {
  toc += `\n**${CATS[k][0]} · ${CATS[k][1]}**\n\n`;
  toc += byCat[k].map(s => `${s.id}. ${s.t[0]} — ${s.t[1]}`).join('\n') + '\n';
}
const readme = `# مختبر الدرونز — Drone Lab

**100 محطة تفاعلية · 100 interactive stations · ملف واحد أوفلاين · one offline file**

![الفهرس / index](screenshot.png)

## ما هذا · What this is

مئة تجربة صغيرة عن الدرون، كل واحدة تعمل بلا إنترنت داخل ملف HTML واحد. تحرّك المتغيّرات فيُعاد حساب كل رقم على الشاشة من المعادلة نفسها، ويُرسم الشكل من تلك الأرقام لحظيًا. لا صورة محفوظة، ولا رقم مكتوب يدويًا.

One hundred small drone experiments in a single offline HTML file. Move the variables and every number on screen is recomputed from the equation itself, and the drawing is rebuilt from those numbers. No stored images, no hand-typed figures.

## التشغيل · How to run

- افتح \`drone-lab.html\` بنقرة مزدوجة. لا يحتاج إنترنت ولا تثبيت. / Double-click \`drone-lab.html\`. No internet, no install.
- اللغة الافتراضية عربية، وزر في الأعلى يبدّل إلى الإنجليزية ويحفظ الاختيار على الجهاز. / Arabic is the default; the button switches to English and the choice is saved on the device.
- رابط ثابت للعرض على بروجكتور: \`drone-lab.html?lang=en\` / A fixed language for projection: \`?lang=en\`.
- رابط مباشر لأي محطة: \`#s37\` (مع اللغة: \`?lang=en#s37\`). / Direct link to any station: \`#s37\`.

## المحطات · The stations

| المجموعة / Group | Group | عدد | Stations |
|---|---|---|---|
${catList}

كل محطة تحتوي: متحكمات، وأرقامًا محسوبة، ورسمًا من نفس الأرقام، والفكرة، وقسمًا مطويًا اسمه «شرح مبسط» يشرح المحطة لغير المتخصص بأسلوب يومي مع مثال محسوس، والمعادلة مكتوبة، والخلاصة، وسطر «ما تم تبسيطه هنا»، والمصدر.

Every station carries controls, computed tiles, a drawing made from the same numbers, the idea, a collapsible plain explanation written for a non-specialist with a concrete everyday analogy, the equation written out, the takeaway, a "what is simplified here" line, and the source.

![شرح مبسط / plain explanation](screenshot-plain.png)

## شرح مبسط · Plain explanation

كل محطة فيها قسم مطوي تحت سطر الفكرة اسمه «شرح مبسط» (أو "Plain explanation" بالإنجليزية). القسم مكتوب لشخص من خارج المجال: أربع فقرات بالعربية العامية، كل مصطلح تقني متفسّر في نفس الجملة اللي بيظهر فيها، مثال محسوس خاص بالمحطة نفسها، وفقرة تتبّع أرقام الشاشة من معادلة المحطة وقيمها، وسطر أخير عن ليه الموضوع يهم خارج الفصل. النسخة الإنجليزية شرح كامل لنفس المحتوى، مش ترجمة مختصرة. القسم مطوي افتراضيًا عشان الرسم يفضل هو بؤرة المحطة، وبيتفرد بالضغط عليه.

Every station has a collapsible section under the idea line called «شرح مبسط» (Plain explanation in English). It is written for someone outside the field: four short paragraphs in plain language, every technical term explained in the same sentence it first appears, one concrete analogy specific to that station, a paragraph tracing the numbers on screen back to that station's own formula and values, and a closing line on why it matters outside the classroom. The English version explains the same content in full rather than summarising the Arabic. The section is collapsed by default so the drawing stays the focus, and expands on click.

<details>
<summary>قائمة المحطات الكاملة · Full station list</summary>

${toc}
</details>

## الفحص الذاتي · Self-check

\`node tools/selfcheck.mjs\` يفتح الملف في Chrome بلا واجهة ويفحص 100 محطة في اللغتين: كل محطة تُرسم، وكل لوحة رسم غير فارغة، وكل رقم مملوء وغير \`NaN\`، ولا أخطاء في الطرفية، ولا نص عربي في الوضع الإنجليزي.

The self-check opens the file in headless Chrome and verifies all 100 stations in both languages: each renders, every canvas is non-blank, every number tile is filled and not NaN, there are no console errors, and no Arabic text leaks into English mode.

النتيجة الحالية / Current result: **100/100 في اللغتين، صفر مشاكل · 100/100 in both languages, zero problems.**

## البناء من المصدر · Build from source

\`\`\`bash
node build.mjs            # يجمع stations/*.js + core/*.js + styles.css + template.html في dist/drone-lab.html
node tools/selfcheck.mjs  # الفحص الذاتي في اللغتين
node tools/selfcheck.mjs --shots --list='[["index",""],["s100","#s100"]]'   # لقطات شاشة
\`\`\`

المصدر مقسّم: ملف لكل محطة (\`stations/s001.js\` … \`s100.js\`)، محرك (\`core/engine.js\`)، صيغ فيزيائية (\`core/formulas.js\`)، مكتبة رسم (\`core/draw.js\`)، ثم \`build.mjs\` يجمعها. شرح كامل في \`docs/CODE-GUIDE.ar.md\` و \`docs/CODE-GUIDE.en.md\`.

The source is split into one file per station, an engine, a formula module, a drawing library, and a build script. Full explanation in the code guides.

## ما لا يفعله هذا الملف · What this is not

- ليس بديلًا عن اختبار طيران. كل الحسابات نموذجية والهواء ساكن إلا حيث ذُكر غير ذلك.
- ليس مرجعًا قانونيًا. محطات اللوائح تذكر الأرقام المعروفة وقت البناء (ديسمبر 2026) وتطلب التحقق من النص الساري قبل الطيران.
- الأرقام المعروضة عند فتح المحطة هي قيم افتراضية للمتحكمات، وليست قياسات لطائرة بعينها.

- It is not a substitute for a test flight. All calculations are model-based and the air is still unless stated.
- It is not a legal reference. Regulation stations quote the figures known at build time (December 2026) and ask you to verify the current text before flying.
- The numbers shown when a station opens are the default control values, not measurements of any specific aircraft.
`;
writeFileSync('README.md', readme);
console.log('docs written', readme.length, src.length);
