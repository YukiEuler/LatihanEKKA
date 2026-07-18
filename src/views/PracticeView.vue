<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute,useRouter } from 'vue-router'
import { allTopicIds, modules } from '../data/modules'
import { questionTemplates } from '../engine/questions'
import { selectNextQuestion } from '../engine/adaptive'
import { validateAnswer } from '../engine/validator'
import { useProgressStore, sessionAccuracy } from '../stores/progress'
import type { GeneratedQuestion, PracticeSession, TopicId, UserAnswer } from '../types'
import QuestionCard from '../components/QuestionCard.vue'
const route=useRoute(),router=useRouter(),store=useProgressStore()
const parsed=String(route.query.topics??'').split(',').filter(x=>allTopicIds.includes(x as TopicId)) as TopicId[]
const topics=parsed.length?parsed:allTopicIds
const question=ref<GeneratedQuestion|null>(null),attempts=ref(0),status=ref<'answering'|'hint'|'correct'|'failed'|'skipped'>('answering'),summary=ref<PracticeSession|null>(null)
const currentTopic=computed(()=>modules.find(m=>m.id===question.value?.topic))
const session=computed(()=>store.data.activeSession)
const next=()=>{
  const recent=store.data.activeSession?.recentTemplates??[]
  const pick=selectNextQuestion(questionTemplates,store.data,topics,recent,Date.now()+store.data.totalAnswered*997)
  question.value=pick.template.generate(pick.seed,pick.difficulty);attempts.value=0;status.value='answering'
}
const submit=(answer:UserAnswer)=>{
  if(!question.value)return
  const correct=validateAnswer(answer,question.value.answer)
  attempts.value++
  if(correct){status.value='correct';store.recordResult(question.value.templateId,question.value.topic,question.value.difficulty,attempts.value===1?'first':'second')}
  else if(attempts.value===1)status.value='hint'
  else {status.value='failed';store.recordResult(question.value.templateId,question.value.topic,question.value.difficulty,'failed')}
}
const skip=()=>{if(question.value){status.value='skipped';attempts.value=2;store.recordResult(question.value.templateId,question.value.topic,question.value.difficulty,'skipped')}}
const end=()=>{summary.value=store.endSession()??null}
const leave=()=>router.push('/progres')
onMounted(()=>{if(!store.data.activeSession)store.startSession(topics);next()})
</script>
<template><div class="practice-page"><header class="practice-header"><RouterLink to="/latihan" class="brand compact"><span class="brand-mark">L</span><b>Linara</b></RouterLink><div class="session-stats"><span><b>{{session?.answered??0}}</b> soal</span><span class="streak">⚡ {{store.data.firstTryStreak}}</span><span class="session-xp">+{{session?.earnedXp??0}} XP</span></div><button class="btn ghost" @click="end">Akhiri sesi</button></header><main class="practice-main"><div class="question-context"><span class="topic-dot" :style="{background:currentTopic?.color}"/><span>{{currentTopic?.title}}</span><div class="session-progress"><i v-for="i in 10" :key="i" :class="{filled:(session?.answered??0)%10>=i}"/></div></div><QuestionCard v-if="question" :key="question.id" :question="question" :attempts="attempts" :status="status" @submit="submit" @skip="skip"/><button v-if="status==='correct'||status==='failed'||status==='skipped'" class="btn primary next-question" @click="next">Soal berikutnya <span>→</span></button></main><div v-if="summary" class="modal-backdrop"><section class="summary-modal"><span class="summary-burst">🏁</span><span class="eyebrow">SESI SELESAI</span><h1>Kerja bagus!</h1><p>Kamu terus membangun intuisi, satu soal pada satu waktu.</p><div class="summary-score"><strong>{{sessionAccuracy(summary)}}%</strong><span>akurasi sesi</span></div><div class="summary-grid"><div><span>Soal</span><b>{{summary.answered}}</b></div><div><span>Percobaan pertama</span><b>{{summary.firstTryCorrect}}</b></div><div><span>Setelah petunjuk</span><b>{{summary.secondTryCorrect}}</b></div><div><span>XP diraih</span><b>+{{summary.earnedXp}}</b></div></div><div class="modal-actions"><button class="btn ghost" @click="summary=null;store.startSession(topics);next()">Lanjut latihan</button><button class="btn primary" @click="leave">Lihat progres →</button></div></section></div></div></template>
