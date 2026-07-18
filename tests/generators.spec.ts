import { describe,expect,it } from 'vitest'
import { questionTemplates, singularParameterAnswer } from '../src/engine/questions'
import { parseRational } from '../src/engine/math'
import { validateAnswer } from '../src/engine/validator'
import type { AnswerSpec, UserAnswer } from '../src/types'

const canonical=(spec:AnswerSpec):UserAnswer=>spec.kind==='vector'?spec.value:spec.kind==='matrix'?spec.value:spec.value

describe('bank generator',()=>{
  it('mewakili 34 latihan, 9 checkpoint, dan variasi tambahan dengan id unik',()=>{
    expect(questionTemplates.length).toBeGreaterThanOrEqual(53)
    expect(new Set(questionTemplates.map(x=>x.id)).size).toBe(questionTemplates.length)
    expect(questionTemplates.filter(x=>x.sourceRef.startsWith('Latihan'))).toHaveLength(34)
    expect(questionTemplates.filter(x=>x.sourceRef.startsWith('Checkpoint'))).toHaveLength(9)
    const perTopic=questionTemplates.reduce<Record<string,number>>((counts,item)=>({...counts,[item.topic]:(counts[item.topic]??0)+1}),{})
    expect(Object.values(perTopic).every(total=>total>=6)).toBe(true)
  })

  it('menghasilkan soal valid pada 100 seed per kesulitan',()=>{
    const difficulties=['mudah','sedang','sulit'] as const
    for(const template of questionTemplates){
      for(const difficulty of difficulties){
        for(let seed=1;seed<=100;seed++){
          const question=template.generate(seed,difficulty)
          expect(question.templateId).toBe(template.id)
          expect(question.solution.length).toBeGreaterThan(0)
          expect(question.hint.text.length).toBeGreaterThan(5)
          expect(validateAnswer(canonical(question.answer),question.answer),`${template.id} seed ${seed}`).toBe(true)
          if(question.answer.kind==='choice'){
            expect(new Set(question.answer.options.map(x=>x.label)).size).toBe(question.answer.options.length)
            expect(question.answer.options.filter(x=>x.id===question.answer.value)).toHaveLength(1)
          }
        }
      }
    }
  })

  it('menghasilkan parameter k yang benar-benar membuat determinan nol',()=>{
    for(let a=-7;a<=7;a++) for(let b=-7;b<=7;b++) for(let c=-7;c<=7;c++){
      if(!a||!b||!c) continue
      const k=parseRational(singularParameterAnswer(a,b,c))
      expect(k).not.toBeNull()
      // det [[a,b],[c,k]] = a*k - b*c; kalikan dengan penyebut agar eksak.
      expect(a*k!.n-b*c*k!.d).toBe(0)
    }
  })
})
