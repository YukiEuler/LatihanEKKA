import type { Difficulty, GeneratedQuestion, QuestionTemplate, TopicId, AnswerSpec, SolutionStep } from '../types'
import { det2, fmt, int, matrixTex, mul2, mulVec2, nonZero, rng, shuffle, vectorTex } from './math'

type MakerResult = {
  prompt: string; formula?: string; answer: AnswerSpec; hint: { text: string; formula?: string }; solution: SolutionStep[]
}
type Maker = (seed: number, difficulty: Difficulty) => MakerResult

const rangeFor = (difficulty: Difficulty) => difficulty === 'mudah' ? 4 : difficulty === 'sedang' ? 7 : 10
const step = (title: string, text: string, formula?: string): SolutionStep => ({ title, text, formula })
const choice = (correct: string, distractors: string[], random: () => number): AnswerSpec => ({
  kind: 'choice', value: 'correct', options: shuffle([
    { id: 'correct', label: correct },
    ...distractors.filter(x => x !== correct).slice(0, 3).map((label, i) => ({ id: `d${i}`, label })),
  ], random),
})

const vectorAdd: Maker = (seed, difficulty) => {
  const r = rng(seed), n = rangeFor(difficulty)
  const u = [int(r, -n, n), int(r, -n, n), int(r, -n, n)]
  const v = [int(r, -n, n), int(r, -n, n), int(r, -n, n)]
  const out = u.map((x, i) => x + v[i])
  return { prompt: 'Hitung u + v.', formula: `u=${vectorTex(u)},\\quad v=${vectorTex(v)}`, answer: { kind: 'vector', value: out.map(String) }, hint: { text: 'Jumlahkan komponen yang posisinya sama.' }, solution: [step('Jumlahkan per komponen', 'Komponen pertama dengan pertama, dan seterusnya.', `u+v=${vectorTex(out)}`)] }
}

const matrixAdd: Maker = (seed, difficulty) => {
  const r = rng(seed), n = rangeFor(difficulty), a = [[int(r,-n,n),int(r,-n,n)],[int(r,-n,n),int(r,-n,n)]], b = [[int(r,-n,n),int(r,-n,n)],[int(r,-n,n),int(r,-n,n)]]
  const out = a.map((row,i)=>row.map((x,j)=>x+b[i][j]))
  return { prompt: 'Hitung A + B.', formula: `A=${matrixTex(a)},\\quad B=${matrixTex(b)}`, answer: { kind:'matrix', value: out.map(row=>row.map(String)) }, hint:{text:'Jumlahkan entri pada baris dan kolom yang sama.'}, solution:[step('Operasi entri-sejajar','Ukuran kedua matriks sama, jadi penjumlahan terdefinisi.',`A+B=${matrixTex(out)}`)] }
}

const dotProduct: Maker = (seed, difficulty) => {
  const r=rng(seed),n=rangeFor(difficulty),u=[int(r,-n,n),int(r,-n,n),int(r,-n,n)],v=[int(r,-n,n),int(r,-n,n),int(r,-n,n)], ans=u.reduce((s,x,i)=>s+x*v[i],0)
  return {prompt:'Hitung dot product uᵀv.',formula:`u=${vectorTex(u)},\\quad v=${vectorTex(v)}`,answer:{kind:'scalar',value:String(ans)},hint:{text:'Kalikan komponen seposisi lalu jumlahkan.'},solution:[step('Dot product',u.map((x,i)=>`${x}(${v[i]})`).join(' + '),`u^Tv=${ans}`)]}
}

const transpose: Maker = (seed,difficulty) => {
  const r=rng(seed),n=rangeFor(difficulty),a=[[int(r,-n,n),int(r,-n,n),int(r,-n,n)],[int(r,-n,n),int(r,-n,n),int(r,-n,n)]],out=[[a[0][0],a[1][0]],[a[0][1],a[1][1]],[a[0][2],a[1][2]]]
  return {prompt:'Tuliskan transpose A.',formula:`A=${matrixTex(a)}`,answer:{kind:'matrix',value:out.map(row=>row.map(String))},hint:{text:'Baris A menjadi kolom Aᵀ.'},solution:[step('Tukar baris dan kolom','Matriks 2×3 berubah menjadi 3×2.',`A^T=${matrixTex(out)}`)]}
}

