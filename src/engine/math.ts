export interface Rational { n: number; d: number }

export function gcd(a: number, b: number): number {
  a = Math.abs(a); b = Math.abs(b)
  while (b) [a, b] = [b, a % b]
  return a || 1
}

export function rational(n: number, d = 1): Rational {
  if (!d) throw new Error('Penyebut tidak boleh nol')
  const sign = d < 0 ? -1 : 1
  const g = gcd(n, d)
  return { n: sign * n / g, d: Math.abs(d) / g }
}

export function parseRational(input: string): Rational | null {
  const value = input.trim().replace(',', '.')
  if (/^[+-]?\d+\s*\/\s*[+-]?\d+$/.test(value)) {
    const [a, b] = value.split('/').map(Number)
    if (!b) return null
    return rational(a, b)
  }
  if (/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(value)) {
    if (!value.includes('.')) return rational(Number(value))
    const decimals = value.split('.')[1]?.length ?? 0
    const scale = 10 ** decimals
    return rational(Math.round(Number(value) * scale), scale)
  }
  return null
}

export function equalRational(a: string, b: string, tolerance?: number): boolean {
  const ra = parseRational(a); const rb = parseRational(b)
  if (!ra || !rb) return false
  if (tolerance != null) return Math.abs(ra.n / ra.d - rb.n / rb.d) <= tolerance
  return ra.n * rb.d === rb.n * ra.d
}

export function fmt(n: number, d = 1): string {
  const r = rational(n, d)
  return r.d === 1 ? String(r.n) : `${r.n}/${r.d}`
}

export function det2(m: number[][]): number { return m[0][0] * m[1][1] - m[0][1] * m[1][0] }
export function mul2(a: number[][], b: number[][]): number[][] {
  return [
    [a[0][0] * b[0][0] + a[0][1] * b[1][0], a[0][0] * b[0][1] + a[0][1] * b[1][1]],
    [a[1][0] * b[0][0] + a[1][1] * b[1][0], a[1][0] * b[0][1] + a[1][1] * b[1][1]],
  ]
}
export function mulVec2(a: number[][], v: number[]): number[] {
  return [a[0][0] * v[0] + a[0][1] * v[1], a[1][0] * v[0] + a[1][1] * v[1]]
}
export function matrixTex(m: (number|string)[][]): string {
  return `\\begin{bmatrix}${m.map(row => row.join('&')).join('\\\\')}\\end{bmatrix}`
}
export function vectorTex(v: (number|string)[]): string { return matrixTex(v.map(x => [x])) }

export function rng(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a |= 0; a = a + 0x6D2B79F5 | 0
    let t = Math.imul(a ^ a >>> 15, 1 | a)
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t
    return ((t ^ t >>> 14) >>> 0) / 4294967296
  }
}

export function int(random: () => number, min: number, max: number): number {
  return Math.floor(random() * (max - min + 1)) + min
}

export function nonZero(random: () => number, range = 5): number {
  let value = 0
  while (!value) value = int(random, -range, range)
  return value
}

export function shuffle<T>(items: T[], random: () => number): T[] {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]
  }
  return out
}
