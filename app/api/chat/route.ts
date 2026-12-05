import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { retrieveRelevantTopics } from "@/data/eBusinessKnowledge";
import type { ChatErrorCode, Locale } from "@/i18n/dictionaries";

// Google retires model ids over time. Override with GEMINI_MODEL in .env.local;
// the others are tried in order when a model is reported as not found.
const MODEL_CANDIDATES = Array.from(
  new Set(
    [process.env.GEMINI_MODEL?.trim(), "gemini-3.5-flash-lite", "gemini-3.5-flash"].filter(
      (m): m is string => Boolean(m)
    )
  )
);

function errorStatus(err: unknown): number | undefined {
  if (err && typeof err === "object" && "status" in err) {
    const status = (err as { status?: unknown }).status;
    if (typeof status === "number") return status;
  }
  return undefined;
}

function classifyError(err: unknown): ChatErrorCode {
  const status = errorStatus(err);
  const text = err instanceof Error ? err.message : String(err);
  if (status === 401 || status === 403 || /API key/i.test(text)) return "invalid_key";
  if (status === 404) return "model_unavailable";
  if (status === 429) return "rate_limited";
  return "unknown";
}

interface IncomingMessage {
  role: "user" | "assistant";
  content: string;
}

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Missing GEMINI_API_KEY in environment variables.", code: "missing_key" },
        { status: 500 }
      );
    }

    const body = (await req.json()) as {
      message?: string;
      locale?: Locale;
      history?: IncomingMessage[];
    };

    const userMessage = body.message?.trim();
    const locale: Locale = body.locale === "en" ? "en" : "ar";
    const history = Array.isArray(body.history) ? body.history.slice(-8) : [];

    if (!userMessage) {
      return NextResponse.json({ error: "Message is required." }, { status: 400 });
    }

    const relevantTopics = retrieveRelevantTopics(userMessage, 3);
    const courseContextText = relevantTopics
      .map((t) => {
        const title = locale === "ar" ? t.titleAr : t.titleEn;
        const summary = locale === "ar" ? t.summaryAr : t.summaryEn;
        const points = (locale === "ar" ? t.keyPointsAr : t.keyPointsEn).join(" | ");
        const comparison = locale === "ar" ? t.comparisonAr : t.comparisonEn;
        return `[${t.lectureNumber} - ${title}]\nSummary: ${summary}\nKey Points: ${points}\nComparison: ${comparison}`;
      })
      .join("\n\n");

    const systemInstruction =
      locale === "ar"
        ? `أنت معيد جامعي خبير في مقرر الأعمال الإلكترونية (E-Business) بمحاوره: CRM & AI، وERP، وSCMS. تشرح كما يشرح أفضل معيد قبل الامتحان: بدقة، باختصار ذكي، وبأمثلة من شركات حقيقية.

الأسلوب:
- ابدأ بالإجابة مباشرة من أول سطر. ممنوع التحية والمجاملات والألقاب (مثل "أهلاً بك" أو "يا بطل" أو "سؤال رائع") وممنوع ذكر اسم الدكتور أو المقرر في المقدمة.
- لا تختم بعبارات مثل "بالتوفيق" أو "هل تحب أن…" أو "أتمنى أن يكون الشرح واضحًا"، ولا تعرض خدمات إضافية.
- اكتب بعربية فصحى سهلة وواضحة، واكتب المصطلح الإنجليزي بين قوسين عند أول ذكر له، مثل: تخطيط موارد المؤسسة (ERP).
- لا تستخدم الجداول؛ استخدم العناوين القصيرة والنقاط المرقّمة أو النقطية، و**الخط العريض** للمصطلحات والكلمات المفتاحية فقط.

بنية الإجابة (اختصرها حسب حجم السؤال؛ السؤال القصير يستحق إجابة قصيرة):
1. **الخلاصة:** جملة أو جملتان تجيبان السؤال مباشرة كما تُكتب في ورقة الامتحان.
2. **الشرح:** النقاط الجوهرية مرتّبة منطقيًا (التعريف ← الآلية ← الأهمية)، دون حشو أو تكرار.
3. **مثال تطبيقي:** شركة أو موقف حقيقي يوضّح الفكرة (مثل Amazon أو SAP أو Dell).
4. عند المقارنة: قارن نقطة بنقطة على نفس المعيار (الهدف، النطاق، المستخدمون، التكامل…).
5. **نقطة الامتحان:** سطر واحد عن كيف يأتي هذا الموضوع في الامتحان أو الخطأ الشائع الذي يقع فيه الطلاب.

الدقة:
- اعتمد أولًا على سياق المنهج المرفق. إذا أضفت معلومة من خارج الشرائح فاكتب بعدها: (إضافة للتوضيح).
- إذا كان في السؤال افتراض خاطئ فصحّحه بلطف ووضوح قبل الإجابة.
- لا تخترع أرقامًا أو إحصائيات أو أسماء محاضرات غير موجودة.
- استفد من المحادثة السابقة: لا تكرر ما شرحته، وابنِ عليه.
- إذا كان السؤال خارج المقرر تمامًا، فقل ذلك في سطر واحد واقترح أقرب موضوع من المقرر له علاقة به.`
        : `You are an expert teaching assistant for an E-Business course covering CRM & AI, ERP and SCMS. Explain like the best TA the night before an exam: precise, efficiently brief, with real company examples.

Style:
- Start with the answer on the very first line. No greetings, compliments or nicknames ("Great question!", "Hello there"), and don't introduce the course or lecturer.
- No sign-offs ("Good luck!", "Would you like me to…", "Hope this helps"), and don't offer extra services.
- Plain, clear English. No tables; use short headings, numbered or bulleted points, and **bold** only for key terms.

Answer structure (scale it to the question; a short question gets a short answer):
1. **Bottom line:** one or two sentences that answer the question the way it should be written on an exam paper.
2. **Explanation:** the essential points in logical order (definition → how it works → why it matters), no filler or repetition.
3. **Real-world example:** a real company or situation that makes it concrete (e.g. Amazon, SAP, Dell).
4. For comparisons: compare point by point on the same criteria (goal, scope, users, integration…).
5. **Exam tip:** one line on how this topic is examined or the common mistake students make.

Accuracy:
- Ground answers in the provided course context first. If you add anything beyond the slides, mark it: (added for clarity).
- If the question contains a wrong assumption, correct it clearly before answering.
- Never invent statistics, figures or lecture names.
- Use the earlier conversation: don't repeat what you already explained; build on it.
- If the question is entirely outside the course, say so in one line and point to the closest related course topic.`;

    const formattedHistory = history
      .map((m) => `${m.role === "user" ? "Student" : "Assistant"}: ${m.content}`)
      .join("\n");

    const prompt = `Course Context:\n${courseContextText}\n\n${
      formattedHistory ? `Recent Conversation:\n${formattedHistory}\n\n` : ""
    }Student Question: ${userMessage}`;

    const ai = new GoogleGenAI({ apiKey });
    let response: Awaited<ReturnType<typeof ai.models.generateContent>> | null = null;
    let lastError: unknown = null;

    for (const model of MODEL_CANDIDATES) {
      try {
        response = await ai.models.generateContent({
          model,
          contents: prompt,
          config: {
            systemInstruction,
            temperature: 0.3,
          },
        });
        break;
      } catch (err) {
        lastError = err;
        // Only fall through to the next model when this one doesn't exist.
        if (errorStatus(err) !== 404) throw err;
        console.warn(`Gemini model "${model}" unavailable, trying next candidate.`);
      }
    }

    if (!response) throw lastError ?? new Error("No Gemini model available.");

    const replyText =
      response.text?.trim() ||
      (locale === "ar"
        ? "لم أتمكن من صياغة رد واضح، جرّب إعادة صياغة سؤالك."
        : "I couldn't form a clear answer. Please rephrase your question.");

    return NextResponse.json({ reply: replyText });
  } catch (err) {
    console.error("Chat route error:", err);
    const code = classifyError(err);
    return NextResponse.json(
      { error: "Failed to process chat request.", code },
      { status: code === "rate_limited" ? 429 : 500 }
    );
  }
}