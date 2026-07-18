<script setup lang="ts">
import { computed } from 'vue'
import katex from 'katex'
const props=defineProps<{formula:string;display?:boolean}>()
const html=computed(()=>katex.renderToString(props.formula,{displayMode:props.display??true,throwOnError:false,strict:false}))
</script>
<template><span class="math-text" :class="{display}" v-html="html" /></template>
