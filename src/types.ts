export type Difficulty = 'mudah' | 'sedang' | 'sulit'
export type TopicId = 'vektor' | 'dot' | 'transformasi' | 'determinan' | 'sistem' | 'proyeksi' | 'eigen' | 'pengayaan'
export type DemoKind = TopicId

export interface LessonSection {
  id: string
  title: string
  lead: string
  paragraphs: string[]
  formulas: string[]
  example: { title: string; prompt: string; steps: string[] }
  pitfall: string
}

export interface InteractiveDemo {
  kind: DemoKind
  title: string
  instruction: string
}

export interface LearningModule {
  id: TopicId
  order: number
  title: string
  shortTitle: string
  description: string
  icon: string
  color: string
  objectives: string[]
  sections: LessonSection[]
  demo: InteractiveDemo
  sourceSlides: string
}

export interface ChoiceOption { id: string; label: string; formula?: string }
export type AnswerSpec =
  | { kind: 'choice'; value: string; options: ChoiceOption[] }
  | { kind: 'scalar'; value: string; label?: string; tolerance?: number }
  | { kind: 'dimension'; value: string }
  | { kind: 'vector'; value: string[] }
  | { kind: 'matrix'; value: string[][] }

export interface Hint { text: string; formula?: string }
export interface SolutionStep { title: string; text: string; formula?: string }

export interface GeneratedQuestion {
  id: string
  templateId: string
  sourceRef: string
  seed: number
  topic: TopicId
  difficulty: Difficulty
  title: string
  prompt: string
  formula?: string
  answer: AnswerSpec
  hint: Hint
  solution: SolutionStep[]
}

export interface QuestionTemplate {
  id: string
  sourceRef: string
  topic: TopicId
  title: string
  difficulties: Difficulty[]
  generate(seed: number, difficulty: Difficulty): GeneratedQuestion
}

export interface TopicMastery {
  topic: TopicId
  mastery: number
  attempted: number
  firstTryCorrect: number
  eventuallyCorrect: number
}

export interface TemplateStats {
  attempted: number
  correct: number
  lastSeen: number
  dueAfter: number
}

export interface PracticeSession {
  id: string
  startedAt: number
  topics: TopicId[]
  answered: number
  firstTryCorrect: number
  secondTryCorrect: number
  skipped: number
  earnedXp: number
  recentTemplates: string[]
}

export interface Badge {
  id: string
  title: string
  description: string
  icon: string
  unlockedAt?: number
}

export interface PersistedProgress {
  schemaVersion: 1
  totalXp: number
  totalAnswered: number
  totalCorrect: number
  firstTryStreak: number
  bestStreak: number
  learningStreak: number
  lastActiveDate: string
  topicMastery: Record<TopicId, TopicMastery>
  templateStats: Record<string, TemplateStats>
  badges: Badge[]
  dailyChallenge: { date: string; answered: number; goal: number; claimed: boolean }
  activeSession: PracticeSession | null
  preferences: { reducedMotion: boolean }
}

export type UserAnswer = string | string[] | string[][]