const matrixMultiply: Maker = (seed,difficulty) => {
  const r=rng(seed),n=difficulty==='sulit'?5:3,a=[[int(r,-n,n),int(r,-n,n)],[int(r,-n,n),int(r,-n,n)]],b=[[int(r,-n,n),int(r,-n,n)],[int(r,-n,n),int(r,-n,n)]],out=mul2(a,b)
  return {prompt:'Hitung AB.',formula:`A=${matrixTex(a)},\\quad B=${matrixTex(b)}`,answer:{kind:'matrix',value:out.map(row=>row.map(String))},hint:{text:'Entri (i,j) adalah dot product baris i dari A dengan kolom j dari B.'},solution:[step('Baris × kolom','Hitung empat dot product yang sesuai.',`AB=${matrixTex(out)}`)]}
}

const determinant2: Maker = (seed,difficulty) => {
  const r=rng(seed),n=rangeFor(difficulty),a=[[int(r,-n,n),int(r,-n,n)],[int(r,-n,n),int(r,-n,n)]],ans=det2(a)
  return {prompt:'Hitung det(A).',formula:`A=${matrixTex(a)}`,answer:{kind:'scalar',value:String(ans)},hint:{text:'Untuk matriks 2×2, gunakan ad − bc.'},solution:[step('Silang diagonal',`${a[0][0]}(${a[1][1]}) - ${a[0][1]}(${a[1][0]}) = ${ans}`,`\\det(A)=${ans}`)]}
}

const triangularDet: Maker = (seed,difficulty) => {
  const r=rng(seed),n=rangeFor(difficulty),d=[nonZero(r,n),nonZero(r,n),nonZero(r,n)],a=[[d[0],0,0],[int(r,-n,n),d[1],0],[int(r,-n,n),int(r,-n,n),d[2]]],ans=d[0]*d[1]*d[2]
  return {prompt:'Hitung determinan matriks segitiga berikut.',formula:`A=${matrixTex(a)}`,answer:{kind:'scalar',value:String(ans)},hint:{text:'Determinan matriks segitiga adalah hasil kali diagonalnya.'},solution:[step('Gunakan struktur segitiga',`${d.join(' × ')} = ${ans}`,`\\det(A)=${ans}`)]}
}

const singularCheck: Maker = (seed,difficulty) => {
  const r=rng(seed),n=rangeFor(difficulty),u=[nonZero(r,n),nonZero(r,n)],k=int(r,-3,3)||2,a=[u,u.map(x=>x*k)],singular=det2(a)===0
  return {prompt:'Apakah A memiliki invers?',formula:`A=${matrixTex(a)}`,answer:choice(singular?'Tidak, A singular.':'Ya, A invertibel.',[singular?'Ya, karena semua entri tidak nol.':'Tidak, karena A bukan matriks identitas.','Tidak dapat ditentukan.','Ya, karena A persegi.'],r),hint:{text:'Periksa apakah determinannya nol.'},solution:[step('Cek determinan','Satu baris merupakan kelipatan baris lain.',`\\det(A)=0\\Rightarrow A\\text{ singular}`)]}
}

const linearCombination: Maker = (seed,difficulty) => {
  const r=rng(seed),n=rangeFor(difficulty),u=[int(r,-n,n),int(r,-n,n)],v=[int(r,-n,n),int(r,-n,n)],a=nonZero(r,3),b=nonZero(r,3),out=u.map((x,i)=>a*x+b*v[i])
  return {prompt:`Hitung ${a}u + ${b}v.`,formula:`u=${vectorTex(u)},\\quad v=${vectorTex(v)}`,answer:{kind:'vector',value:out.map(String)},hint:{text:'Kalikan skalar terlebih dahulu, lalu jumlahkan.'},solution:[step('Kombinasi linear','Kerjakan setiap komponen secara independen.',`${a}u+${b}v=${vectorTex(out)}`)]}
}

