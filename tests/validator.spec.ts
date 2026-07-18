import { describe,expect,it } from 'vitest'
import { emptyAnswer,validateAnswer } from '../src/engine/validator'

describe('validateAnswer',()=>{
  it('menerima pecahan dan desimal ekuivalen',()=>{
    expect(validateAnswer('1/2',{kind:'scalar',value:'0.5'})).toBe(true)
    expect(validateAnswer('-3/6',{kind:'scalar',value:'-1/2'})).toBe(true)
    expect(validateAnswer('0,5',{kind:'scalar',value:'1/2'})).toBe(true)
  })
  it('menolak penyebut nol dan teks sembarang',()=>{
    expect(validateAnswer('1/0',{kind:'scalar',value:'1'})).toBe(false)
    expect(validateAnswer('sqrt(1)',{kind:'scalar',value:'1'})).toBe(false)
  })
  it('menormalisasi format dimensi',()=>{
    expect(validateAnswer(' 12 × 3 ',{kind:'dimension',value:'12x3'})).toBe(true)
  })
  it('memeriksa vektor dan matriks per entri',()=>{
    expect(validateAnswer(['1','0.5'],{kind:'vector',value:['1','1/2']})).toBe(true)
    expect(validateAnswer([['1','2'],['3/2','4']],{kind:'matrix',value:[['1','2'],['1.5','4']]})).toBe(true)
    expect(validateAnswer([['1','2']],{kind:'matrix',value:[['1','2'],['3','4']]})).toBe(false)
  })
  it('membuat jawaban kosong sesuai bentuk',()=>{
    expect(emptyAnswer({kind:'vector',value:['1','2']})).toEqual(['',''])
    expect(emptyAnswer({kind:'matrix',value:[['1'],['2']]})).toEqual([[''],['']])
  })
})
