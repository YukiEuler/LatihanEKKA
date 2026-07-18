import { describe,expect,it } from 'vitest'
import { difficultyFor,selectNextQuestion } from '../src/engine/adaptive'
import { questionTemplates } from '../src/engine/questions'
import { modules } from '../src/data/modules'
import type { PersistedProgress,TopicId } from '../src/types'

const progress=():PersistedProgress=>({schemaVersion:1,totalXp:0,totalAnswered:10,totalCorrect:0,firstTryStreak:0,bestStreak:0,learningStreak:0,lastActiveDate:'',topicMastery:Object.fromEntries(modules.map(m=>[m.id,{topic:m.id,mastery:0,attempted:0,firstTryCorrect:0,eventuallyCorrect:0}])) as PersistedProgress['topicMastery'],templateStats:{},badges:[],dailyChallenge:{date:'2026-01-01',answered:0,goal:10,claimed:false},activeSession:null,preferences:{reducedMotion:false}})

describe('adaptive engine',()=>{
  it('memetakan mastery ke kesulitan',()=>{
    expect(difficultyFor(10,()=>0)).toBe('mudah')
    expect(difficultyFor(50,()=>0)).toBe('sedang')
    expect(difficultyFor(90,()=>0)).toBe('sulit')
  })
  it('menghormati filter topik dan lima template terakhir',()=>{
    const p=progress(),topics:TopicId[]=['vektor']
    const recent=questionTemplates.filter(x=>x.topic==='vektor').slice(0,2).map(x=>x.id)
    const result=selectNextQuestion(questionTemplates,p,topics,recent,12345)
    expect(result.template.topic).toBe('vektor')
    expect(recent).not.toContain(result.template.id)
  })
})
