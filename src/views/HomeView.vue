<script setup lang="ts">
import { computed } from 'vue'
import { modules } from '../data/modules'
import { useProgressStore } from '../stores/progress'
import ProgressRing from '../components/ProgressRing.vue'
const store=useProgressStore()
const recommended=computed(()=>[...modules].sort((a,b)=>store.data.topicMastery[a.id].mastery-store.data.topicMastery[b.id].mastery)[0])
const average=computed(()=>Math.round(Object.values(store.data.topicMastery).reduce((s,x)=>s+x.mastery,0)/modules.length))
const challengePct=computed(()=>Math.min(100,Math.round(store.data.dailyChallenge.answered/store.data.dailyChallenge.goal*100)))
</script>
<template>
  <div class="page dashboard-page">
    <header class="topbar"><div><span class="eyebrow">PLATFORM BELAJAR ADAPTIF</span><h1>Siap menaklukkan matriks?</h1><p>Belajar dengan visual, berlatih tanpa batas, dan kuasai setiap konsep.</p></div><div class="top-stats"><span>🔥 {{store.data.learningStreak}} hari</span><span>⚡ {{store.data.totalXp}} XP</span></div></header>
    <section class="hero-card"><div class="hero-copy"><span class="hero-kicker">JALUR REKOMENDASI</span><h2>{{recommended.title}}</h2><p>{{recommended.description}}</p><div class="hero-actions"><RouterLink :to="`/materi/${recommended.id}`" class="btn white">Lanjutkan belajar <span>→</span></RouterLink><RouterLink :to="`/latihan?topic=${recommended.id}`" class="btn glass">Latihan topik</RouterLink></div></div></section>
    <div class="dashboard-grid">
      <section class="panel mastery-panel"><div class="panel-title"><div><span class="eyebrow">PETA KEMAMPUAN</span><h2>Mastery topik</h2></div><ProgressRing :value="average" :size="72"/></div><div class="mastery-list"><RouterLink v-for="module in modules.slice(0,5)" :key="module.id" :to="`/materi/${module.id}`"><span class="topic-icon" :style="{background:module.color+'18',color:module.color}">{{module.icon}}</span><div><b>{{module.shortTitle}}</b><div class="topic-bar"><i :style="{width:`${store.data.topicMastery[module.id].mastery}%`,background:module.color}"/></div></div><strong>{{store.data.topicMastery[module.id].mastery}}%</strong></RouterLink></div><RouterLink to="/progres" class="text-link">Lihat semua topik →</RouterLink></section>
      <div class="side-stack"><section class="panel challenge"><div class="panel-title"><div><span class="eyebrow">TANTANGAN HARIAN</span><h2>10 soal hari ini</h2></div><span class="challenge-icon">🎯</span></div><p>{{store.data.dailyChallenge.answered}} dari {{store.data.dailyChallenge.goal}} soal selesai</p><div class="xp-bar large"><i :style="{width:`${challengePct}%`}"/></div><RouterLink to="/latihan" class="btn primary wide">Mulai tantangan</RouterLink></section><section class="panel quick-stats"><div><span>Soal dikerjakan</span><b>{{store.data.totalAnswered}}</b></div><div><span>Akurasi</span><b>{{store.data.totalAnswered?Math.round(store.data.totalCorrect/store.data.totalAnswered*100):0}}%</b></div><div><span>Badge</span><b>{{store.unlockedBadges.length}}/{{store.data.badges.length}}</b></div></section></div>
    </div>
  </div>
</template>
