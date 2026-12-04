export default async function run(page, ui) {
  await page.goto('http://localhost:3000/sd', { waitUntil: 'domcontentloaded' })
  await page.waitForFunction(() => document.body.innerText.length > 2000, null, { timeout: 30000 })
  return await page.evaluate(() => {
    const body = document.body
    const matches = body.matches(':has(> .theme-scope)')
    const rules = []
    for (const ss of document.styleSheets) {
      let list = []
      try {
        list = [...ss.cssRules]
      } catch {
        continue
      }
      const walk = (r) => {
        if (r.selectorText && /(^|,\s*)(html\s+)?body/.test(r.selectorText) && r.style?.background) {
          rules.push(r.selectorText + ' => ' + r.style.background)
        }
        if (r.cssRules) for (const c of r.cssRules) walk(c)
      }
      list.forEach(walk)
    }
    return {
      bodyMatchesHas: matches,
      bodyVar: getComputedStyle(body).getPropertyValue('--theme-page'),
      rules
    }
  })
}
