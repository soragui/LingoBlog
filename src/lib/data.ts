import type { PodcastEpisode, TranscriptSegment, UserProfile } from "./types";

export const podcasts: PodcastEpisode[] = [
  {
    id: "1",
    title: "The Future of AI Ethics",
    category: "Tech",
    level: "Intermediate",
    levelCode: "B2",
    duration: 1320,
    progress: 65,
    gradient: "from-indigo-500 to-blue-600",
    episode: 42,
  },
  {
    id: "2",
    title: "Mastering Cross-Cultural Negotiations",
    category: "Business",
    level: "Advanced",
    levelCode: "C1",
    duration: 1080,
    gradient: "from-blue-600 to-cyan-500",
    episode: 18,
  },
  {
    id: "3",
    title: "Precision Medicine: New Horizons",
    category: "Healthcare",
    level: "Intermediate",
    levelCode: "B1",
    duration: 1440,
    gradient: "from-emerald-500 to-teal-600",
    episode: 24,
  },
  {
    id: "4",
    title: "Sustainability in Modern Architecture",
    category: "Art",
    level: "Beginner",
    levelCode: "A2",
    duration: 900,
    gradient: "from-amber-500 to-orange-600",
    episode: 15,
  },
  {
    id: "5",
    title: "The Rise of Rust in System Dev",
    category: "Tech",
    level: "Advanced",
    levelCode: "C1",
    duration: 1860,
    gradient: "from-violet-500 to-purple-700",
    episode: 31,
  },
];

export const transcript: TranscriptSegment[] = [
  {
    id: "seg-1",
    english:
      "Many researchers argue that language acquisition is a purely biological phenomenon.",
    chinese:
      "许多研究人员认为，语言习得纯粹是一种生物现象。",
  },
  {
    id: "seg-2",
    english:
      "However, recent studies in neurolinguistics suggest that environmental stimuli play a far more significant role than previously thought.",
    chinese:
      "然而，最近的神经语言学研究表明，环境刺激所起的作用比以前认为的要重要得多。",
    activeWords: [
      {
        word: "neurolinguistics",
        chinese: "神经语言学",
        definition:
          "The study of the relationship between language and the brain.",
      },
      {
        word: "stimuli",
        chinese: "刺激物",
        definition:
          "Something that rouses activity or energy in someone or something.",
      },
    ],
  },
  {
    id: "seg-3",
    english:
      'This leads us to reconsider the traditional "Nature vs Nurture" debate in educational psychology.',
    chinese:
      '这引导我们重新思考教育心理学中传统的"先天与后天"之争。',
  },
  {
    id: "seg-4",
    english:
      "For instance, the way a child interacts with digital media can fundamentally alter cognitive structures.",
    chinese:
      "例如，儿童与数字媒体互动的方式可以从根本上改变认知结构。",
    activeWords: [
      {
        word: "cognitive",
        chinese: "认知的",
        definition:
          "Relating to the mental processes of perception, memory, judgment, and reasoning.",
      },
    ],
  },
  {
    id: "seg-5",
    english:
      "Neuroplasticity research demonstrates that the brain remains adaptable well into adulthood.",
    chinese:
      "神经可塑性研究表明，大脑在成年后仍然保持着适应能力。",
    activeWords: [
      {
        word: "neuroplasticity",
        chinese: "神经可塑性",
        definition:
          "The ability of the brain to form and reorganize synaptic connections, especially in response to learning.",
      },
    ],
  },
  {
    id: "seg-6",
    english:
      "This has profound implications for how we design language learning curricula for professionals.",
    chinese:
      "这对我们为专业人士设计语言学习课程具有深远的影响。",
  },
];

export const userProfile: UserProfile = {
  name: "Academic Learner",
  level: "Intermediate",
  levelCode: "B2",
  tags: ["Finance Specialist", "Daily Goal: 30m"],
  dailyGoalMinutes: 30,
  dailyProgressMinutes: 22,
  streak: 12,
  wordsLearned: 1482,
  listeningHours: 48.5,
  wordbankNewCount: 128,
};
