import { test,expect } from '@playwright/test'

test('alur materi dan latihan dapat diselesaikan',async({page})=>{
  await page.goto('/')
  await expect(page.getByRole('heading',{name:/Siap menaklukkan matriks/i})).toBeVisible()
  await page.getByRole('link',{name:'Materi'}).first().click()
  await expect(page.getByRole('heading',{name:'Peta Materi'})).toBeVisible()
  await page.getByRole('link',{name:/Vektor & Operasi Matriks/}).click()
  await expect(page.getByRole('heading',{name:'Vektor & Operasi Matriks'})).toBeVisible()
  await page.goto('/latihan?topic=vektor')
  await page.getByRole('button',{name:/Fokus satu topik/}).click()
  await page.getByRole('button',{name:/Vektor/}).first().click()
  await page.getByRole('button',{name:/Mulai latihan/}).click()
  await expect(page.getByText(/Percobaan 1\/2/)).toBeVisible()
  await page.getByRole('button',{name:'Lewati'}).click()
  await expect(page.getByText(/Pembahasan dibuka/)).toBeVisible()
  await page.getByRole('button',{name:/Akhiri sesi/}).click()
  await expect(page.getByRole('heading',{name:'Kerja bagus!'})).toBeVisible()
})
