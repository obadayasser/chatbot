export interface StudyTopic {
  id: string;
  lectureNumber: string;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  keyPointsAr: string[];
  keyPointsEn: string[];
  comparisonAr: string;
  comparisonEn: string;
  quizQuestionAr: string;
  quizAnswerAr: string;
  quizQuestionEn: string;
  quizAnswerEn: string;
  keywords: string[];
}

export const COURSE_TOPICS: StudyTopic[] = [
  {
    id: "lec-1-ebusiness",
    lectureNumber: "Lec 1",
    titleAr: "مقدمة في الأعمال الإلكترونية (Introduction to E-Business)",
    titleEn: "Introduction to E-Business",
    summaryAr:
      "الأعمال الإلكترونية تعني توظيف تقنيات المعلومات والاتصالات (ICT) لدعم وتطوير كافة العمليات الداخلية والخارجية للمنشأة—وليس البيع والشراء عبر الإنترنت فقط—مثل ربط ERP بالعملاء والموردين.",
    summaryEn:
      "E-Business leverages ICT to support and streamline internal and external business operations beyond online buying/selling—such as connecting ERP with suppliers and customers.",
    keyPointsAr: [
      "النماذج الأساسية: B2B (مثل Intel مع Dell)، B2C (مثل Amazon وNetflix)، C2C، وB2G.",
      "الأثر والمزايا: وصول عالمي 24/7، تخصيص عالي (Hyper-Personalization)، أتمتة العمليات، وتحليلات مبنية على البيانات.",
      "التحديات: التكاليف الرأسية والصيانة، الأمن السيبراني، تكامل الأنظمة القديمة، والتوافقية (Interoperability).",
      "مثال تطبيقي: أنظمة SAP ERP توفر رؤية لحظية للبيانات عبر المالية واللوجستيات والمبيعات وتدعم استراتيجية Once-Only.",
    ],
    keyPointsEn: [
      "Core models: B2B (e.g., Intel & Dell), B2C (e.g., Amazon, Netflix), C2C, and B2G.",
      "Impact & advantages: 24/7 global reach, hyper-personalization, process automation, and data-driven decisions.",
      "Challenges: capital/maintenance costs, cybersecurity risks, legacy system integration, and interoperability.",
      "Real-world example: SAP provides real-time cross-functional visibility and once-only enterprise consistency.",
    ],
    comparisonAr:
      "E-Business أوسع من E-Commerce: E-Commerce يركز على المعاملات التجارية والبيع والشراء الإلكتروني، بينما E-Business يشمل ذلك بالإضافة إلى العمليات الداخلية، إدارة المخزون والمالية، والتكامل الرقمي الكامل.",
    comparisonEn:
      "E-Business is broader than E-Commerce: E-Commerce focuses on online commercial transactions, whereas E-Business spans internal operations, inventory/finance, and integrated digital workflows.",
    quizQuestionAr:
      "لماذا لا يُعد تطبيق E-Business مجرد إنشاء متجر إلكتروني لبيع المنتجات؟",
    quizAnswerAr:
      "لأن E-Business يشمل العمليات الداخلية وتكامل الأنظمة (مثل ERP وربط الموردين والمالية والمخزون)، بينما يقتصر E-Commerce على جانب البيع والشراء والمعاملات التجارية.",
    quizQuestionEn:
      "Why is E-Business broader than simply running an online storefront?",
    quizAnswerEn:
      "Because E-Business covers end-to-end internal processes and system integration (such as ERP, finance, inventory, and partner workflows), whereas E-Commerce centers on commercial buying and selling transactions.",
    keywords: [
      "e-business",
      "ebusiness",
      "e-commerce",
      "ecommerce",
      "b2b",
      "b2c",
      "c2c",
      "b2g",
      "sap",
      "ict",
      "interoperability",
      "الأعمال الإلكترونية",
      "التجارة الإلكترونية",
    ],
  },
  {
    id: "lec-2-crm-ai",
    lectureNumber: "Lec 2",
    titleAr: "إدارة علاقات العملاء والذكاء الاصطناعي (CRM & AI)",
    titleEn: "Customer Relationship Management (CRM) & AI",
    summaryAr:
      "يركز CRM على تحسين تفاعلات العملاء ورضاهم وولائهم عبر تحليل بياناتهم وتقديم تجارب مخصصة، ويعزز الذكاء الاصطناعي ذلك عبر التحليلات التنبؤية، البوتات الذكية 24/7، وتحليل المشاعر.",
    summaryEn:
      "CRM improves customer interaction, satisfaction, and loyalty using customer data, while AI enhances it through predictive analytics, 24/7 smart chat tools, and sentiment analysis.",
    keyPointsAr: [
      "دور الذكاء الاصطناعي في CRM: تعزيز تحليل البيانات، أدوات المحادثة الذكية على مدار الساعة، والتحليلات التنبؤية المبنية على البيانات التاريخية.",
      "فوائد دمج AI: رفع الكفاءة وأتمتة المهام الروتينية، تخصيص تجربة العميل، دعم القرار وتحسين ROI، وفهم مشاعر العملاء (Sentiment Analysis).",
      "تحديات الدمج: مخاوف خصوصية وأمان البيانات، الحاجة لبنية تحتية تقنية قوية، والمقاومة الثقافية للموظفين.",
      "أمثلة ناجحة: Amazon للتوصيات المخصصة، Salesforce للرؤى والتحليلات المدعومة بالذكاء الاصطناعي، وNetflix لتخصيص المحتوى.",
    ],
    keyPointsEn: [
      "AI in CRM: enhanced data analysis, 24/7 smart chat assistants, and historical predictive analytics.",
      "Benefits: automation and efficiency, personalized customer experiences, informed decisions/better ROI, and sentiment analysis.",
      "Challenges: data privacy/security concerns, advanced IT infrastructure requirements, and cultural/employee resistance.",
      "Case studies: Amazon personalized recommendations, Salesforce AI-driven insights, and Netflix tailored content.",
    ],
    comparisonAr:
      "الـ CRM التقليدي يسجل التفاعلات ويدير العلاقات، بينما CRM المدعوم بالـ AI يتنبأ بسلوك العميل المستقبلي، يحلل المشاعر تلقائيًا، ويخصص التفاعل لحظيًا على نطاق واسع.",
    comparisonEn:
      "Traditional CRM records interactions and manages relationships, whereas AI-enabled CRM forecasts future customer behavior, analyzes sentiment automatically, and personalizes engagement at scale.",
    quizQuestionAr:
      "ما أبرز تحدٍ تنظيمي وبشري يواجه الشركات عند دمج الذكاء الاصطناعي في CRM بجانب الجوانب التقنية؟",
    quizAnswerAr:
      "قضايا خصوصية وأمان البيانات والمقاومة الثقافية من الموظفين بسبب القلق الوظيفي، مما يتطلب حوكمة واضحة وتواصلًا فعالًا.",
    quizQuestionEn:
      "Beyond technical infrastructure, what key privacy and human challenges arise when integrating AI into CRM?",
    quizAnswerEn:
      "Data privacy/security risks and cultural resistance from employees concerned about job security, requiring clear governance and change communication.",
    keywords: [
      "crm",
      "customer relationship",
      "ai",
      "artificial intelligence",
      "sentiment",
      "predictive",
      "amazon",
      "salesforce",
      "netflix",
      "العملاء",
      "الذكاء الاصطناعي",
      "المشاعر",
    ],
  },
  {
    id: "lec-3-erp",
    lectureNumber: "Lec 3",
    titleAr: "أنظمة تخطيط موارد المؤسسة (ERP Systems)",
    titleEn: "Enterprise Resource Planning (ERP) Systems",
    summaryAr:
      "نظام ERP منصة معلومات متكاملة تدعم عمليات المنشأة عبر بيانات مشتركة وقواعد عمل مترابطة، وتحل مشاكل الأنظمة المنفصلة عبر ترسيخ مفهوم Single Source of Truth (SSOT).",
    summaryEn:
      "An ERP system is an integrated information platform supporting enterprise processes via shared data and connected business rules, overcoming siloed systems through a Single Source of Truth (SSOT).",
    keyPointsAr: [
      "مشاكل الأنظمة المنفصلة الخمس: تجزؤ البيانات، تكرار إدخالها، غياب الرؤية الشاملة، صعوبة تتبع المعاملات، وارتفاع تكلفة التكامل.",
      "مبادئ SSOT: تعريف البيانات الرئيسية (Master Data)، إدخالها مرة واحدة، تحديد الملكية، وضبط الجودة والتحقق.",
      "الخصائص السبع لـ ERP: التكامل، قاعدة البيانات المشتركة، المعالجة في الوقت المناسب، أفضل الممارسات، التهيئة والتوسع، التتبع والمراجعة، ودعم القرار.",
      "المعمارية والتطور: 5 طبقات معمارية، وتطور من ERP إلى ERP II وCloud ERP، مع 5 مراحل لدورة حياة المشروع وحالة Al Noor Industries.",
    ],
    keyPointsEn: [
      "Five siloed-system problems: data fragmentation, duplicate entry, lack of unified view, hard transaction tracking, and high integration cost.",
      "SSOT pillars: define master data, enter once, assign domain ownership, and enforce data quality validation.",
      "Seven ERP traits: integration, shared database, timely processing, best practices, configurability/scale, auditability, and decision support.",
      "Architecture & lifecycle: 5 architectural layers, evolution to ERP II and Cloud ERP, 5 project lifecycle phases, and the Al Noor Industries case.",
    ],
    comparisonAr:
      "الأنظمة الوظيفية (Functional Systems) تخدم قسمًا واحدًا ببيانات محلية قد تتكرر أو تتعارض، بينما نظام ERP يربط عدة إدارات (مبيعات، مخزون، مشتريات، مالية، HR) عبر نموذج بيانات مشترك وسير عمل عابر للوظائف.",
    comparisonEn:
      "Functional systems serve isolated departments with potentially duplicated local data, whereas ERP connects cross-functional processes (sales, inventory, procurement, finance, HR) on shared data and unified rules.",
    quizQuestionAr:
      "لماذا لا يتحقق مفهوم Single Source of Truth (SSOT) لمجرد شراء برنامج ERP؟",
    quizAnswerAr:
      "لأن SSOT ممارسة حوكمة والتزام مؤسسي يتطلب تعريف البيانات الرئيسية، وتحديد مالكي البيانات، وتطبيق قواعد الجودة والتحقق، وليس مجرد شراء برمجيات.",
    quizQuestionEn:
      "Why isn't a Single Source of Truth (SSOT) achieved automatically just by purchasing ERP software?",
    quizAnswerEn:
      "Because SSOT requires organizational governance—defining master data, assigning data owners, and enforcing validation and quality rules across departments.",
    keywords: [
      "erp",
      "ssot",
      "single source of truth",
      "master data",
      "functional system",
      "cloud erp",
      "erp ii",
      "al noor",
      "bpr",
      "الموارد",
      "البيانات الرئيسية",
      "النور",
    ],
  },
  {
    id: "lec-4-scms",
    lectureNumber: "Lec 4",
    titleAr: "أنظمة إدارة سلسلة الإمداد (SCMS)",
    titleEn: "Supply Chain Management Systems (SCMS)",
    summaryAr:
      "تُعنى إدارة سلسلة الإمداد بتخطيط وتنسيق والتحكم في تدفق المنتجات والمعلومات والأموال من موردي المواد الخام إلى العملاء النهائيين، وتعمل SCMS على رقمنة وأتمتة هذه التدفقات عبر الشبكة.",
    summaryEn:
      "SCM plans, coordinates, and controls product, information, and financial flows from raw-material suppliers to end customers, while SCMS digitizes and automates these end-to-end network flows.",
    keyPointsAr: [
      "التدفقات الثلاثة: تدفق المنتجات (Product Flow)، تدفق المعلومات في الاتجاهين، وتدفق الأموال (فواتير، مدفوعات، مرتجعات).",
      "الوحدات الأساسية: تخطيط الطلب والعرض، المشتريات، إدارة المخزون، إدارة المستودعات (WMS)، إدارة النقل (TMS)، إدارة الأوامر، SRM، وبرج المراقبة (Control Tower).",
      "التقنيات الداعمة: IoT/GPS، Barcode/RFID، EDI/APIs، Blockchain، الروبوتات، Big Data، Digital Twin، وRPA.",
      "الذكاء الاصطناعي التوليدي والوكيل (Generative & Agentic AI): الإجابة باللغة الطبيعية ومراقبة الأحداث واقتراح أو تنفيذ إجراءات مثل إعادة توجيه الشحنات.",
    ],
    keyPointsEn: [
      "Three flows: product flow, bidirectional information flow, and financial flow (invoices, payments, returns).",
      "Core modules: demand/supply planning, procurement, inventory, WMS, TMS, order management, SRM, and Control Tower.",
      "Enabling tech: IoT/GPS, Barcode/RFID, EDI/APIs, Blockchain, robotics, big data, Digital Twin, and RPA.",
      "Generative & Agentic AI: natural-language copilots plus event-driven agents that sense disruptions, analyze impact, and act.",
    ],
    comparisonAr:
      "يركز ERP على المعاملات التشغيلية وسلامة السجلات الأساسية عبر المالية والمبيعات والمخزون والموارد البشرية، بينما يركز SCMS المتخصص على التخطيط المتقدم والتحسين وسيناريوهات الشبكة عبر الموردين والموزعين والعملاء.",
    comparisonEn:
      "ERP focuses on core operational transactions and system-of-record integrity across enterprise functions, whereas dedicated SCMS focuses on advanced planning, network optimization, and multi-tier supply scenarios.",
    quizQuestionAr:
      "كيف يختلف دور Agentic AI في سلسلة الإمداد عن مجرد أداة استعلام تقليدية؟",
    quizAnswerAr:
      "يعمل Agentic AI وفق دورة Sense → Analyze → Act: يكتشف حدثًا مثل تأخر شحنة، ويحلل الأثر والبدائل، ثم ينفذ أو يرشح إجراءً مثل إعادة التوجيه وتحديث المخزون وإشعار الأطراف.",
    quizQuestionEn:
      "How does Agentic AI in SCM go beyond a passive query tool?",
    quizAnswerEn:
      "It follows a Sense → Analyze → Act loop: detecting events like shipment delays, evaluating impacts and options, and executing or recommending actions such as rerouting and inventory updates.",
    keywords: [
      "scm",
      "scms",
      "supply chain",
      "wms",
      "tms",
      "rfid",
      "edi",
      "blockchain",
      "digital twin",
      "rpa",
      "agentic",
      "سلسلة الإمداد",
      "المستودعات",
      "النقل",
    ],
  },
];

export function retrieveRelevantTopics(query: string, limit = 3): StudyTopic[] {
  const normalized = query.toLowerCase().trim();
  if (!normalized) return COURSE_TOPICS.slice(0, limit);

  const scored = COURSE_TOPICS.map((topic) => {
    let score = 0;
    for (const kw of topic.keywords) {
      if (normalized.includes(kw.toLowerCase())) {
        score += kw.length >= 4 ? 4 : 2;
      }
    }
    const words = normalized.split(/\s+/).filter((w) => w.length > 2);
    const haystack = `${topic.titleAr} ${topic.titleEn} ${topic.summaryAr} ${topic.summaryEn}`.toLowerCase();
    for (const word of words) {
      if (haystack.includes(word)) {
        score += 1;
      }
    }
    return { topic, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const matched = scored.filter((item) => item.score > 0).map((item) => item.topic);
  return matched.length > 0 ? matched.slice(0, limit) : COURSE_TOPICS.slice(0, limit);
}