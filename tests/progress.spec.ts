import { beforeEach,describe,expect,it } from 'vitest'
import { createPinia,setActivePinia } from 'pinia'
import { useProgressStore } from '../src/stores/progress'

describe('progress store',()=>{
  beforeEach(()=>{localStorage.clear();setActivePinia(createPinia())})
  it('memberi XP, memperbarui mastery, sesi, dan badge',()=>{
    const store=useProgressStore()
    store.startSession(['vektor'])
    store.recordResult('lat-01','vektor','sedang','first')
    expect(store.data.totalXp).toBe(20)
    expect(store.data.activeSession?.firstTryCorrect).toBe(1)
    expect(store.data.topicMastery.vektor.mastery).toBe(20)
    expect(store.data.badges.find(x=>x.id==='first')?.unlockedAt).toBeTypeOf('number')
    expect(localStorage.getItem('linara-progress-v1')).toContain('lat-01')
  })
  it('memberi 60% XP pada kesempatan kedua dan nol untuk skip',()=>{
    const store=useProgressStore();store.startSession(['dot'])
    store.recordResult('lat-03','dot','sulit','second')
    store.recordResult('lat-13','dot','sulit','skipped')
    expect(store.data.totalXp).toBe(18)
    expect(store.data.activeSession?.secondTryCorrect).toBe(1)
    expect(store.data.activeSession?.skipped).toBe(1)
  })
  it('menolak impor skema yang tidak valid',()=>{
    const store=useProgressStore()
    expect(()=>store.importJson('{"schemaVersion":99}')).toThrow(/tidak valid/i)
  })
})
