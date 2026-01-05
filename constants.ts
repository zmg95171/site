import { ContentData } from './types';

export const CONTENT: ContentData = {
  hero: {
    headline: {
      cn: "语言，正在重新定义人与世界的连接方式",
      en: "Language is redefining how we connect with the world"
    },
    subtext: {
      cn: "信息、机会与合作，正在以多种语言同时发生。而语言能力，决定了你能进入哪个层级的世界。在全球化与 AI 并行的时代，单一语言，正在成为隐性的限制。",
      en: "Information, opportunities, and collaboration are happening simultaneously in multiple languages. Your language ability determines which layer of the world you can access. In an era shaped by globalization and AI, relying on a single language is becoming an invisible limitation."
    },
    cta: {
      cn: "开始构建多语种能力",
      en: "Start building multilingual ability"
    },
    scenarios: [
      {
        title: { cn: "机场与出入境", en: "Survival at the Border" },
        logic: { cn: "不求寒暄，只求快速通关。", en: "Focus on quick clearance, not small talk." },
        keywords: { cn: "Terminal, Transfer, Custom", en: "Terminal, Transfer, Custom" },
        sentence: { cn: "我是来旅游/探亲的。", en: "I'm here for sightseeing / visiting family." },
        iconName: "plane"
      },
      {
        title: { cn: "交通与枢纽", en: "Navigation & Transit" },
        logic: { cn: "精准识别指令，确保准时抵达。", en: "Precise instruction recognition for timely arrival." },
        keywords: { cn: "Platform, Destination, Shuttle", en: "Platform, Destination, Shuttle" },
        sentence: { cn: "哪辆车去...？", en: "Which bus goes to...?" },
        iconName: "bus"
      },
      {
        title: { cn: "酒店与入驻", en: "Smart Stay" },
        logic: { cn: "处理细节需求，保障居住品质。", en: "Handle details to ensure stay quality." },
        keywords: { cn: "Check-in, Reservation, Deposit", en: "Check-in, Reservation, Deposit" },
        sentence: { cn: "我用...名字预订过。", en: "I have a reservation under the name..." },
        iconName: "bed"
      },
      {
        title: { cn: "餐厅与进餐", en: "Dining with Ease" },
        logic: { cn: "从点餐到买单，从容享受异国风味。", en: "Enjoy dining from ordering to paying." },
        keywords: { cn: "Menu, Specialty, Bill", en: "Menu, Specialty, Bill" },
        sentence: { cn: "请给我账单。", en: "Can I have the check, please?" },
        iconName: "utensils"
      },
      {
        title: { cn: "紧急情况求助", en: "Safety & Emergency" },
        logic: { cn: "在压力下清晰求救，保护自身安全。", en: "Clear distress calls under pressure." },
        keywords: { cn: "Lost, Hospital, Police", en: "Lost, Hospital, Police" },
        sentence: { cn: "我需要帮助 / 我的护照丢了。", en: "I need help. / I lost my passport." },
        iconName: "alert"
      },
      {
        title: { cn: "社交与情感连接", en: "Family & Connection" },
        logic: { cn: "打破沉默，传递最真实的温暖。", en: "Break silence, convey warmth." },
        keywords: { cn: "Greetings, Gift, Relatives", en: "Greetings, Gift, Relatives" },
        sentence: { cn: "见到你真高兴！", en: "It's so good to see you!" },
        iconName: "users"
      }
    ]
  },
  whyNow: {
    headline: {
      cn: "英语是基础，多语种是分水岭",
      en: "English is the baseline. Multilingualism is the differentiator."
    },
    subtext: {
      cn: "英语，已经不再是竞争优势，而是进入国际信息与协作体系的基本能力。",
      en: "English is no longer a competitive advantage. It is the minimum requirement to access global information and collaboration."
    },
    description: {
      cn: "真正拉开差距的，是第二门、第三门语言。它们决定了你是否能直接获取一手信息，是否能跨文化协作，以及你是否具备不可替代性。多语种能力，本质上是选择权的放大器。",
      en: "What truly sets people apart is a second or third language. It determines whether you can access information directly, collaborate across cultures, and become genuinely irreplaceable. Multilingual ability is, at its core, a multiplier of personal choice."
    }
  },
  philosophy: {
    headline: {
      cn: "我们不重新发明语言，而是重新设计学习方式",
      en: "We don’t reinvent language — we redesign how it’s learned"
    },
    points: [
      {
        title: { cn: "从能听懂开始", en: "Start with understanding" },
        description: { cn: "不要求逐词理解，而是建立真实语感", en: "Not word-by-word accuracy, but real comprehension" }
      },
      {
        title: { cn: "从敢开口开始", en: "Start with speaking" },
        description: { cn: "不纠正口音，只关注是否清楚、是否有效", en: "No accent correction, only clarity and effectiveness" }
      },
      {
        title: { cn: "从每天一点开始", en: "Start with small daily progress" },
        description: { cn: "不追求强度，而追求长期可持续", en: "Consistency matters more than intensity" }
      }
    ],
    conclusion: {
      cn: "语言不是一次性成果，而是一种可以持续训练的能力。",
      en: "Language is not a one-time achievement. It is a skill built through continuous training."
    }
  },
  whatWeDo: {
    headline: {
      cn: "AI，让语言学习回归本质",
      en: "AI brings language learning back to what truly matters"
    },
    points: [
      { title: { cn: "智能听说训练", en: "Intelligent Practice" }, description: { cn: "聚焦真实理解与表达", en: "Real understanding & expression" } },
      { title: { cn: "即时反馈机制", en: "Instant Feedback" }, description: { cn: "告诉你是否“能被听懂”", en: "Measures if you are understood" } },
      { title: { cn: "多语种支持体系", en: "Multilingual Support" }, description: { cn: "英语、西班牙语、法语...", en: "English, Spanish, French..." } },
      { title: { cn: "低压力学习体验", en: "Low-pressure Experience" }, description: { cn: "不比较、不排名", en: "No rankings, no comparisons" } }
    ],
    conclusion: {
      cn: "我们关心的不是你比别人强多少，而是你是否在持续进步。",
      en: "What matters is not how you compare to others, but whether you are moving forward."
    }
  },
  features: {
    sectionTitle: {
      cn: "功能特色",
      en: "Features"
    },
    items: [
      {
        title: { cn: "AI 听力理解训练", en: "AI Listening Comprehension" },
        description: { cn: "从“听懂大意”开始，而不是逐词翻译。我们训练的不是单词记忆，而是你对真实语音的整体理解能力。", en: "Start with understanding the message — not translating every word. We train your ability to understand real spoken language as a whole." },
        subtext: { cn: "适用场景：日常对话｜新闻｜访谈", en: "Use cases: Daily conversations | News | Interviews" }
      },
      {
        title: { cn: "智能口语表达训练", en: "Intelligent Speaking Practice" },
        description: { cn: "敢开口，比说得完美更重要。系统鼓励你尽早开口表达，不纠正口音，不打断表达，只关注你是否清楚地传达了意思。", en: "Speaking with confidence matters more than speaking perfectly. We encourage you to start speaking early. No accent correction. No interruptions." },
      },
      {
        title: { cn: "听说即时反馈与评分", en: "Instant Feedback & Assessment" },
        description: { cn: "每一次开口，都有清晰反馈。系统会即时告诉你是否听懂了主要内容，是否表达清楚。评分不是为了比较，而是为了让进步看得见。", en: "Every attempt receives clear, actionable feedback. You'll know if you understood the main idea and if your message was clear." },
      },
      {
        title: { cn: "多语种学习支持", en: "Multilingual Learning Support" },
        description: { cn: "一套方法，适用于多种语言。同一学习逻辑，可用于英语、西班牙语、法语等多语种。无需为每种语言重新适应学习方式。", en: "One learning approach, multiple languages. The same methodology works across languages — English, Spanish, French, and more." },
      },
      {
        title: { cn: "低压力、可持续", en: "Low-Pressure, Sustainable" },
        description: { cn: "为长期坚持而设计。无排名、无比较、无羞辱式纠错。你只与自己的过去对比，每天一点点，长期积累真实能力。", en: "Designed for long-term consistency. No rankings, no comparisons, no shame-based corrections. You measure progress against your past self." },
      },
      {
        title: { cn: "碎片化时间即可使用", en: "Learn in Small Moments" },
        description: { cn: "学习融入生活，而不是占用生活。每一次练习只需几分钟，可以在任何时间开始或结束。", en: "Learning fits into life — not the other way around. Each session takes only a few minutes, and you can start or stop anytime." },
      },
      {
        title: { cn: "清晰的成长路径", en: "Clear Progress Path" },
        description: { cn: "你始终知道自己在哪一步。系统基于真实使用能力，清晰展示你的成长阶段与下一目标。不是抽象等级，而是你“已经能做什么”。", en: "You always know where you are — and what’s next. Your progress is tracked based on real usage, with clear stages and next-step goals." },
      }
    ]
  },
  cta: {
    headline: {
      cn: "每天 10 分钟，持续积累真正可用的语言能力",
      en: "Ten minutes a day to build language you can actually use"
    },
    subtext: {
      cn: "不需要背诵大量词汇，不需要高强度课程。你只需要开始使用语言。",
      en: "No massive vocabulary lists. No heavy course commitments. All you need to do is start using the language."
    },
    button: {
      cn: "立即开始 · 免费体验",
      en: "Start now · Free trial"
    },
    badges: {
      cn: "无需基础 ｜ 不纠正口音 ｜ 不评判水平",
      en: "No prior knowledge required ｜ No accent correction ｜ No judgment"
    }
  }
};