<script setup lang="ts">
import { computed, ref } from 'vue'
import type { InteractiveDemo } from '../types'
import MathText from './MathText.vue'
const props=defineProps<{demo:InteractiveDemo}>()
const a=ref(2),b=ref(1),c=ref(0),d=ref(2),angle=ref(45),power=ref(1)
const det=computed(()=>a.value*d.value-b.value*c.value)
const rad=computed(()=>angle.value*Math.PI/180)
const cos=computed(()=>Math.cos(rad.value).toFixed(2))
const transform=(x:number,y:number)=>[150+(a.value*x+b.value*y)*22,120-(c.value*x+d.value*y)*22]
const lines=computed(()=>{
  const result=[] as string[]
  for(let i=-3;i<=3;i++){
    const p1=transform(i,-3),p2=transform(i,3),p3=transform(-3,i),p4=transform(3,i)
    result.push(`M${p1[0]},${p1[1]} L${p2[0]},${p2[1]}`,`M${p3[0]},${p3[1]} L${p4[0]},${p4[1]}`)
  }
  return result
})
const projection=computed(()=>({x:Math.round(a.value*40),y:Math.round(b.value*30)}))
const rotateLabel=computed(()=>['I','R(90°)','−I','R(270°)'][((power.value%4)+4)%4])
</script>
<template>
  <section class="demo-card" :aria-labelledby="`demo-${demo.kind}`">
    <div class="demo-heading"><div><span class="eyebrow">LAB INTERAKTIF</span><h2 :id="`demo-${demo.kind}`">{{ demo.title }}</h2><p>{{ demo.instruction }}</p></div><span class="demo-live">● LANGSUNG</span></div>

    <template v-if="demo.kind==='vektor'">
      <div class="demo-layout"><svg viewBox="0 0 300 240" role="img" aria-label="Penjumlahan dua vektor"><path class="axis" d="M20 120H280M150 220V20"/><path class="vec blue" :d="`M150 120 L${150+a*35} ${120-b*35}`"/><path class="vec green" :d="`M${150+a*35} ${120-b*35} L${150+(a+c)*35} ${120-(b+d)*35}`"/><path class="vec gold" :d="`M150 120 L${150+(a+c)*35} ${120-(b+d)*35}`"/><text x="164" y="28">u + v</text></svg><div class="controls"><label>u₁ <input v-model.number="a" type="range" min="-3" max="3"/></label><label>u₂ <input v-model.number="b" type="range" min="-3" max="3"/></label><label>v₁ <input v-model.number="c" type="range" min="-3" max="3"/></label><label>v₂ <input v-model.number="d" type="range" min="-3" max="3"/></label><div class="result-pill">u + v = ({{a+c}}, {{b+d}})</div></div></div>
    </template>

    <template v-else-if="demo.kind==='dot'">
      <div class="demo-layout"><svg viewBox="0 0 300 240"><path class="axis" d="M30 180H280M60 220V20"/><path class="vec blue" d="M60 180L250 180"/><path class="vec gold" :d="`M60 180L${60+170*Math.cos(rad)} ${180-170*Math.sin(rad)}`"/><path class="angle" :d="`M105 180 A45 45 0 0 0 ${60+45*Math.cos(rad)} ${180-45*Math.sin(rad)}`"/><text x="116" y="166">θ</text></svg><div class="controls"><label>Sudut θ: <strong>{{angle}}°</strong><input v-model.number="angle" type="range" min="0" max="180"/></label><div class="metric-big"><span>cosine similarity</span><strong>{{cos}}</strong></div><p>{{ Number(cos)>0?'Sudut lancip: arahnya mirip.':Number(cos)<0?'Sudut tumpul: arahnya berlawanan.':'Ortogonal: tidak ada komponen searah.' }}</p></div></div>
    </template>

    <template v-else-if="demo.kind==='transformasi' || demo.kind==='determinan'">
      <div class="demo-layout"><svg viewBox="0 0 300 240"><path class="axis" d="M10 120H290M150 230V10"/><path v-for="(line,i) in lines" :key="i" class="grid-transformed" :d="line"/><path class="vec blue" :d="`M150 120L${transform(1,0)[0]} ${transform(1,0)[1]}`"/><path class="vec gold" :d="`M150 120L${transform(0,1)[0]} ${transform(0,1)[1]}`"/></svg><div class="controls matrix-controls"><div><label>a <input v-model.number="a" type="range" min="-2" max="3" step="1"/></label><label>b <input v-model.number="b" type="range" min="-2" max="3" step="1"/></label><label>c <input v-model.number="c" type="range" min="-2" max="3" step="1"/></label><label>d <input v-model.number="d" type="range" min="-2" max="3" step="1"/></label></div><MathText :formula="`A=\\begin{bmatrix}${a}&${b}\\\\${c}&${d}\\end{bmatrix}`"/><div class="result-pill" :class="{danger:det===0}">det(A) = {{det}} · luas ×{{Math.abs(det)}}</div></div></div>
    </template>

    <template v-else-if="demo.kind==='sistem'">
      <div class="demo-layout"><div class="equation-board"><MathText formula="\begin{bmatrix}1&2&|&5\\3&1&|&7\end{bmatrix}"/><div class="operation">R₂ ← R₂ − {{power}}R₁</div><MathText :formula="`\\begin{bmatrix}1&2&|&5\\\\${3-power}&${1-2*power}&|&${7-5*power}\\end{bmatrix}`"/></div><div class="controls"><label>Kelipatan baris: <strong>{{power}}</strong><input v-model.number="power" type="range" min="-2" max="4"/></label><p>Pilih 3 untuk menghilangkan entri pertama pada baris kedua.</p></div></div>
    </template>

    <template v-else-if="demo.kind==='proyeksi'">
      <div class="demo-layout"><svg viewBox="0 0 300 240"><path class="axis" d="M20 180H280M60 220V20"/><path class="reference" d="M35 205L270 32"/><path class="vec gold" :d="`M60 180L${60+a*35} ${180-b*25}`"/><path class="vec blue" :d="`M60 180L${60+projection.x} ${180-projection.x}`"/><path class="residual" :d="`M${60+projection.x} ${180-projection.x}L${60+a*35} ${180-b*25}`"/></svg><div class="controls"><label>b₁ <input v-model.number="a" type="range" min="-3" max="5"/></label><label>b₂ <input v-model.number="b" type="range" min="-3" max="5"/></label><p>Garis putus-putus adalah residual yang tegak lurus arah acuan.</p></div></div>
    </template>

    <template v-else-if="demo.kind==='eigen'">
      <div class="demo-layout"><svg viewBox="0 0 300 240"><path class="axis" d="M20 120H280M150 220V20"/><path class="vec gold" :d="`M150 120L${150+55*Math.cos(rad)} ${120-55*Math.sin(rad)}`"/><path class="vec blue" :d="`M150 120L${150+110*Math.cos(rad)} ${120-35*Math.sin(rad)}`"/></svg><div class="controls"><label>Arah v: <strong>{{angle}}°</strong><input v-model.number="angle" type="range" min="0" max="180" step="5"/></label><MathText formula="A=\begin{bmatrix}2&0\\0&1\end{bmatrix}"/><div class="result-pill" :class="{success:angle===0||angle===90||angle===180}">{{angle===0||angle===90||angle===180?'Av sejajar v — arah eigen!':'Av berbelok dari v'}}</div></div></div>
    </template>

    <template v-else>
      <div class="demo-layout"><svg viewBox="0 0 300 240"><circle v-for="i in 18" :key="i" class="point" :cx="45+i*11" :cy="185-i*6+Math.sin(i)*18" r="4"/><path class="pc-line" d="M30 210L275 38"/><path class="axis" d="M20 120H280M150 220V20"/></svg><div class="controls"><label>Pangkat n: <strong>{{power}}</strong><input v-model.number="power" type="range" min="0" max="20"/></label><div class="metric-big"><span>R(90°)ⁿ</span><strong>{{rotateLabel}}</strong></div><p>Untuk pertumbuhan, arah eigenvalue terbesar mendominasi. Untuk rotasi, cari periodenya.</p></div></div>
    </template>
  </section>
</template>
