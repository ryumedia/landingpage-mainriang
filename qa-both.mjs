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
      return {
        body: getComputedStyle(document.body).backgroundColor,
        header: bg('header'),
        pendaftaran: bg('#pendaftaran'),
        about: bg('#about'),
        trilogi: bg('#trilogi'),
        program: bg('#school-program'),
        gallery: bg('#gallery'),
        footer: bg('footer'),
        cardOnBg: bg('#about .rounded-3xl'),
        badge01: (() => {
          const el = document.querySelector('#school-program .bg-accent')
          return el ? { bg: getComputedStyle(el).backgroundColor, fg: getComputedStyle(el).color } : null
        })(),
        bodyText: getComputedStyle(document.querySelector('#about p')).color
      }
    })
  }
  return out
}