const dimensionRule: Maker = (seed) => {
  const r=rng(seed),m=int(r,2,6),n=int(r,2,6),p=int(r,2,6)
  return {prompt:`A berukuran ${m}×${n} dan B berukuran ${n}×${p}. Tuliskan dimensi AB dengan format barisxkolom.`,answer:{kind:'dimension',value:`${m}x${p}`},hint:{text:'Ukuran dalam harus sama; ukuran luar menjadi ukuran hasil.'},solution:[step('Aturan ukuran',`(${m}×${n})(${n}×${p}) menghasilkan ${m}×${p}.`)]}
}

const matrixVector: Maker = (seed,difficulty) => {
  const r=rng(seed),n=difficulty==='sulit'?7:4,a=[[int(r,-n,n),int(r,-n,n)],[int(r,-n,n),int(r,-n,n)]],x=[int(r,-n,n),int(r,-n,n)],out=mulVec2(a,x)
  return {prompt:'Hitung Ax.',formula:`A=${matrixTex(a)},\\quad x=${vectorTex(x)}`,answer:{kind:'vector',value:out.map(String)},hint:{text:'Ambil dot product setiap baris A dengan x.'},solution:[step('Pandangan baris','Setiap baris menghasilkan satu komponen output.',`Ax=${vectorTex(out)}`)]}
}

const cosine: Maker = (seed,difficulty) => {
  const r=rng(seed),triples=[[3,4,5],[5,12,13],[8,15,17]],t=triples[int(r,0,difficulty==='mudah'?0:2)],sign=r()>.25?1:-1,u=[t[0],0],v=[t[0],sign*t[1]],ans=fmt(t[0]*t[0],t[0]*t[2])
  return {prompt:'Hitung cosine similarity u dan v sebagai pecahan.',formula:`u=${vectorTex(u)},\\quad v=${vectorTex(v)}`,answer:{kind:'scalar',value:ans},hint:{text:'Gunakan uᵀv/(‖u‖‖v‖).'},solution:[step('Dot product dan norm',`uᵀv=${t[0]*t[0]}, ‖u‖=${t[0]}, dan ‖v‖=${t[2]}.`,`\\operatorname{cosim}(u,v)=${ans}`)]}
}

const areaScale: Maker = (seed,difficulty) => {
  const r=rng(seed),area=int(r,2,rangeFor(difficulty)*2),det=nonZero(r,rangeFor(difficulty)),out=area*Math.abs(det)
  return {prompt:`Bangun memiliki luas ${area}. Setelah transformasi T dengan det(T) = ${det}, berapa luas bayangannya?`,answer:{kind:'scalar',value:String(out)},hint:{text:'Luas dikalikan nilai mutlak determinan.'},solution:[step('Skala luas',`|${det}| × ${area} = ${out}. Tanda determinan hanya menunjukkan orientasi.`)]}
}

const inverse2: Maker = (seed,difficulty) => {
  const r=rng(seed),n=difficulty==='sulit'?5:3; let a:number[][],d:number
  do { a=[[int(r,-n,n),int(r,-n,n)],[int(r,-n,n),int(r,-n,n)]]; d=det2(a) } while (!d || Math.abs(d)>8)
  const out=[[fmt(a[1][1],d),fmt(-a[0][1],d)],[fmt(-a[1][0],d),fmt(a[0][0],d)]]
  return {prompt:'Tentukan A⁻¹.',formula:`A=${matrixTex(a)}`,answer:{kind:'matrix',value:out},hint:{text:'Gunakan 1/det(A) dikali matriks adjoin.'},solution:[step('Determinan',`det(A) = ${d}, jadi invers ada.`),step('Tukar dan ubah tanda','Tukar a dengan d, lalu ubah tanda b dan c.',`A^{-1}=${matrixTex(out)}`)]}
}

