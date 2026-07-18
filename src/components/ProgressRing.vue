<script setup lang="ts">
import { computed } from 'vue'
const props=defineProps<{value:number;label?:string;size?:number}>()
const size=computed(()=>props.size??76),radius=computed(()=>size.value/2-7),circumference=computed(()=>2*Math.PI*radius.value)
</script>
<template>
  <div class="ring" :style="{width:`${size}px`,height:`${size}px`}" :aria-label="`${label??'Progres'} ${value}%`">
    <svg :width="size" :height="size" aria-hidden="true"><circle class="ring-bg" :cx="size/2" :cy="size/2" :r="radius"/><circle class="ring-fill" :cx="size/2" :cy="size/2" :r="radius" :stroke-dasharray="circumference" :stroke-dashoffset="circumference*(1-value/100)"/></svg>
    <strong>{{ value }}%</strong>
  </div>
</template>
