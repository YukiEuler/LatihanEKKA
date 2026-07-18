import { defineStore } from 'pinia'
import type { Badge, Difficulty, PersistedProgress, PracticeSession, TopicId } from '../types'
import { allTopicIds } from '../data/modules'

const STORAGE_KEY = 'linara-progress-v1'
const today = () => new Date().toLocaleDateString('en-CA')
const dayDiff = (a:string,b:string) => Math.round((new Date(`${b}T00:00:00`).getTime()-new Date(`${a}T00:00:00`).getTime())/86400000)

export const badgeCatalog: Badge[] = [
  {id:'first',title:'Langkah Pertama',description:'Selesaikan satu soal.',icon:'🌱'},
  {id:'ten',title:'Pemanasan Selesai',description:'Jawab 10 soal dengan benar.',icon:'🔥'},
  {id:'streak-five',title:'Lima Sempurna',description:'Benar pada percobaan pertama 5 kali beruntun.',icon:'⚡'},
  {id:'hundred',title:'Centurion',description:'Kerjakan 100 soal.',icon:'💯'},
  {id:'module-master',title:'Penguasa Modul',description:'Raih mastery 80% pada satu modul.',icon:'🏅'},
  {id:'all-master',title:'Master Aljabar',description:'Raih mastery 80% pada seluruh modul.',icon:'👑'},
]

function defaults(): PersistedProgress {
  const mastery = Object.fromEntries(allTopicIds.map(topic => [topic,{topic,mastery:0,attempted:0,firstTryCorrect:0,eventuallyCorrect:0}])) as PersistedProgress['topicMastery']
  return {schemaVersion:1,totalXp:0,totalAnswered:0,totalCorrect:0,firstTryStreak:0,bestStreak:0,learningStreak:0,lastActiveDate:'',topicMastery:mastery,templateStats:{},badges:badgeCatalog.map(x=>({...x})),dailyChallenge:{date:today(),answered:0,goal:10,claimed:false},activeSession:null,preferences:{reducedMotion:window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false}}
}

function load(): PersistedProgress {
  try {
    const raw=localStorage.getItem(STORAGE_KEY)
    if(!raw) return defaults()
    const value=JSON.parse(raw) as PersistedProgress
    if(value.schemaVersion!==1 || !value.topicMastery) return defaults()
    const base=defaults()
    return {...base,...value,topicMastery:{...base.topicMastery,...value.topicMastery},badges:badgeCatalog.map(b=>value.badges?.find(x=>x.id===b.id)??b)}
  } catch { return defaults() }
}

export const useProgressStore = defineStore('progress', {
  state: () => ({ data: load() }),
  getters: {
    level: state => Math.floor(state.data.totalXp/100)+1,
    levelXp: state => state.data.totalXp%100,
    unlockedBadges: state => state.data.badges.filter(b=>b.unlockedAt),
  },
  actions: {
    persist(){ localStorage.setItem(STORAGE_KEY,JSON.stringify(this.data)) },
    touchDay(){
      const now=today()
      if(this.data.dailyChallenge.date!==now) this.data.dailyChallenge={date:now,answered:0,goal:10,claimed:false}
      if(this.data.lastActiveDate!==now){
        this.data.learningStreak=this.data.lastActiveDate && dayDiff(this.data.lastActiveDate,now)===1?this.data.learningStreak+1:1
        this.data.lastActiveDate=now
      }
    },
    startSession(topics:TopicId[]){
      this.touchDay()
      this.data.activeSession={id:`session-${Date.now()}`,startedAt:Date.now(),topics,answered:0,firstTryCorrect:0,secondTryCorrect:0,skipped:0,earnedXp:0,recentTemplates:[]}
      this.persist()
    },
    recordResult(templateId:string,topic:TopicId,difficulty:Difficulty,outcome:'first'|'second'|'failed'|'skipped'){
      this.touchDay()
      const session=this.data.activeSession
      if(!session) return
      const xpBase={mudah:10,sedang:20,sulit:30}[difficulty]
      const xp=outcome==='first'?xpBase:outcome==='second'?Math.round(xpBase*.6):0
      session.answered++; session.earnedXp+=xp
      if(outcome==='first') session.firstTryCorrect++
      else if(outcome==='second') session.secondTryCorrect++
      else if(outcome==='skipped') session.skipped++
      session.recentTemplates=[...session.recentTemplates.slice(-4),templateId]
      this.data.totalAnswered++; this.data.totalXp+=xp; this.data.dailyChallenge.answered++
      const correct=outcome==='first'||outcome==='second'
      if(correct) this.data.totalCorrect++
      this.data.firstTryStreak=outcome==='first'?this.data.firstTryStreak+1:0
      this.data.bestStreak=Math.max(this.data.bestStreak,this.data.firstTryStreak)
      const topicStats=this.data.topicMastery[topic]
      topicStats.attempted++
      if(outcome==='first') topicStats.firstTryCorrect++
      if(correct) topicStats.eventuallyCorrect++
      const score=outcome==='first'?100:outcome==='second'?65:0
      topicStats.mastery=Math.round(topicStats.mastery*.8+score*.2)
      const old=this.data.templateStats[templateId]??{attempted:0,correct:0,lastSeen:0,dueAfter:0}
      this.data.templateStats[templateId]={attempted:old.attempted+1,correct:old.correct+(correct?1:0),lastSeen:this.data.totalAnswered,dueAfter:this.data.totalAnswered+(correct?Math.min(20,4+old.correct*3):3)}
      this.checkBadges()
      this.persist()
    },
    checkBadges(){
      const unlock=(id:string,when:boolean)=>{const badge=this.data.badges.find(b=>b.id===id);if(badge&&when&&!badge.unlockedAt)badge.unlockedAt=Date.now()}
      unlock('first',this.data.totalAnswered>=1)
      unlock('ten',this.data.totalCorrect>=10)
      unlock('streak-five',this.data.bestStreak>=5)
      unlock('hundred',this.data.totalAnswered>=100)
      const values=Object.values(this.data.topicMastery)
      unlock('module-master',values.some(x=>x.mastery>=80))
      unlock('all-master',values.every(x=>x.mastery>=80))
    },
    endSession(){const result=this.data.activeSession;this.data.activeSession=null;this.persist();return result},
    reset(){this.data=defaults();this.persist()},
    exportJson(){return JSON.stringify(this.data,null,2)},
    importJson(json:string){
      const value=JSON.parse(json) as PersistedProgress
      if(value.schemaVersion!==1||typeof value.totalXp!=='number'||!value.topicMastery) throw new Error('Berkas progres tidak valid.')
      this.data={...defaults(),...value};this.persist()
    }
  }
})

export function sessionAccuracy(session:PracticeSession):number{return session.answered?Math.round((session.firstTryCorrect+session.secondTryCorrect)/session.answered*100):0}
