import { describe,expect,it } from 'vitest'
import { modules } from '../src/data/modules'

describe('audit konten',()=>{
  it('memiliki delapan modul dan delapan demo unik',()=>{
    expect(modules).toHaveLength(8)
    expect(new Set(modules.map(x=>x.id)).size).toBe(8)
    expect(new Set(modules.map(x=>x.demo.kind)).size).toBe(8)
  })
  it('setiap modul memiliki tujuan, konsep, rumus, contoh, jebakan, dan sumber',()=>{
    for(const module of modules){
      expect(module.objectives.length).toBeGreaterThanOrEqual(3)
      expect(module.sections.length).toBeGreaterThanOrEqual(3)
      expect(module.sourceSlides.length).toBeGreaterThan(5)
      for(const section of module.sections){
        expect(section.paragraphs.length).toBeGreaterThanOrEqual(2)
        expect(section.formulas.length).toBeGreaterThan(0)
        expect(section.example.steps.length).toBeGreaterThanOrEqual(2)
        expect(section.pitfall.length).toBeGreaterThan(10)
      }
    }
  })
})
