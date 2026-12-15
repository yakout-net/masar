/* Site content: edit this file. Put the real link in each url field (Drive, YouTube, or files/name.pdf).
   Videos: paste a YouTube, Google Drive or Vimeo link (or files/video.mp4) and it plays inside the site.
   Items with an empty url show a "Sample" tag; replace them with your own. */
var DATA={
  subjects:[
    {id:'drawing',ar:'رسم هندسي',en:'Engineering Drawing',hue:168},
    {id:'math',ar:'رياضيات',en:'Mathematics',hue:215},
    {id:'workshops',ar:'ورش تأسيسية',en:'Foundation Workshops',hue:20},
    {id:'electrical',ar:'أساسيات كهرباء وإلكترونيات',en:'Electrical and Electronics Fundamentals',hue:45},
    {id:'it',ar:'تكنولوجيا ومعلومات',en:'Information Technology',hue:265},
    {id:'english',ar:'إنجليزي',en:'English',hue:330}
  ],
  materials:[
    {subj:'drawing',type:'pdf',week:1,size:'2.4 MB',date:'2026-11-28',url:'',title:{ar:'أساسيات الرسم الهندسي وأدواته',en:'Engineering Drawing Basics and Tools'}},
    {subj:'math',type:'pdf',week:1,size:'2.8 MB',date:'2026-11-26',url:'',title:{ar:'المعادلات والدوال',en:'Equations and Functions'}},
    {subj:'workshops',type:'ppt',week:1,size:'5.1 MB',date:'2026-11-24',url:'',title:{ar:'قواعد السلامة المهنية في الورش',en:'Workshop Safety Rules'}},
    {subj:'electrical',type:'pdf',week:2,size:'3.2 MB',date:'2026-11-22',url:'',title:{ar:'قانون أوم والدوائر الكهربية',en:"Ohm's Law and Electric Circuits"}},
    {subj:'it',type:'doc',week:1,size:'820 KB',date:'2026-11-20',url:'',title:{ar:'مقدمة في أنظمة الحاسب',en:'Introduction to Computer Systems'}},
    {subj:'english',type:'pdf',week:1,size:'1.9 MB',date:'2026-11-18',url:'',title:{ar:'مصطلحات هندسية بالإنجليزي',en:'Technical English Vocabulary'}}
  ],
  videos:[
    {id:'drawing-projections',subj:'drawing',dur:'18:42',url:'',title:{ar:'شرح المساقط الثلاثة خطوة بخطوة',en:'Orthographic Projections Step by Step'},
      summary:{ar:'في هذا الفيديو نتعلم كيف نمثل الجسم ثلاثي الأبعاد بثلاثة مساقط: الأمامي والعلوي والجانبي. نبدأ بتحديد اتجاه النظر، ثم نرسم كل مسقط ونربط بينها بخطوط إسقاط.\nنختم بمثال تطبيقي كامل على قطعة ميكانيكية بسيطة.',en:'This video shows how to represent a 3D object with three views: front, top and side. We pick the viewing direction, draw each view, and link them with projection lines.\nWe finish with a full worked example on a simple mechanical part.'},
      points:{ar:['اختيار المسقط الأمامي أولًا','المحافظة على خطوط الإسقاط بين المساقط','التفرقة بين الخطوط الظاهرة والمخفية'],en:['Choose the front view first','Keep projection lines aligned between views','Tell visible lines from hidden lines']}},
    {id:'math-equations',subj:'math',dur:'22:48',url:'',title:{ar:'حل مسائل المعادلات',en:'Solving Equation Problems'},
      summary:{ar:'مراجعة سريعة لطرق حل المعادلات من الدرجة الأولى والثانية، مع تدريب على تحويل المسائل اللفظية إلى معادلات.',en:'A quick review of solving first and second degree equations, with practice turning word problems into equations.'},
      points:{ar:['عزل المجهول خطوة بخطوة','قانون الجذور للمعادلة التربيعية','التحقق من الحل بالتعويض'],en:['Isolate the unknown step by step','The quadratic formula','Check the answer by substitution']}},
    {id:'electrical-circuit',subj:'electrical',dur:'24:10',url:'',title:{ar:'بناء دائرة كهربية بسيطة',en:'Building a Simple Circuit'},
      summary:{ar:'نبني دائرة بسيطة من بطارية ومقاومة ولمبة، ونقيس الجهد والتيار باستخدام الأفوميتر، ونتحقق من قانون أوم عمليًا.',en:'We build a simple circuit from a battery, a resistor and a lamp, measure voltage and current with a multimeter, and verify Ohm\'s law in practice.'},
      points:{ar:['توصيل الأفوميتر على التوالي والتوازي','حساب المقاومة من الجهد والتيار','احتياطات السلامة عند التوصيل'],en:['Connecting the multimeter in series and in parallel','Calculating resistance from voltage and current','Safety precautions when wiring']}},
    {id:'it-components',subj:'it',dur:'15:20',url:'',title:{ar:'مكونات الحاسب الأساسية',en:'Core Computer Components'},
      summary:{ar:'جولة في مكونات الحاسب: المعالج والذاكرة ووحدات التخزين واللوحة الأم، ودور كل مكون وكيف يتعاونون معًا.',en:'A tour of the main computer components: processor, memory, storage and motherboard, what each does and how they work together.'},
      points:{ar:['الفرق بين RAM والتخزين','وظيفة المعالج','دور اللوحة الأم'],en:['RAM versus storage','What the processor does','The motherboard\'s role']}}
  ]
};