const solve2: Maker = (seed,difficulty) => {
  const r=rng(seed),n=difficulty==='sulit'?6:4; let a:number[][]
  do a=[[int(r,-n,n),int(r,-n,n)],[int(r,-n,n),int(r,-n,n)]]; while(!det2(a))
  const x=[int(r,-n,n),int(r,-n,n)],b=mulVec2(a,x)
  return {prompt:'Selesaikan Ax = b.',formula:`A=${matrixTex(a)},\\quad b=${vectorTex(b)}`,answer:{kind:'vector',value:x.map(String)},hint:{text:'Eliminasi salah satu variabel atau gunakan invers.'},solution:[step('Eliminasi','Sistem memiliki solusi unik karena det(A) ≠ 0.'),step('Verifikasi','Substitusi hasil ke persamaan awal.',`x=${vectorTex(x)},\\quad Ax=${vectorTex(b)}`)]}
}

const solve3: Maker = (seed,difficulty) => {
  const r=rng(seed),n=difficulty==='sulit'?5:3,a=[[nonZero(r,n),int(r,-n,n),int(r,-n,n)],[0,nonZero(r,n),int(r,-n,n)],[0,0,nonZero(r,n)]],x=[int(r,-n,n),int(r,-n,n),int(r,-n,n)],b=a.map(row=>row.reduce((s,v,i)=>s+v*x[i],0))
  return {prompt:'Gunakan substitusi balik untuk menemukan x.',formula:`A=${matrixTex(a)},\\quad b=${vectorTex(b)}`,answer:{kind:'vector',value:x.map(String)},hint:{text:'Mulai dari persamaan/baris paling bawah.'},solution:[step('Substitusi balik','Matriks sudah berbentuk segitiga atas.'),step('Hasil dan cek','Perkalian kembali menghasilkan b.',`x=${vectorTex(x)}`)]}
}

const nullity: Maker = (seed,difficulty) => {
  const r=rng(seed),cols=int(r,4,difficulty==='sulit'?10:7),rank=int(r,1,cols-1),ans=cols-rank
  return {prompt:`Matriks A memiliki ${cols} kolom dan rank ${rank}. Berapa dim Null(A)?`,answer:{kind:'scalar',value:String(ans)},hint:{text:'Gunakan rank + nullity = banyak kolom.'},solution:[step('Rank–nullity',`${cols} − ${rank} = ${ans}.`,`\\dim\\operatorname{Null}(A)=${ans}`)]}
}

const parameterConsistency: Maker = (seed,difficulty) => {
  const r=rng(seed),n=rangeFor(difficulty),b1=int(r,-n,n),b2=int(r,-n,n),mult=nonZero(r,4),ans=b1+mult*b2
  return {prompt:`Baris ketiga suatu sistem adalah R₁ + ${mult}R₂. Ruas kanan dua baris pertama adalah ${b1} dan ${b2}. Nilai k pada ruas kanan baris ketiga agar konsisten adalah ...`,answer:{kind:'scalar',value:String(ans)},hint:{text:'Operasi yang sama harus berlaku pada ruas kanan.'},solution:[step('Jaga hubungan baris',`${b1} + ${mult}(${b2}) = ${ans}.`,`k=${ans}`)]}
}

const projectionCoefficient: Maker = (seed,difficulty) => {
  const r=rng(seed),n=rangeFor(difficulty),a=[nonZero(r,n),nonZero(r,n)],b=[int(r,-n,n),int(r,-n,n)],num=a[0]*b[0]+a[1]*b[1],den=a[0]**2+a[1]**2,ans=fmt(num,den)
  return {prompt:'Tentukan c sehingga ca adalah proyeksi b pada arah a.',formula:`a=${vectorTex(a)},\\quad b=${vectorTex(b)}`,answer:{kind:'scalar',value:ans},hint:{text:'Koefisien proyeksi adalah (aᵀb)/(aᵀa).'},solution:[step('Hitung dua dot product',`aᵀb=${num} dan aᵀa=${den}.`,`c=${ans}`)]}
}

