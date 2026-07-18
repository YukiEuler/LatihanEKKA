<script setup lang="ts">
import { ref } from 'vue'
import type { GeneratedQuestion, UserAnswer } from '../types'
import { emptyAnswer, displayAnswer } from '../engine/validator'
import MathText from './MathText.vue'
const props=defineProps<{question:GeneratedQuestion;attempts:number;status:'answering'|'hint'|'correct'|'failed'|'skipped'}>()
const emit=defineEmits<{submit:[answer:UserAnswer];skip:[]}>()
const answer=ref<UserAnswer>(emptyAnswer(props.question.answer))
const updateVector=(i:number,value:string)=>{(answer.value as string[])[i]=value}
const updateMatrix=(i:number,j:number,value:string)=>{(answer.value as string[][])[i][j]=value}
const submit=()=>emit('submit',answer.value)
</script>
<template>
  <article class="question-card">
    <div class="question-meta"><span class="difficulty" :class="question.difficulty">{{question.difficulty}}</span><span>{{question.sourceRef}}</span><span>Percobaan {{Math.min(attempts+1,2)}}/2</span></div>
    <h1>{{question.title}}</h1><p class="question-prompt">{{question.prompt}}</p><MathText v-if="question.formula" :formula="question.formula"/>
    <form v-if="status==='answering'||status==='hint'" @submit.prevent="submit" class="answer-area">
      <fieldset v-if="question.answer.kind==='choice'" class="choice-grid"><legend class="sr-only">Pilih satu jawaban</legend><label v-for="option in question.answer.options" :key="option.id" class="choice-option"><input v-model="answer" type="radio" :value="option.id" required/><span>{{option.label}}<MathText v-if="option.formula" :formula="option.formula" :display="false"/></span></label></fieldset>
      <label v-else-if="question.answer.kind==='scalar'||question.answer.kind==='dimension'" class="single-input"><span>Jawaban kamu</span><input v-model="answer" inputmode="decimal" autocomplete="off" placeholder="Contoh: 3/4" required/></label>
      <div v-else-if="question.answer.kind==='vector'" class="structured-input"><span>Isi komponen vektor</span><div class="vector-grid"><input v-for="(_,i) in question.answer.value" :key="i" :value="(answer as string[])[i]" @input="updateVector(i,($event.target as HTMLInputElement).value)" inputmode="decimal" required :aria-label="`Komponen ${i+1}`"/></div></div>
      <div v-else class="structured-input"><span>Isi entri matriks</span><div class="matrix-grid" :style="{gridTemplateColumns:`repeat(${question.answer.value[0].length},1fr)`}"><template v-for="(row,i) in question.answer.value" :key="i"><input v-for="(_,j) in row" :key="`${i}-${j}`" :value="(answer as string[][])[i][j]" @input="updateMatrix(i,j,($event.target as HTMLInputElement).value)" inputmode="decimal" required :aria-label="`Baris ${i+1} kolom ${j+1}`"/></template></div></div>
      <div v-if="status==='hint'" class="hint-box" role="alert"><span>💡</span><div><strong>Belum tepat — coba sekali lagi</strong><p>{{question.hint.text}}</p><MathText v-if="question.hint.formula" :formula="question.hint.formula"/></div></div>
      <div class="question-actions"><button type="button" class="btn ghost" @click="emit('skip')">Lewati</button><button class="btn primary" type="submit">Kunci jawaban <span>→</span></button></div>
    </form>
    <section v-else class="solution" aria-live="polite"><div class="feedback" :class="status"><span class="feedback-icon">{{status==='correct'?'✓':'!'}}</span><div><strong>{{status==='correct'?'Jawaban tepat!':status==='skipped'?'Pembahasan dibuka':'Kesempatan habis'}}</strong><p>Jawaban benar: <b>{{displayAnswer(question.answer)}}</b></p></div></div><ol class="solution-steps"><li v-for="(item,i) in question.solution" :key="i"><span>{{i+1}}</span><div><strong>{{item.title}}</strong><p>{{item.text}}</p><MathText v-if="item.formula" :formula="item.formula"/></div></li></ol></section>
  </article>
</template>
