export type Locale = "ar" | "en";

export type ChatErrorCode =
  | "missing_key"
  | "invalid_key"
  | "model_unavailable"
  | "rate_limited"
  | "network"
  | "unknown";

export interface Dictionary {
  appTitle: string;
  appSubtitle: string;
  courseBadge: string;
  tabChat: string;
  tabStudy: string;
  newChat: string;
  clearHistory: string;
  noChatsYet: string;
  untitledChat: string;
  chatPlaceholder: string;
  send: string;
  listening: string;
  voiceUnsupported: string;
  thinking: string;
  quickPromptsTitle: string;
  quickPrompts: string[];
  studyTitle: string;
  studySubtitle: string;
  keyTakeaways: string;
  examComparison: string;
  practiceQuestion: string;
  showAnswer: string;
  hideAnswer: string;
  askAboutTopic: string;
  localStorageNote: string;
  apiError: string;
  apiErrors: Record<ChatErrorCode, string>;
  switchLang: string;
  notebookTitle: string;
  emptyTitle: string;
  emptyHint: string;
  youLabel: string;
  botLabel: string;
  lecturesCount: string;
  tryAsking: string;
}

export const dictionaries: Record<Locale, Dictionary> = {
  ar: {
    appTitle: "مساعد مناهج الأعمال الإلكترونية الذكي",
    appSubtitle:
      "مجمع مذاكرة وشات بوت ذكي يدعم العربية والإنجليزية، تحويل الصوت لكلام، وحفظ محادثاتك محليًا في متصفحك.",
    courseBadge: "E-Business • CRM & AI • ERP • SCMS",
    tabChat: "المساعد الذكي",
    tabStudy: "مجمع المادة والأسئلة",
    newChat: "محادثة جديدة",
    clearHistory: "مسح السجل المحلي",
    noChatsYet: "لا توجد محادثات محفوظة على هذا المتصفح بعد.",
    untitledChat: "جلسة مذاكرة جديدة",
    chatPlaceholder: "اسأل عن E-Business، CRM، ERP، أو SCMS، أو اضغط الميكروفون للتحدث...",
    send: "إرسال",
    listening: "جاري الاستماع... تحدث الآن",
    voiceUnsupported:
      "متصفحك لا يدعم تحويل الصوت لكلام تلقائيًا. جرّب Google Chrome أو Microsoft Edge أو اكتب سؤالك نصًا.",
    thinking: "جاري تحليل السؤال والرجوع لمحتوى المادة...",
    quickPromptsTitle: "أسئلة سريعة للمذاكرة",
    quickPrompts: [
      "متجر يبيع أونلاين فقط ولا يربط المخزون بالموردين: هل هو E-Business أم مجرد E-Commerce؟ علّل",
      "شركة بها 5 أقسام وكل قسم له أرقام مبيعات مختلفة: كيف يحل ERP المشكلة عبر Single Source of Truth؟",
      "إذا كان ERP يدير موارد الشركة، فلماذا تحتاج الشركة SCMS أيضًا؟ وأين يلتقي النظامان؟",
      "ما الفرق بين AI التنبؤي (Predictive) و Agentic AI داخل CRM؟ أعطني مثالًا لكل منهما",
    ],
    studyTitle: "ملخصات المحاضرات وإضافات المذاكرة",
    studySubtitle:
      "مراجعة مركزة لمحاضرات د. إسلام سميح محمد مع نقاط مقارنة وأسئلة تدريبية جاهزة للامتحان.",
    keyTakeaways: "أهم النقاط الأساسية",
    examComparison: "نقطة مقارنة مهمة للامتحان",
    practiceQuestion: "سؤال تدريبي",
    showAnswer: "إظهار الإجابة والتفسير",
    hideAnswer: "إخفاء الإجابة",
    askAboutTopic: "اسأل البوت عن هذا الموضوع",
    localStorageNote:
      "يتم حفظ محادثاتك محليًا داخل متصفحك فقط (IndexedDB) ولا يتم رفع سجل محادثاتك على قاعدة بيانات مركزية.",
    apiError:
      "تعذر الحصول على رد حاليًا. تأكد من ضبط GEMINI_API_KEY في ملف .env.local وحاول مرة أخرى.",
    apiErrors: {
      missing_key: "مفتاح GEMINI_API_KEY غير موجود. أضفه في ملف .env.local ثم أعد تشغيل الخادم.",
      invalid_key: "مفتاح GEMINI_API_KEY غير صالح أو لا يملك صلاحية. راجع المفتاح في Google AI Studio.",
      model_unavailable: "نموذج Gemini المحدد لم يعد متاحًا. اضبط GEMINI_MODEL في ملف .env.local على نموذج متاح.",
      rate_limited: "تم تجاوز حد الطلبات مؤقتًا. انتظر دقيقة ثم أعد المحاولة.",
      network: "تعذر الاتصال بالخادم. تحقق من اتصالك بالإنترنت وحاول مرة أخرى.",
      unknown: "حدث خطأ غير متوقع أثناء توليد الرد. حاول مرة أخرى بعد قليل.",
    },
    switchLang: "English",
    notebookTitle: "دفتر الجلسات",
    emptyTitle: "من أين نبدأ المذاكرة اليوم؟",
    emptyHint: "اكتب سؤالك أو اختر واحدًا من الأسئلة المقترحة، وسأجيبك اعتمادًا على محاضرات المقرر.",
    youLabel: "أنت",
    botLabel: "المساعد",
    lecturesCount: "محاضرات",
    tryAsking: "جرّب أن تسأل",
  },
  en: {
    appTitle: "Smart E-Business Academic Assistant",
    appSubtitle:
      "Bilingual study hub & AI chatbot with voice input and browser-local chat history.",
    courseBadge: "E-Business • CRM & AI • ERP • SCMS",
    tabChat: "AI Assistant",
    tabStudy: "Study Hub & Practice",
    newChat: "New Chat",
    clearHistory: "Clear Local History",
    noChatsYet: "No saved chats in this browser yet.",
    untitledChat: "New Study Session",
    chatPlaceholder: "Ask about E-Business, CRM, ERP, or SCMS, or click the mic to speak...",
    send: "Send",
    listening: "Listening... speak now",
    voiceUnsupported:
      "Speech-to-text is not supported in this browser. Try Chrome/Edge or type your question.",
    thinking: "Analyzing question against course materials...",
    quickPromptsTitle: "Quick Study Prompts",
    quickPrompts: [
      "A store sells online but its inventory isn't linked to suppliers: is that E-Business or just E-Commerce? Justify",
      "Five departments report five different sales figures: how does ERP fix this through a Single Source of Truth?",
      "If ERP already manages company resources, why does a company also need SCMS? Where do they connect?",
      "What's the difference between predictive AI and Agentic AI in CRM? Give one example of each",
    ],
    studyTitle: "Lecture Summaries & Exam Study Additions",
    studySubtitle:
      "Structured review of Dr. Islam Sameeh Mohamed's lectures plus exam comparisons and practice questions.",
    keyTakeaways: "Key Takeaways",
    examComparison: "Exam Comparison Highlight",
    practiceQuestion: "Practice Question",
    showAnswer: "Show Answer & Explanation",
    hideAnswer: "Hide Answer",
    askAboutTopic: "Ask Bot About This Topic",
    localStorageNote:
      "Your chat history is stored locally in your browser (IndexedDB) and is not persisted in a central database.",
    apiError:
      "Unable to generate a response right now. Check GEMINI_API_KEY in .env.local and try again.",
    apiErrors: {
      missing_key: "GEMINI_API_KEY is missing. Add it to .env.local and restart the server.",
      invalid_key: "GEMINI_API_KEY is invalid or not authorized. Check your key in Google AI Studio.",
      model_unavailable: "The configured Gemini model is no longer available. Set GEMINI_MODEL in .env.local to an available model.",
      rate_limited: "Rate limit reached. Wait a minute and try again.",
      network: "Couldn't reach the server. Check your connection and try again.",
      unknown: "Something went wrong while generating a reply. Please try again shortly.",
    },
    switchLang: "العربية",
    notebookTitle: "Session Notebook",
    emptyTitle: "Where should we start studying today?",
    emptyHint: "Type a question or pick a suggested one. Answers are grounded in the course lectures.",
    youLabel: "You",
    botLabel: "Assistant",
    lecturesCount: "lectures",
    tryAsking: "Try asking",
  },
};