const projectionResidual: Maker = (seed,difficulty) => {
  const r=rng(seed),n=rangeFor(difficulty),a=[1,0],b=[int(r,-n,n),int(r,-n,n)],out=[0,b[1]]
  return {prompt:'Tentukan residual b − projₐ(b).',formula:`a=${vectorTex(a)},\\quad b=${vectorTex(b)}`,answer:{kind:'vector',value:out.map(String)},hint:{text:'Proyeksi pada sumbu-x mempertahankan komponen pertama.'},solution:[step('Pisahkan komponen',`projₐ(b)=(${b[0]},0), sehingga residual tegak lurus a.`, `r=${vectorTex(out)}`)]}
}

const orthogonalNorm: Maker = (seed,difficulty) => {
  const r=rng(seed),triples=[[3,4,5],[5,12,13],[8,15,17]],t=triples[int(r,0,difficulty==='mudah'?0:2)],scale=int(r,1,3),norm=t[2]*scale
  return {prompt:`Q adalah matriks ortogonal dan x = (${t[0]*scale}, ${t[1]*scale})ᵀ. Tentukan ‖Qx‖₂.`,answer:{kind:'scalar',value:String(norm)},hint:{text:'Matriks ortogonal mempertahankan norm.'},solution:[step('Isometri',`‖Qx‖₂ = ‖x‖₂ = √(${t[0]*scale}² + ${t[1]*scale}²) = ${norm}.`)]}
}

const eigenFromTrace: Maker = (seed,difficulty) => {
  const r=rng(seed),small=int(r,1,difficulty==='sulit'?8:4),large=small+int(r,1,5),trace=small+large,det=small*large
  return {prompt:`Matriks 2×2 memiliki trace ${trace} dan determinan ${det}. Tentukan eigenvalue terbesarnya.`,answer:{kind:'scalar',value:String(large)},hint:{text:'Eigenvalue berjumlah trace dan hasil kalinya determinan.'},solution:[step('Bentuk polinom',`t² − ${trace}t + ${det} = (t−${small})(t−${large}).`),step('Pilih dominan',`Eigenvalue terbesar adalah ${large}.`)]}
}

const eigenVector: Maker = (seed,difficulty) => {
  const r=rng(seed),lambda=int(r,2,rangeFor(difficulty)),mu=lambda+int(r,1,4),a=[[lambda,0],[0,mu]],correct='(1, 0)ᵀ'
  return {prompt:`Manakah eigenvector untuk eigenvalue ${lambda}?`,formula:`A=${matrixTex(a)}`,answer:choice(correct,['(0, 1)ᵀ','(1, 1)ᵀ','(1, −1)ᵀ'],r),hint:{text:'Uji dengan Av = λv.'},solution:[step('Uji arah sumbu',`A(1,0)ᵀ = (${lambda},0)ᵀ = ${lambda}(1,0)ᵀ.`)]}
}

const rotationPower: Maker = (seed,difficulty) => {
  const r=rng(seed),exp=int(r,difficulty==='mudah'?4:20,difficulty==='sulit'?5000:500),mod=exp%4,labels=['I','R(90°)','−I','R(270°)']
  return {prompt:`Jika R adalah rotasi 90°, R^${exp} sama dengan ...`,answer:choice(labels[mod],labels.filter((_,i)=>i!==mod),r),hint:{text:'Pangkat rotasi 90° berperiode 4.'},solution:[step('Ambil sisa modulo 4',`${exp} ≡ ${mod} (mod 4), sehingga hasilnya ${labels[mod]}.`)]}
}

const diagonalPower: Maker = (seed,difficulty) => {
  const r=rng(seed),a=int(r,2,5),b=int(r,1,a-1),n=int(r,2,difficulty==='sulit'?7:4),out=[a**n,b**n]
  return {prompt:`Hitung A^${n}x.`,formula:`A=${matrixTex([[a,0],[0,b]])},\\quad x=${vectorTex([1,1])}`,answer:{kind:'vector',value:out.map(String)},hint:{text:'Pangkat matriks diagonal diperoleh dengan memangkatkan setiap entri diagonal.'},solution:[step('Pangkat diagonal',`A^${n}=\\operatorname{diag}(${a**n},${b**n}).`,`A^${n}x=${vectorTex(out)}`)]}
}

