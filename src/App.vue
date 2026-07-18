<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useProgressStore } from './stores/progress'
const route=useRoute(),store=useProgressStore()
const sessionMode=computed(()=>route.path==='/latihan/sesi')
</script>
<template>
  <div class="app-shell" :class="{'session-mode':sessionMode}">
    <aside v-if="!sessionMode" class="sidebar">
      <RouterLink to="/" class="brand"><span class="brand-mark">L</span><span><b>Linara</b><small>Aljabar Linear OSN AI</small></span></RouterLink>
      <nav aria-label="Navigasi utama">
        <RouterLink to="/"><span>⌂</span>Beranda</RouterLink>
        <RouterLink to="/materi"><span>▤</span>Materi</RouterLink>
        <RouterLink to="/latihan"><span>▶</span>Latihan</RouterLink>
        <RouterLink to="/progres"><span>↗</span>Progres</RouterLink>
        <RouterLink to="/badge"><span>♛</span>Badge</RouterLink>
      </nav>
      <div class="sidebar-level"><div><span>Level {{store.level}}</span><b>{{store.levelXp}} / 100 XP</b></div><div class="xp-bar"><i :style="{width:`${store.levelXp}%`}"/></div></div>
    </aside>
    <main><RouterView/></main>
    <nav v-if="!sessionMode" class="bottom-nav" aria-label="Navigasi seluler"><RouterLink to="/"><span>⌂</span>Beranda</RouterLink><RouterLink to="/materi"><span>▤</span>Materi</RouterLink><RouterLink to="/latihan" class="practice-fab"><span>▶</span>Latihan</RouterLink><RouterLink to="/progres"><span>↗</span>Progres</RouterLink><RouterLink to="/badge"><span>♛</span>Badge</RouterLink></nav>
  </div>
</template>
