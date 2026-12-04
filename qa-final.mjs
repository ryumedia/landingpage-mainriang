const pages = ['/', '/sd']

export default async function run(page, ui) {
  const out = {}
  for (const path of pages) {
    await page.goto('http://localhost:3000' + path, { waitUntil: 'domcontentloaded' })
    await page.waitForFunction(() => document.body.innerText.length > 2000, null, { timeout: 30000 })
    out[path] = await page.evaluate(() => {
      const bg = (sel) => {
        const el = document.querySelector(sel)
        return el ? getComputedStyle(el).backgroundColor : null
      }
      const fg = (sel) => {
        const el = document.querySelector(sel)
        return el ? getComputedStyle(el).color : null
      }
      const card = document.querySelector('#about .rounded-3xl')
      const section = document.querySelector('#about')
      return {
        body: getComputedStyle(document.body).backgroundColor,
        pendaftaran: bg('#pendaftaran'),
        about: bg('#about'),
        trilogi: bg('#trilogi'),
        program: bg('#school-program'),
        gallery: bg('#gallery'),
        footer: bg('footer'),
        cardVsSection: `${bg('#about .rounded-3xl')} vs ${bg('#about')}`,
        badge01: `${bg('#school-program .bg-accent')} / ${fg('#school-program .bg-accent')}`,
        star: fg('#testimoni .text-theme'),
        trilogiNumber: `${fg('#trilogi .text-accent')} on ${bg('#trilogi')}`
      }
    })
  }
  return out
}