const conceptual = (kind: 'noncomm'|'free'|'basis'|'pca'|'strategy'): Maker => (seed) => {
  const r=rng(seed)
  const data: [string,string,string[],string] = ({
    noncomm:['Pernyataan manakah yang benar tentang perkalian matriks?','AB dan BA dapat berbeda.',['AB selalu sama dengan BA.','AB hanya boleh jika A dan B persegi.','Perkalian matriks tidak asosiatif.'],'Urutan transformasi memengaruhi hasil, sehingga umumnya AB ≠ BA.'],
    free:['RREF memiliki 3 variabel dan 2 pivot tanpa kontradiksi. Berapa banyak solusi?','Tak hingga banyak.',['Tepat satu.','Tidak ada.','Tepat dua.'],'Ada satu variabel bebas, sehingga solusi membentuk keluarga satu parameter.'],
    basis:['Manakah yang merupakan basis untuk R²?','(1,0)ᵀ dan (0,1)ᵀ',['(1,1)ᵀ dan (2,2)ᵀ','(0,0)ᵀ dan (1,0)ᵀ','Hanya satu vektor (1,1)ᵀ'],'Dua vektor tersebut independen dan merentang R².'],
    pca:['Untuk C = diag(4,1), arah principal component pertama adalah ...','(1,0)ᵀ',['(0,1)ᵀ','(1,1)ᵀ','(1,−1)ᵀ'],'PC₁ adalah eigenvector milik eigenvalue terbesar, yaitu 4.'],
    strategy:['Pemeriksaan terbaik setelah memperoleh eigenpair (λ,v) adalah ...','Hitung Av dan bandingkan dengan λv.',['Cek hanya dimensi v.','Hitung trace v.','Pastikan semua entri v positif.'],'Definisi eigenvector sendiri memberikan verifikasi langsung Av = λv.'],
  } as Record<typeof kind,[string,string,string[],string]>)[kind]
  return {prompt:data[0],answer:choice(data[1],data[2],r),hint:{text:'Hubungkan dengan definisi atau struktur yang relevan.'},solution:[step('Alasan',data[3])]}
}

const symmetry: Maker = (seed,difficulty) => {
  const r=rng(seed),n=rangeFor(difficulty),a=[[int(r,-n,n),int(r,-n,n)],[int(r,-n,n),int(r,-n,n)]],out=[[2*a[0][0],a[0][1]+a[1][0]],[a[0][1]+a[1][0],2*a[1][1]]]
  return {prompt:'Hitung A + Aᵀ.',formula:`A=${matrixTex(a)}`,answer:{kind:'matrix',value:out.map(row=>row.map(String))},hint:{text:'Transpose menukar dua entri di luar diagonal.'},solution:[step('Jumlahkan dengan transpose','Hasil selalu simetris.',`A+A^T=${matrixTex(out)}`)]}
}

const angleType: Maker = (seed,difficulty) => {
  const r=rng(seed),n=rangeFor(difficulty),u=[nonZero(r,n),0],v=[nonZero(r,n),nonZero(r,n)],dot=u[0]*v[0],correct=dot===0?'Siku-siku':dot>0?'Lancip':'Tumpul'
  return {prompt:'Klasifikasikan sudut antara u dan v.',formula:`u=${vectorTex(u)},\\quad v=${vectorTex(v)}`,answer:choice(correct,['Lancip','Siku-siku','Tumpul'].filter(x=>x!==correct),r),hint:{text:'Tanda dot product menentukan jenis sudut.'},solution:[step('Periksa tanda',`uᵀv = ${dot}, jadi sudutnya ${correct.toLowerCase()}.`)]}
}

