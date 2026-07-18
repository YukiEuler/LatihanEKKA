<script setup lang="ts">
import { modules } from '../data/modules'
import { useProgressStore } from '../stores/progress'
const store=useProgressStore()
</script>
<template><div class="page"><header class="page-header"><span class="eyebrow">8 MODUL · SEMUA TERBUKA</span><h1>Peta Materi</h1><p>Dari bahasa vektor hingga PCA. Pilih modul mana pun atau ikuti urutan yang disarankan.</p></header><div class="module-grid"><RouterLink v-for="module in modules" :key="module.id" :to="`/materi/${module.id}`" class="module-card" :style="{'--topic-color':module.color}"><div class="module-number">{{String(module.order).padStart(2,'0')}}</div><span class="module-icon">{{module.icon}}</span><h2>{{module.title}}</h2><p>{{module.description}}</p><div class="module-progress"><span>Mastery</span><b>{{store.data.topicMastery[module.id].mastery}}%</b><div><i :style="{width:`${store.data.topicMastery[module.id].mastery}%`}"/></div></div><span class="module-cta">Buka modul →</span></RouterLink></div></div></template>
