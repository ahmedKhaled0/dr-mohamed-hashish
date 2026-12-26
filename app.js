/* ==========================================================================
   DR. MOHAMED HASHISH — OB/GYN DIGITAL ECOSYSTEM DEMO (VANILLA JS)
   100% Live State-Synced across:
     View 1: Landing Page (صفحة الهبوط)
     View 2: Patient Mobile App (تطبيق المريضة — نور أحمد)
     View 3: Dr. Wasl Doctor Dashboard (لوحة تحكم دكتور وَصْل — نساء وتوليد)
   ========================================================================== */

(function () {
  "use strict";

  // ------------------------------------------------------------------------
  // 1. STATIC MEDICAL CATALOGS (Egyptian OB/GYN Drugs with EGP Prices, Advice, Videos)
  // ------------------------------------------------------------------------
  const EGYPTIAN_OBGYN_DRUGS = [
    { id: "feroglobin", en: "Feroglobin B12 Capsules", ar: "فيروجلوبين كبسول — حديد وفيتامينات للأنيميا", ingredient: "Iron + Folic Acid + B12 + Zinc", price: 112, defaultDose: "كبسولة واحدة يومياً بعد الغداء لمدة شهر", safe: "آمن في الحمل" },
    { id: "osteocare", en: "Osteocare Tablets", ar: "أوستيوكير أقراص — كالسيوم وفيتامين د", ingredient: "Calcium + Magnesium + Vitamin D3", price: 128, defaultDose: "قرص واحد مساءً بعد العشاء (بعيداً عن الحديد بساعتين)", safe: "آمن في الحمل" },
    { id: "prontogest", en: "Prontogest 400mg Supp.", ar: "برونتوجيست 400 لبوس — مثبت حمل", ingredient: "Progesterone 400mg", price: 245, defaultDose: "لبوسة واحدة مهبلياً أو شرجياً مساءً قبل النوم", safe: "مثبت حمل أساسي" },
    { id: "duphaston", en: "Duphaston 10mg Tablets", ar: "دوفاستون 10 مجم أقراص", ingredient: "Dydrogesterone 10mg", price: 215, defaultDose: "قرص كل 12 ساعة بعد الأكل لمدة أسبوعين", safe: "آمن في الحمل" },
    { id: "aldomet", en: "Aldomet 250mg Tablets", ar: "ألدوميت 250 مجم — لضغط الحمل", ingredient: "Methyldopa 250mg", price: 68, defaultDose: "قرص كل 8 ساعات بانتظام مع متابعة الضغط يومياً", safe: "آمن لضغط الحمل" },
    { id: "epilat", en: "Epilat Retard 20mg Tablets", ar: "إيبيلات ريتارد 20 مجم", ingredient: "Nifedipine 20mg SR", price: 54, defaultDose: "قرص كل 12 ساعة حسب قراءة الضغط", safe: "تحت إشراف الطبيب" },
    { id: "aspocid", en: "Aspocid 75mg Chewable", ar: "أسبوسيد 75 مجم — للسيولة والوقاية من تسمم الحمل", ingredient: "Acetylsalicylic Acid 75mg", price: 24, defaultDose: "قرصين مساءً بعد العشاء حتى الأسبوع 36", safe: "آمن حتى الأسبوع 36" },
    { id: "clexane", en: "Clexane 40mg Prefilled Syringe", ar: "كليكسان 40 حقن تحت الجلد", ingredient: "Enoxaparin Sodium 40mg", price: 265, defaultDose: "حقنة تحت الجلد في البطن يومياً في نفس الميعاد", safe: "آمن في الحمل" },
    { id: "folicap", en: "Folicap 500mcg Capsules", ar: "فوليكاب — حمض الفوليك", ingredient: "Folic Acid 500mcg", price: 28, defaultDose: "كبسولة واحدة صباحاً يومياً", safe: "أساسي أول 3 شهور" },
    { id: "omega3", en: "Omega-3 Plus Capsules", ar: "أوميجا 3 بلس لتغذية مخ الجنين", ingredient: "Fish Oil + Wheat Germ Oil", price: 96, defaultDose: "كبسولة واحدة يومياً بعد الغداء", safe: "آمن في الحمل" },
    { id: "utrogestan", en: "Utrogestan 200mg Caps", ar: "يوتروجستان 200 كبسول", ingredient: "Micronized Progesterone 200mg", price: 198, defaultDose: "كبسولة مهبلية مساءً قبل النوم", safe: "آمن في الحمل" },
    { id: "gaviscon", en: "Gaviscon Advance Syrup", ar: "جافيسكون أدفانس — لحموضة الحمل", ingredient: "Sodium Alginate + Potassium Bicarbonate", price: 145, defaultDose: "ملعقة كبيرة بعد الأكل وقبل النوم عند اللزوم", safe: "آمن في الحمل" },
    { id: "panadol", en: "Panadol Advance 500mg", ar: "بنادول الأزرق — مسكن آمن للحامل", ingredient: "Paracetamol 500mg", price: 42, defaultDose: "قرصين عند الصداع أو الألم بحد أقصى 3 مرات يومياً", safe: "آمن في الحمل" },
    { id: "augmentin", en: "Augmentin 1g Tablets", ar: "أوجمنتين 1 جم مضاد حيوي آمن", ingredient: "Amoxicillin + Clavulanic Acid", price: 158, defaultDose: "قرص كل 12 ساعة وسط الأكل لمدة 7 أيام", safe: "آمن في الحمل" },
    { id: "gynodaktarin", en: "Gyno-Daktarin 400mg Ovules", ar: "جينو دكتارين لبوس مهبلي للفطريات", ingredient: "Miconazole Nitrate 400mg", price: 62, defaultDose: "لبوسة مهبلية مساءً لمدة 3 ليالٍ متتالية", safe: "آمن موضعياً" },
    { id: "navoproxin", en: "Navoproxin Plus Tablets", ar: "نافوبروكسين بلس للغثيان والقيء", ingredient: "Meclizine + Vitamin B6", price: 48, defaultDose: "قرص واحد قبل النوم يومياً", safe: "آمن في الحمل" },
    { id: "haemojet", en: "Haemojet Capsules", ar: "هيموجيت كبسول للأنيميا", ingredient: "Iron Polymaltose Complex 100mg", price: 88, defaultDose: "كبسولة مرتين يومياً بعد الأكل", safe: "آمن في الحمل" },
    { id: "magne", en: "Magne-B6 Tablets", ar: "ماجني ب6 لشد السمانة وتقلصات الرحم", ingredient: "Magnesium Lactate + Vitamin B6", price: 118, defaultDose: "قرصين يومياً بعد الأكل", safe: "آمن في الحمل" }
  ];

  const RX_TEMPLATES = {
    ninth: {
      name: "روشتة الشهر التاسع",
      advice: "المتابعة أسبوعياً في العيادة، عدّ حركة الجنين يومياً (10 حركات على الأقل)، شرب 3 لتر مياه، وممارسة تمارين الشهر التاسع المفتوحة في التطبيق.",
      items: [
        { drugId: "feroglobin", dose: "كبسولة واحدة يومياً بعد الغداء مع عصير برتقال" },
        { drugId: "osteocare", dose: "قرص واحد مساءً بعد العشاء" },
        { drugId: "gaviscon", dose: "ملعقة كبيرة بعد العشاء وعند الحموضة" }
      ]
    },
    anemia: {
      name: "روشتة أنيميا الحمل",
      advice: "ممنوع الشاي والقهوة واللبن قبل أو بعد كبسولة الحديد بساعتين، مع إعادة تحليل CBC بعد 3 أسابيع ومراجعته عبر التطبيق.",
      items: [
        { drugId: "haemojet", dose: "كبسولة مرتين يومياً بعد الفطار والغداء" },
        { drugId: "folicap", dose: "كبسولة صباحاً يومياً" }
      ]
    },
    htn: {
      name: "روشتة ضغط الحمل",
      advice: "قياس الضغط صباحاً ومساءً وتسجيله فوراً في تبويب «صحتي» بالتطبيق، تقليل الملح والمخللات، والتوجه للمستشفى فوراً عند تجاوز 150/95 أو حدوث صداع وزغللة.",
      items: [
        { drugId: "aldomet", dose: "قرص كل 8 ساعات بانتظام" },
        { drugId: "magne", dose: "قرصين مساءً بعد العشاء" }
      ]
    }
  };

  const TRIMESTER_ADVICE = {
    1: [
      "الانتظام على حمض الفوليك (Folic Acid) يومياً لحماية الجهاز العصبي للبيبي في مرحلة التكوين.",
      "تقسيم الوجبات إلى 5 وجبات صغيرة خفيفة لتقليل غثيان الصباح، مع تجنب الأكلات الدسمة والمسبكة.",
      "الراحة وتجنب المجهود العنيف أو حمل أوزان ثقيلة، مع الالتزام بعمل سونار التأكد من النبض في الأسبوع السابع.",
      "ممنوع تناول أي مسكنات أو مضادات حيوية بدون استشارة د. محمد عبر التطبيق أو العيادة."
    ],
    2: [
      "البدء بانتظام في الكالسيوم والحديد مع الفصل بينهما بساعتين على الأقل لضمان أفضل امتصاص.",
      "إجراء سونار التشوهات التفصيلي (4D Anomaly Scan) بين الأسبوع 20 و22 للاطمئنان الكامل على أعضاء الجنين.",
      "عمل تحليل منحنى السكر (OGTT) في الأسبوع 24 إلى 28 للاطمئنان وعدم وجود سكر حمل خفي.",
      "النوم على الجانب الأيسر لتحسين تدفق الدم والأكسجين للمشيمة وتقليل آلام الظهر."
    ],
    3: [
      "مراقبة حركة البيبي يومياً بعد الأكل — الطبيعي 10 حركات على الأقل خلال 12 ساعة.",
      "تجهيز شنطة الولادة وأوراق التحاليل وفصيلة الدم بداية من الأسبوع 35 لتكوني مستعدة في أي وقت.",
      "المشي الهادئ لمدة 20–30 دقيقة يومياً وتمارين الحوض (إذا فتحها لكِ د. محمد في التطبيق).",
      "الالتزام بزيارة المتابعة الأسبوعية في الشهر التاسع وقياس الضغط بانتظام وتسجيله في خانة «صحتي»."
    ]
  };

  const NINTH_MONTH_EXERCISES = [
    {
      id: "ex-kegel",
      title: "تمارين كيجل لتقوية عضلات قاع الحوض",
      duration: "6 دقائق · يومياً",
      desc: "تساعد على مرونة عضلات الحوض وتقليل التمزق أثناء الولادة الطبيعية وسرعة التعافي بعدها.",
      steps: [
        "اجلسي في وضع مريح مع استقامة الظهر وتنفس هادئ.",
        "شدي عضلات قاع الحوض (كأنك تمنعين تدفق البول) لمدة 5 ثوانٍ مع الاستمرار في التنفس.",
        "استرخي تماماً لمدة 10 ثوانٍ، وكرري التمرين 10 مرات صباحاً ومساءً."
      ]
    },
    {
      id: "ex-squat",
      title: "تمرين القرفصاء الآمن المدعوم (Supported Squat)",
      duration: "8 دقائق · 3 مرات أسبوعياً",
      desc: "يوسّع مخرج الحوض بنسبة تصل إلى 20% ويساعد رأس الجنين على النزول تدريجياً في الحوض.",
      steps: [
        "قفي أمام كرسي ثابت أو حائط مع مباعدة القدمين أوسع قليلاً من عرض الكتفين.",
        "انزلي ببطء مع الحفاظ على استقامة الظهر والارتكاز الخفيف بيديكِ على الكرسي.",
        "اثبتي لمدة 15–20 ثانية مع التنفس العميق ثم انهضي ببطء (5 تكرارات)."
      ]
    },
    {
      id: "ex-breathing",
      title: "تمارين التنفس العميق لتنظيم الطلق وتخفيف الألم",
      duration: "5 دقائق · قبل النوم",
      desc: "تقلل إفراز هرمونات التوتر وتزيد الأكسجين الواصل للرحم والبيبي أثناء انقباضات الولادة.",
      steps: [
        "خذي شهيقاً عميقاً وهادئاً من الأنف على 4 عدات مع امتلاء البطن بالهواء.",
        "أخرجي الزفير ببطء شديد من الفم على 6 عدات مع إرخاء الكتفين والفك.",
        "طبقي هذا الإيقاع مع كل انقباضة طلق لتقليل الإحساس بالألم."
      ]
    },
    {
      id: "ex-ball",
      title: "تمرين الكرة المطاطية (Birthing Ball) لتليين الحوض",
      duration: "10 دقائق · يومياً",
      desc: "يخفف ضغط أسفل الظهر ويساعد الجنين على أخذ الوضعية المثالية للولادة الطبيعية.",
      steps: [
        "اجلسي بثبات على كرة الولادة مع ملامسة قدميكِ للأرض بالكامل.",
        "حركي الحوض في دوائر بطيئة وهادئة مع عقارب الساعة ثم عكسها.",
        "توقفي فوراً إذا شعرتِ بدوخة أو ألم حاد أو نزول مياه."
      ]
    }
  ];

  const EDU_VIDEOS = [
    {
      id: "vid-pos-test",
      title: "ظهور اختبار الحمل الإيجابي: امتى تبدئي المتابعة وعلامات الخطر؟",
      duration: "3:45 د · د. محمد عصام حشيش",
      desc: "ظهور اختبار الحمل الإيجابي بداية رحلة محتاجة متابعة في التوقيت المناسب للاطمئنان على مكان الحمل وتطوره.",
      steps: [
        "عمل سونار التأكد من وجود كيس الحمل داخل الرحم والاطمئنان على النبض في التوقيت المناسب.",
        "الالتزام بحمض الفوليك منذ اليوم الأول وتجنب أي أدوية بدون استشارة الطبيب.",
        "لو فيه ألم شديد أو نزيف مهبلي، لازم تقييم طبي عاجل فوراً بدون انتظار."
      ]
    },
    {
      id: "vid-bleeding",
      title: "نزول دم بين الدورات الشهرية: متى يحتاج كشف وفحوصات؟",
      duration: "4:20 د · د. محمد عصام حشيش",
      desc: "النزيف بين الدورات مش دايماً مجرد لخبطة هرمونات — الأهم نحدد السبب بدقة بدل الافتراض.",
      steps: [
        "قد ينتج عن اضطراب التبويض أو وسائل منع الحمل أو زوائد لحمية في الرحم أو عنق الرحم.",
        "لا تهملي النزيف إذا كان متكرراً، غزيراً، مصحوباً بألم، أو يحدث بعد العلاقة الزوجية.",
        "التشخيص الدقيق بالفحص والسونار يحدد الخطة العلاجية الصحيحة لكل حالة."
      ]
    },
    {
      id: "vid-pcos",
      title: "تكيس المبايض والخصوبة + متى نختار منظار الرحم أو البطن؟",
      duration: "5:30 د · عيادات راديانس",
      desc: "تكيس المبايض مش معناه إن الحمل مستحيل، ومش كل مشكلة في الرحم محتاجة نفس الإجراء.",
      steps: [
        "كل حالة تكيس مبايض لها تقييم وخطة مخصصة حسب التبويض وباقي عوامل الخصوبة.",
        "اختيار منظار الرحم أو منظار البطن يتحدد بدقة حسب التشخيص والمشكلة الموجودة.",
        "للحجز في فرع التجمع الثالث أو مدينتي أو الشهداء تواصلي عبر واتساب 01060507859."
      ]
    },
    {
      id: "vid-pelvic",
      title: "هبوط أعضاء الحوض والشعور بثقل: الأعراض وتمارين التقوية",
      duration: "4:50 د · د. محمد عصام حشيش",
      desc: "لو بتحسي بثقل في منطقة الحوض خصوصاً بعد الوقوف الطويل، دي حالة لها حلول طبية وتمارين فعالة.",
      steps: [
        "من أهم الأعراض: إحساس بضغط في الحوض أو صعوبة التحكم في البول خاصة بعد تكرار الولادات.",
        "لا تعتبري الشعور بالثقل أمراً طبيعياً لازم تتعايشي معاه — التشخيص المبكر يسهل العلاج.",
        "خيارات العلاج تشمل تمارين تقوية عضلات قاع الحوض أو وسائل داعمة أو تدخل جراحي عند الحاجة."
      ]
    }
  ];

  // ------------------------------------------------------------------------
  // 2. CENTRALIZED LIVE-SYNCED APPLICATION STATE
  // ------------------------------------------------------------------------
  const state = {
    currentView: "landing", // landing | patient | doctor
    doctorTab: "clinic",    // clinic | alerts | patients | staff
    doctorTheme: "dark",    // dark | light
    patientTab: "home",     // home | health | labs | chat | profile
    patientActiveTrimester: 3,
    patientUploadCat: "lab",
    patientFolderFilter: "all",
    patientCycleMode: "regular",
    patientRating: 5,
    activeReviewIndex: 0,
    pendingUploadDataUrl: null,
    pendingBookingReceipt: null,

    activePatientId: "noor",      // Synced patient in View 2 (Always Noor by default)
    selectedDoctorPatientId: "noor", // Currently open clinical file in View 3

    unreadPatientNotifs: 0,
    unreadPatientChat: 0,
    alertMode: "manual", // manual | auto

    announcement: {
      text: "إعلان العيادة: مواعيد عيادة التجمع الثالث الاثنين 5 م، ومدينتي (راديانس) الأحد 3 م، والشهداء السبت 1–5 م والخميس 5 م. واتساب الحجز: 01060507859.",
      time: "منذ 15 دقيقة"
    },

    reviews: [
      {
        name: "يمنى الشريف (Yomna El Sherif)",
        tag: "توصية حقيقية · فيسبوك",
        stars: 5,
        date: "صفحة د. محمد حشيش الرسمية",
        text: "مستوى عالي جداً في التعامل مع المرضى، اهتمام بالتفاصيل وراحة نفسية كبيرة في المتابعة."
      },
      {
        name: "سلمى طارق النجار",
        tag: "ولادة طبيعية · التجمع الثالث",
        stars: 5,
        date: "نوفمبر 2026",
        text: "بجد د. محمد عصام حشيش مش مجرد دكتور شاطر، ده بيطمنك في كل لحظة. تمارين الشهر التاسع اللي فتحهالي على التطبيق فرقت معايا جداً وربنا رزقني بولادة طبيعية سهلة وآمنة الحمد لله."
      },
      {
        name: "ياسمين عادل رشدي",
        tag: "متابعة سكر حمل · مدينتي",
        stars: 5,
        date: "أكتوبر 2026",
        text: "كان عندي سكر حمل وكنت مرعوبة جداً، بس فكرة جدول السكر في التطبيق اللي بيوصل للدكتور على طول خلتني دايماً مطمنة. أول ما قراءة عليت بعتلي فوراً وظبطنا الجرعة وولدت بنوتي بخير."
      },
      {
        name: "دينا أشرف منصور",
        tag: "متابعة ضغط حمل · الشهداء",
        stars: 5,
        date: "سبتمبر 2026",
        text: "في الشهر الثامن ضغطي علي فجأة وسجلته في التطبيق، دكتور محمد تواصل معايا فوراً على خط الطوارئ ووجهني للمستشفى ولحقنا تسمم الحمل بدري. ربنا يباركله في علمه ووقته."
      },
      {
        name: "رضوى محمد عبد العزيز",
        tag: "تأخر إنجاب ومتابعة حمل",
        stars: 5,
        date: "أغسطس 2026",
        text: "بعد فترة متابعة لتكيس المبايض وتنظيم التبويض مع د. محمد في عيادات راديانس، ربنا أكرمني بالحمل وبقيت أتابع كل تفصيلة وتحليل على التطبيق بكل سهولة واطمئنان."
      }
    ],

    onlinePatients: [
      { id: "noor", name: "نور أحمد منصور", activity: "تتصفح الرئيسية · أسبوع 36", ago: "متصلة الآن" },
      { id: "sara", name: "سارة محمود العطار", activity: "تسجل قراءة السكر الفاطر", ago: "منذ دقيقة" },
      { id: "menna", name: "منة الله طارق", activity: "ترفع صورة تحليل CBC", ago: "منذ 3 دقائق" },
      { id: "heba", name: "هبة السيد فتحي", activity: "تراجع موعد القيصرية", ago: "منذ 4 دقائق" }
    ],

    patients: [
      {
        id: "noor",
        name: "نور أحمد منصور",
        firstName: "نور",
        dob: "1997-04-14",
        marriageDate: "2022-09-10",
        children: "علي (3 سنوات)",
        job: "مهندسة معمارية",
        address: "مدينتي، مجموعة B8، القاهرة الجديدة",
        phone: "01094521830",
        husband: { name: "كريم محمود حسن", age: "32", job: "مدير مبيعات", phone: "01015839420" },
        extraHusbands: [],
        queueStatus: "in_room", // in_room | waiting | done
        visitType: "متابعة حمل · شهر 9",
        feePaid: "اتدفع 350 ج.م",
        bloodType: "O+",
        allergies: ["بنسلين (Penicillin)", "سلفا (Sulfa)"],
        gpa: "G2 P1+0",
        lmp: "2026-04-18",
        edd: "2027-01-23",
        eddAr: "23 يناير 2027",
        gestWeeks: 36,
        gestDays: 2,
        daysLeft: 28,
        deliveryPlan: "ولادة طبيعية مخطط لها",
        exercisesUnlocked: true,
        medicalHistory: "أنيميا خفيفة (Hb 10.8)، لا يوجد ضغط أو سكر مزمن.",
        surgicalHistory: "ولادة طبيعية سابقة 2023 بدون مضاعفات.",
        ultrasound: "جنين مفرد حي · وضع الرأس لأسفل (Cephalic) · نبض الجنين 144 ن/د · الوزن التقديري EFW 2.65 كجم · السائل الأمنيوسي طبيعي (AFI 13 cm) · المشيمة أمامية عالية Grade II.",
        visitNotes: "ملاحظة سرية للعيادة: عنق الرحم مقفول ولين جزئياً، الرأس بدأت تنزل في الحوض. تم فتح تمارين الشهر التاسع للمريضة، والمتابعة بعد أسبوع مع إعادة تحليل الهيموجلوبين.",
        vitals: { sys: 122, dia: 78, weight: 74.5, pulse: 84, fastSugar: 88, postSugar: 118 },
        periodTracker: { lastDate: "2026-12-02", cycleLength: 28 },
        vitalsHistory: [
          { id: "vh1", date: "اليوم 10:30 ص", sys: 122, dia: 78, fast: 88, post: 118, abnormal: false },
          { id: "vh2", date: "24 ديسمبر", sys: 128, dia: 82, fast: 92, post: 126, abnormal: false },
          { id: "vh3", date: "21 ديسمبر", sys: 146, dia: 94, fast: 95, post: 134, abnormal: true },
          { id: "vh4", date: "17 ديسمبر", sys: 118, dia: 76, fast: 86, post: 115, abnormal: false }
        ],
        labs: [
          {
            id: "lab-cbc-1",
            category: "lab",
            title: "صورة دم كاملة (CBC)",
            detectedType: "CBC · صورة دم كاملة",
            date: "23 ديسمبر 2026",
            imageKept: true,
            sizeMb: "2.4 MB",
            metrics: [
              { name: "الهيموجلوبين (Hb)", current: "10.8 g/dL", previous: "11.5 g/dL", trend: "↓ انخفاض 0.7 عن الشهر السابق", abnormal: true },
              { name: "كرات الدم البيضاء (WBC)", current: "8.9 ×10³", previous: "8.4 ×10³", trend: "طبيعي للحمل", abnormal: false },
              { name: "الصفائح الدموية (Platelets)", current: "245 ×10³", previous: "260 ×10³", trend: "معدل آمن ومستقر", abnormal: false }
            ]
          },
          {
            id: "lab-kidney-1",
            category: "lab",
            title: "وظائف كلى وزلال بول (Kidney Function)",
            detectedType: "Kidney Function · وظائف كلى",
            date: "18 ديسمبر 2026",
            imageKept: true,
            sizeMb: "1.8 MB",
            metrics: [
              { name: "الكرياتينين (Creatinine)", current: "0.62 mg/dL", previous: "0.60 mg/dL", trend: "طبيعي تماماً", abnormal: false },
              { name: "حمض البوليك (Uric Acid)", current: "4.1 mg/dL", previous: "3.9 mg/dL", trend: "في المعدل الآمن", abnormal: false },
              { name: "زلال البول (Urine Albumin)", current: "Nil (سلبي)", previous: "Nil", trend: "لا يوجد زلال", abnormal: false }
            ]
          },
          {
            id: "lab-us-1",
            category: "ultrasound",
            title: "سونار رباعي الأبعاد والدوبلر — أسبوع 35",
            detectedType: "Ultrasound · سونار 4D",
            date: "19 ديسمبر 2026",
            imageKept: true,
            sizeMb: "3.1 MB",
            metrics: [
              { name: "الوزن التقديري (EFW)", current: "2.52 kg", previous: "2.10 kg", trend: "نمو ممتاز للجنين", abnormal: false },
              { name: "نبض الجنين (FHR)", current: "144 bpm", previous: "148 bpm", trend: "منتظم وطبيعي", abnormal: false }
            ]
          },
          {
            id: "lab-rep-1",
            category: "report",
            title: "تقرير فحص وظائف الكبد (Liver Function)",
            detectedType: "Liver Function · وظائف كبد",
            date: "10 ديسمبر 2026",
            imageKept: true,
            sizeMb: "1.5 MB",
            metrics: [
              { name: "إنزيم الكبد ALT (SGPT)", current: "19 U/L", previous: "21 U/L", trend: "طبيعي", abnormal: false },
              { name: "إنزيم الكبد AST (SGOT)", current: "18 U/L", previous: "20 U/L", trend: "طبيعي", abnormal: false }
            ]
          }
        ],
        rx: {
          advice: "شرب 3 لتر مياه يومياً، الالتزام بالحديد بعيداً عن الشاي واللبن، ومتابعة حركة البيبي والضغط يومياً في التطبيق.",
          followUp: "2027-01-02",
          items: [
            { drugId: "feroglobin", en: "Feroglobin B12 Capsules", price: 112, dose: "كبسولة واحدة يومياً بعد الغداء مع عصير برتقال لمدة شهر" },
            { drugId: "osteocare", en: "Osteocare Tablets", price: 128, dose: "قرص واحد مساءً بعد العشاء يومياً" }
          ]
        },
        chat: [
          {
            id: "m1",
            sender: "doctor",
            text: "كل سنة وإنتِ طيبة يا نور 🌸 ربنا يقومك بالسلامة ويبارك لك في البيبي، لو محتاجة أي استفسار قبل موعدك الجاي ابعتيلي هنا في أي وقت — د. محمد حشيش",
            time: "أمس 6:15 م",
            isUrgent: false
          },
          {
            id: "m2",
            sender: "patient",
            text: "وإنت طيب يا دكتور محمد ربنا يخليك 💛 أنا رفعت تحليل صورة الدم الجديدة، الهيموجلوبين طلع 10.8 هل أزود جرعة الحديد؟",
            time: "أمس 8:40 م",
            isUrgent: false
          },
          {
            id: "m3",
            sender: "doctor",
            text: "اطمني يا نور، شفت التحليل والمقارنة على ملفك. هنمشي على كبسولة فيروجلوبين بعد الغداء يومياً مع عصير برتقال وهنعيده كمان أسبوعين، وكمان فتحتلك تمارين الشهر التاسع في الصفحة الرئيسية ✨",
            time: "اليوم 9:10 ص",
            isUrgent: false
          }
        ]
      },
      {
        id: "sara",
        name: "سارة محمود العطار",
        firstName: "سارة",
        dob: "1993-08-22",
        marriageDate: "2019-06-15",
        children: "آدم (5 سنوات)، ليلى (3 سنوات)",
        job: "صيدلانية",
        address: "التجمع الثالث، القاهرة الجديدة",
        phone: "01223948112",
        husband: { name: "أحمد العطار", age: "36", job: "مهندس مدني", phone: "01224109822" },
        extraHusbands: [],
        queueStatus: "waiting",
        visitType: "متابعة سكر حمل",
        feePaid: "اتدفع 350 ج.م",
        bloodType: "A+",
        allergies: [],
        gpa: "G3 P2+0",
        lmp: "2026-05-16",
        edd: "2027-02-20",
        eddAr: "20 فبراير 2027",
        gestWeeks: 32,
        gestDays: 1,
        daysLeft: 56,
        deliveryPlan: "متابعة سكر حمل — القرار في الأسبوع 37",
        exercisesUnlocked: false,
        medicalHistory: "سكر حمل (GDM) مشخص في الأسبوع 26 — تحت نظام غذائي وميتفورمين.",
        surgicalHistory: "قيصريتان سابقتان (2021، 2023).",
        ultrasound: "جنين مفرد · EFW 2.05 كجم (نسبة 78%) · السائل الأمنيوسي AFI 16.5 cm · نبض 148 ن/د.",
        visitNotes: "قراءات السكر الفاطر الأخيرة تميل للارتفاع (162 mg/dL)، يرجى مراجعة النظام الغذائي وإضافة قياس قبل النوم.",
        vitals: { sys: 126, dia: 80, weight: 81, pulse: 86, fastSugar: 112, postSugar: 162 },
        periodTracker: { lastDate: "2026-05-16", cycleLength: 29 },
        vitalsHistory: [
          { id: "sv1", date: "اليوم 09:45 ص", sys: 126, dia: 80, fast: 112, post: 162, abnormal: true }
        ],
        labs: [
          {
            id: "lab-sara-1",
            category: "lab",
            title: "سكر تراكمي ووظائف كلى (HbA1c)",
            detectedType: "HbA1c · سكر تراكمي",
            date: "22 ديسمبر 2026",
            imageKept: true,
            sizeMb: "1.9 MB",
            metrics: [
              { name: "السكر التراكمي (HbA1c)", current: "6.4%", previous: "5.8%", trend: "↑ ارتفاع يحتاج متابعة", abnormal: true },
              { name: "سكر صائم", current: "112 mg/dL", previous: "96 mg/dL", trend: "أعلى من الحد (100)", abnormal: true }
            ]
          }
        ],
        rx: {
          advice: "قياس السكر صائم وبعد ساعتين من كل وجبة وتسجيله في التطبيق، مع تقليل النشويات المسائية.",
          followUp: "2027-01-01",
          items: [
            { drugId: "osteocare", en: "Osteocare Tablets", price: 128, dose: "قرص يومياً بعد العشاء" },
            { drugId: "omega3", en: "Omega-3 Plus Capsules", price: 96, dose: "كبسولة واحدة بعد الغداء" }
          ]
        },
        chat: []
      },
      {
        id: "heba",
        name: "هبة السيد فتحي",
        firstName: "هبة",
        dob: "1995-01-30",
        marriageDate: "2021-11-04",
        children: "يوسف (3 سنوات)",
        job: "مدرسة لغة إنجليزية",
        address: "مركز الشهداء، المنوفية",
        phone: "01118429031",
        husband: { name: "مصطفى فتحي", age: "34", job: "محاسب قانوني", phone: "01119042155" },
        extraHusbands: [],
        queueStatus: "waiting",
        visitType: "تحديد موعد قيصرية",
        feePaid: "اتدفع 350 ج.م",
        bloodType: "B+",
        allergies: ["أسبرين (Aspirin)"],
        gpa: "G2 P1+0",
        lmp: "2026-04-11",
        edd: "2027-01-16",
        eddAr: "16 يناير 2027",
        gestWeeks: 37,
        gestDays: 3,
        daysLeft: 21,
        deliveryPlan: "ولادة قيصرية مقررة (تمارين الولادة مقفولة)",
        exercisesUnlocked: false,
        medicalHistory: "لا توجد أمراض مزمنة.",
        surgicalHistory: "قيصرية سابقة 2023 + استئصال زائدة 2016.",
        ultrasound: "وضع الجنين مقعدي (Breech) · نبض 140 ن/د · EFW 3.05 كجم · سُمك جرح القيصرية السابقة 3.4 ملم.",
        visitNotes: "تم الاتفاق على قيصرية اختيارية في الأسبوع 38+4 (10 يناير). تم إغلاق تمارين الولادة الطبيعية لأن الحالة قيصرية مقررة.",
        vitals: { sys: 118, dia: 74, weight: 76, pulse: 80, fastSugar: 84, postSugar: 110 },
        periodTracker: { lastDate: "2026-04-11", cycleLength: 28 },
        vitalsHistory: [
          { id: "hv1", date: "22 ديسمبر", sys: 118, dia: 74, fast: 84, post: 110, abnormal: false }
        ],
        labs: [
          {
            id: "lab-heba-1",
            category: "lab",
            title: "تحاليل تجهيز القيصرية (CBC + PT/INR)",
            detectedType: "CBC & Coagulation",
            date: "24 ديسمبر 2026",
            imageKept: true,
            sizeMb: "2.1 MB",
            metrics: [
              { name: "الهيموجلوبين (Hb)", current: "11.9 g/dL", previous: "11.6 g/dL", trend: "↑ تحسن ممتاز", abnormal: false },
              { name: "السيولة (INR)", current: "1.02", previous: "1.00", trend: "جاهز للعملية", abnormal: false }
            ]
          }
        ],
        rx: {
          advice: "الاستمرار على الفيتامينات، صيام 8 ساعات قبل موعد القيصرية المحدد يوم 10 يناير.",
          followUp: "2027-01-05",
          items: [
            { drugId: "feroglobin", en: "Feroglobin B12 Capsules", price: 112, dose: "كبسولة يومياً بعد الغداء" }
          ]
        },
        chat: []
      },
      {
        id: "yasmin",
        name: "ياسمين عادل رشدي",
        firstName: "ياسمين",
        dob: "1991-11-12",
        marriageDate: "2018-04-20",
        children: "مريم (6 سنوات)",
        job: "مصممة جرافيك",
        address: "الرحاب، القاهرة الجديدة",
        phone: "01006541299",
        husband: { name: "شريف رشدي", age: "38", job: "مدير بنك", phone: "01007782311" },
        extraHusbands: [],
        queueStatus: "waiting",
        visitType: "متابعة ضغط حمل",
        feePaid: "اتدفع 350 ج.م",
        bloodType: "AB+",
        allergies: [],
        gpa: "G2 P1+0",
        lmp: "2026-04-04",
        edd: "2027-01-09",
        eddAr: "9 يناير 2027",
        gestWeeks: 38,
        gestDays: 0,
        daysLeft: 14,
        deliveryPlan: "ولادة طبيعية تحت مراقبة الضغط",
        exercisesUnlocked: true,
        medicalHistory: "ارتفاع ضغط الحمل (Gestational HTN) منذ الأسبوع 30 — منتظمة على ألدوميت.",
        surgicalHistory: "لا يوجد.",
        ultrasound: "جنين مفرد · وضع الرأس لأسفل · دوبلر الشريان السري طبيعي · EFW 3.15 كجم.",
        visitNotes: "مريضة منتظمة على Aldomet 250mg TDS. آخر قراءة ضغط في التطبيق 148/94، تحتاج تقييم زلال بول عاجل.",
        vitals: { sys: 148, dia: 94, weight: 82, pulse: 90, fastSugar: 90, postSugar: 120 },
        periodTracker: { lastDate: "2026-04-04", cycleLength: 28 },
        vitalsHistory: [
          { id: "yv1", date: "اليوم 08:20 ص", sys: 148, dia: 94, fast: 90, post: 120, abnormal: true }
        ],
        labs: [
          {
            id: "lab-yasmin-1",
            category: "lab",
            title: "وظائف كبد وكلى وزلال (Pre-eclampsia Profile)",
            detectedType: "Kidney & Liver Profile",
            date: "23 ديسمبر 2026",
            imageKept: true,
            sizeMb: "2.0 MB",
            metrics: [
              { name: "زلال البول (Albumin)", current: "Trace (+)", previous: "Nil", trend: "يحتاج متابعة ضغط دقيقة", abnormal: true },
              { name: "الصفائح (Platelets)", current: "212 ×10³", previous: "230 ×10³", trend: "في المعدل الآمن", abnormal: false }
            ]
          }
        ],
        rx: {
          advice: "قياس الضغط كل 6 ساعات والتوجه للمستشفى فوراً عند تجاوز 150/95 أو صداع شديد.",
          followUp: "2026-12-29",
          items: [
            { drugId: "aldomet", en: "Aldomet 250mg Tablets", price: 68, dose: "قرص كل 8 ساعات بانتظام" },
            { drugId: "magne", en: "Magne-B6 Tablets", price: 118, dose: "قرصين مساءً" }
          ]
        },
        chat: []
      },
      {
        id: "menna",
        name: "منة الله طارق حسن",
        firstName: "منة الله",
        dob: "1999-06-05",
        marriageDate: "2024-08-01",
        children: "لا يوجد (بكرية)",
        job: "طبيبة أسنان",
        address: "حدائق القبة، القاهرة",
        phone: "01552389012",
        husband: { name: "عمر طارق", age: "30", job: "طبيب عظام", phone: "01559012443" },
        extraHusbands: [],
        queueStatus: "waiting",
        visitType: "متابعة شهر سادس",
        feePaid: "اتدفع 350 ج.م",
        bloodType: "O-",
        allergies: [],
        gpa: "G1 P0+0",
        lmp: "2026-07-11",
        edd: "2027-04-17",
        eddAr: "17 أبريل 2027",
        gestWeeks: 24,
        gestDays: 0,
        daysLeft: 112,
        deliveryPlan: "لم يحدد بعد (الشهر السادس)",
        exercisesUnlocked: false,
        medicalHistory: "فصيلة دم سالبة (Rh Negative) — تحتاج حقنة Anti-D في الأسبوع 28.",
        surgicalHistory: "لا يوجد.",
        ultrasound: "سونار تفصيلي 4D سليم تماماً · نبض 152 ن/د · طول عنق الرحم 38 ملم.",
        visitNotes: "تذكير هام: تحضير حقنة Rhogam (Anti-D) في الأسبوع 28 وعمل تحليل OGTT الأسبوع القادم.",
        vitals: { sys: 112, dia: 72, weight: 65, pulse: 78, fastSugar: 82, postSugar: 108 },
        periodTracker: { lastDate: "2026-07-11", cycleLength: 28 },
        vitalsHistory: [],
        labs: [],
        rx: {
          advice: "عمل تحليل منحنى السكر OGTT الأسبوع القادم وإرساله على التطبيق.",
          followUp: "2027-01-16",
          items: [
            { drugId: "haemojet", en: "Haemojet Capsules", price: 88, dose: "كبسولة يومياً بعد الغداء" },
            { drugId: "osteocare", en: "Osteocare Tablets", price: 128, dose: "قرص مساءً بعد العشاء" }
          ]
        },
        chat: []
      },
      {
        id: "reem",
        name: "ريم حسام الدين",
        firstName: "ريم",
        dob: "1996-02-19",
        marriageDate: "2023-05-12",
        children: "لا يوجد",
        job: "محاسبة",
        address: "التجمع الخامس، القاهرة الجديدة",
        phone: "01067123409",
        husband: { name: "خالد حسام", age: "33", job: "مهندس برمجيات", phone: "01068112200" },
        extraHusbands: [],
        queueStatus: "done",
        visitType: "كشف متابعة مبكرة",
        feePaid: "اتدفع 400 ج.م",
        bloodType: "A-",
        allergies: [],
        gpa: "G2 P0+1",
        lmp: "2026-09-19",
        edd: "2027-06-26",
        eddAr: "26 يونيو 2027",
        gestWeeks: 14,
        gestDays: 0,
        daysLeft: 182,
        deliveryPlan: "متابعة مبكرة مع مثبتات",
        exercisesUnlocked: false,
        medicalHistory: "إجهاض سابق في الأسبوع 8 (2024).",
        surgicalHistory: "لا يوجد.",
        ultrasound: "جنين حي مطابق للأسبوع 14 · NT طبيعي 1.3 ملم · نبض 156 ن/د.",
        visitNotes: "الحمد لله تخطت الثلث الأول بأمان، تقليل جرعة المثبت تدريجياً وإضافة أسبوسيد 75.",
        vitals: { sys: 115, dia: 75, weight: 63, pulse: 82, fastSugar: 85, postSugar: 112 },
        periodTracker: { lastDate: "2026-09-19", cycleLength: 30 },
        vitalsHistory: [],
        labs: [],
        rx: {
          advice: "الراحة النسبية والالتزام بالأسبوسيد وحمض الفوليك.",
          followUp: "2027-01-20",
          items: [
            { drugId: "aspocid", en: "Aspocid 75mg Chewable", price: 24, dose: "قرصين مساءً بعد العشاء" },
            { drugId: "prontogest", en: "Prontogest 400mg Supp.", price: 245, dose: "لبوسة مساءً قبل النوم" }
          ]
        },
        chat: []
      }
    ],

    alerts: [
      {
        id: "al-1",
        patientId: "yasmin",
        patientName: "ياسمين عادل رشدي",
        detail: "ضغط مرتفع: 148/94 mmHg (الحد الطبيعي ≤ 140/90)",
        time: "اليوم 08:20 ص",
        sent: false,
        severity: "high"
      },
      {
        id: "al-2",
        patientId: "sara",
        patientName: "سارة محمود العطار",
        detail: "سكر صائم 112 · فاطر 162 mg/dL (الحد ≤ 100 / 140)",
        time: "اليوم 09:45 ص",
        sent: false,
        severity: "high"
      }
    ],

    staff: [
      {
        id: "st-1",
        name: "أ. يارا سامي",
        role: "سكرتيرة الاستقبال والحجوزات",
        username: "yara.reception",
        perms: {
          bookings: true,
          editBasic: true,
          uploadLabs: true,
          printRx: true,
          blockClinicalNotes: true
        }
      },
      {
        id: "st-2",
        name: "أ. منة عبد الرحمن",
        role: "مساعدة العيادة والمتابعة",
        username: "menna.assist",
        perms: {
          bookings: true,
          editBasic: false,
          uploadLabs: true,
          printRx: false,
          blockClinicalNotes: true
        }
      }
    ]
  };

  // ------------------------------------------------------------------------
  // 3. UTILITIES
  // ------------------------------------------------------------------------
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function calcAgeFromDob(dobStr) {
    if (!dobStr) return "—";
    const dob = new Date(dobStr);
    if (isNaN(dob.getTime())) return "—";
    const now = new Date("2026-12-26");
    let age = now.getFullYear() - dob.getFullYear();
    const m = now.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && now.getDate() < dob.getDate())) age--;
    return `${age} سنة`;
  }

  function formatTimeNow() {
    const d = new Date();
    let h = d.getHours();
    const m = String(d.getMinutes()).padStart(2, "0");
    const period = h >= 12 ? "م" : "ص";
    h = h % 12 || 12;
    return `الآن ${h}:${m} ${period}`;
  }

  function formatArabicDate(dateObj) {
    const months = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
    return `${dateObj.getDate()} ${months[dateObj.getMonth()]} ${dateObj.getFullYear()}`;
  }

  function getActivePatient() {
    return state.patients.find((p) => p.id === state.activePatientId) || state.patients[0];
  }

  function getSelectedDoctorPatient() {
    return state.patients.find((p) => p.id === state.selectedDoctorPatientId) || state.patients[0];
  }

  function showToast(message, tone = "default") {
    const stack = $("#toast-stack");
    if (!stack) return;
    const el = document.createElement("div");
    el.className = `toast-item ${tone === "ok" ? "is-ok" : tone === "danger" ? "is-danger" : ""}`;
    el.textContent = message;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      el.style.transition = "all 220ms ease";
      setTimeout(() => el.remove(), 240);
    }, 3600);
  }

  function copyToClipboard(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    showToast(`تم نسخ ${label}: ${text}`, "ok");
  }

  // ------------------------------------------------------------------------
  // 4. VIEW & TAB NAVIGATION
  // ------------------------------------------------------------------------
  function switchView(viewName) {
    state.currentView = viewName;
    $$(".view-panel").forEach((panel) => {
      panel.classList.toggle("is-active", panel.id === `view-${viewName}`);
    });
    $$(".demo-tab").forEach((btn) => {
      const active = btn.dataset.switchView === viewName;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    if (viewName === "patient") {
      state.unreadPatientNotifs = 0;
      renderPatientApp();
    } else if (viewName === "doctor") {
      renderDoctorDashboard();
    } else if (viewName === "landing") {
      renderLandingReviews();
    }
    renderSwitcherBadges();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function switchPatientTab(tabName) {
    state.patientTab = tabName;
    $$("[data-ptab-panel]").forEach((p) => p.classList.toggle("is-active", p.dataset.ptabPanel === tabName));
    $$(".p-nav-btn").forEach((b) => b.classList.toggle("is-active", b.dataset.ptab === tabName));
    if (tabName === "chat") {
      state.unreadPatientChat = 0;
      renderPatientChat();
      renderSwitcherBadges();
    }
    const screen = $("#patient-phone-screen");
    if (screen) screen.scrollTop = 0;
  }

  function switchDoctorTab(tabName) {
    state.doctorTab = tabName;
    const order = ["clinic", "alerts", "patients", "staff"];
    const idx = Math.max(0, order.indexOf(tabName));
    const slideTrack = $("#wasl-slide-top");
    if (slideTrack) slideTrack.style.setProperty("--k", String(idx));

    $$("[data-dtab-panel]").forEach((p) => p.classList.toggle("is-active", p.dataset.dtabPanel === tabName));
    $$(".wasl-nav-tab").forEach((b) => b.classList.toggle("is-active", b.dataset.dtab === tabName));
    renderDoctorDashboard();
  }

  function renderSwitcherBadges() {
    const p = getActivePatient();
    const syncPill = $("#switcher-active-patient");
    if (syncPill) syncPill.textContent = `المريضة النشطة: ${p.firstName} ${p.name.split(" ")[1] || ""} (أسبوع ${p.gestWeeks})`;

    const pBadge = $("#badge-patient-view");
    if (pBadge) {
      pBadge.textContent = String(state.unreadPatientNotifs);
      pBadge.classList.toggle("is-hidden", state.unreadPatientNotifs <= 0);
    }

    const chatBadge = $("#p-chat-unread-badge");
    if (chatBadge) {
      chatBadge.textContent = String(state.unreadPatientChat);
      chatBadge.classList.toggle("is-hidden", state.unreadPatientChat <= 0);
    }

    const unreadAlerts = state.alerts.filter((a) => !a.sent).length;
    const dBadge = $("#badge-doctor-view");
    const tabDot = $("#wasl-alerts-dot");
    const bellCount = $("#wasl-bell-count");

    [dBadge, tabDot, bellCount].forEach((el) => {
      if (!el) return;
      el.textContent = String(unreadAlerts);
      el.classList.toggle("is-hidden", unreadAlerts <= 0);
    });
  }

  // ------------------------------------------------------------------------
  // 5. VIEW 1 RENDERER & ALTHEA ANIMATIONS (Stacked Review Deck + Scroll Blur)
  // ------------------------------------------------------------------------
  function renderLandingReviews() {
    const grid = $("#landing-reviews-grid");
    const counter = $("#althea-review-counter");
    if (!grid || !state.reviews.length) return;
    const total = state.reviews.length;
    const active = ((state.activeReviewIndex % total) + total) % total;
    state.activeReviewIndex = active;
    if (counter) counter.textContent = `${active + 1} / ${total}`;

    grid.innerHTML = state.reviews
      .map((r, idx) => {
        const diff = (idx - active + total) % total;
        const posClass = diff === 0 ? "is-front" : diff === 1 ? "is-next" : diff === 2 ? "is-back" : "";
        return `
          <article class="althea-deck-card ${posClass}" data-deck-idx="${idx}">
            <p class="althea-deck-quote">«${escapeHtml(r.text)}»</p>
            <div class="althea-deck-foot">
              <div>
                <strong>— ${escapeHtml(r.name)}</strong>
                <span>${escapeHtml(r.date)}</span>
              </div>
              <span class="althea-deck-tag">${escapeHtml(r.tag)}</span>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function initAltheaAnimations() {
    // 1. Prepare scroll-scrubbed blur-to-focus quote words
    const quoteEl = $("#althea-blur-quote");
    let words = [];
    if (quoteEl && !quoteEl.dataset.prepared) {
      const raw = quoteEl.textContent.trim();
      quoteEl.innerHTML = raw
        .split(/\s+/)
        .map((w) => `<span class="blur-word">${escapeHtml(w)}</span>`)
        .join(" ");
      quoteEl.dataset.prepared = "1";
    }
    if (quoteEl) words = $$(".blur-word", quoteEl);

    const updateBlurQuote = () => {
      if (!quoteEl || !words.length || state.currentView !== "landing") return;
      const rect = quoteEl.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // Progress from 0 (entering bottom) to 1 (centered/upper viewport)
      const progress = Math.max(0, Math.min(1, (vh * 0.88 - rect.top) / (vh * 0.62 + rect.height * 0.45)));
      const clearCount = Math.round(progress * words.length);
      words.forEach((w, i) => w.classList.toggle("is-clear", i < clearCount));
    };

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        updateBlurQuote();
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    updateBlurQuote();

    // 2. Smooth blur-up IntersectionObserver for .reveal-up elements
    const revealEls = $$(".reveal-up");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
      );
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }
    // Ensure above-the-fold hero reveals immediately with gentle stagger
    $$(".althea-hero .reveal-up").forEach((el, idx) => {
      setTimeout(() => el.classList.add("is-visible"), 60 + idx * 90);
    });
  }

  // ------------------------------------------------------------------------
  // 6. VIEW 2 RENDERERS (Patient Mobile App — Synced Live with Noor)
  // ------------------------------------------------------------------------
  function renderPatientApp() {
    const p = getActivePatient();

    // Greeting & Pregnancy Hero
    const greet = $("#p-greeting-title");
    if (greet) greet.textContent = `أهلاً ${p.firstName} 💛`;
    const weekPill = $("#p-week-pill");
    if (weekPill) weekPill.textContent = `الأسبوع ${p.gestWeeks} · الشهر التاسع`;
    const daysLeft = $("#p-days-left");
    if (daysLeft) daysLeft.textContent = `${p.daysLeft} يوم`;
    const eddDate = $("#p-edd-date");
    if (eddDate) eddDate.textContent = p.eddAr;
    const pct = Math.min(100, Math.round((p.gestWeeks / 40) * 100));
    const pctEl = $("#p-preg-percent");
    if (pctEl) pctEl.textContent = `${pct}% مكتمل`;
    const fillEl = $("#p-preg-progress-fill");
    if (fillEl) fillEl.style.width = `${pct}%`;

    // Announcement Banner
    const annText = $("#p-announcement-text");
    const annTime = $("#p-announcement-time");
    if (annText) annText.textContent = state.announcement.text;
    if (annTime) annTime.textContent = state.announcement.time;

    // 9th-Month Delivery Exercises Card (Visible ONLY when unlocked by Doctor)
    const exCard = $("#p-exercises-card");
    const exList = $("#p-exercises-list");
    if (exCard && exList) {
      exCard.classList.toggle("is-hidden", !p.exercisesUnlocked);
      if (p.exercisesUnlocked) {
        exList.innerHTML = NINTH_MONTH_EXERCISES.map(
          (ex) => `
          <button type="button" class="p-exercise-item" data-play-video="${ex.id}" data-video-group="exercise">
            <span class="p-play-circle" aria-hidden="true">▶</span>
            <div>
              <strong>${escapeHtml(ex.title)}</strong>
              <small>${escapeHtml(ex.duration)}</small>
            </div>
          </button>
        `
        ).join("");
      }
    }

    // Trimester Advice
    renderTrimesterAdvice();

    // Tab 2: Health (Vitals Table + Period Tracker)
    renderPatientVitalsTable();
    renderPeriodTracker();

    // Tab 3: Labs & Smart OCR
    renderPatientLabs();

    // Tab 4: Chat
    renderPatientChat();

    // Tab 5: Profile & Edu Videos
    renderPatientProfile();
    renderEduVideos();
  }

  function renderTrimesterAdvice() {
    const list = $("#p-trimester-list");
    if (!list) return;
    $$("[data-trimester]").forEach((b) => {
      b.classList.toggle("is-active", Number(b.dataset.trimester) === state.patientActiveTrimester);
    });
    const tips = TRIMESTER_ADVICE[state.patientActiveTrimester] || TRIMESTER_ADVICE[3];
    list.innerHTML = tips
      .map((t) => `<li><span class="p-advice-dot">•</span><span>${escapeHtml(t)}</span></li>`)
      .join("");
  }

  function renderPatientVitalsTable() {
    const p = getActivePatient();
    const tbody = $("#p-vitals-tbody");
    const countEl = $("#p-readings-count");
    if (!tbody) return;
    if (countEl) countEl.textContent = `${p.vitalsHistory.length} قراءات`;

    tbody.innerHTML = p.vitalsHistory
      .map(
        (r) => `
        <tr class="${r.abnormal ? "is-abnormal" : ""}">
          <td>${escapeHtml(r.date)}</td>
          <td dir="ltr">${r.sys && r.dia ? `${r.sys}/${r.dia}` : "—"}</td>
          <td>${r.fast || "—"}</td>
          <td>${r.post || "—"}</td>
          <td><span class="p-status-pill ${r.abnormal ? "is-high" : "is-ok"}">${r.abnormal ? "مرتفع ⚠️" : "طبيعي"}</span></td>
        </tr>
      `
      )
      .join("");
  }

  function renderPeriodTracker() {
    const p = getActivePatient();
    const out = $("#p-cycle-results");
    const regEl = $("#p-cycle-regularity");
    const dateInput = $("#pt-last-date");
    const lenInput = $("#pt-cycle-len");
    if (!out) return;

    const lastStr = (dateInput && dateInput.value) || p.periodTracker.lastDate;
    const len = Number((lenInput && lenInput.value) || p.periodTracker.cycleLength) || 28;
    const isRegular = len >= 24 && len <= 35;
    if (regEl) regEl.textContent = isRegular ? "دورة منتظمة ✓" : "غير منتظمة — راجعي د. محمد";

    const start = new Date(lastStr);
    if (isNaN(start.getTime())) return;

    const addDays = (base, days) => {
      const d = new Date(base.getTime());
      d.setDate(d.getDate() + days);
      return d;
    };

    if (state.patientCycleMode === "regular") {
      const nextPeriod = addDays(start, len);
      const ovulation = addDays(start, len - 14);
      const fertileStart = addDays(ovulation, -3);
      const fertileEnd = addDays(ovulation, 1);

      out.innerHTML = `
        <div class="p-cycle-tile">
          <span>موعد الدورة القادمة المتوقع</span>
          <strong>${formatArabicDate(nextPeriod)}</strong>
        </div>
        <div class="p-cycle-tile">
          <span>يوم التبويض المتوقع</span>
          <strong>${formatArabicDate(ovulation)}</strong>
        </div>
        <div class="p-cycle-tile" style="grid-column: 1 / -1">
          <span>أيام الخصوبة العالية (Fertile Window)</span>
          <strong>${formatArabicDate(fertileStart)} — ${formatArabicDate(fertileEnd)}</strong>
        </div>
      `;
    } else {
      const lmpDate = new Date(p.lmp);
      const eddCalc = addDays(lmpDate, 280);
      out.innerHTML = `
        <div class="p-cycle-tile">
          <span>آخر دورة قبل الحمل (LMP)</span>
          <strong>${formatArabicDate(lmpDate)}</strong>
        </div>
        <div class="p-cycle-tile">
          <span>موعد الولادة المحسوب (EDD)</span>
          <strong>${formatArabicDate(eddCalc)}</strong>
        </div>
        <div class="p-cycle-tile" style="grid-column: 1 / -1">
          <span>عمر الحمل الحالي</span>
          <strong>${p.gestWeeks} أسبوع و ${p.gestDays} يوم (الشهر التاسع)</strong>
        </div>
      `;
    }
  }

  function renderPatientLabs() {
    const p = getActivePatient();
    const list = $("#p-files-list");
    if (!list) return;

    $$(".p-folder-btn").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.folder === state.patientFolderFilter);
    });

    const filtered = p.labs.filter(
      (item) => state.patientFolderFilter === "all" || item.category === state.patientFolderFilter
    );

    if (!filtered.length) {
      list.innerHTML = `<div class="p-card"><p style="text-align:center;color:#6B787B;font-size:13px;">لا توجد ملفات في هذا المجلد بعد.</p></div>`;
      return;
    }

    list.innerHTML = filtered
      .map(
        (item) => `
        <article class="p-file-card">
          <div class="p-file-head">
            <div>
              <strong>${escapeHtml(item.title)}</strong>
              <small>${escapeHtml(item.date)}</small>
            </div>
            <span class="p-file-type-pill">${escapeHtml(item.detectedType)}</span>
          </div>
          ${
            item.metrics && item.metrics.length
              ? `<div class="p-ocr-rows">
                  ${item.metrics
                    .map(
                      (m) => `
                    <div class="p-ocr-row">
                      <span>${escapeHtml(m.name)}</span>
                      <div style="text-align:end">
                        <span class="p-ocr-val ${m.abnormal ? "is-warn" : ""}" dir="ltr">${escapeHtml(m.current)}</span>
                        <div class="p-ocr-cmp">مقارنة بالقديم: <bdi dir="ltr">${escapeHtml(m.previous)}</bdi> (${escapeHtml(m.trend)})</div>
                      </div>
                    </div>
                  `
                    )
                    .join("")}
                </div>`
              : `<p style="font-size:12.5px;color:#5C6B6E;">تم الحفظ والمزامنة مع ملف العيادة بنجاح.</p>`
          }
          ${
            !item.imageKept
              ? `<div class="p-file-cleaned-note">✓ راجع د. محمد النتائج وحفظ الأرقام في ملفك الطبي (تم مسح الصورة لتوفير المساحة).</div>`
              : ""
          }
        </article>
      `
      )
      .join("");
  }

  function renderPatientChat() {
    const p = getActivePatient();
    const box = $("#wa-messages-list");
    if (!box) return;

    box.innerHTML =
      `<div class="wa-day-chip">محادثة مباشرة مع عيادة د. محمد حشيش</div>` +
      p.chat
        .map(
          (msg) => `
        <div class="wa-bubble ${msg.isUrgent ? "is-urgent" : msg.sender === "patient" ? "is-patient" : "is-doctor"}">
          ${msg.imageUrl ? `<img src="${msg.imageUrl}" alt="صورة مرفقة" class="wa-bubble-img" />` : ""}
          <div>${escapeHtml(msg.text)}</div>
          <div class="wa-bubble-meta">
            <span>${escapeHtml(msg.time)}</span>
            ${msg.sender === "patient" ? `<span class="wa-ticks" aria-label="تمت القراءة">✓✓</span>` : ""}
          </div>
        </div>
      `
        )
        .join("");

    box.scrollTop = box.scrollHeight;
  }

  function renderPatientProfile() {
    const p = getActivePatient();
    const setVal = (id, val) => {
      const el = $(id);
      if (el) el.value = val || "";
    };
    setVal("#prof-name", p.name);
    setVal("#prof-dob", p.dob);
    setVal("#prof-marriage", p.marriageDate);
    setVal("#prof-children", p.children);
    setVal("#prof-job", p.job);
    setVal("#prof-phone", p.phone);
    setVal("#prof-address", p.address);
    setVal("#prof-h-name", p.husband.name);
    setVal("#prof-h-age", p.husband.age);
    setVal("#prof-h-job", p.husband.job);
    setVal("#prof-h-phone", p.husband.phone);

    const ageBadge = $("#p-dob-age-badge");
    if (ageBadge) ageBadge.textContent = `العمر المحسوب: ${calcAgeFromDob(p.dob)}`;

    const extraWrap = $("#extra-husbands-container");
    if (extraWrap) {
      extraWrap.innerHTML = p.extraHusbands
        .map(
          (eh, idx) => `
          <div class="extra-husband-box">
            <div class="extra-husband-head">
              <span>بيانات زوج سابق / آخر #${idx + 1}</span>
              <button type="button" style="color:#B91C1C;font-size:11.5px;font-weight:700;" data-remove-extra-husband="${idx}">حذف</button>
            </div>
            <div class="p-form-grid">
              <div class="p-field">
                <label>الاسم</label>
                <input type="text" data-eh-idx="${idx}" data-eh-key="name" value="${escapeHtml(eh.name)}" placeholder="اسم الزوج السابق" />
              </div>
              <div class="p-field">
                <label>فترة الزواج / ملاحظة</label>
                <input type="text" data-eh-idx="${idx}" data-eh-key="note" value="${escapeHtml(eh.note)}" placeholder="مثلاً: 2018 - 2020" />
              </div>
            </div>
          </div>
        `
        )
        .join("");
    }
  }

  function renderEduVideos() {
    const wrap = $("#p-edu-videos");
    if (!wrap) return;
    wrap.innerHTML = EDU_VIDEOS.map(
      (v) => `
      <button type="button" class="p-exercise-item" data-play-video="${v.id}" data-video-group="edu">
        <span class="p-play-circle" aria-hidden="true">▶</span>
        <div>
          <strong>${escapeHtml(v.title)}</strong>
          <small>${escapeHtml(v.duration)}</small>
        </div>
      </button>
    `
    ).join("");
  }

  // ------------------------------------------------------------------------
  // 7. VIEW 3 RENDERERS (EXACT DR. WASL OB/GYN DASHBOARD)
  // ------------------------------------------------------------------------
  function renderDoctorDashboard() {
    renderOnlinePopover();
    renderDoctorQueue();
    renderDoctorMiniAlerts();
    renderDoctorClinicalFile();
    renderDoctorAlertsHub();
    renderDoctorRegistry();
    renderDoctorStaff();
    renderSwitcherBadges();
  }

  function renderOnlinePopover() {
    const countEl = $("#online-count-num");
    const listEl = $("#wasl-online-list");
    if (countEl) countEl.textContent = String(state.onlinePatients.length);
    if (!listEl) return;

    listEl.innerHTML = state.onlinePatients
      .map(
        (o) => `
        <li>
          <button type="button" class="wasl-online-item" data-open-patient="${o.id}">
            <div>
              <strong>${escapeHtml(o.name)}</strong>
              <small>${escapeHtml(o.activity)}</small>
            </div>
            <span class="wasl-pill-mini is-ok">${escapeHtml(o.ago)}</span>
          </button>
        </li>
      `
      )
      .join("");
  }

  function renderDoctorQueue() {
    const listEl = $("#wasl-queue-list");
    const countEl = $("#q-waiting-count");
    const filterInput = $("#wasl-queue-filter");
    if (!listEl) return;

    const q = (filterInput && filterInput.value.trim().toLowerCase()) || "";
    const filtered = state.patients.filter(
      (p) => !q || p.name.toLowerCase().includes(q) || p.visitType.toLowerCase().includes(q)
    );
    if (countEl) countEl.textContent = String(state.patients.length);

    listEl.innerHTML = filtered
      .map((p) => {
        const isSelected = p.id === state.selectedDoctorPatientId;
        const hasAlert = state.alerts.some((a) => a.patientId === p.id && !a.sent);
        const isNinth = p.gestWeeks >= 36;
        return `
          <li>
            <button type="button" class="wasl-queue-row ${isSelected ? "is-selected" : ""}" data-select-patient="${p.id}">
              <span class="q-dot ${p.queueStatus === "in_room" ? "is-room" : ""}" aria-hidden="true"></span>
              <div class="q-row-info">
                <strong>${escapeHtml(p.name)}</strong>
                <small>${escapeHtml(p.visitType)} · أسبوع ${p.gestWeeks}</small>
              </div>
              <div class="q-badges">
                ${p.queueStatus === "in_room" ? `<span class="wasl-pill-mini is-warn">جوه الكشف</span>` : ""}
                ${hasAlert ? `<span class="wasl-pill-mini is-danger">تنبيه ⚠️</span>` : ""}
                ${isNinth && !hasAlert ? `<span class="wasl-pill-mini is-ok">الشهر 9</span>` : ""}
              </div>
            </button>
          </li>
        `;
      })
      .join("");
  }

  function renderDoctorMiniAlerts() {
    const box = $("#wasl-mini-alerts-list");
    if (!box) return;
    const active = state.alerts.filter((a) => !a.sent).slice(0, 3);
    if (!active.length) {
      box.innerHTML = `<p style="font-size:12.5px;color:var(--text-2);text-align:center;padding:8px 0;">✓ كل التنبيهات تمت مراجعتها.</p>`;
      return;
    }
    box.innerHTML = active
      .map(
        (a) => `
        <div class="wasl-mini-alert">
          <strong>${escapeHtml(a.patientName)}</strong>
          <span>${escapeHtml(a.detail)}</span>
          <button type="button" class="wasl-btn-danger wasl-btn-full" style="min-height:32px;font-size:12px;" data-send-hospital-alert="${a.id}">
            إرسال تنبيه: روحي المستشفى
          </button>
        </div>
      `
      )
      .join("");
  }

  function renderDoctorClinicalFile() {
    const p = getSelectedDoctorPatient();

    // 1. Dr. Wasl v6 Top Patient Clinical Bar
    const bar = $("#v6-patient-bar");
    if (bar) {
      const hasAllergies = p.allergies && p.allergies.length > 0;
      bar.innerHTML = `
        <div class="v6-bar-who">
          <div class="v6-bar-name">
            <h1>${escapeHtml(p.name)}</h1>
            ${p.id === state.activePatientId ? `<span class="wasl-pill-mini is-ok">متزامنة مع التطبيق</span>` : ""}
          </div>
          <div class="v6-bar-sub">${calcAgeFromDob(p.dob)} · مواليد <bdi dir="ltr">${p.dob}</bdi> · <bdi dir="ltr">${escapeHtml(p.phone)}</bdi></div>
        </div>
        <div class="v6-bar-health">
          <div class="v6-bar-box ${hasAllergies ? "is-danger" : ""}">
            <span class="v6-bar-box-label">حساسية الأدوية</span>
            <span class="v6-bar-box-value">${hasAllergies ? escapeHtml(p.allergies.join("، ")) : "لا توجد حساسية مسجلة"}</span>
          </div>
          <div class="v6-bar-box">
            <span class="v6-bar-box-label">فصيلة الدم</span>
            <span class="v6-bar-box-value" dir="ltr">${escapeHtml(p.bloodType)}</span>
          </div>
          <div class="v6-bar-box ${p.gestWeeks >= 36 ? "is-warn" : ""}">
            <span class="v6-bar-box-label">خطة الولادة</span>
            <span class="v6-bar-box-value">${escapeHtml(p.deliveryPlan)}</span>
          </div>
        </div>
        <div class="v6-bar-pair">
          <span>${escapeHtml(p.visitType)}</span>
          <span><i class="v6-bar-dot"></i>${escapeHtml(p.feePaid)}</span>
        </div>
      `;
    }

    // 2. Quick Sync Strip (9th-month toggle + open abnormal alert if exists for this patient)
    const strip = $("#wasl-quick-sync-strip");
    if (strip) {
      const parts = [];
      const openAlert = state.alerts.find((a) => a.patientId === p.id && !a.sent);
      if (openAlert) {
        parts.push(`
          <div class="sync-banner-chip is-danger">
            <div>
              <strong>🚨 قراءة غير طبيعية من تطبيق المريضة:</strong>
              <span>${escapeHtml(openAlert.detail)}</span>
            </div>
            <button type="button" class="wasl-btn-danger" data-send-hospital-alert="${openAlert.id}">
              إرسال تنبيه: روحي المستشفى
            </button>
          </div>
        `);
      }
      if (p.gestWeeks >= 35) {
        parts.push(`
          <div class="sync-banner-chip">
            <div>
              <strong>✨ المريضة في الشهر التاسع (الأسبوع ${p.gestWeeks}):</strong>
              <span>${p.exercisesUnlocked ? "تمارين الولادة مفتوحة حالياً في تطبيق المريضة" : "تمارين الولادة مقفولة حالياً (مناسب للقيصرية)"}</span>
            </div>
            <label class="wasl-switch-label">
              <span>فتح تمارين الولادة</span>
              <span class="wasl-switch">
                <input type="checkbox" data-toggle-exercises="${p.id}" ${p.exercisesUnlocked ? "checked" : ""} />
                <span class="wasl-switch-track"></span>
              </span>
            </label>
          </div>
        `);
      }
      strip.innerHTML = parts.join("");
    }

    // 3. Dr. Wasl OB/GYN Obstetrics Card (متابعة الحمل — v6-card)
    const obCard = $("#v6-obstetrics-card");
    if (obCard) {
      obCard.innerHTML = `
        <div class="v6-card-head">
          <div class="v6-card-title">
            <span class="v6-card-icon" aria-hidden="true">👶</span>
            <span>متابعة الحمل والملف الإكلينيكي (OB/GYN)</span>
          </div>
          <div class="v6-card-aside">
            <span class="v6-recorded">الزوج: ${escapeHtml(p.husband.name)}</span>
            <span class="v6-recorded">الأطفال: ${escapeHtml(p.children)}</span>
          </div>
        </div>

        <div class="v6-facts">
          <div class="v6-tile is-big">
            <span class="v6-tile-label">عمر الحمل الحالي</span>
            <span class="v6-tile-value">${p.gestWeeks} أسبوع + ${p.gestDays} يوم</span>
            <span class="v6-tile-note">باقي ${p.daysLeft} يوم على الولادة</span>
          </div>
          <div class="v6-tile">
            <span class="v6-tile-label">Gravida / Para</span>
            <span class="v6-tile-value" dir="ltr">${escapeHtml(p.gpa)}</span>
            <span class="v6-tile-note">تاريخ الزواج: <bdi dir="ltr">${p.marriageDate}</bdi></span>
          </div>
          <div class="v6-tile">
            <span class="v6-tile-label">تاريخ آخر دورة (LMP)</span>
            <span class="v6-tile-value" dir="ltr">${escapeHtml(p.lmp)}</span>
            <span class="v6-tile-note">تأريخ مؤكد بالسونار</span>
          </div>
          <div class="v6-tile">
            <span class="v6-tile-label">موعد الولادة المتوقع (EDD)</span>
            <span class="v6-tile-value">${escapeHtml(p.eddAr)}</span>
            <span class="v6-tile-note" dir="ltr">${escapeHtml(p.edd)}</span>
          </div>
        </div>

        <div class="v6-facts is-second">
          <div class="v6-tile">
            <span class="v6-tile-label">التاريخ المرضي (Medical History)</span>
            <span class="v6-tile-value" style="font-size:14px;font-weight:600;">${escapeHtml(p.medicalHistory)}</span>
          </div>
          <div class="v6-tile">
            <span class="v6-tile-label">التاريخ الجراحي (Surgical History)</span>
            <span class="v6-tile-value" style="font-size:14px;font-weight:600;">${escapeHtml(p.surgicalHistory)}</span>
          </div>
          <div class="v6-tile">
            <span class="v6-tile-label">بيانات الوظيفة والعنوان</span>
            <span class="v6-tile-value" style="font-size:14px;font-weight:600;">${escapeHtml(p.job)} · ${escapeHtml(p.address)}</span>
          </div>
        </div>
      `;
    }

    // 4. Vitals Card (BP, Weight, Pulse, Sugar)
    const vitCard = $("#v6-vitals-card");
    if (vitCard) {
      const bpHigh = p.vitals.sys > 140 || p.vitals.dia > 90;
      const sugarHigh = p.vitals.fastSugar > 100 || p.vitals.postSugar > 140;
      vitCard.innerHTML = `
        <div class="v6-card-head">
          <div class="v6-card-title">
            <span class="v6-card-icon" aria-hidden="true">🩺</span>
            <span>العلامات الحيوية (Vitals)</span>
          </div>
          <div class="v6-card-aside">
            <span class="v6-card-count">محدثة من العيادة والتطبيق</span>
          </div>
        </div>
        <div class="v6-vitals-grid">
          <div class="v6-tile ${bpHigh ? "is-abnormal" : ""}">
            <span class="v6-tile-label">ضغط الدم (BP)</span>
            <span class="v6-tile-value" dir="ltr">${p.vitals.sys}/${p.vitals.dia} <small>mmHg</small></span>
            <span class="v6-tile-note">${bpHigh ? "مرتفع ⚠️" : "في المعدل الطبيعي"}</span>
          </div>
          <div class="v6-tile">
            <span class="v6-tile-label">الوزن (Weight)</span>
            <span class="v6-tile-value">${p.vitals.weight} كجم</span>
            <span class="v6-tile-note">النبض: ${p.vitals.pulse} ن/د</span>
          </div>
          <div class="v6-tile ${p.vitals.fastSugar > 100 ? "is-abnormal" : ""}">
            <span class="v6-tile-label">سكر صائم</span>
            <span class="v6-tile-value" dir="ltr">${p.vitals.fastSugar} <small>mg/dL</small></span>
            <span class="v6-tile-note">الحد الطبيعي ≤ 100</span>
          </div>
          <div class="v6-tile ${p.vitals.postSugar > 140 ? "is-abnormal" : ""}">
            <span class="v6-tile-label">سكر فاطر (بعد ساعتين)</span>
            <span class="v6-tile-value" dir="ltr">${p.vitals.postSugar} <small>mg/dL</small></span>
            <span class="v6-tile-note">${sugarHigh ? "يحتاج مراجعة ⚠️" : "الحد الطبيعي ≤ 140"}</span>
          </div>
        </div>
      `;
    }

    // 5. Ultrasound & Private Visit Notes Card
    const notesCard = $("#v6-notes-card");
    if (notesCard) {
      notesCard.innerHTML = `
        <div class="v6-card-head">
          <div class="v6-card-title">
            <span class="v6-card-icon" aria-hidden="true">📝</span>
            <span>السونار وملاحظات الكشف</span>
          </div>
          <div class="v6-card-aside">
            <span class="wasl-private-tag">🔒 سرية — لا تظهر للمريضة أو السكرتيرة</span>
          </div>
        </div>
        <div class="wasl-us-box">
          <strong>نتائج السونار (Ultrasound Findings)</strong>
          <div>${escapeHtml(p.ultrasound)}</div>
        </div>
        <textarea class="wasl-notes-textarea" id="wasl-private-notes-input" rows="3">${escapeHtml(p.visitNotes)}</textarea>
        <div style="display:flex;justify-content:flex-end;margin-top:8px;">
          <button type="button" class="wasl-btn-secondary" id="btn-save-visit-notes">حفظ ملاحظات الكشف</button>
        </div>
      `;
    }

    // 6. Smart OCR Lab Review Card (Dr. Wasl AI Violet Card)
    const ocrCard = $("#v6-ocr-card");
    if (ocrCard) {
      const labsHtml = p.labs.length
        ? p.labs
            .map(
              (lab) => `
            <div class="wasl-ocr-item">
              <div class="wasl-ocr-item-head">
                <div>
                  <strong>${escapeHtml(lab.title)}</strong>
                  <small> · ${escapeHtml(lab.detectedType)} · ${escapeHtml(lab.date)}</small>
                </div>
                ${
                  lab.imageKept
                    ? `<button type="button" class="wasl-btn-secondary" data-purge-lab="${lab.id}">
                        ✓ تأكيد القراءة ومسح الصورة لتوفير المساحة (${escapeHtml(lab.sizeMb)})
                      </button>`
                    : `<span class="wasl-ocr-cleaned">✓ تم حفظ النتائج ومسح الصورة · توفير ${escapeHtml(lab.sizeMb)}</span>`
                }
              </div>
              ${
                lab.metrics && lab.metrics.length
                  ? `<div class="wasl-ocr-metrics">
                      ${lab.metrics
                        .map(
                          (m) => `
                        <div class="wasl-ocr-metric">
                          <span>${escapeHtml(m.name)}</span>
                          <strong class="${m.abnormal ? "is-abnormal" : ""}" dir="ltr">${escapeHtml(m.current)}</strong>
                          <em>السابق: ${escapeHtml(m.previous)} · ${escapeHtml(m.trend)}</em>
                        </div>
                      `
                        )
                        .join("")}
                    </div>`
                  : `<p style="font-size:13px;color:var(--text-2);">ملف مرفق تمت مراجعته.</p>`
              }
            </div>
          `
            )
            .join("")
        : `<p style="font-size:13.5px;color:var(--text-2);">لم ترفع المريضة تحاليل بعد. جرّب رفع تحليل CBC تجريبي من تطبيق المريضة ليظهر هنا فوراً.</p>`;

      ocrCard.innerHTML = `
        <div class="v6-card-head">
          <div class="v6-card-title">
            <span class="v6-card-icon" aria-hidden="true">✨</span>
            <span>مراجعة التحاليل الذكية (Smart OCR) ومقارنة الشهر السابق</span>
            <span class="v6-card-count">${p.labs.length} ملفات</span>
          </div>
        </div>
        <div class="wasl-ocr-list">${labsHtml}</div>
      `;
    }

    // 7. Prescription Card
    renderDrugSearchResults();
    renderPrescriptionList();
  }

  function renderDrugSearchResults() {
    const wrap = $("#wasl-drug-results");
    const input = $("#wasl-drug-search");
    if (!wrap) return;
    const q = (input && input.value.trim().toLowerCase()) || "";
    const hits = EGYPTIAN_OBGYN_DRUGS.filter(
      (d) =>
        !q ||
        d.en.toLowerCase().includes(q) ||
        d.ar.toLowerCase().includes(q) ||
        d.ingredient.toLowerCase().includes(q)
    ).slice(0, 8);

    wrap.innerHTML = hits
      .map(
        (d) => `
        <button type="button" class="wasl-drug-hit" data-add-drug="${d.id}">
          <div style="min-width:0;">
            <strong dir="ltr" style="text-align:start;">${escapeHtml(d.en)}</strong>
            <small>${escapeHtml(d.ar)}</small>
          </div>
          <span class="wasl-drug-price">${d.price} ج.م</span>
        </button>
      `
      )
      .join("");
  }

  function renderPrescriptionList() {
    const p = getSelectedDoctorPatient();
    const ol = $("#wasl-rx-list");
    const countEl = $("#rx-drug-count");
    const adviceEl = $("#wasl-rx-advice");
    const followEl = $("#wasl-rx-followup");
    if (!ol) return;

    if (countEl) countEl.textContent = `${p.rx.items.length} أدوية`;
    if (adviceEl) adviceEl.value = p.rx.advice || "";
    if (followEl) followEl.value = p.rx.followUp || "";

    if (!p.rx.items.length) {
      ol.innerHTML = `<li style="color:var(--text-2);font-size:13.5px;padding:10px 4px;">لسه مفيش أدوية في الروشتة. اختار دواء من دليل الأدوية أعلاه أو من الروشتات الجاهزة.</li>`;
      return;
    }

    ol.innerHTML = p.rx.items
      .map(
        (item, idx) => `
        <li class="wasl-rx-row">
          <span class="wasl-rx-num">${idx + 1}</span>
          <div class="wasl-rx-info">
            <div class="wasl-rx-name-line">
              <strong dir="ltr">${escapeHtml(item.en)}</strong>
              <span class="wasl-drug-price">${item.price} ج.م</span>
            </div>
            <input type="text" class="wasl-rx-dose-input" data-rx-dose-idx="${idx}" value="${escapeHtml(item.dose)}" placeholder="اكتب الجرعة بالعربي..." />
            <div class="wasl-rx-chips">
              <button type="button" class="wasl-dose-chip" data-rx-chip-idx="${idx}" data-rx-chip-val="قرص واحد يومياً بعد الغداء لمدة شهر">مرة يومياً</button>
              <button type="button" class="wasl-dose-chip" data-rx-chip-idx="${idx}" data-rx-chip-val="قرص كل 12 ساعة بعد الأكل لمدة أسبوعين">كل 12 ساعة</button>
              <button type="button" class="wasl-dose-chip" data-rx-chip-idx="${idx}" data-rx-chip-val="قرص كل 8 ساعات بانتظام">كل 8 ساعات</button>
              <button type="button" class="wasl-dose-chip" data-rx-chip-idx="${idx}" data-rx-chip-val="لبوسة مساءً قبل النوم">مساءً قبل النوم</button>
            </div>
          </div>
          <button type="button" class="wasl-rx-remove" data-remove-rx="${idx}" aria-label="حذف الدواء" title="حذف الدواء">✕</button>
        </li>
      `
      )
      .join("");
  }

  function renderDoctorAlertsHub() {
    // Alert Mode Switch
    const manualBtn = $("#btn-mode-manual");
    const autoBtn = $("#btn-mode-auto");
    const ruleBar = $("#wasl-auto-rule-bar");
    if (manualBtn && autoBtn && ruleBar) {
      manualBtn.classList.toggle("is-active", state.alertMode === "manual");
      autoBtn.classList.toggle("is-active", state.alertMode === "auto");
      ruleBar.classList.toggle("is-hidden", state.alertMode !== "auto");
    }

    // Alerts List
    const alertsWrap = $("#wasl-alerts-list");
    if (alertsWrap) {
      alertsWrap.innerHTML = state.alerts
        .map(
          (a) => `
          <div class="wasl-alert-row ${!a.sent ? "is-unread" : ""}">
            <div class="wasl-alert-main">
              <strong>${escapeHtml(a.patientName)}</strong>
              <p>${escapeHtml(a.detail)}</p>
              <small>${escapeHtml(a.time)} ${a.autoSent ? "· تم الإرسال تلقائياً ⚡" : ""}</small>
            </div>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              <button type="button" class="wasl-btn-secondary" data-open-patient="${a.patientId}">فتح الملف</button>
              ${
                a.sent
                  ? `<span class="wasl-ocr-cleaned">✓ تم إرسال تنبيه المستشفى للشات</span>`
                  : `<button type="button" class="wasl-btn-danger" data-send-hospital-alert="${a.id}">إرسال تنبيه: روحي المستشفى</button>`
              }
            </div>
          </div>
        `
        )
        .join("");
    }

    // 9th-Month Delivery Exercises Control List
    const ninthWrap = $("#wasl-ninth-list");
    if (ninthWrap) {
      const ninthPatients = state.patients.filter((p) => p.gestWeeks >= 35);
      ninthWrap.innerHTML = ninthPatients
        .map(
          (p) => `
          <div class="wasl-ninth-row">
            <div>
              <strong>${escapeHtml(p.name)} ${p.id === state.activePatientId ? "⭐" : ""}</strong>
              <small>الأسبوع ${p.gestWeeks} · ${escapeHtml(p.deliveryPlan)}</small>
            </div>
            <label class="wasl-switch-label">
              <span>${p.exercisesUnlocked ? "مفتوحة" : "مقفولة"}</span>
              <span class="wasl-switch">
                <input type="checkbox" data-toggle-exercises="${p.id}" ${p.exercisesUnlocked ? "checked" : ""} />
                <span class="wasl-switch-track"></span>
              </span>
            </label>
          </div>
        `
        )
        .join("");
    }

    // Populate current announcement textarea if empty
    const annInput = $("#wasl-announcement-input");
    if (annInput && !annInput.value) {
      annInput.value = state.announcement.text;
    }
  }

  function renderDoctorRegistry() {
    const grid = $("#wasl-registry-grid");
    const countEl = $("#registry-total-count");
    const searchEl = $("#registry-search");
    if (!grid) return;

    const q = (searchEl && searchEl.value.trim().toLowerCase()) || "";
    const list = state.patients.filter(
      (p) =>
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.phone.includes(q) ||
        p.visitType.toLowerCase().includes(q) ||
        p.medicalHistory.toLowerCase().includes(q)
    );
    if (countEl) countEl.textContent = `${list.length} مريضات`;

    grid.innerHTML = list
      .map(
        (p) => `
        <article class="wasl-reg-card">
          <div class="wasl-reg-head">
            <div>
              <strong>${escapeHtml(p.name)}</strong>
              <small>${calcAgeFromDob(p.dob)} · <bdi dir="ltr">${escapeHtml(p.phone)}</bdi></small>
            </div>
            <span class="wasl-pill-mini ${p.gestWeeks >= 36 ? "is-warn" : "is-ok"}">أسبوع ${p.gestWeeks}</span>
          </div>
          <div class="wasl-reg-meta">
            <span class="wasl-reg-chip" dir="ltr">${escapeHtml(p.gpa)}</span>
            <span class="wasl-reg-chip">فصيلة ${escapeHtml(p.bloodType)}</span>
            <span class="wasl-reg-chip">${escapeHtml(p.visitType)}</span>
          </div>
          <p style="font-size:12.5px;color:var(--text-2);">${escapeHtml(p.medicalHistory)}</p>
          <button type="button" class="wasl-btn-secondary wasl-btn-full" data-open-patient="${p.id}">
            فتح الملف الطبي الكامل في دكتور وَصْل ←
          </button>
        </article>
      `
      )
      .join("");
  }

  function renderDoctorStaff() {
    const wrap = $("#wasl-staff-cards");
    if (!wrap) return;
    const permDefs = [
      { key: "bookings", title: "إدارة الحجوزات والطابور", hint: "تسجيل المريضات وتأكيد المواعيد وحجوزات إنستا باي" },
      { key: "editBasic", title: "تعديل البيانات الأساسية للمريضة", hint: "الاسم، رقم الهاتف، العنوان، وبيانات الزوج" },
      { key: "uploadLabs", title: "رفع التحاليل والصور للملف", hint: "رفع صور التحاليل والأشعة قبل أو بعد الزيارة" },
      { key: "printRx", title: "طباعة الروشتات والإيصالات", hint: "طباعة الروشتة المعتمدة من مكتب الاستقبال" },
      { key: "blockClinicalNotes", title: "منع الوصول لملاحظات الكشف والملف السري", hint: "حماية كاملة لملاحظات الطبيب وتقارير السونار الخاصة 🔒" }
    ];

    wrap.innerHTML = state.staff
      .map(
        (st) => `
        <div class="wasl-staff-card">
          <div class="wasl-staff-head">
            <div>
              <strong>${escapeHtml(st.name)}</strong>
              <small>${escapeHtml(st.role)} · <bdi dir="ltr">@${escapeHtml(st.username)}</bdi></small>
            </div>
            <span class="wasl-pill-mini is-ok">حساب نشط</span>
          </div>
          <div class="wasl-perm-list">
            ${permDefs
              .map(
                (pd) => `
              <div class="wasl-perm-row">
                <div>
                  <strong>${pd.title}</strong>
                  <small>${pd.hint}</small>
                </div>
                <label class="wasl-switch">
                  <input type="checkbox" data-staff-id="${st.id}" data-perm-key="${pd.key}" ${st.perms[pd.key] ? "checked" : ""} />
                  <span class="wasl-switch-track"></span>
                </label>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `
      )
      .join("");
  }

  // ------------------------------------------------------------------------
  // 8. LIVE-SYNCED ACTIONS (Patient <-> Doctor)
  // ------------------------------------------------------------------------
  function recordPatientVitals(sys, dia, fast, post) {
    const p = getActivePatient();
    const bpHigh = (sys && sys > 140) || (dia && dia > 90);
    const fastHigh = fast && fast > 100;
    const postHigh = post && post > 140;
    const isAbnormal = Boolean(bpHigh || fastHigh || postHigh);

    const entry = {
      id: "vh-" + Date.now(),
      date: formatTimeNow(),
      sys: sys || null,
      dia: dia || null,
      fast: fast || null,
      post: post || null,
      abnormal: isAbnormal
    };

    p.vitalsHistory.unshift(entry);
    if (sys && dia) {
      p.vitals.sys = sys;
      p.vitals.dia = dia;
    }
    if (fast) p.vitals.fastSugar = fast;
    if (post) p.vitals.postSugar = post;

    const banner = $("#p-health-abnormal-banner");
    const bannerText = $("#p-health-abnormal-text");

    if (isAbnormal) {
      const reasons = [];
      if (bpHigh) reasons.push(`ضغط مرتفع ${sys}/${dia} mmHg`);
      if (fastHigh) reasons.push(`سكر صائم مرتفع ${fast} mg/dL`);
      if (postHigh) reasons.push(`سكر فاطر مرتفع ${post} mg/dL`);
      const detail = reasons.join(" · ");

      const isCriticalAuto =
        state.alertMode === "auto" &&
        ((sys && sys > 150) || (dia && dia > 95) || (fast && fast > 120) || (post && post > 180));

      const alertObj = {
        id: "al-" + Date.now(),
        patientId: p.id,
        patientName: p.name,
        detail,
        time: formatTimeNow(),
        sent: isCriticalAuto,
        autoSent: isCriticalAuto,
        severity: "high"
      };
      state.alerts.unshift(alertObj);

      if (banner && bannerText) {
        banner.classList.remove("is-hidden");
        bannerText.textContent = `${detail} — تم إرسال تنبيه فوري إلى لوحة تحكم د. محمد حشيش!`;
      }

      if (isCriticalAuto) {
        pushHospitalAlertToChat(p, detail, true);
        showToast("⚡ قراءة حرجة! تم إرسال تنبيه تلقائي للذهاب للمستشفى في الشات ولوحة الدكتور.", "danger");
      } else {
        showToast("⚠️ قراءة مرتفعة! تم إرسال تنبيه فوري إلى لوحة تحكم د. محمد (انظر الشارة الحمراء بالأعلى).", "danger");
      }
    } else {
      if (banner) banner.classList.add("is-hidden");
      showToast("✓ تم حفظ القراءة الطبيعية ومزامنتها مع ملفك في العيادة.", "ok");
    }

    renderPatientVitalsTable();
    renderDoctorDashboard();
  }

  function pushHospitalAlertToChat(patient, reasonText, auto = false) {
    const msg = {
      id: "m-" + Date.now(),
      sender: "doctor",
      isUrgent: true,
      text: `⚠️ تنبيه طبي عاجل من د. محمد حشيش${auto ? " (تلقائي)" : ""}: يا ${patient.firstName}، قراءتك الأخيرة (${reasonText}) مرتفعة عن الحد الآمن — دكتور محمد بيقولك روحي المستشفى فوراً للاطمئنان وتواصلي معنا على الخط الساخن.`,
      time: formatTimeNow()
    };
    patient.chat.push(msg);

    if (patient.id === state.activePatientId) {
      state.unreadPatientChat++;
      if (state.currentView !== "patient") state.unreadPatientNotifs++;
      renderPatientChat();
      renderSwitcherBadges();
    }
  }

  function sendHospitalAlertById(alertId) {
    const alert = state.alerts.find((a) => a.id === alertId);
    if (!alert) return;
    alert.sent = true;
    const patient = state.patients.find((p) => p.id === alert.patientId);
    if (patient) {
      pushHospitalAlertToChat(patient, alert.detail, false);
    }
    renderDoctorDashboard();
    showToast(`✓ تم إرسال تنبيه «روحي المستشفى» مباشرة إلى شات ${alert.patientName}.`, "ok");
  }

  function toggleExercises(patientId, unlocked) {
    const patient = state.patients.find((p) => p.id === patientId);
    if (!patient) return;
    patient.exercisesUnlocked = unlocked;
    if (patient.id === state.activePatientId) {
      if (state.currentView !== "patient") state.unreadPatientNotifs++;
      renderPatientApp();
    }
    renderDoctorDashboard();
    showToast(
      unlocked
        ? `✨ تم فتح تمارين الولادة لـ ${patient.name} — ظهرت فوراً في تطبيق المريضة!`
        : `تم قفل تمارين الولادة لـ ${patient.name} (مخفية الآن من تطبيق المريضة).`,
      "ok"
    );
  }

  function publishAnnouncement(text) {
    if (!text.trim()) return;
    state.announcement = { text: text.trim(), time: "الآن" };
    if (state.currentView !== "patient") state.unreadPatientNotifs++;
    renderPatientApp();
    renderSwitcherBadges();
    const banner = $("#p-announcement-banner");
    if (banner) {
      banner.classList.remove("is-flash");
      void banner.offsetWidth;
      banner.classList.add("is-flash");
    }
    showToast("📢 تم نشر الإعلان فوراً على داشبورد تطبيق المريضة!", "ok");
  }

  function sendBroadcast(templateText) {
    if (!templateText.trim()) return;
    const activeP = getActivePatient();
    state.patients.forEach((p) => {
      const personalMsg = templateText.replace(/\{الاسم\}/g, p.firstName);
      p.chat.push({
        id: "bc-" + Date.now() + "-" + p.id,
        sender: "doctor",
        isUrgent: false,
        text: personalMsg,
        time: formatTimeNow()
      });
    });
    state.unreadPatientChat++;
    if (state.currentView !== "patient") state.unreadPatientNotifs++;
    renderPatientChat();
    renderSwitcherBadges();
    showToast(`💬 تم إرسال البرودكاست كرسالة فردية مخصصة (وصلت باسم «${activeP.firstName}» في الشات)!`, "ok");
  }

  function addDemoCbcUpload() {
    const p = getActivePatient();
    const newLab = {
      id: "lab-cbc-" + Date.now(),
      category: "lab",
      title: "تحليل صورة دم كاملة جديد (CBC — قراءة ذكية)",
      detectedType: "CBC · كشف تلقائي OCR",
      date: formatTimeNow(),
      imageKept: true,
      sizeMb: "2.6 MB",
      metrics: [
        { name: "الهيموجلوبين (Hb)", current: "10.8 g/dL", previous: "11.5 g/dL", trend: "↓ انخفاض 0.7 مقارنة بالشهر الماضي", abnormal: true },
        { name: "كرات الدم البيضاء (WBC)", current: "9.1 ×10³", previous: "8.9 ×10³", trend: "في المعدل الطبيعي للحمل", abnormal: false },
        { name: "الصفائح الدموية (Platelets)", current: "238 ×10³", previous: "245 ×10³", trend: "طبيعي ومستقر", abnormal: false }
      ]
    };
    p.labs.unshift(newLab);
    state.patientFolderFilter = "lab";
    renderPatientLabs();
    renderDoctorDashboard();
    showToast("✨ تم قراءة تحليل CBC بالذكاء الاصطناعي (الهيموجلوبين 10.8 مقارنة بـ 11.5) ومزامنته مع لوحة الدكتور!", "ok");
  }

  // ------------------------------------------------------------------------
  // 9. MODALS (Booking, Video Player, Rx Print Sheet, Direct Call)
  // ------------------------------------------------------------------------
  function openModal(id) {
    const m = $("#" + id);
    if (m) m.classList.remove("is-hidden");
  }

  function closeModal(id) {
    const m = $("#" + id);
    if (m) m.classList.add("is-hidden");
  }

  function openVideoModal(videoId, group) {
    const list = group === "exercise" ? NINTH_MONTH_EXERCISES : EDU_VIDEOS;
    const item = list.find((v) => v.id === videoId);
    if (!item) return;

    $("#video-modal-title").textContent = item.title;
    $("#video-modal-sub").textContent = item.duration;
    $("#video-player-stage").innerHTML = `
      <div class="video-screen-mock">
        <div class="video-play-big" aria-hidden="true">▶</div>
        <h4 style="font-size:17px;margin-bottom:6px;">${escapeHtml(item.title)}</h4>
        <p style="font-size:13px;color:#CBE6E6;max-width:400px;margin:0 auto;">${escapeHtml(item.desc)}</p>
      </div>
      <div>
        <strong style="display:block;font-size:14px;color:#0D4F4F;margin-bottom:8px;">خطوات وتعليمات د. محمد حشيش:</strong>
        <ul class="video-steps-list">
          ${item.steps.map((s, i) => `<li><strong>${i + 1}.</strong> ${escapeHtml(s)}</li>`).join("")}
        </ul>
      </div>
    `;
    openModal("video-modal");
  }

  function openRxPrintModal() {
    const p = getSelectedDoctorPatient();
    const sheet = $("#wasl-print-sheet");
    if (!sheet) return;
    const todayStr = "2026-12-26";

    sheet.innerHTML = `
      <header class="print-sheet-header">
        <h2>د. محمد عصام راضي حشيش</h2>
        <p>استشاري أمراض النساء والتوليد وتأخر الإنجاب والمناظير والحقن المجهري</p>
        <p>التجمع الثالث (أرابيلا بلازا) · مدينتي (عيادات راديانس East Hub) · الشهداء (المنوفية) · مستشفى وادي النيل</p>
        <p>واتساب الحجز: <bdi dir="ltr">01060507859</bdi> · التواصل والطوارئ: <bdi dir="ltr">01027006465</bdi></p>
      </header>

      <div class="print-patient-line">
        <strong>المريضة: ${escapeHtml(p.name)}</strong>
        <span>${calcAgeFromDob(p.dob)} · ${escapeHtml(p.gpa)} · أسبوع ${p.gestWeeks} · <bdi dir="ltr">${todayStr}</bdi></span>
      </div>

      <div class="print-rx-symbol" dir="ltr">Rx</div>

      <div>
        ${
          p.rx.items.length
            ? p.rx.items
                .map(
                  (item, i) => `
              <div class="print-drug-item">
                <strong>${i + 1}.</strong>
                <div style="flex:1;">
                  <div class="print-drug-en" dir="ltr" style="text-align:end;">${escapeHtml(item.en)}</div>
                  <div class="print-drug-ar">${escapeHtml(item.dose)}</div>
                </div>
              </div>
            `
                )
                .join("")
            : `<p style="color:#5C5C70;">لا توجد أدوية مسجلة في هذه الزيارة.</p>`
        }
      </div>

      ${
        p.rx.advice
          ? `<div class="print-advice-box">
              <strong style="display:block;font-size:12.5px;color:#4A4A5C;margin-bottom:3px;">تعليمات للمريضة</strong>
              <div>${escapeHtml(p.rx.advice)}</div>
            </div>`
          : ""
      }

      ${
        p.rx.followUp
          ? `<p style="margin-top:12px;font-weight:700;">موعد المتابعة القادم: <bdi dir="ltr">${escapeHtml(p.rx.followUp)}</bdi></p>`
          : ""
      }

      <footer class="print-sheet-footer">
        <span style="color:#4A4A5C;">نتمنى لكِ السلامة والشفاء</span>
        <div class="print-sig-box">
          <div class="print-sig-script">Dr. M. Hashish</div>
          <div class="print-sig-line">توقيع الطبيب</div>
        </div>
      </footer>
    `;
    openModal("rx-print-modal");
  }

  // ------------------------------------------------------------------------
  // 10. EVENT BINDINGS
  // ------------------------------------------------------------------------
  function bindEvents() {
    // Global click delegation
    document.addEventListener("click", (e) => {
      const target = e.target;

      // Switch top views
      const viewBtn = target.closest("[data-switch-view]");
      if (viewBtn) {
        switchView(viewBtn.dataset.switchView);
        return;
      }

      // Open/close modals
      if (target.closest("[data-open-booking]")) {
        openModal("booking-modal");
        return;
      }
      if (target.closest("[data-open-call]")) {
        openModal("call-modal");
        return;
      }
      const closeBtn = target.closest("[data-close-modal]");
      if (closeBtn) {
        closeModal(closeBtn.dataset.closeModal);
        return;
      }
      if (target.classList.contains("modal-backdrop")) {
        target.classList.add("is-hidden");
        return;
      }

      // Social links preview toast
      const socialEl = target.closest("[data-social]");
      if (socialEl) {
        e.preventDefault();
        showToast(`🔗 ${socialEl.dataset.social}`, "ok");
        return;
      }

      // Copy buttons inside Booking Modal
      const copyBtn = target.closest("[data-copy]");
      if (copyBtn) {
        copyToClipboard(copyBtn.dataset.copy, "بيانات الدفع");
        return;
      }

      // Payment method tabs inside Booking Modal
      const payTab = target.closest("[data-pay-method]");
      if (payTab) {
        const method = payTab.dataset.payMethod;
        $$("[data-pay-method]").forEach((b) => b.classList.toggle("is-active", b.dataset.payMethod === method));
        $$("[data-pay-panel]").forEach((p) => p.classList.toggle("is-active", p.dataset.payPanel === method));
        return;
      }

      // Patient App Bottom Nav
      const pNav = target.closest("[data-ptab]");
      if (pNav) {
        switchPatientTab(pNav.dataset.ptab);
        return;
      }

      // Trimester tabs
      const triBtn = target.closest("[data-trimester]");
      if (triBtn) {
        state.patientActiveTrimester = Number(triBtn.dataset.trimester);
        renderTrimesterAdvice();
        return;
      }

      // Cycle mode toggle
      const cycBtn = target.closest("[data-cycle-mode]");
      if (cycBtn) {
        state.patientCycleMode = cycBtn.dataset.cycleMode;
        $$("[data-cycle-mode]").forEach((b) => b.classList.toggle("is-active", b.dataset.cycleMode === state.patientCycleMode));
        renderPeriodTracker();
        return;
      }

      // Upload category cards
      const catBtn = target.closest("[data-upload-cat]");
      if (catBtn) {
        state.patientUploadCat = catBtn.dataset.uploadCat;
        $$("[data-upload-cat]").forEach((b) => b.classList.toggle("is-selected", b.dataset.uploadCat === state.patientUploadCat));
        const labels = {
          lab: "سيتم الحفظ في مجلد: التحاليل (مع قراءة OCR تلقائية)",
          ultrasound: "سيتم الحفظ في مجلد: صور السونار",
          report: "سيتم الحفظ في مجلد: التقارير الطبية"
        };
        const hint = $("#p-upload-cat-hint");
        if (hint) hint.textContent = labels[state.patientUploadCat];
        return;
      }

      // Folder filter tabs
      const folderBtn = target.closest("[data-folder]");
      if (folderBtn) {
        state.patientFolderFilter = folderBtn.dataset.folder;
        renderPatientLabs();
        return;
      }

      // Play video (Exercise or Educational)
      const vidBtn = target.closest("[data-play-video]");
      if (vidBtn) {
        openVideoModal(vidBtn.dataset.playVideo, vidBtn.dataset.videoGroup);
        return;
      }

      // Remove extra husband row
      const rmHus = target.closest("[data-remove-extra-husband]");
      if (rmHus) {
        const p = getActivePatient();
        p.extraHusbands.splice(Number(rmHus.dataset.removeExtraHusband), 1);
        renderPatientProfile();
        return;
      }

      // Star rating buttons
      const starBtn = target.closest("[data-star]");
      if (starBtn) {
        state.patientRating = Number(starBtn.dataset.star);
        $$("[data-star]").forEach((b) => b.classList.toggle("is-filled", Number(b.dataset.star) <= state.patientRating));
        return;
      }

      // Doctor Top Nav Tabs
      const dTab = target.closest("[data-dtab]");
      if (dTab) {
        switchDoctorTab(dTab.dataset.dtab);
        return;
      }
      const jumpDtab = target.closest("[data-jump-dtab]");
      if (jumpDtab) {
        switchDoctorTab(jumpDtab.dataset.jumpDtab);
        return;
      }

      // Select patient in Queue
      const selPatient = target.closest("[data-select-patient]");
      if (selPatient) {
        state.selectedDoctorPatientId = selPatient.dataset.selectPatient;
        renderDoctorQueue();
        renderDoctorClinicalFile();
        return;
      }

      // Open patient from Registry / Alerts / Online Popover
      const openPat = target.closest("[data-open-patient]");
      if (openPat) {
        state.selectedDoctorPatientId = openPat.dataset.openPatient;
        const pop = $("#online-popover");
        if (pop) pop.classList.add("is-hidden");
        switchDoctorTab("clinic");
        return;
      }

      // Send Hospital Alert (1-click)
      const sendAl = target.closest("[data-send-hospital-alert]");
      if (sendAl) {
        sendHospitalAlertById(sendAl.dataset.sendHospitalAlert);
        return;
      }

      // Alert Mode toggle (Manual vs Auto)
      const modeBtn = target.closest("[data-alert-mode]");
      if (modeBtn) {
        state.alertMode = modeBtn.dataset.alertMode;
        renderDoctorAlertsHub();
        showToast(
          state.alertMode === "auto"
            ? "⚡ تم تفعيل الإرسال التلقائي عند تجاوز الحد الحرج (150/95 أو سكر 120/180)."
            : "تم التبديل إلى المراجعة اليدوية قبل إرسال تنبيهات المستشفى.",
          "ok"
        );
        return;
      }

      // Announcement & Broadcast quick presets
      const annPre = target.closest("[data-ann-preset]");
      if (annPre) {
        const inp = $("#wasl-announcement-input");
        if (inp) inp.value = annPre.dataset.annPreset;
        return;
      }
      const bcPre = target.closest("[data-bc-preset]");
      if (bcPre) {
        const inp = $("#wasl-broadcast-input");
        if (inp) inp.value = bcPre.dataset.bcPreset;
        return;
      }

      // OCR Confirm & Purge Image
      const purgeBtn = target.closest("[data-purge-lab]");
      if (purgeBtn) {
        const p = getSelectedDoctorPatient();
        const lab = p.labs.find((l) => l.id === purgeBtn.dataset.purgeLab);
        if (lab) {
          lab.imageKept = false;
          renderDoctorClinicalFile();
          if (p.id === state.activePatientId) renderPatientLabs();
          showToast(`✓ تم حفظ نتائج OCR ومسح الصورة بنجاح (توفير ${lab.sizeMb} من مساحة السيرفر).`, "ok");
        }
        return;
      }

      // Save private visit notes
      if (target.id === "btn-save-visit-notes") {
        const p = getSelectedDoctorPatient();
        const ta = $("#wasl-private-notes-input");
        if (ta) p.visitNotes = ta.value;
        showToast("✓ تم حفظ ملاحظات الكشف السرية في ملف المريضة.", "ok");
        return;
      }

      // Add drug from Egyptian Drug Index
      const addDrugBtn = target.closest("[data-add-drug]");
      if (addDrugBtn) {
        const p = getSelectedDoctorPatient();
        const drug = EGYPTIAN_OBGYN_DRUGS.find((d) => d.id === addDrugBtn.dataset.addDrug);
        if (drug) {
          if (p.rx.items.some((i) => i.drugId === drug.id)) {
            showToast(`${drug.en} موجود بالفعل في الروشتة.`);
          } else {
            p.rx.items.push({ drugId: drug.id, en: drug.en, price: drug.price, dose: drug.defaultDose });
            renderPrescriptionList();
            showToast(`تمت إضافة ${drug.en} (${drug.price} ج.م) للروشتة.`, "ok");
          }
        }
        return;
      }

      // Apply Ready Prescription Template
      const tplBtn = target.closest("[data-rx-template]");
      if (tplBtn) {
        const tpl = RX_TEMPLATES[tplBtn.dataset.rxTemplate];
        const p = getSelectedDoctorPatient();
        if (tpl) {
          tpl.items.forEach((ti) => {
            const d = EGYPTIAN_OBGYN_DRUGS.find((x) => x.id === ti.drugId);
            if (d && !p.rx.items.some((x) => x.drugId === d.id)) {
              p.rx.items.push({ drugId: d.id, en: d.en, price: d.price, dose: ti.dose });
            }
          });
          p.rx.advice = tpl.advice;
          renderPrescriptionList();
          showToast(`✓ تم تطبيق «${tpl.name}» بنجاح.`, "ok");
        }
        return;
      }

      // Quick dosage chip on Rx line
      const doseChip = target.closest("[data-rx-chip-idx]");
      if (doseChip) {
        const p = getSelectedDoctorPatient();
        const idx = Number(doseChip.dataset.rxChipIdx);
        if (p.rx.items[idx]) {
          p.rx.items[idx].dose = doseChip.dataset.rxChipVal;
          renderPrescriptionList();
        }
        return;
      }

      // Remove drug from Rx
      const rmRx = target.closest("[data-remove-rx]");
      if (rmRx) {
        const p = getSelectedDoctorPatient();
        p.rx.items.splice(Number(rmRx.dataset.removeRx), 1);
        renderPrescriptionList();
        return;
      }

      // Close Online Popover when clicking outside
      const pop = $("#online-popover");
      if (pop && !pop.classList.contains("is-hidden") && !target.closest(".wasl-online-wrap")) {
        pop.classList.add("is-hidden");
      }
    });

    // Change events (Switches, inputs)
    document.addEventListener("change", (e) => {
      const t = e.target;

      // Toggle 9th-month exercises
      if (t.matches("[data-toggle-exercises]")) {
        toggleExercises(t.dataset.toggleExercises, t.checked);
        return;
      }

      // Toggle Staff Permissions
      if (t.matches("[data-staff-id]")) {
        const st = state.staff.find((s) => s.id === t.dataset.staffId);
        if (st) {
          st.perms[t.dataset.permKey] = t.checked;
          showToast(`تم تحديث صلاحيات ${st.name} وحفظها فوراً.`, "ok");
        }
        return;
      }
    });

    // Input events (live search & editable rx fields)
    document.addEventListener("input", (e) => {
      const t = e.target;
      if (t.id === "wasl-drug-search") {
        renderDrugSearchResults();
      } else if (t.id === "wasl-queue-filter") {
        renderDoctorQueue();
      } else if (t.id === "registry-search") {
        renderDoctorRegistry();
      } else if (t.matches("[data-rx-dose-idx]")) {
        const p = getSelectedDoctorPatient();
        const idx = Number(t.dataset.rxDoseIdx);
        if (p.rx.items[idx]) p.rx.items[idx].dose = t.value;
      } else if (t.id === "wasl-rx-advice") {
        getSelectedDoctorPatient().rx.advice = t.value;
      } else if (t.id === "wasl-rx-followup") {
        getSelectedDoctorPatient().rx.followUp = t.value;
      } else if (t.id === "prof-dob") {
        const badge = $("#p-dob-age-badge");
        if (badge) badge.textContent = `العمر المحسوب: ${calcAgeFromDob(t.value)}`;
      } else if (t.matches("[data-eh-idx]")) {
        const p = getActivePatient();
        const idx = Number(t.dataset.ehIdx);
        if (p.extraHusbands[idx]) p.extraHusbands[idx][t.dataset.ehKey] = t.value;
      }
    });

    // Althea Testimonial Deck Navigation
    const prevRev = $("#althea-prev-review");
    const nextRev = $("#althea-next-review");
    if (prevRev) {
      prevRev.addEventListener("click", () => {
        state.activeReviewIndex--;
        renderLandingReviews();
      });
    }
    if (nextRev) {
      nextRev.addEventListener("click", () => {
        state.activeReviewIndex++;
        renderLandingReviews();
      });
    }

    // Dedicated Button & Form Handlers
    const onlineBtn = $("#btn-online-popover");
    if (onlineBtn) {
      onlineBtn.addEventListener("click", () => {
        const pop = $("#online-popover");
        if (!pop) return;
        const hidden = pop.classList.toggle("is-hidden");
        onlineBtn.setAttribute("aria-expanded", String(!hidden));
      });
    }

    const bellBtn = $("#btn-wasl-bell");
    if (bellBtn) {
      bellBtn.addEventListener("click", () => switchDoctorTab("alerts"));
    }

    const themeBtn = $("#btn-wasl-theme");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        state.doctorTheme = state.doctorTheme === "dark" ? "light" : "dark";
        $("#view-doctor").setAttribute("data-wasl-theme", state.doctorTheme);
        showToast(state.doctorTheme === "dark" ? "تم التبديل إلى مظهر دكتور وَصْل الليلي (بنتو ليلي)." : "تم التبديل إلى مظهر دكتور وَصْل الفاتح.");
      });
    }

    // Call Next Patient in Queue
    const callNextBtn = $("#btn-call-next");
    if (callNextBtn) {
      callNextBtn.addEventListener("click", () => {
        const currentInRoom = state.patients.find((p) => p.queueStatus === "in_room");
        const nextWaiting = state.patients.find((p) => p.queueStatus === "waiting");
        if (!nextWaiting) {
          // Reset queue cycle gracefully for demo repeatability
          state.patients.forEach((p, i) => {
            p.queueStatus = i === 0 ? "in_room" : "waiting";
          });
          state.selectedDoctorPatientId = state.patients[0].id;
          renderDoctorDashboard();
          showToast("تم إعادة تدوير الدور التجريبي — نور أحمد داخل الكشف الآن.", "ok");
          return;
        }
        if (currentInRoom) currentInRoom.queueStatus = "done";
        nextWaiting.queueStatus = "in_room";
        state.selectedDoctorPatientId = nextWaiting.id;
        renderDoctorDashboard();
        showToast(`🔔 تم النداء على ${nextWaiting.name} وفتح ملفها الطبي فوراً.`, "ok");
      });
    }

    // Print Prescription Modal
    const printBtn = $("#btn-print-rx");
    if (printBtn) printBtn.addEventListener("click", openRxPrintModal);

    const triggerPrint = $("#btn-trigger-print");
    if (triggerPrint) {
      triggerPrint.addEventListener("click", () => {
        window.print();
      });
    }

    // Demo High BP/Sugar Button in Patient App
    const demoHighBtn = $("#btn-demo-high-reading");
    if (demoHighBtn) {
      demoHighBtn.addEventListener("click", () => {
        $("#pv-sys").value = "155";
        $("#pv-dia").value = "98";
        $("#pv-fast").value = "116";
        $("#pv-post").value = "168";
        recordPatientVitals(155, 98, 116, 168);
      });
    }

    // Patient Vitals Form Submit
    const vitalsForm = $("#patient-vitals-form");
    if (vitalsForm) {
      vitalsForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const sys = Number($("#pv-sys").value) || null;
        const dia = Number($("#pv-dia").value) || null;
        const fast = Number($("#pv-fast").value) || null;
        const post = Number($("#pv-post").value) || null;
        if (!sys && !dia && !fast && !post) {
          showToast("يرجى إدخال قراءة ضغط أو سكر واحدة على الأقل.", "danger");
          return;
        }
        recordPatientVitals(sys, dia, fast, post);
        vitalsForm.reset();
      });
    }

    // Period Tracker Form Submit
    const periodForm = $("#period-tracker-form");
    if (periodForm) {
      periodForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const p = getActivePatient();
        p.periodTracker.lastDate = $("#pt-last-date").value;
        p.periodTracker.cycleLength = Number($("#pt-cycle-len").value) || 28;
        renderPeriodTracker();
        showToast("✓ تم تحديث حسابات الدورة الشهرية وأيام التبويض.", "ok");
      });
    }

    // Patient Real Image Upload Preview (Labs Tab)
    const fileInput = $("#p-file-input");
    if (fileInput) {
      fileInput.addEventListener("change", (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          state.pendingUploadDataUrl = reader.result;
          const prev = $("#p-upload-preview");
          const img = $("#p-upload-preview-img");
          if (img) img.src = reader.result;
          if (prev) prev.classList.remove("is-hidden");
        };
        reader.readAsDataURL(file);
      });
    }

    const confirmUploadBtn = $("#p-confirm-upload-btn");
    if (confirmUploadBtn) {
      confirmUploadBtn.addEventListener("click", () => {
        const p = getActivePatient();
        const cat = state.patientUploadCat;
        const catNames = {
          lab: { title: "تحليل طبي مرفوع من الموبايل", detected: "CBC · كشف تلقائي OCR" },
          ultrasound: { title: "صورة سونار مرفوعة من الموبايل", detected: "Ultrasound · سونار" },
          report: { title: "تقرير طبي مرفوع من الموبايل", detected: "Medical Report · تقرير" }
        };
        p.labs.unshift({
          id: "up-" + Date.now(),
          category: cat,
          title: catNames[cat].title,
          detectedType: catNames[cat].detected,
          date: formatTimeNow(),
          imageKept: true,
          sizeMb: "2.1 MB",
          metrics:
            cat === "lab"
              ? [
                  { name: "الهيموجلوبين (Hb)", current: "11.1 g/dL", previous: "10.8 g/dL", trend: "↑ تحسن +0.3", abnormal: false },
                  { name: "الصفائح (Platelets)", current: "249 ×10³", previous: "245 ×10³", trend: "مستقر", abnormal: false }
                ]
              : []
        });
        state.pendingUploadDataUrl = null;
        $("#p-upload-preview").classList.add("is-hidden");
        $("#p-file-input").value = "";
        state.patientFolderFilter = cat;
        renderPatientLabs();
        renderDoctorDashboard();
        showToast("✓ تم رفع الملف بنجاح وحفظه في المجلد الصحيح ومزامنته مع لوحة الدكتور!", "ok");
      });
    }

    // Demo 1-Click CBC OCR Upload
    const demoCbcBtn = $("#btn-demo-cbc-upload");
    if (demoCbcBtn) demoCbcBtn.addEventListener("click", addDemoCbcUpload);

    // Patient Chat Form (NO AI Bot — Direct to Clinic)
    const chatForm = $("#wa-chat-form");
    if (chatForm) {
      chatForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const inp = $("#wa-msg-input");
        const text = inp.value.trim();
        if (!text) return;
        const p = getActivePatient();
        p.chat.push({
          id: "pm-" + Date.now(),
          sender: "patient",
          text,
          time: formatTimeNow(),
          isUrgent: false
        });
        inp.value = "";
        renderPatientChat();
        showToast("✓ وصلت رسالتك مباشرة إلى عيادة د. محمد حشيش.", "ok");
      });
    }

    // Patient Chat Photo Attachment
    const waPhotoInput = $("#wa-photo-input");
    if (waPhotoInput) {
      waPhotoInput.addEventListener("change", (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const p = getActivePatient();
          p.chat.push({
            id: "pm-img-" + Date.now(),
            sender: "patient",
            text: "تم إرفاق صورة للطبيب",
            imageUrl: reader.result,
            time: formatTimeNow(),
            isUrgent: false
          });
          waPhotoInput.value = "";
          renderPatientChat();
          showToast("✓ تم إرسال الصورة مباشرة للعيادة.", "ok");
        };
        reader.readAsDataURL(file);
      });
    }

    // Add Extra / Previous Husband button
    const addHusBtn = $("#btn-add-husband");
    if (addHusBtn) {
      addHusBtn.addEventListener("click", () => {
        const p = getActivePatient();
        p.extraHusbands.push({ name: "", note: "" });
        renderPatientProfile();
        showToast("تم إضافة خانة بيانات زوج سابق / آخر.");
      });
    }

    // Save Patient Profile
    const profForm = $("#patient-profile-form");
    if (profForm) {
      profForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const p = getActivePatient();
        p.name = $("#prof-name").value.trim() || p.name;
        p.firstName = p.name.split(" ")[0] || p.firstName;
        p.dob = $("#prof-dob").value || p.dob;
        p.marriageDate = $("#prof-marriage").value || p.marriageDate;
        p.children = $("#prof-children").value.trim();
        p.job = $("#prof-job").value.trim();
        p.phone = $("#prof-phone").value.trim();
        p.address = $("#prof-address").value.trim();
        p.husband = {
          name: $("#prof-h-name").value.trim(),
          age: $("#prof-h-age").value.trim(),
          job: $("#prof-h-job").value.trim(),
          phone: $("#prof-h-phone").value.trim()
        };
        renderPatientApp();
        renderDoctorDashboard();
        showToast("✓ تم حفظ بياناتك وتحديث ملفك فوراً في لوحة دكتور وَصْل.", "ok");
      });
    }

    // Patient Feedback Form
    const fbForm = $("#patient-feedback-form");
    if (fbForm) {
      fbForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const text = $("#p-feedback-text").value.trim();
        if (!text) {
          showToast("يرجى كتابة ملاحظتك قبل الإرسال.", "danger");
          return;
        }
        const p = getActivePatient();
        state.reviews.unshift({
          name: p.name,
          tag: "تقييم عبر تطبيق المريضة",
          stars: state.patientRating,
          date: "اليوم",
          text
        });
        state.activeReviewIndex = 0;
        $("#p-feedback-text").value = "";
        renderLandingReviews();
        showToast("💛 شكراً لكِ! تم إرسال تقييمك للعيادة وإضافته لآراء المريضات.", "ok");
      });
    }

    // Doctor Announcement Form
    const annForm = $("#wasl-announcement-form");
    if (annForm) {
      annForm.addEventListener("submit", (e) => {
        e.preventDefault();
        publishAnnouncement($("#wasl-announcement-input").value);
      });
    }

    // Doctor Broadcast Form
    const bcForm = $("#wasl-broadcast-form");
    if (bcForm) {
      bcForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const inp = $("#wasl-broadcast-input");
        if (!inp.value.trim()) {
          showToast("اكتب نص البرودكاست أولاً.", "danger");
          return;
        }
        sendBroadcast(inp.value.trim());
        inp.value = "";
      });
    }

    // Booking Modal Receipt Upload & Demo Receipt
    const bkReceiptInput = $("#bk-receipt-input");
    if (bkReceiptInput) {
      bkReceiptInput.addEventListener("change", (e) => {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        state.pendingBookingReceipt = f.name;
        $("#bk-receipt-status").textContent = `✓ تم إرفاق الإيصال: ${f.name}`;
        showToast("✓ تم إرفاق سكرين شوت إيصال الدفع بنجاح.", "ok");
      });
    }

    const demoReceiptBtn = $("#btn-demo-receipt");
    if (demoReceiptBtn) {
      demoReceiptBtn.addEventListener("click", () => {
        state.pendingBookingReceipt = "InstaPay_Receipt_48291.png";
        $("#bk-receipt-status").textContent = "✓ تم إرفاق إيصال إنستا باي تجريبي (رقم مرجعي #48291)";
        showToast("✓ تم إرفاق إيصال إنستا باي تجريبي بنجاح.", "ok");
      });
    }

    // Booking Form Submit
    const bkForm = $("#booking-form");
    if (bkForm) {
      bkForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = $("#bk-name").value.trim();
        const phone = $("#bk-phone").value.trim();
        const serviceEl = $('input[name="bk-service"]:checked');
        const service = serviceEl ? serviceEl.value : "متابعة حمل";
        const date = $("#bk-date").value;
        const slot = $("#bk-slot").value;
        if (!name || !phone) {
          showToast("يرجى إدخال اسم المريضة ورقم الموبايل.", "danger");
          return;
        }
        closeModal("booking-modal");
        bkForm.reset();
        state.pendingBookingReceipt = null;
        $("#bk-receipt-status").textContent = "لم يتم اختيار ملف بعد";
        showToast(`✓ تم تأكيد حجز ${name} (${service}) يوم ${date} الساعة ${slot} وتفعيل الخدمة!`, "ok");
      });
    }

    // Escape closes open modals
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        $$(".modal-backdrop:not(.is-hidden)").forEach((m) => m.classList.add("is-hidden"));
      }
    });
  }

  // ------------------------------------------------------------------------
  // 11. BOOTSTRAP
  // ------------------------------------------------------------------------
  function init() {
    bindEvents();
    renderLandingReviews();
    initAltheaAnimations();
    renderPatientApp();
    renderDoctorDashboard();
    renderSwitcherBadges();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
