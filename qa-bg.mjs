export default async function run(page, ui) {
  await page.waitForFunction(() => document.body.innerText.length > 2000, null, { timeout: 30000 })
  return await page.evaluate(() => {
    const style = (sel, prop) => {
      const el = document.querySelector(sel)
      return el ? getComputedStyle(el).getPropertyValue(prop) : null
    }
    const badges = [...document.querySelectorAll('#school-program .bg-accent')].map((el) => ({
      text: el.textContent.trim(),
      bg: getComputedStyle(el).backgroundColor,
      fg: getComputedStyle(el).color
    }))
    return {
      scopeBg: style('.theme-scope', 'background-color'),
      bodyBg: getComputedStyle(document.body).backgroundColor,
      headerBg: style('header', 'background-color'),
      netralSection: style('#pendaftaran', 'background-color'),
      inkOnBg: style('#pendaftaran h2', 'color'),
      badges,
      daftarBtn: {
        bg: style('#pendaftaran a.group span:last-child', 'background-color'),
        fg: style('#pendaftaran a.group span:last-child', 'color')
      }
    }
  })
}