const gramEntry: Maker = (seed,difficulty) => {
  const r=rng(seed),n=rangeFor(difficulty),x=[int(r,-n,n),int(r,-n,n),int(r,-n,n)],ans=x.reduce((s,v)=>s+v*v,0)
  return {prompt:'Jika x adalah baris kedua X, tentukan G₂₂ untuk G = XXᵀ.',formula:`x=${vectorTex(x)}`,answer:{kind:'scalar',value:String(ans)},hint:{text:'Entri diagonal Gram adalah dot product baris dengan dirinya sendiri.'},solution:[step('Norm kuadrat',x.map(v=>`${v}^2`).join('+'),`G_{22}=x^Tx=${ans}`)]}
}

export const singularParameterAnswer = (a:number,b:number,c:number) => fmt(b*c,a)

const singularParameter: Maker = (seed,difficulty) => {
  const r=rng(seed),a=nonZero(r,rangeFor(difficulty)),b=nonZero(r,rangeFor(difficulty)),c=nonZero(r,rangeFor(difficulty)),ans=singularParameterAnswer(a,b,c)
  return {prompt:'Tentukan k agar A singular.',formula:`A=${matrixTex([[a,b],[c,'k']])}`,answer:{kind:'scalar',value:ans},hint:{text:'Matriks kehilangan invers ketika determinannya nol.'},solution:[step('Set determinan nol',`${a}k − ${b}(${c}) = 0.`,`k=${ans}`)]}
}

const rowOperation: Maker = (seed,difficulty) => {
  const r=rng(seed),n=rangeFor(difficulty),m=int(r,-3,3)||2,row1=[int(r,-n,n),int(r,-n,n),int(r,-n,n)],row2=[int(r,-n,n),int(r,-n,n),int(r,-n,n)],out=[row1,row2.map((v,i)=>v-m*row1[i])]
  return {prompt:`Lakukan R₂ ← R₂ − ${m}R₁.`,formula:matrixTex([row1,row2]),answer:{kind:'matrix',value:out.map(row=>row.map(String))},hint:{text:'Baris pertama tetap; operasi berlaku pada setiap entri baris kedua.'},solution:[step('Operasi baris','Kurangi setiap entri R₂ dengan kelipatan R₁.',matrixTex(out))]}
}

