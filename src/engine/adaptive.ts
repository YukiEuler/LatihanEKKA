import type { Difficulty, PersistedProgress, QuestionTemplate, TopicId } from '../types'
import { rng } from './math'

export function difficultyFor(mastery: number, random = Math.random): Difficulty {
  if (mastery < 40) return random() < .8 ? 'mudah' : 'sedang'
  if (mastery < 70) return random() < .75 ? 'sedang' : 'mudah'
  return random() < .55 ? 'sulit' : 'sedang'
}

export function selectNextQuestion(
  templates: QuestionTemplate[],
  progress: PersistedProgress,
  topics: TopicId[],
  recent: string[],
  seed = Date.now(),
): { template: QuestionTemplate; difficulty: Difficulty; seed: number } {
  const random = rng(seed)
  const candidates = templates.filter(template => topics.includes(template.topic) && !recent.slice(-5).includes(template.id))
  const pool = candidates.length ? candidates : templates.filter(template => topics.includes(template.topic))
  if (!pool.length) throw new Error('Tidak ada template untuk topik yang dipilih')

  // 60% kelemahan, 25% pengulangan jatuh tempo, 15% eksplorasi.
  const roll = random()
  let weighted: Array<{ template: QuestionTemplate; weight: number }>
  if (roll < .6) {
    weighted = pool.map(template => ({ template, weight: Math.max(1, 101 - progress.topicMastery[template.topic].mastery) }))
  } else if (roll < .85) {
    weighted = pool.map(template => {
      const stats = progress.templateStats[template.id]
      const overdue = stats ? Math.max(0, progress.totalAnswered - stats.dueAfter) : 2
      return { template, weight: 1 + overdue * 4 }
    })
  } else {
    weighted = pool.map(template => ({ template, weight: 1 }))
  }
  const total = weighted.reduce((sum, item) => sum + item.weight, 0)
  let target = random() * total
  const picked = weighted.find(item => (target -= item.weight) <= 0)?.template ?? weighted[weighted.length - 1].template
  const mastery = progress.topicMastery[picked.topic].mastery
  return { template: picked, difficulty: difficultyFor(mastery, random), seed: Math.floor(random() * 2_147_483_647) }
}
