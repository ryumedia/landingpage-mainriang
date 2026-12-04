export default async function run(page, ui) {
  const failures = []
  page.on?.('response', (res) => {
    if (res.status() >= 400) failures.push([res.status(), res.url()])
  })
  await page.reload({ waitUntil: 'networkidle' })
  return { failures, title: await page.title() }
}