const templateSpecs: Array<[string,string,TopicId,string,Maker]> = [
  ['lat-01','Latihan 1','vektor','Penjumlahan vektor',vectorAdd],
  ['lat-02','Latihan 2','vektor','Penjumlahan matriks',matrixAdd],
  ['lat-03','Latihan 3','dot','Dot product',dotProduct],
  ['lat-04','Latihan 4','vektor','Transpose',transpose],
  ['lat-05','Latihan 5','transformasi','Perkalian matriks',matrixMultiply],
  ['lat-06','Latihan 6','determinan','Determinan 2×2',determinant2],
  ['lat-07','Latihan 7','determinan','Determinan segitiga',triangularDet],
  ['lat-08','Latihan 8','determinan','Cek singular',singularCheck],
  ['lat-09','Latihan 9','vektor','Kombinasi linear',linearCombination],
  ['lat-10','Latihan 10','transformasi','Aturan dimensi',dimensionRule],
  ['lat-11','Latihan 11','transformasi','Nonkomutativitas',conceptual('noncomm')],
  ['lat-12','Latihan 12','transformasi','Bayangan titik',matrixVector],
  ['lat-13','Latihan 13','dot','Cosine similarity',cosine],
  ['lat-14','Latihan 14','transformasi','Dimensi rekap kuis',dimensionRule],
  ['lat-15','Latihan 15','dot','Kemiripan embedding',cosine],
  ['lat-16','Latihan 16','transformasi','Komposisi transformasi',matrixVector],
  ['lat-17','Latihan 17','determinan','Geometri determinan',areaScale],
  ['lat-18','Latihan 18','determinan','Invers 2×2',inverse2],
  ['lat-19','Latihan 19','determinan','Perubahan luas',areaScale],
  ['lat-20','Latihan 20','sistem','Sistem dua variabel',solve2],
  ['lat-21','Latihan 21','sistem','Substitusi balik',solve3],
  ['lat-22','Latihan 22','sistem','Variabel bebas',conceptual('free')],
  ['lat-23','Latihan 23','sistem','Rank dan nullspace',nullity],
  ['lat-24','Latihan 24','sistem','Column space',conceptual('basis')],
  ['lat-25','Latihan 25','sistem','Parameter konsistensi',parameterConsistency],
  ['lat-26','Latihan 26','sistem','Rank–nullity',nullity],
  ['lat-27','Latihan 27','proyeksi','Koefisien proyeksi',projectionCoefficient],
  ['lat-28','Latihan 28','proyeksi','Residual proyeksi',projectionResidual],
  ['lat-29','Latihan 29','proyeksi','Norm ortogonal',orthogonalNorm],
  ['lat-30','Latihan 30','eigen','Eigenvector dasar',eigenVector],
  ['lat-31','Latihan 31','eigen','Trace dan determinan',eigenFromTrace],
  ['lat-32','Latihan 32','eigen','Rotasi berulang',rotationPower],
  ['lat-33','Latihan 33 (pengayaan)','pengayaan','Pangkat matriks diagonal',diagonalPower],
  ['lat-34','Latihan 34 (pengayaan)','pengayaan','Pola rotasi',rotationPower],
  ['cek-01','Checkpoint Beamer 1','vektor','Matriks simetris',symmetry],
  ['cek-02','Checkpoint Beamer 2','transformasi','Pandangan baris',matrixVector],
  ['cek-03','Checkpoint Beamer 3','dot','Jenis sudut',angleType],
  ['cek-04','Checkpoint Beamer 4','determinan','Parameter singular',singularParameter],
  ['cek-05','Checkpoint Beamer 5','sistem','Operasi baris',rowOperation],
  ['cek-06','Checkpoint Beamer 6','sistem','Memilih basis',conceptual('basis')],
  ['cek-07','Checkpoint Beamer 7','proyeksi','Proyeksi dan residual',projectionResidual],
  ['cek-08','Checkpoint Beamer 8','eigen','Mencari eigenvector',eigenVector],
  ['cek-09','Checkpoint Beamer 9','pengayaan','Arah PCA dan strategi',conceptual('pca')],
  ['var-vek-01','Variasi modul Vektor','vektor','Campuran vektor',linearCombination],
  ['var-dot-01','Variasi modul Dot Product','dot','Dot product adaptif',dotProduct],
  ['var-dot-02','Variasi modul Dot Product','dot','Cosine adaptif',cosine],
  ['var-pro-01','Variasi modul Proyeksi','proyeksi','Koefisien proyeksi adaptif',projectionCoefficient],
  ['var-pro-02','Variasi modul Proyeksi','proyeksi','Isometri adaptif',orthogonalNorm],
  ['var-eig-01','Variasi modul Eigen','eigen','Eigenvalue dominan',eigenFromTrace],
  ['var-eig-02','Variasi modul Eigen','eigen','Pangkat arah dominan',diagonalPower],
  ['var-peng-01','Variasi modul Pengayaan','pengayaan','Pangkat diagonal adaptif',diagonalPower],
  ['var-peng-02','Variasi modul Pengayaan','pengayaan','Rotasi periodik adaptif',rotationPower],
  ['var-peng-03','Variasi modul Pengayaan','pengayaan','Strategi verifikasi',conceptual('strategy')],
]

export const questionTemplates: QuestionTemplate[] = templateSpecs.map(([id,sourceRef,topic,title,make]) => ({
  id, sourceRef, topic, title, difficulties:['mudah','sedang','sulit'],
  generate(seed,difficulty) {
    return { id:`${id}-${seed}`,templateId:id,sourceRef,seed,topic,difficulty,title,...make(seed,difficulty) }
  },
}))

export const templatesByTopic = (topics: TopicId[]) => questionTemplates.filter(t => topics.includes(t.topic))
export const templateById = (id: string) => questionTemplates.find(t => t.id === id)
